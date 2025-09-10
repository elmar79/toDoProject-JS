let tasks = JSON.parse(localStorage.getItem("tasks")) || []

const addTask = document.getElementById("addTask")
const clear = document.getElementById("clear")
const taskList = document.getElementById("taskContent")
const xBtn = document.querySelectorAll(".xBtn")
const taskInput = document.getElementById("taskInput")
const submitTask = document.getElementById("submitTask")
const modalWindow = document.querySelector('.modal-window');
const overlay = document.querySelector('.overlay');
const deleteModal =document.getElementById("delete-modal")
const confirmDelete = document.getElementById("confirmDelete");
const cancelDelete = document.getElementById("cancelDelete");
const clearModal = document.querySelector(".clearModal")
const clearStorageBtn = document.getElementById("clearBtn")
const rejectBtn = document.getElementById("reject")

let editIndex = -1;
let deleteIndex = -1

function renderTasks() {
    taskList.innerHTML = ""
    tasks.forEach((task) => {
        taskList.innerHTML += `
        <div class="cardContainer">
            <div class="cardContent">
                <input type="checkbox" class="taskCheckbox" ${task.completed ? "checked" : ""}>
                <div class="taskInfo">
                    <h2 style="text-decoration: ${task.completed ? 'line-through' : 'none'}">${task.taskName}</h2>
                    <p>${task.completed ? `Yerinə yetirilmə tarixi: ${task.completedDate}` : `Yaradılma tarixi: ${task.date}`}</p>
                </div>
                <div class="btnContainer">
                    ${
                        task.completed
                        ? `<button class="sameBtns deleteBtn">Sil</button>`
                        : `<button class="sameBtns editBtn">Redaktə et</button>
                           <button class="sameBtns deleteBtn">Sil</button>`
                    }
                </div>
            </div>
        </div>
        `
    })

    if(tasks.length > 0) {
        clear.classList.remove("hidden")
    } else {
        clear.classList.add("hidden")
    }

}

renderTasks()

addTask.addEventListener('click', function() {
    modalWindow.classList.remove("hidden")
    overlay.classList.remove("hidden")
})

function closeModal() {
    modalWindow.classList.add("hidden")
    deleteModal.classList.add("hidden")
    overlay.classList.add("hidden")
    clearModal.classList.add("hidden")
    taskInput.value = ""
    editIndex = -1
}

xBtn.forEach(btn => btn.addEventListener('click', function() {
    closeModal()
}));

overlay.addEventListener('click', closeModal)

document.addEventListener('keydown', function(event) {
    if(event.key === "Escape") {
        closeModal()
    }
})

submitTask.addEventListener('click', function() {
    if (taskInput.value.trim() === "") {
        alert("Zəhmət olmasa tapşırıq daxil edin.")
        return
    } else {
        submitTask.disabled = false
    }

    const now = new Date();
    const dateStr = now.toLocaleString('az-AZ', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    if (editIndex === -1) {
        tasks.push({ taskName: taskInput.value, date: dateStr, completed: false })
    } else {
        tasks[editIndex].taskName = taskInput.value
    }

    localStorage.setItem("tasks", JSON.stringify(tasks))
    renderTasks()
    closeModal()
    taskInput.value = ""
    editIndex = -1
})

taskList.addEventListener('click', function(event) {
    const card = event.target.closest('.cardContainer');
    const index = Array.from(taskList.children).indexOf(card);

    if (event.target.classList.contains('deleteBtn')) {
        deleteIndex = index
        deleteModal.classList.remove("hidden")
        overlay.classList.remove("hidden")
    }

    if (event.target.classList.contains('editBtn')) {
        taskInput.value = tasks[index].taskName
        editIndex = index
        modalWindow.classList.remove("hidden")
        overlay.classList.remove("hidden")
    }
})

taskList.addEventListener('change', function(event) {
    if (event.target.classList.contains("taskCheckbox")) {
        const card = event.target.closest('.cardContainer'); 
        const index = Array.from(taskList.children).indexOf(card); 

        const isChecked = event.target.checked;
        tasks[index].completed = isChecked;

        if (isChecked) {
            tasks[index].completedDate = new Date().toLocaleString('az-AZ', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } else {
            delete tasks[index].completedDate;
        }

        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
    }
});


confirmDelete.addEventListener('click', function() {
    if (deleteIndex !== -1) {
        tasks.splice(deleteIndex, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
    }
    deleteModal.classList.add("hidden");
    overlay.classList.add("hidden");
    deleteIndex = -1;
})

cancelDelete.addEventListener('click', closeModal)

clear.addEventListener("click", function () {
    clearModal.classList.remove("hidden")
    overlay.classList.remove("hidden")
});


clearStorageBtn.addEventListener("click", function() {
    tasks = []
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks()
    closeModal()
})

rejectBtn.addEventListener('click', function() {
    closeModal()
})
