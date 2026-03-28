<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Sobre el proyecto

Este proyecto consiste en un portfolio web de una estudiante de arquitecta Maria Eugenia Agretti. La idea es mostrar secciones una debajo de otra (landing page), como por ej "Inicio", "Sobre mi" y "Contacto". 
El stack que se maneja es NextJS utilizando TypeScript y estilos con TailwindCSS. Además de la landing también se contará con un mini backend que es para hacer un post al endpoint /api/contact para utilizar en el formulario de la seccion de Contacto.

-- Estructura de carpetas:

Dentro de src se encuentran las subcarpetas de components (dentro están las subcarpetas de layout, sections y ui), config (configuracion de nodemailer), services (funcion que llama al backend a la ruta /api/contact utilizando axios), y por último la carpeta types.

Dentro de src/app debe de estar el layout.tsx (donde se importa y se usa el NavBar), page.tsx, globals.css y la carpeta api/contact para el backend.
