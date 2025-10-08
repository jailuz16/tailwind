/* ===================== CONFIG ===================== */
const BASE = "https://todoapitest.juansegaliz.com/Todos";
document.getElementById("api-url").textContent = BASE;

/* Helpers */
const el = (id) => document.getElementById(id);
const todosContainer = el("todos-container");
const totalSpan = el("total");
const formMsg = el("form-msg");
const listMsg = el("list-msg");
let currentCompleted = false;

/* ===================== CRUD ===================== */
async function fetchTodos() {
  todosContainer.innerHTML = '<p class="text-gray-400">Cargando...</p>';
  listMsg.textContent = "";
  try {
    const res = await fetch(BASE);
    if (!res.ok) throw new Error("Error al obtener todos");
    const data = await res.json();
    const items = data.data || [];
    if (items.length === 0) {
      todosContainer.innerHTML = '<p class="text-gray-400">No hay tareas.</p>';
      totalSpan.textContent = "";
      return;
    }
    renderTodos(items);
  } catch (err) {
    todosContainer.innerHTML = `<p class="text-red-500">${err.message}</p>`;
  }
}

async function createTodo(payload) {
  formMsg.textContent = "Guardando...";
  try {
    const res = await fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Error al crear");
    await res.json();
    formMsg.textContent = "✅ Creado correctamente";
    await fetchTodos();
    resetForm();
  } catch (err) {
    formMsg.textContent = err.message;
  }
}

async function updateTodo(id, payload) {
  formMsg.textContent = "Actualizando...";
  try {
    const res = await fetch(`${BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Error al actualizar");
    await res.json();
    formMsg.textContent = "✅ Actualizado correctamente";
    await fetchTodos();
    resetForm();
  } catch (err) {
    formMsg.textContent = err.message;
  }
}

async function deleteTodo(id) {
  if (!confirm("¿Eliminar este todo?")) return;
  listMsg.textContent = "Eliminando...";
  try {
    const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
    if (res.status === 204) {
      listMsg.textContent = "✅ Eliminado correctamente";
      await fetchTodos();
      return;
    }
    const data = await res.json().catch(() => ({}));
    if (data.code === 200) {
      listMsg.textContent = "✅ Eliminado correctamente";
      await fetchTodos();
    } else {
      throw new Error(data.messages?.[0] || "Error al eliminar");
    }
  } catch (err) {
    listMsg.textContent = err.message;
  }
}

/* ===================== RENDER ===================== */
function renderTodos(items) {
  todosContainer.innerHTML = "";
  totalSpan.textContent = `${items.length} tareas`;

  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = "border border-gray-200 p-4 rounded-lg shadow-sm flex justify-between items-start hover:shadow transition";
    div.innerHTML = `
      <div>
        <h3 class="font-semibold text-lg text-gray-800">${escapeHtml(item.title || "Sin título")}</h3>
        <p class="text-gray-600 text-sm mb-2">${escapeHtml(item.description || "")}</p>
        <span class="px-2 py-1 rounded-full text-xs font-medium ${
          item.isCompleted ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
        }">${item.isCompleted ? "✅ Completado" : "⏳ Pendiente"}</span>
      </div>
      <div class="flex gap-2">
        <button class="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition" 
          onclick='editItem(${JSON.stringify(item).replace(/'/g, "\\'")})'>✏️ Editar</button>
        <button class="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition" 
          onclick="deleteTodo(${item.id})">🗑 Eliminar</button>
      </div>
    `;
    todosContainer.appendChild(div);
  });
}

/* ===================== FORM ===================== */
function editItem(item) {
  el("form-title").textContent = "Editar Todo";
  el("edit-id").value = item.id;
  el("title").value = item.title ?? "";
  el("desc").value = item.description ?? "";
  currentCompleted = !!item.isCompleted;
  el("toggle-completed").textContent = currentCompleted ? "Completado" : "Pendiente";
  formMsg.textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  el("form-title").textContent = "Crear Todo";
  el("edit-id").value = "";
  el("title").value = "";
  el("desc").value = "";
  currentCompleted = false;
  el("toggle-completed").textContent = "Pendiente";
  formMsg.textContent = "";
}

/* ===================== EVENTOS ===================== */
el("toggle-completed").addEventListener("click", () => {
  currentCompleted = !currentCompleted;
  el("toggle-completed").textContent = currentCompleted ? "Completado" : "Pendiente";
});

el("reset-btn").addEventListener("click", resetForm);
el("refresh").addEventListener("click", fetchTodos);

el("save-btn").addEventListener("click", async () => {
  const id = el("edit-id").value.trim();
  const title = el("title").value.trim();
  const desc = el("desc").value.trim();
  if (!title) {
    formMsg.textContent = "El título es obligatorio";
    return;
  }
  const payload = { title, description: desc, isCompleted: currentCompleted };
  if (id) await updateTodo(id, payload);
  else await createTodo(payload);
});

/* Utilidad */
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Inicializar */
fetchTodos();
