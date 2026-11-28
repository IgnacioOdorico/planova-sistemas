# Sitio de Planova Sistemas

Sitio estático (HTML + CSS + JS, sin instalaciones ni build). Todo lo que cambia seguido está en **`js/config.js`**.

## Cómo editar los datos

Abrí `js/config.js` con el Bloc de notas o cualquier editor y cambiá:

- `whatsapp`: número en formato internacional, solo dígitos (ej.: `5491155551234`).
- `email`: tu correo real.
- `social`: pegá la URL completa de cada red. Si dejás una vacía (`''`), ese enlace desaparece solo.
- `founders`: `enabled: false` oculta el Programa Fundadores (sección, aviso superior y enlaces). `slots` es la cantidad de cupos, `benefits` la lista de beneficios y `condition` la frase que aparece debajo (vacía para ocultarla).
- `locationText`: texto de cobertura que aparece en Contacto.

## Cómo editar soluciones y precios

Todo el contenido de las soluciones (textos, problemas, funciones, precios, agregados, preguntas frecuentes, tabla comparativa) está en **`tools/content/solutions.mjs`**.

1. Editá `tools/content/solutions.mjs`.
2. Ejecutá `node tools/build.mjs` (necesitás Node.js; no instala nada).
3. Se regeneran los bloques marcados de `index.html`, las 6 páginas de `soluciones/` y `sitemap.xml`.

**No edites a mano** los bloques entre `<!-- build:... -->` de `index.html` ni los archivos de `soluciones/`: se pisan en el próximo build. El resto de `index.html` sí se edita a mano.

El sitio no publica precios: cada presupuesto se pasa en privado por WhatsApp. Si en el futuro querés mostrar precios, hay que agregarlos al generador.

## Ilustraciones

Las ilustraciones están en `assets/img/ilus/` y se conectan en `tools/content/solutions.mjs` (campo `images` de cada solución: `problem`, `solution` y `extra`). Si cambiás una imagen o su texto alternativo, ejecutá de nuevo `node tools/build.mjs`. La imagen de "Lo que hoy te hace perder tiempo" (`perdiendo-plata.webp`) está escrita a mano en `index.html`.

## Cómo agregar un testimonio real

Mientras `testimonials` esté vacío (`[]`), la sección no se muestra. Cuando un cliente te autorice a publicar su opinión, agregá un objeto:

```js
testimonials: [
  {
    quote: 'Texto textual que te dio el cliente.',
    name: 'Nombre Apellido',
    business: 'Nombre del comercio',
    rubro: 'Rotisería',
    // avatar: 'assets/img/cliente.jpg', // opcional; si falta se usan las iniciales
  },
],
```

Usá solo testimonios reales y autorizados.

## Cómo verlo en tu compu

Hacé doble clic en `index.html`. Funciona sin servidor.

## Cómo publicarlo

Cualquiera de estas opciones sirve (todas tienen plan gratuito):

1. **Netlify Drop**: entrá a `app.netlify.com/drop` y arrastrá la carpeta completa del proyecto.
2. **Vercel**: importá la carpeta o el repositorio como proyecto estático (sin comando de build).
3. **GitHub Pages**: subí la carpeta a un repositorio y activá Pages desde Settings.

### Publicación (GitHub Pages)

- URL: https://ignacioodorico.github.io/planova-sistemas/
- En el plan gratuito de GitHub, el repositorio tiene que ser público.
- El workflow `.github/workflows/pages.yml` sube solo los archivos públicos (`index.html`, `css/`, `js/`, `assets/`, `soluciones/`, `sitemap.xml`, `robots.txt`, `site.webmanifest`). `odd/` y `.claude/` no se suben.
- Configuración única: Settings → Pages → Source: "GitHub Actions".
- Cada push a `main` vuelve a publicar el sitio.
- Los archivos generados se commitean: ejecutá `node tools/build.mjs` antes de subir cambios.
- Vista previa local: `node tools/serve.mjs`.

## Pendientes antes de salir a difundir

- [ ] Revisar los beneficios del Programa Fundadores: prometé solo lo que puedas cumplir.
- [ ] Revisar que cada integración listada (Mercado Pago, WhatsApp Business, Google Maps, etc.) se pueda entregar.
- [ ] Cada vez que cambies `tools/content/solutions.mjs`, ejecutar `node tools/build.mjs` y subir la carpeta completa.
- [ ] Probar los botones de WhatsApp y el formulario de contacto con el número real.
