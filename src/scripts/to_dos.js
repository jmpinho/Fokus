const form = document.querySelector(".task-form");

const todosList = document.querySelector(".task-list");

const buttonClearCompleted = document.querySelector("#btn-clear-completed");
const buttonClearAll = document.querySelector("#btn-clear-all");
const menu = document.querySelector(".task-menu");

buttonClearCompleted.addEventListener("click", () => {
  menu.open = false;
  todos = todos.filter((t) => !t.completed);
  todosList.innerHTML = "";
  renderAll();
});

buttonClearAll.addEventListener("click", () => {
  menu.open = false;
  todos = [];
  todosList.innerHTML = "";
});

let todos = [
  {
    id: 1,
    description: "Estudar JavaScript",
    completed: true,
  },
  {
    id: 2,
    description: "Estudar LLM",
    completed: false,
  },
  {
    id: 3,
    description: "Estudar Claude",
    completed: false,
  },
];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  const todo = {
    id: Date.now(),
    description: formData.get("task"),
    completed: false,
  };

  const li = renderTodoListItem(todo);

  todosList.appendChild(li);

  todos.push(todo);

  form.reset();

  console.log(todos);
});

function renderTodoListItem(todo) {
  const listItem = document.createElement("li");

  listItem.classList.add("task-list__item");

  if (todo.completed) {
    listItem.classList.add("task-list__item--completed");
  }

  const statusButton = document.createElement("button");
  statusButton.type = "button";
  statusButton.classList.add("task-list__status");

  statusButton.setAttribute("aria-pressed", todo.completed);

  if (todo.completed) {
    statusButton.setAttribute("aria-label", "Marcar tarefa como concluída");
  } else {
    statusButton.setAttribute("aria-label", "Marcar tarefa como pendente");
  }

  const statusIcon = document.createElement("img");
  statusIcon.src = todo.completed
    ? "/icons/check_circle.svg"
    : "/icons/check_circle_pending.svg";

  const paragraph = document.createElement("p");
  paragraph.classList.add("task-list__description");
  paragraph.textContent = todo.description;

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.classList.add("task-list__edit");
  editButton.setAttribute("aria-label", "Editar tarefa");

  const editIcon = document.createElement("span");
  editIcon.classList.add("icon", "icon--edit", "icon--lg");
  editIcon.setAttribute("aria-hidden", "true");

  statusButton.appendChild(statusIcon);
  editButton.appendChild(editIcon);
  listItem.appendChild(paragraph);
  listItem.appendChild(editButton);
  listItem.appendChild(statusButton);

  return listItem;
}

function renderAll() {
  todos.forEach((todo) => {
    const element = renderTodoListItem(todo);

    todosList.appendChild(element);
  });
}

renderAll();
