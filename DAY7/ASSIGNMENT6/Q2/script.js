const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const error = document.getElementById("error");

// Count the tasks currently on the page
function updateStats() {
  document.getElementById("total").textContent = list.children.length;
  document.getElementById("completed").textContent =
    list.querySelectorAll("li.completed").length;
}

// Build one task item: checkbox, text and delete button
function addTask(text) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", "Mark as completed: " + text);
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    updateStats();
  });

  const span = document.createElement("span");
  span.textContent = text; // textContent stops typed HTML from running

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "🗑️";
  deleteBtn.setAttribute("aria-label", "Delete task: " + text);
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateStats();
  });

  li.append(checkbox, span, deleteBtn);
  list.appendChild(li);
  updateStats();
}

// Submitting the form covers both the button and the Enter key
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (text === "") {
    error.textContent = "Please enter a task.";
    input.focus();
    return;
  }

  error.textContent = "";
  addTask(text);
  input.value = "";
  input.focus();
});

input.addEventListener("input", () => (error.textContent = ""));