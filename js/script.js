// Ambil elemen DOM
const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("todo-date");
const listEl = document.getElementById("todo-list");
const emptyMsg = document.getElementById("empty-msg");
const filterSelect = document.getElementById("filter-select");
const searchInput = document.getElementById("search-input");

// Ambil data dari localStorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Event listener
form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo();
});

filterSelect.addEventListener("change", renderTodos);
searchInput.addEventListener("input", renderTodos);

// Tambah todo
function addTodo() {
  const text = todoInput.value.trim();
  const date = dateInput.value;

  if (!text || !date) {
    alert("Isi dulu todo dan tanggal!");
    return;
  }

  const newTodo = {
    id: Date.now(),
    text,
    date
  };

  todos.push(newTodo);
  saveTodos();

  todoInput.value = "";
  dateInput.value = "";
  renderTodos();
}

// Hapus todo
function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  renderTodos();
}

// Simpan ke localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Render daftar todo
function renderTodos() {
  listEl.innerHTML = "";

  let filtered = [...todos];
  const filter = filterSelect.value;
  const search = searchInput.value.toLowerCase();
  const today = new Date().toISOString().split("T")[0];

  // Filter + Search
  filtered = filtered.filter((t) => {
    if (search && !t.text.toLowerCase().includes(search)) return false;
    if (filter === "today" && t.date !== today) return false;
    if (filter === "upcoming" && t.date <= today) return false;
    if (filter === "overdue" && t.date >= today) return false;
    return true;
  });

  // Pesan kalau kosong
  if (filtered.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  // Tampilkan list
  filtered.forEach((t) => {
    const li = document.createElement("li");
    li.className =
      "flex justify-between items-center border rounded p-3 bg-gray-50";

    li.innerHTML = `
      <div>
        <div class="font-semibold">${t.text}</div>
        <div class="text-sm text-gray-500">${t.date}</div>
      </div>
      <button class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
        Hapus
      </button>
    `;

    li.querySelector("button").addEventListener("click", () => deleteTodo(t.id));
    listEl.appendChild(li);
  });
}

// Render pertama kali
renderTodos();
