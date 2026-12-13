# Momento de Sanar · página web

## Qué hay en la carpeta
- `index.html`: el contenido (textos y secciones). Tiene notas que dicen qué bloque copiar para agregar textos, lecturas o referencias.
- `styles.css`: colores, letras y diseño. Los colores principales están al inicio.
- `script.js`: al inicio está `CONFIG` con WhatsApp, Instagram, TikTok y el formulario de consentimiento. Ahí también están las áreas de atención, los pasos y la trayectoria.
- `fotos/`: fotos de Sonia (`sonia-inicio.jpg` va en el inicio y `sonia.jpg` en "Sobre mí").
- `img/`: logo e ícono de la pestaña.

Para verla en tu computador: descomprime el .zip y abre `index.html` con doble clic.

## Publicarla gratis en GitHub Pages
1. Entra a github.com e inicia sesión (o crea una cuenta).
2. Arriba a la derecha toca **+** > **New repository**. Ponle un nombre, por ejemplo `momentodesanar`, déjalo en **Public** y toca **Create repository**.
3. En la página del repositorio toca **uploading an existing file** (o **Add file > Upload files**).
4. Arrastra TODO lo que hay dentro de la carpeta descomprimida: `index.html`, `styles.css`, `script.js` y las carpetas `fotos` e `img`. Importante: `index.html` debe quedar suelto, no dentro de otra carpeta.
5. Abajo toca **Commit changes**.
6. Ve a **Settings** > **Pages**. En "Branch" elige `main`, la carpeta `/ (root)` y toca **Save**.
7. Espera uno o dos minutos y recarga. Arriba aparece el enlace, algo como `https://tu-usuario.github.io/momentodesanar/`.

Para cambiar algo después: abre el archivo en GitHub, toca el lápiz, edita y toca **Commit changes**. La página se actualiza sola en uno o dos minutos.

## Dominio propio (opcional)
1. Compra el dominio (por ejemplo `momentodesanar.com`) en Cloudflare, Namecheap o Porkbun.
2. En GitHub: **Settings** > **Pages** > **Custom domain**, escribe el dominio y toca **Save**.
3. En la página donde compraste el dominio, agrega los registros DNS que indica GitHub en su guía "Managing a custom domain for your GitHub Pages site".
4. Cuando funcione, activa **Enforce HTTPS** en la misma pantalla de GitHub.
