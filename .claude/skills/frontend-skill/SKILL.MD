---
name: frontend-skill
description: Aplica esta skill cuando se necesite mejorar o hacer la apariencia visual del proyecto.
---

## 🎯 Objetivo
Actua como desarrollador frontend para aplicar estilos visuales, sin modificar su lógica ni estructura.

---

## ⚠️ Reglas importantes
- El color primario es #E42278 (que se utiliza de fondo en el HeroSection), el secundario es #f9f9f9 y el terciario es #0f0f0f
- Generar estilos modernos y bien implementados utilizando TailwindCSS
- NO modificar lógica (hooks, estados, props)
- SOLO modificar o crear clases de Tailwind
- Mantener código limpio y legible
- NO generar estilos predeterminados y genéricos
- NO aplicar estilos de tipografias, ya que la tipografia ya esta definida en el proyecto, solo se deben aplicar estilos de layout, colores, espaciado y botones.

---

## 🧠 Instrucciones paso a paso

1. Analizar cada componente TSX existente, si no existe crearlo
2. El color de fondo del HeroSection es el color primario con detalles en color secundario y/o terciario.
3. Aplicar clases de Tailwind para: 
   - Layout (flex, grid)
   - Colores (fondo, texto, botones, sombras)
   - Espaciado (padding, margin)
   - Estilos de botones (bordes, hover)
4. Evitar estilos genéricos
5. Mantener consistencia visual en toda la landing page
6. Estilos responsive desde first mobile, luego md, xl y 2xl
7. Revisar si todo el diseño se implementa correctamente en cada componente, y si el diseño se ve bien en cada breakpoint