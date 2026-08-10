# Rosen Charts

Las gráficas de esta carpeta están adaptadas de [Rosen Charts](https://rosencharts.com)
([Filsommer/rosencharts](https://github.com/Filsommer/rosencharts)).

Rosen Charts no se instala desde npm: se copia el código y se adapta. Eso es lo
que se ha hecho aquí. Los cambios respecto al original son tres, y siempre en la
misma dirección —convertir un ejemplo en un componente reutilizable—:

1. **De TypeScript a JSX**, para que el proyecto siga siendo JavaScript como
   E2E-Client.
2. **Los datos entran por props** en lugar de estar escritos dentro del archivo.
3. **Los colores entran por props** en vez de ir en clases de Tailwind. Tailwind
   busca nombres de clase literales en el código fuente, así que un color
   compuesto al vuelo (`bg-${color}-400`) desaparecería en el build; con `fill`
   y `background` en línea, la paleta del panel manda y las gráficas no tienen
   que conocerla.

La única dependencia que añaden es `d3`, y solo para las matemáticas: las
escalas y los arcos. El dibujo es SVG y `div`s de React.

## Licencia original

```
MIT License

Copyright (c) 2025 Filipe Sommer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
