const showFormBtn = document.getElementById("showFormBtn");
const closeFormBtn = document.getElementById("closeFormBtn");
const taskForm = document.getElementById("taskForm");

const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const taskList = document.getElementById("taskList");

/* HIỆN FORM */

showFormBtn.addEventListener("click", () => {
    taskForm.classList.remove("d-none");
});

/* ĐÓNG FORM */

closeFormBtn.addEventListener("click", () => {
    taskForm.classList.add("d-none");
});

/* THÊM TASK */

addTaskBtn.addEventListener("click", () => {

    const taskName = taskInput.value.trim();

    if(taskName === ""){
        alert("Please enter task name");
        return;
    }

    const priority = prioritySelect.value;

    let colorClass = "";

    if(priority === "High"){
        colorClass = "text-danger";
    }

    if(priority === "Medium"){
        colorClass = "text-warning";
    }

    if(priority === "Low"){
        colorClass = "text-success";
    }

    const task = document.createElement("div");

    task.classList.add("task-item");

    task.innerHTML = `
    
        <div>
            <small class="text-secondary">Task</small>
            <h5>${taskName}</h5>
        </div>

        <div>
            <small class="text-secondary">Priority</small>
            <h6 class="${colorClass} fw-bold">${priority}</h6>
        </div>

        <span class="badge bg-light text-dark">
            To Do
        </span>

        <input
            type="checkbox"
            class="form-check-input doneCheck">

        <button class="icon-btn">
            <i class="bi bi-pencil-square"></i>
        </button>

        <button class="icon-btn delete-btn">
            <i class="bi bi-trash"></i>
        </button>

    `;

    taskList.appendChild(task);

    taskInput.value = "";

    taskForm.classList.add("d-none");
});

/* XÓA TASK */

taskList.addEventListener("click", (e) => {

    const deleteBtn = e.target.closest(".delete-btn");

    if(deleteBtn){

        deleteBtn.parentElement.remove();

    }

});

/* HOÀN THÀNH TASK */

taskList.addEventListener("change", (e) => {

    if(e.target.classList.contains("doneCheck")){

        const taskItem = e.target.parentElement;

        if(e.target.checked){

            taskItem.classList.add("completed");

        }
        else{

            taskItem.classList.remove("completed");

        }

    }

});