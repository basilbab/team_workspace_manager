
const API = "http://localhost:3000";
let selectedWorkspace = null;

window.onload = function () {
    loadWorkspaces();
}

async function loadWorkspaces() {

    let area = document.getElementById("contentArea");

    area.innerHTML = `
<h2>Your Workspaces</h2>
<div class="workspace-container" id="workspaceList"></div>
`;
    let token = localStorage.getItem('token')
    await fetch("http://localhost:3000/user/workspace", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "token": token
        },


    })
        .then((response) => response.json())
        .then((data) => {
            if (data.success == true) {
                let list = document.getElementById("workspaceList");

                data.data.forEach(w => {

                    list.innerHTML += `
<div class="workspace-card" onclick="openWorkspace(${w.id},'${w.name}')">
${w.name}
<span class="delete" onclick="event.stopPropagation();deleteWorkspace(${w.id})">⛔</span>
</div>
`;

                });

                list.innerHTML += `
<div class="add-card" onclick="openPopup()">+</div>
`;
            }
            else {

            }
        })
        .catch((err) => {
            alert('Unable to load your workspaces now!')
        })



}

function openPopup() {
    document.getElementById("workspacePopup").style.display = "block";
}

function closePopup() {
    document.getElementById("workspacePopup").style.display = "none";
}

async function addWorkspace() {

    let name = document.getElementById("newWorkspace").value;
    let token = localStorage.getItem('token')
    await fetch("http://localhost:3000/user/workspace", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "token": token
        },
        body: JSON.stringify({
            name: name
        })
    })
        .then((response) => response.json())
        .then((data) => {
            if (data.success == true) {
                document.getElementById("newWorkspace").value = ''
                closePopup();
                loadWorkspaces();
            }
            else {
                alert('Oops! Something went wrong!')
            }
        })



}

async function deleteWorkspace(id) {

    let token = localStorage.getItem('token')
    await fetch(`http://localhost:3000/user/workspace/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "token": token
        },

    })
        .then((response) => response.json())
        .then((data) => {
            if (data.success == true) {
                loadWorkspaces();
            }
            else {
                alert('Oops! Something went wrong!')
            }
        })



}

async function openWorkspace(id, name) {

    selectedWorkspace = id;

    let area = document.getElementById("contentArea");

    area.innerHTML = `
<h2>${name}</h2>

<input id="title" placeholder="Task title">

<br>

<input id="description" placeholder="Task description">

<br>

<button onclick="addTask(${id})">Add Task</button>

<div id="taskList"></div>
`;

    loadTasks(id);

}

async function addTask(workspaceId) {

    let token = localStorage.getItem('token')
    await fetch(`http://localhost:3000/user/task`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "token": token,
            "workspaceid":workspaceId
        },
         body: JSON.stringify({
            title: document.getElementById("title").value,
            description: document.getElementById("description").value,
            
        })

    })
    .then((response)=>response.json())
    .then((data)=>{
       if(data.success==true)
       {
         document.getElementById("title").value=''
        document.getElementById("description").value=''
        alert('Task Added Successfully!')
        loadTasks(workspaceId);
       }
       else{
        alert('Oops! Something went wrong!')
       }
    })
    
    

    

}

async function loadTasks(workspaceId) {

    //console.log(workspaceId)
    let token = localStorage.getItem('token')
    await fetch(`http://localhost:3000/user/task`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "token": token,
            "workspaceid": workspaceId
        },

    })
        .then((response) => response.json())
        .then((data) => {
            if (data.success == true) {
                let list = document.getElementById("taskList");

                list.innerHTML = "";

                data.data.forEach(t => {

                    list.innerHTML += `
<div class="task">
<div>
<h3>${t.title}</h3>
<p>${t.description}</p>
<p>Status:${t.completed ? "Done" : "Pending"}</p>
</div>

<div>
<span class="icon" onclick="changeStatus(${t.id}, ${workspaceId})">🔄</span>
<span class="icon" onclick="deleteTask(${t.id}, ${workspaceId})">⛔</span>
</div>
</div>
`;

                });
            }
            else {
                alert('Oops! Something went wrong!')
            }
        })



}

async function changeStatus(id,workspaceId) {

    let token=localStorage.getItem('token')
    await fetch(`http://localhost:3000/user/task/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "token": token,
            "workspaceid":workspaceId
            
        },
        
       

    })
     .then((response)=>response.json())
    .then((data)=>{
       if(data.success==true)
       {
         document.getElementById("title").value=''
        document.getElementById("description").value=''
        loadTasks(workspaceId);
       }
       else{
        alert('Oops! Something went wrong!')
       }
    })

  

}

async function deleteTask(id,workspaceId) {
    let token=localStorage.getItem('token')
    await fetch(`http://localhost:3000/user/task/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "token": token,
            "workspaceid":workspaceId         
            
        },
       
       

    })
     .then((response)=>response.json())
    .then((data)=>{
       if(data.success==true)
       {
         document.getElementById("title").value=''
        document.getElementById("description").value=''
        loadTasks(workspaceId);
       }
       else{
        alert('Oops! Something went wrong!')
       }
    })
   

    loadTasks();

}

function logout() {

    localStorage.removeItem("token");
    location.href = "/signin";

}