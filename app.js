//selectors
const todoInput = document.querySelector(".todo-input");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list");

//event listeners
todoButton.addEventListener("click", addTodo);

//functions
function addTodo(event) {
  //prevent form from submiting
  event.preventDefault();
  // Todo div
  const todoDiv = document.createElement("div");
  todoDiv.classList.add("todo");
  //Todo li
  const newTodo = document.createElement("li");
  newTodo.innerText = "hello";
  newTodo.classList.add("todo-item");
  todoDiv.appendChild(newTodo);

  //Checkmark button
  const checkButton = document.createElement("button");
  checkButton.classList.add("check-button");
  checkButton.innerHTML = '<i class="fas fa-check"></i>';
  checkButton.addEventListener("click", checkTodo);
  todoDiv.appendChild(checkButton);

  //Delete button
  const deleteButton = document.createElement("button");
  deleteButton.classList.add("delete-button");
  deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
  deleteButton.addEventListener("click", deleteTodo);
  todoDiv.appendChild(deleteButton);

  //Append to todolist

  todoList.appendChild(todoDiv);
}

function deleteTodo() {
  console.log("delete");
}

function checkTodo() {
  console.log("check");
}
