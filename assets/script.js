const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const emptyState = document.querySelector("#empty-state");
const themeToggle = document.querySelector("#theme-toggle");

const tasks = [];
let nextTaskId = 1;

function renderTasks() {
  taskList.replaceChildren();

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";
    item.dataset.taskId = task.id;

    const completionToggle = document.createElement("input");
    completionToggle.className = "task-toggle";
    completionToggle.type = "checkbox";
    completionToggle.checked = task.completed;
    completionToggle.setAttribute("aria-label", `Concluir tarefa: ${task.text}`);

    const text = document.createElement("span");
    text.className = task.completed ? "task-text is-completed" : "task-text";
    text.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.className = "button button-small button-edit";
    editButton.type = "button";
    editButton.dataset.action = "edit";
    editButton.textContent = "Editar";
    editButton.setAttribute("aria-label", `Editar tarefa: ${task.text}`);

    const deleteButton = document.createElement("button");
    deleteButton.className = "button button-small button-delete";
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Excluir";
    deleteButton.setAttribute("aria-label", `Excluir tarefa: ${task.text}`);

    actions.append(editButton, deleteButton);
    item.append(completionToggle, text, actions);
    taskList.append(item);
  });

  const taskLabel = tasks.length === 1 ? "tarefa" : "tarefas";
  taskCount.textContent = `${tasks.length} ${taskLabel}`;
  emptyState.hidden = tasks.length > 0;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();
  if (!text) {
    taskInput.setCustomValidity("Digite uma tarefa antes de adicionar.");
    taskInput.reportValidity();
    return;
  }

  taskInput.setCustomValidity("");
  tasks.push({
    id: nextTaskId,
    text,
    completed: false,
  });
  nextTaskId += 1;

  taskForm.reset();
  taskInput.focus();
  renderTasks();
});

taskInput.addEventListener("input", () => {
  taskInput.setCustomValidity("");
});

taskList.addEventListener("change", (event) => {
  if (!event.target.matches(".task-toggle")) {
    return;
  }

  const item = event.target.closest(".task-item");
  const task = tasks.find((currentTask) => currentTask.id === Number(item.dataset.taskId));

  if (task) {
    task.completed = event.target.checked;
    renderTasks();
  }
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const item = button.closest(".task-item");
  const taskId = Number(item.dataset.taskId);
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  const task = tasks[taskIndex];

  if (button.dataset.action === "delete") {
    if (window.confirm(`Tem certeza que deseja excluir a tarefa "${task.text}"?`)) {
      tasks.splice(taskIndex, 1);
      renderTasks();
    }
    return;
  }

  if (button.dataset.action === "edit") {
    const updatedText = window.prompt("Edite o texto da tarefa:", task.text);
    if (updatedText === null) {
      return;
    }

    const trimmedText = updatedText.trim();
    if (!trimmedText) {
      window.alert("O texto da tarefa não pode ficar vazio.");
      return;
    }

    if (
      trimmedText !== task.text &&
      window.confirm(`Deseja alterar o texto da tarefa para "${trimmedText}"?`)
    ) {
      task.text = trimmedText;
      renderTasks();
    }
  }
});

themeToggle.addEventListener("click", () => {
  const isDarkMode = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = isDarkMode ? "dark" : "light";
  themeToggle.textContent = isDarkMode ? "Modo claro" : "Modo escuro";
  themeToggle.setAttribute("aria-pressed", String(isDarkMode));
});

renderTasks();
