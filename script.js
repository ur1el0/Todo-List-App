const taskForm = document.querySelector(".task-form");  
const taskInput = document.getElementById("task-input");

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const taskValue = taskInput.value;  
    addTask(taskValue); 
});

function addTask(taskValue) 
{
    if (taskValue === "") 
    {
        alert("Please enter a task");
        return;
    } 
    else 
    {
        const list = document.createElement("li");
        list.textContent = taskValue;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            list.remove();
        });

        editBtn.addEventListener("click", () => {
            const newTask = prompt("Edit task:", list.firstChild.textContent);
            if (newTask !== null && newTask.trim() !== "") 
            {
                list.firstChild.textContent = newTask;
            }
        });

        list.appendChild(editBtn);
        list.appendChild(deleteBtn);

        const taskList = document.getElementById("task-list");
        taskList.appendChild(list);

        taskInput.value = "";
        taskList.style.display = "none";
    }
}

function displayTask() {
    const taskList = document.getElementById("task-list");
    taskList.style.display = "block";
}

