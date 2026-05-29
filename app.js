var taskInput    = document.getElementById("taskInput");
var addBtn       = document.getElementById("addBtn");
var taskList     = document.getElementById("taskList");
var taskCount    = document.getElementById("taskCount");
var clearDoneBtn = document.getElementById("clearDoneBtn");
var filterBtns   = document.querySelectorAll(".filter-btn");

var tasks = [];
var currentFilter = "all";
var nextId = 1;

function loadFromStorage() {
  var saved = localStorage.getItem("myTasks");

  if (saved !== null) {
    tasks = JSON.parse(saved);

    if (tasks.length > 0) {
      nextId = tasks[tasks.length - 1].id + 1;
    }
  }
}

function saveToStorage() {
  localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function addTask() {
  var text = taskInput.value.trim();

  if (text === "") {
    taskInput.focus();
    return;
  }

  var newTask = {
    id: nextId,
    text: text,
    done: false
  };

  nextId++;
  tasks.push(newTask);

  taskInput.value = "";
  taskInput.focus();

  saveToStorage();
  renderTasks();
}

function toggleTask(id) {
  var task = tasks.find(function(task) {
    return task.id === id;
  });

  if (task) {
    task.done = !task.done;
  }

  saveToStorage();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(function(task) {
    return task.id !== id;
  });

  saveToStorage();
  renderTasks();
}

function clearDone() {
  tasks = tasks.filter(function(task) {
    return task.done === false;
  });

  saveToStorage();
  renderTasks();
}

function setFilter(filter) {
  currentFilter = filter;

  filterBtns.forEach(function(btn) {
    if (btn.dataset.filter === filter) {
      btn.classList.add("active-filter");
    } else {
      btn.classList.remove("active-filter");
    }
  });

  renderTasks();
}

function renderTasks() {
  var visibleTasks;

  if (currentFilter === "active") {
    visibleTasks = tasks.filter(function(task) {
      return task.done === false;
    });
  } else if (currentFilter === "done") {
    visibleTasks = tasks.filter(function(task) {
      return task.done === true;
    });
  } else {
    visibleTasks = tasks;
  }

  taskList.innerHTML = "";

  if (visibleTasks.length === 0) {
    taskList.innerHTML = '<p class="empty-message">No tasks here! 🎉</p>';
  }

  visibleTasks.forEach(function(task) {
    var li = document.createElement("li");
    li.className = "task-item";

    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.addEventListener("change", function() {
      toggleTask(task.id);
    });

    var span = document.createElement("span");
    span.className = task.done ? "task-text done-text" : "task-text";
    span.textContent = task.text;

    var deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "×";
    deleteBtn.title = "Delete this task";

    deleteBtn.addEventListener("click", function() {
      deleteTask(task.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });

  var activeCount = tasks.filter(function(task) {
    return task.done === false;
  }).length;

  taskCount.textContent = activeCount + (activeCount === 1 ? " task left" : " tasks left");
}

addBtn.addEventListener("click", function() {
  addTask();
});

taskInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

clearDoneBtn.addEventListener("click", function() {
  clearDone();
});

filterBtns.forEach(function(btn) {
  btn.addEventListener("click", function() {
    setFilter(btn.dataset.filter);
  });
});

loadFromStorage();
renderTasks();