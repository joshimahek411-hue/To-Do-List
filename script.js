const input = document.getElementById("task");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.onclick = function () {
        if (input.value === "") {
        return;
    }
        const li = document.createElement("li");
    li.textContent = input.value;
    list.appendChild(li);
        const del = document.createElement("button");
    del.textContent = "Delete";
    del.style.marginLeft = "10px";
    del.onclick = function () {
        li.remove();
    };
    li.appendChild(del);
        li.onclick = function () {
        li.classList.toggle("done");
    };
    input.value = "";
};