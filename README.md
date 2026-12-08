# Paradise Nursery - Aplicación de Compras de Plantas

**Paradise Nursery** es una aplicación web de comercio electrónico desarrollada con React y Redux Toolkit que permite a los usuarios explorar plantas de interior organizadas por categorías, ver sus detalles y gestionar un carrito de compras interactivo.

## Características principales
- Página de inicio con presentación de **Paradise Nursery**, imagen de fondo y botón de **Comenzar**.
- Catálogo organizado en 3 categorías con 6 plantas únicas por categoría (18 plantas en total).
- Barra de navegación persistente visible en el listado de productos y en el carrito, con enlaces a Inicio, Plantas y Carrito con contador dinámico.
- Carrito de compras gestionado con Redux Toolkit (`CartSlice`) que permite agregar, incrementar, decrementar y eliminar artículos, calculando subtotales y costo total en tiempo real.

## Instalación y ejecución
```bash
npm install
npm run dev
```
