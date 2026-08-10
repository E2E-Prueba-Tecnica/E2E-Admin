/**
 * Tooltip flotante compartido por todas las gráficas.
 *
 * Adaptado de Rosen Charts (MIT) — ver ROSEN-CHARTS-LICENSE.md.
 *
 * Se dibuja con `createPortal` sobre `document.body` y no dentro del SVG porque
 * el SVG recorta lo que se sale de su caja: un tooltip junto a la última barra
 * quedaría cortado por la mitad. Fuera del árbol de la gráfica puede ir donde
 * haga falta y pasar por encima de cualquier tarjeta.
 */
import * as React from 'react';
import { createPortal } from 'react-dom';

const TooltipContext = React.createContext(undefined);

const useTooltipContext = () => {
  const context = React.useContext(TooltipContext);
  if (!context) {
    throw new Error('TooltipContent y TooltipTrigger deben ir dentro de un ClientTooltip');
  }
  return context;
};

const Tooltip = ({ children }) => {
  const [tooltip, setTooltip] = React.useState();

  return (
    <TooltipContext.Provider value={{ tooltip, setTooltip }}>{children}</TooltipContext.Provider>
  );
};

/**
 * `as` existe porque las gráficas de Rosen son de dos clases: unas dibujan
 * dentro de un `<svg>` y otras apilan `div`s posicionados. El original siempre
 * envuelve en `<g>`, que fuera de un SVG es una etiqueta inventada —React avisa
 * por consola y el HTML deja de ser válido—, así que las gráficas de `div`
 * pasan `as="div"`.
 *
 * El envoltorio no necesita tamaño propio: los eventos de puntero suben desde
 * la barra hasta él, y basta con que la barra los produzca.
 */
const TooltipTrigger = ({ children, as: Element = 'g' }) => {
  const context = useTooltipContext();
  const triggerRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (triggerRef.current && !triggerRef.current.contains(event.target)) {
        context.setTooltip(undefined);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [context]);

  return (
    <Element
      ref={triggerRef}
      onPointerMove={(event) => {
        if (event.pointerType === 'mouse') {
          context.setTooltip({ x: event.clientX, y: event.clientY });
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          context.setTooltip(undefined);
        }
      }}
      /* En pantalla táctil no hay "pasar por encima": se abre al tocar y se
         cierra sola, para que el dedo no tenga que buscar dónde soltarla. */
      onTouchStart={(event) => {
        context.setTooltip({ x: event.touches[0].clientX, y: event.touches[0].clientY });
        setTimeout(() => context.setTooltip(undefined), 2000);
      }}
    >
      {children}
    </Element>
  );
};

/**
 * El globo del tooltip.
 *
 * El original decide dónde colocarlo leyendo el ancho del elemento durante el
 * render, y eso no puede funcionar la primera vez: en ese momento el globo
 * todavía no está en el documento, no tiene ancho, y se pinta un fotograma en
 * la esquina superior izquierda antes de saltar a su sitio.
 *
 * Aquí se mide después de montarlo, en un efecto de layout —que corre antes de
 * que el navegador pinte— y hasta entonces el globo va invisible. Se sigue
 * midiendo en vez de calcularlo, porque el ancho depende del texto de dentro y
 * ese solo lo conoce el navegador.
 */
const TooltipContent = ({ children }) => {
  const context = useTooltipContext();
  const tooltipRef = React.useRef(null);
  const [position, setPosition] = React.useState(null);

  const point = context.tooltip;

  React.useLayoutEffect(() => {
    if (!point || !tooltipRef.current) {
      setPosition(null);
      return;
    }

    /* Cerca del borde derecho el globo salta al otro lado del puntero, en vez
       de desbordar la ventana y provocar scroll horizontal. */
    const width = tooltipRef.current.offsetWidth;
    const overflowsRight = point.x + width + 10 > window.innerWidth;

    setPosition({
      top: point.y - 20,
      left: overflowsRight ? point.x - width - 10 : point.x + 10,
    });
  }, [point]);

  if (!point || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={tooltipRef}
      className="pointer-events-none fixed z-50 rounded-lg border border-line bg-surface px-3.5 py-2 text-ink shadow-lg shadow-slate-900/10"
      style={{ top: point.y - 20, left: point.x + 10, ...position, opacity: position ? 1 : 0 }}
    >
      {children}
    </div>,
    document.body,
  );
};

export { Tooltip as ClientTooltip, TooltipTrigger, TooltipContent };
