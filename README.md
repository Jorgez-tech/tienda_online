# Raíz Viva

Tienda estática hecha con HTML, CSS y JavaScript vanilla. Abre `index.html` directamente en el navegador; no necesita instalación ni compilación.

## Editar el catálogo

Abre `js/productos.js` y modifica los objetos del arreglo `window.productos`. Cada producto incluye nombre, categoría (`mermeladas`, `chucrut` o `bebidas`), formato, precio en pesos chilenos, stock, descripción e imagen.

Para cambiar una foto, copia tu archivo dentro de `assets/img/` y actualiza `imagen` con su ruta relativa, por ejemplo `./assets/img/mermelada-frutilla.jpg`. El archivo `producto-placeholder.svg` sirve como imagen referencial.

En `js/app.js`, reemplaza `569XXXXXXXX` por el número de WhatsApp con código de país, solo dígitos (Chile: `569` seguido del número). En `index.html`, cambia la marca, el horario, la zona de despacho y `tuusuario` por los datos reales de tu tienda.

## Publicar en GitHub Pages

1. Crea un repositorio **privado** en GitHub. Para publicar el sitio, comprueba que GitHub Pages esté disponible para tu plan y repositorio privado.
2. Desde esta carpeta, inicializa Git, agrega los archivos y crea el primer commit:

   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Crear tienda estática Raíz Viva"
   ```

3. Conecta el repositorio remoto y sube la rama `main`:

   ```bash
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```

4. En GitHub, abre **Settings -> Pages**. En **Build and deployment**, elige **Deploy from a branch**, selecciona `main` y la carpeta `/(root)`, y guarda.
