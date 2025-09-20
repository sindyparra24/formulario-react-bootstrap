Formulario React + Bootstrap (Validaciones en tiempo real)
Descripción

Este proyecto consiste en la migración de un formulario a React aplicando estilos modernos con Bootstrap 5 y un diseño juvenil con blobs de colores y efecto glass.
El formulario cuenta con validaciones dinámicas que verifican en tiempo real los datos ingresados por el usuario.

Requisitos

Node.js LTS (18+ o 20+)

npm (incluido con Node)

Instalación

Clona el repositorio e instala las dependencias:

git clone https://github.com/<tu-usuario>/<tu-repo>.git
cd <tu-repo>
npm install

Ejecución en desarrollo
npm start


Se abrirá en http://localhost:3000


Tecnologías utilizadas

React (Create React App)

Bootstrap 5 para estilos responsivos

CSS personalizado (gradientes, blobs difuminados, efecto glass)

Validaciones implementadas

Nombre: requerido, mínimo 2 caracteres, solo letras y espacios (incluye tildes y ñ).

Correo: requerido, debe tener formato válido (usuario@dominio.com).

Contraseña: requerida, mínimo 8 caracteres, con opción de mostrar/ocultar.

Mensajes de error dinámicos bajo cada campo.

Botón deshabilitado hasta que todos los campos sean válidos.

Diseño y estilo

Estilo moderno y juvenil difuminados en tonos violeta y cian .

Tarjeta con efecto glassmorphism.

Responsive: se adapta a móviles, tablets y pantallas grandes.

Botones con gradientes y efectos hover.

Estructura principal
src/
  App.js
  index.js
  index.css
  components/
    RegistrationForm.jsx


Autora

© 2025 SINDY PARRA. Todos los derechos reservados.