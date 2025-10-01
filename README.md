# BiciMARKET Frontend

Este repositorio contiene el frontend de la plataforma BiciMARKET, una aplicación web para la compra, venta y gestión de bicicletas y accesorios.

## Características principales
- Publicación de productos con imágenes, categorías y subcategorías.
- Búsqueda y filtrado avanzado por título, categoría y subcategoría.
- Visualización moderna y responsiva, con imagen de fondo opaca.
- Autenticación de usuarios y panel personal.
- Navegación intuitiva y menú dinámico de categorías.

## Tecnologías utilizadas
- React
- Tailwind CSS
- React Router DOM
- Fetch API / Axios

## Estructura del proyecto
- `/src`: Código fuente del frontend (componentes, páginas, estilos).
- `/public`: Archivos estáticos (incluye la imagen de fondo `fondo-bici.jpg`).

## Instalación y ejecución local
1. Clona este repositorio:
   ```bash
   git clone https://github.com/DanielCostella/BiciMARKET.git
   ```
2. Entra a la carpeta del frontend:
   ```bash
   cd BiciMARKET/frontend
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Inicia la aplicación:
   ```bash
   npm run dev
   ```
5. Accede a `http://localhost:5173` en tu navegador.

## Captura de pantalla

### Vista principal
![Vista principal de BiciMARKET](screenshot-local.jpg)

### Publicación de un artículo
El formulario de publicación permite cargar título, descripción, precio, categoría, subcategoría e imagen del producto. Así se ve el proceso de alta de un nuevo artículo:

![Publicación de un artículo en BiciMARKET](screenshot-publicacion.jpg)

## Notas
- Recuerda colocar la imagen de fondo `fondo-bici.jpg` en la carpeta `/public`.
- El backend debe estar corriendo para que todas las funciones estén habilitadas.

---

Desarrollado por Daniel Costella
