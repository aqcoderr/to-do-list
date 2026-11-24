
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const countText = document.querySelector("#count");
const completedCount = document.querySelector("#completedcount");
const clearAll = document.querySelector("#deleteAllBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}




function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function(task, index) {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    const taskText = document.createElement("span");
    taskText.textContent = task.text;
    taskText.classList.add("taskText");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = task.completed ? "Undone" : "Done";
    doneBtn.classList.add("doneBtn");

    doneBtn.addEventListener("click", function() {
      task.completed = !task.completed;

      saveTasks();
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("deleteBtn");

    deleteBtn.addEventListener("click", function() {
      tasks.splice(index, 1);

      saveTasks();
      renderTasks();
    });

    li.append(taskText, doneBtn, deleteBtn);
    taskList.append(li);
  });

  countText.textContent = "Lists: " + tasks.length;

  completedCount.textContent =
    "Completed lists: " + tasks.filter(task => task.completed).length;
}






// Enter task qo'shish
taskInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addBtn.click();
  }
});







addBtn.addEventListener("click", function() {
  const taskValue = taskInput.value.trim();

  if (taskValue === "") {
    alert("Please, enter text first!");
    return;
  }

  const isDuplicate = tasks.some(function(task) {
    return task.text.toLowerCase() === taskValue.toLowerCase();
  });

  if (isDuplicate) {
    alert("This task already exists!");
    return;
  }

  const newTask = {
    text: taskValue,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();

  taskInput.value = "";
});



clearAll.addEventListener("click", function() {
  tasks = [];

  saveTasks();
  renderTasks();
});

renderTasks();

