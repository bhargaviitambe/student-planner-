function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.innerText = taskText;

    li.onclick = function() {
        li.classList.toggle("completed");
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.style.marginLeft = "10px";

    deleteBtn.onclick = function() {
        li.remove();
        updateCount();
    };

    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
    updateCount();
}

function updateCount() {
    let total = document.querySelectorAll("#taskList li").length;
    document.getElementById("taskCount").innerText = total;
}