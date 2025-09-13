//Todo app

var newTask = document.getElementById("newTask");
var ul = document.getElementById("task");

function addTask() {
    var value = newTask.value.trim();
    if (value === "") {
        newTask.value = "";
        newTask.placeholder = "⚠️ Please enter a task!";
        newTask.focus();
        return;
    }

    // add task
    var li = document.createElement("li");
    li.className = "task-item";
    var text = document.createTextNode(value + " ");
    li.appendChild(text);

    // delete button
    var deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    var deleteBtnText = document.createTextNode("🗑");
    deleteButton.appendChild(deleteBtnText);
    deleteButton.setAttribute("onclick", "deleteTask(this)");
    li.appendChild(deleteButton);

    ul.appendChild(li);

    // reset input
    newTask.value = "";
    newTask.placeholder = "Add Task";
}

function deleteTask(btn) {
    btn.parentNode.parentNode.removeChild(btn.parentNode);
}

function deleteAll() {
    ul.innerHTML = "";
}