const input = document.getElementById("task");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTask(task) {
    const li = document.createElement("li");
    li.textContent = task.name;

    if (task.done) {
        li.classList.add("done");
    }

    li.onclick = function () {
        task.done = !task.done;
        li.classList.toggle("done");
        save();
    };

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.style.marginLeft = "10px";
    del.onclick = function (event) {
        event.stopPropagation();
        tasks.splice(tasks.indexOf(task), 1);
        li.remove();
        save();
    };

    li.appendChild(del);
    list.appendChild(li);
}

addBtn.onclick = function () {
    if (input.value === "") {
        return;
    }
    const task = { name: input.value, done: false };
    tasks.push(task);
    save();
    showTask(task);
    input.value = "";
};

tasks.forEach(showTask);