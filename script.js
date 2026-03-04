function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if (taskInput.value.trim() === "") {
        showError("Task cannot be empty!! Referesh page to add a task.");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `<span>${taskInput.value}</span>
    <button class= 'edit' onclick= 'editTask(this)' >Edit</button>
    <button class= 'delete' onclick= 'removeTask(this)' >Delete</button>`;
    taskList.appendChild(li);
    taskInput.value = "";
    clearError();
}
function removeTask(button){
    let li = button.parentElement;
    li.remove();
}

function editTask(button){
    let li = button.parentElement;
    let span = li.querySelector("span");
    let newTask = prompt("Edit your task:", span.textContent);
    if (newTask !== null && newTask.trim() !== ""){
        span.textContent = newTask; 

    }
}

function showError(message){
    let errorDiv = document.getElementById("error-message");
    if (!errorDiv){
        errorDiv = document.createElement("div");
        errorDiv.id = "error-message";
        errorDiv.style.color = "red";
        errorDiv.style.marginTop = "10px";
        errorDiv.style.fontFamily = "Brush Script MT, Brush Script Std, cursive";
        errorDiv.style.textAlign = "center";
        errorDiv.style.fontSize = "20px";
        document.querySelector(".container").appendChild(errorDiv);
    }
    errorDiv.textContent = message;
}

function clearError(){
    let errorDiv = document.getElementById("error-message");
    if (errorDIv){
        errorDiv.remove();
    }
}