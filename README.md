# SIGNAL / NOISE · Issue 001

Revista digital experimental en inglés para el [Design Challenge #001 de Helmcode](https://helmcode.com/design-challenge/001). Incluye seis historias de ficción editorial sobre tecnología, inteligencia artificial, cultura digital y el futuro de internet.

[Portada](https://gabalzate.github.io/signal-noise/) · [Índice](https://gabalzate.github.io/signal-noise/#/index) · [The Internet Is Becoming a Place Without People](https://gabalzate.github.io/signal-noise/#/read/the-internet-is-becoming-a-place-without-people)

## Dirección de arte

El retrato de portada se disuelve en píxeles hacia el borde de la pantalla. Esa pérdida de detalle da forma a la pregunta del reportaje sobre la presencia humana en la red. La barra azul de la cabecera reaparece en las imágenes, citas y señales de lectura. La tipografía combina una cabecera dibujada en SVG, titulares de Newsreader, texto de Source Serif 4 y anotaciones de IBM Plex Mono. En móvil se separan la imagen y el titular para preservar la escala de ambos.

## Desarrollo local

Requiere Node.js 22.12 o superior y npm. La aplicación usa React, TypeScript, Tailwind CSS y Vite.

```sh
npm ci
npm run dev
```

Abre la dirección local que muestra Vite. Para comprobar la versión de producción usa `npm run build` y después `npm run preview`.

## Uso

- Recorre los tres destacados con las flechas de la portada, las teclas izquierda y derecha dentro del carrusel o un gesto lateral en móvil.
- Abre cualquiera de los seis textos en el índice editorial o en su vista compacta.
- Alterna el tema claro y oscuro con el círculo de la barra superior. La elección se conserva localmente.
- En cada artículo puedes ampliar el cuerpo del texto y copiar su enlace. Las imágenes ampliadas se cierran con Escape. El control de respuestas del reportaje simula una página de 60 mensajes. Los resultados son ilustrativos.
- El sitio respeta la preferencia de movimiento reducido del dispositivo.

## Verificación

```sh
npx playwright install chromium
npm test
```

Para usar Chromium ya instalado, ejecuta `CHROMIUM_PATH=/usr/bin/chromium npm test`. El conjunto de pruebas levanta la compilación en el puerto local 4173 y comprueba la navegación, el teclado, la lectura, los dos temas, el movimiento reducido, las solicitudes de red y el desbordamiento a 320, 390, 768, 1024 y 1440 píxeles. Incluye comprobaciones automatizadas con axe-core de reglas WCAG 2.0 y 2.1 A y AA. También puedes definir `SITE_URL` para probar el despliegue.

## Edición y publicación

Los datos de la edición están en [src/issue.ts](src/issue.ts) y el texto en [src/stories.ts](src/stories.ts). Las imágenes y los archivos de tipografía se sirven desde el mismo dominio. Se incluyen [los cinco prompts de las ilustraciones](docs/art-direction.md) y [las licencias tipográficas](public/licenses).

El código fuente está en `main`. Con acceso de escritura a `origin`, `npm run deploy` compila el sitio y publica `dist` en la rama `gh-pages`. GitHub Pages sirve esa rama desde su raíz. Las rutas de los artículos usan fragmentos para que puedan abrirse o recargarse directamente bajo la ruta del proyecto.
