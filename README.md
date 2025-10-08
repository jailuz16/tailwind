# 🧩 Proyecto CRUD con TailwindCSS y API REST

Este proyecto implementa un **CRUD (Crear, Leer, Actualizar, Eliminar)** completamente funcional utilizando la API pública:

https://todoapitest.juansegaliz.com/Todos


El objetivo fue construir una aplicación web moderna y responsiva **sin Bootstrap**, usando únicamente **TailwindCSS** para los estilos y clases utilitarias.

---

## 🚀 Tecnologías Utilizadas

| Recurso | Descripción |
|----------|--------------|
| **HTML5** | Estructura base del proyecto |
| **JavaScript (ES6+)** | Lógica del CRUD, llamadas a la API y manipulación del DOM |
| **TailwindCSS (CDN)** | Framework CSS utilitario para diseño responsivo y moderno |
| **Fetch API** | Para comunicación con la API REST |
| **API Externa** | `https://todoapitest.juansegaliz.com/Todos` |

---

## 📁 Estructura del Proyecto

📁 proyecto-tailwind-crud/
┣ 📄 index.html # Estructura principal
┣ 📄 app.js # Lógica CRUD (fetch, render, editar, eliminar)
┗ 📄 styles.css # Personalizaciones ligeras a Tailwind


---

## ⚙️ Funcionalidades Principales

- ✅ **Listar Todos**: Consume la API y muestra todas las tareas disponibles.
- ✅ **Crear Todo**: Envía un `POST` con `title`, `description`, `isCompleted`.
- ✅ **Editar Todo**: Permite modificar un elemento existente mediante `PUT`.
- ✅ **Eliminar Todo**: Envía un `DELETE` al recurso seleccionado.
- ✅ **Alternar Estado**: Botón que cambia entre **Pendiente / Completado**.
- ✅ **Limpieza de Formulario**: Restablece el formulario a su estado inicial.
- ✅ **Mensajes de Estado**: Feedback al usuario sobre cada operación.
- ✅ **Diseño 100% TailwindCSS**: No se usa Bootstrap ni estilos externos.

---

## 🧱 Estructura HTML

El archivo `index.html` define:

- Un **header** con el título del proyecto y botón para refrescar.
- Un **formulario** para crear o editar tareas:
  - Campo de **Título**
  - Campo de **Descripción**
  - Botón para alternar el estado (Pendiente / Completado)
  - Botones de **Guardar** y **Limpiar**
- Una sección **Lista de Todos** con los elementos renderizados dinámicamente.
- Un **footer** mostrando la URL de la API usada.

> Se incluyó Tailwind vía CDN:  
> ```html
> <script src="https://cdn.tailwindcss.com"></script>
> ```

---

## 🧠 Lógica en JavaScript

Todo el comportamiento se maneja desde `app.js` con la siguiente lógica:

### 🔹 1. Configuración Inicial

```js
const BASE = "https://todoapitest.juansegaliz.com/Todos";

Se define la URL base para realizar todas las operaciones CRUD.

🔹 2. Funciones CRUD

fetchTodos() → GET para obtener todas las tareas.

createTodo(payload) → POST para crear una nueva tarea.

updateTodo(id, payload) → PUT para editar una tarea existente.

deleteTodo(id) → DELETE para eliminar una tarea.

Cada función maneja errores (try/catch) y actualiza la interfaz tras la respuesta.

🔹 3. Renderizado de Elementos

La función renderTodos(items):

Limpia el contenedor.

Crea un div por cada tarea.

Muestra título, descripción, estado (✅ Completado / ⏳ Pendiente).

Incluye botones para Editar y Eliminar.

🔹 4. Edición y Formulario

El botón Editar carga los datos en el formulario.

El botón Limpiar reinicia el formulario con resetForm().

El botón Pendiente/Completado alterna el valor booleano isCompleted.

🎨 Estilos CSS (Tailwind + Custom)

Archivo styles.css:

body {
  scroll-behavior: smooth;
}
#todos-container > div {
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}
#todos-container > div:hover {
  transform: scale(1.01);
}

✨ Todo el diseño (colores, espaciado, tipografía, sombras) proviene de TailwindCSS, sin Bootstrap.

🧩 Errores y Soluciones Durante el Desarrollo
⚠️ 1. Error al eliminar:

Failed to execute 'json' on 'Response': Unexpected end of JSON input

Causa:
Algunas respuestas DELETE devolvían 204 No Content, y al intentar hacer res.json() se producía error.

Solución:
Verificar res.status === 204 y no ejecutar res.json() en esos casos:

if (res.status === 204) return;


⚠️ 2. Problemas al editar

No se actualizaba correctamente el isCompleted

Causa:
El estado del toggle no se estaba almacenando correctamente.

Solución:
Se creó una variable currentCompleted que almacena el estado y se alterna con el botón Pendiente/Completado.

⚠️ 3. Problemas con Bootstrap (confusión inicial)

Se mencionó Bootstrap en la documentación anterior.

Solución:
Se eliminó completamente Bootstrap.
Todo el diseño se implementó solo con TailwindCSS.

⚠️ 4. Mensajes de Feedback

No mostraban confirmaciones claras al usuario.

Solución:
Se añadieron textos dinámicos para mostrar:

“✅ Creado correctamente”

“✅ Actualizado correctamente”

“✅ Eliminado correctamente”

“El título es obligatorio”

“Cargando...”

“No hay tareas.”

🧩 Mejoras Opcionales Futuras

🔍 Filtros por estado (Pendiente / Completado)

🔢 Paginación o búsqueda

🕒 Mostrar fechas (createdAt, updatedAt)

🧠 Almacenamiento local si la API falla

🧠 Conclusión

Este proyecto permitió comprender y aplicar:

📡 Llamadas a API REST con fetch

⚙️ Manejo de errores y estados de carga

🎨 Diseño modular y responsivo con TailwindCSS

🧱 Separación clara entre estructura, lógica y estilo

💡 Debugging y solución de errores reales (204 No Content, toggles, validaciones)

👨‍💻 Autor

Desarrollado por: Equipo de desarrollo
Lenguaje: JavaScript
Framework CSS: TailwindCSS
Fecha: Octubre 2025


---

¿Deseas que te genere este archivo directamente en formato **descargable (`README.md`)** para que solo lo bajes y lo pongas en tu carpeta del proyecto?
