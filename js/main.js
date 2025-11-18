var myInput = document.getElementById("my-input");
var myTable = document.getElementById("my-table");
var addBtn = document.getElementById("add-btn");
var updateBtn = document.getElementById("update-btn");
var globalIndex;

if (localStorage.getItem("tasks") != null) {
  allTasks = JSON.parse(localStorage.getItem("tasks"));
  displayTasks();
} else {
  allTasks = [];
}
function addTask() {
  var task = myInput.value;
  allTasks.push(task);
  console.log(allTasks);
  localStorage.setItem("tasks", JSON.stringify(allTasks));
  clearInput();
  displayTasks();
}
function clearInput() {
  myInput.value = "";
}
function displayTasks() {
  let box = "";

  for (let i = 0; i < allTasks.length; i++) {
    box += `
      <li class="list-group-item">
        <span class="task-text">${allTasks[i]}</span>

        <div class="task-btns">
          <i class="fa-solid fa-pen-to-square edit-icon text-primary-emphasis" onclick="setUpUpdate(${i})"></i>
          <i class="fa-solid fa-trash delete-icon" onclick="deleteTask(${i})"></i>
        </div>
      </li>
    `;
  }

  myTable.innerHTML = box;
}

function deleteTask(index) {
  allTasks.splice(index, 1);
  displayTasks();
  localStorage.setItem("tasks", JSON.stringify(allTasks));
}

function setUpUpdate(index) {
  globalIndex = index;
  myInput.value = allTasks[index];
  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
}

function editTask() {
  allTasks.splice(globalIndex, 1, myInput.value);
  localStorage.setItem("tasks", JSON.stringify(allTasks));
  displayTasks();
  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  clearInput();
}
