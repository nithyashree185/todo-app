let tasks=[];
function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}
function loadTasks(){
    let storedTasks=localStorage.getItem("tasks");
    if(storedTasks){
        tasks=JSON.parse(storedTasks);
    }
}

function createTask(text,done=false){
    let li=document.createElement("li");
    let checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.checked=done;

    let span=document.createElement("span");
    span.innerText=text;

    if(done){
        span.classList.add("done");
    }

    checkbox.addEventListener("change", function() {
        span.classList.toggle("done");
        tasks = tasks.map(t =>
            t.text === text ? { text: t.text, done: checkbox.checked } : t
        );
        saveTasks();
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "❌";
    deleteBtn.addEventListener("click", function () {
        taskList.removeChild(li);
        tasks = tasks.filter(t => t.text !== text);
        saveTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

let inputBox=document.querySelector("input");
let addBtn=document.querySelector("button");
let taskList=document.querySelector(".task-list");
addBtn.addEventListener("click", function () {
    let taskText = inputBox.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(taskText);
    tasks.push({ text: taskText, done: false });
    saveTasks();

    inputBox.value = "";
});

    inputBox.addEventListener("keydown",function(event){
        if(event.key === "Enter"){
            addBtn.click();
        }
    });
loadTasks();
tasks.forEach(task => {
    createTask(task.text,task.done);
});