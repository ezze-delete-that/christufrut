# Christufrut

Aplicación web para gestionar los productos y el stock de una verdulería con reparto.

## Funcionalidades

- Resumen de productos y stock en la página de inicio.
- Listado, detalle, alta, edición y eliminación de productos (CRUD).
- Manejo de estados de carga y errores.
- Formulario de contacto con validación y envío de correos.
- Diseño responsive.

## Tecnologías

- React y JavaScript
- React Router DOM
- Vite
- CSS
- API [DummyJSON](https://dummyjson.com) (categoría `groceries`)
- [Web3Forms](https://web3forms.com) para el envío de correos

## Cómo ejecutarlo

Requiere Node.js 20.19+ o 22.12+.

```bash
git clone https://github.com/ezze-delete-that/christufrut.git
cd christufrut
npm install
npm run dev
```

Abrir la dirección que muestra la terminal (normalmente http://localhost:5173).

## Persistencia de datos

DummyJSON simula las altas, ediciones y bajas sin guardarlas en el servidor. La aplicación conserva los cambios en el `localStorage` del navegador.

Para volver a los datos originales, ejecutar `localStorage.removeItem('products')` en la consola del navegador y recargar.

## Estructura

```
src/
├── components/   Componentes reutilizables
├── context/      Estado global de productos
├── pages/        Páginas de la aplicación
└── services/     Llamadas a la API
```
