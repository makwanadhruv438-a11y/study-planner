const form = document.getElementById("task-form");
const subjectInput = document.getElementById("subject");
const topicInput = document.getElementById("topic");
const minutesInput = document.getElementById("minutes");
const taskList = document.getElementById("task-list");
const summary = document.getElementById("summary");

let tasks = JSON.parse(localStorage.getItem("study-planner-tasks") || "[]");

function saveTasks() {
  localStorage.setItem("study-planner-tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const item = document.createElement("li");
    if (task.done) item.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", function () {
      tasks[index].done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.subject + " - " + task.topic;

    const time = document.createElement("span");
    time.className = "task-time";
    time.textContent = task.minutes + " min";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    item.appendChild(checkbox);
    item.appendChild(text);
    item.appendChild(time);
    item.appendChild(deleteBtn);
    taskList.appendChild(item);
  });

  if (tasks.length === 0) {
    summary.textContent = "No tasks yet. Add your first study task above.";
    return;
  }

  const doneCount = tasks.filter(function (task) { return task.done; }).length;
  const totalMinutes = tasks.reduce(function (sum, task) { return sum + task.minutes; }, 0);
  summary.textContent = doneCount + " of " + tasks.length + " tasks done. Total study time: " + totalMinutes + " minutes.";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const subject = subjectInput.value.trim();
  const topic = topicInput.value.trim();
  const minutes = Number(minutesInput.value);

  if (!subject || !topic || minutes <= 0) return;

  tasks.push({ subject: subject, topic: topic, minutes: minutes, done: false });
  saveTasks();
  renderTasks();

  subjectInput.value = "";
  topicInput.value = "";
  minutesInput.value = 30;
  subjectInput.focus();
});

renderTasks();
