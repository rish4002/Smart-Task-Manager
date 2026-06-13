let tasks = [
    {
        id:1,
        title:"Exercise",
        completed:false,
        priority:"High"
    },
    {
        id:2,
        title:"Go Shopping",
        completed:true,
        priority:"Medium"
    },
    {
        id:3,
        title:"Meet Friends",
        completed:false,
        priority:"Low"
    }
];

let currentFilter = "all";
let chart;

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const searchInput = document.getElementById("searchInput");
const emptyMsg = document.getElementById("emptyMsg");
const prioritySelect =
document.getElementById("prioritySelect");

function addTask(){

    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        id:Date.now(),
        title:text,
        completed:false,
        priority:prioritySelect.value
    });

    taskInput.value = "";

    renderTasks();
}

function deleteTask(id){

    tasks =
    tasks.filter(
        task => task.id !== id
    );

    renderTasks();
}

function editTask(id){

    const task =
    tasks.find(
        task => task.id === id
    );

    const updated =
    prompt(
        "Edit Task",
        task.title
    );

    if(updated && updated.trim() !== ""){

        task.title =
        updated.trim();

        renderTasks();
    }
}

function toggleTask(id){

    tasks = tasks.map(task => {

        if(task.id === id){

            return{
                ...task,
                completed:
                !task.completed
            };
        }

        return task;
    });

    renderTasks();
}

function updateAnalytics(){

    const total =
    tasks.length;

    const completed =
    tasks.filter(
        task => task.completed
    ).length;

    const pending =
    total - completed;

    document.getElementById(
        "totalTasks"
    ).textContent = total;

    document.getElementById(
        "completedTasks"
    ).textContent = completed;

    document.getElementById(
        "pendingTasks"
    ).textContent = pending;

    if(chart){
        chart.destroy();
    }

    chart =
    new Chart(
        document.getElementById(
            "taskChart"
        ),
        {
            type:"pie",
            data:{
                labels:[
                    "Completed",
                    "Pending"
                ],
                datasets:[{
                    data:[
                        completed,
                        pending
                    ]
                }]
            }
        }
    );
}

function renderTasks(){

    let keyword =
    searchInput.value.toLowerCase();

    let filteredTasks =
    tasks.filter(task =>
        task.title
        .toLowerCase()
        .includes(keyword)
    );

    if(currentFilter === "completed"){
        filteredTasks =
        filteredTasks.filter(
            task => task.completed
        );
    }

    if(currentFilter === "pending"){
        filteredTasks =
        filteredTasks.filter(
            task => !task.completed
        );
    }

    taskList.innerHTML = "";

    emptyMsg.style.display =
    filteredTasks.length
    ? "none"
    : "block";

    filteredTasks.forEach(task => {

        const li =
        document.createElement("li");

        li.innerHTML = `
            <div class="task-left">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                >

                <div>

                    <span class="${
                        task.completed
                        ? "completed"
                        : ""
                    }">
                        ${task.title}
                    </span>

                    <small class="
                        priority
                        ${task.priority}
                    ">
                        ${task.priority}
                    </small>

                </div>

            </div>

            <div class="actions">

                <button
                    class="edit-btn"
                >
                    Edit
                </button>

                <button
                    class="delete-btn"
                >
                    Delete
                </button>

            </div>
        `;

        li.querySelector("input")
        .addEventListener(
            "change",
            () => toggleTask(task.id)
        );

        li.querySelector(".edit-btn")
        .addEventListener(
            "click",
            () => editTask(task.id)
        );

        li.querySelector(".delete-btn")
        .addEventListener(
            "click",
            () => deleteTask(task.id)
        );

        taskList.appendChild(li);
    });

    updateAnalytics();
}

searchInput.addEventListener(
    "input",
    renderTasks
);

document
.querySelectorAll(".filter-btn")
.forEach(btn => {

    btn.addEventListener(
        "click",
        () => {

            document
            .querySelectorAll(
                ".filter-btn"
            )
            .forEach(b =>
                b.classList.remove(
                    "active"
                )
            );

            btn.classList.add(
                "active"
            );

            currentFilter =
            btn.dataset.filter;

            renderTasks();
        }
    );
});

taskInput.addEventListener(
    "keypress",
    e => {

        if(e.key === "Enter"){
            addTask();
        }
    }
);

renderTasks();