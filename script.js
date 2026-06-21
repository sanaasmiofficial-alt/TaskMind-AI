const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function getPriority(task){

    task = task.toLowerCase();

    if(
        task.includes("exam") ||
        task.includes("assignment") ||
        task.includes("project") ||
        task.includes("submit")
    ){
        return "High";
    }

    if(
        task.includes("study") ||
        task.includes("meeting")
    ){
        return "Medium";
    }

    return "Low";
}

function getCategory(task){

    task = task.toLowerCase();

    if(
        task.includes("exam") ||
        task.includes("study") ||
        task.includes("assignment")
    ){
        return "Study";
    }

    if(
        task.includes("gym") ||
        task.includes("exercise")
    ){
        return "Health";
    }

    if(
        task.includes("project")
    ){
        return "Work";
    }

    return "Personal";
}

function addTask(){

    const text = taskInput.value.trim();

    if(text === "") return;

    const task = {
        text:text,
        priority:getPriority(text),
        category:getCategory(text),
        completed:false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value="";
}

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    renderTasks();
}

function renderTasks(){

    taskList.innerHTML="";

    let completedCount=0;

    tasks.forEach((task,index)=>{

        if(task.completed){
            completedCount++;
        }

        const li=document.createElement("li");

        li.innerHTML=`
            <div class="task-header">

                <h3 class="${task.completed ? 'completed' : ''}">
                    ${task.text}
                </h3>

                <span class="priority ${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>

            </div>

            <p class="category">
                Category: ${task.category}
            </p>

            <div class="task-buttons">

                <button onclick="toggleTask(${index})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button onclick="deleteTask(${index})">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    document.getElementById("total").textContent =
    tasks.length;

    document.getElementById("completed").textContent =
    completedCount;
    const progress =
tasks.length === 0
? 0
: Math.round((completedCount / tasks.length) * 100);

document.getElementById("progress").textContent =
progress + "%";
}

renderTasks();
