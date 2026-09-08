let addtask = document.querySelector("#addTask");
let datashow= document.querySelector("#show");

// This below function works to store the task and shown in the datashower conatiner
function taskadder() {
    let newData= document.querySelector("#newdata").value;
    let dataget = document.querySelector("#show");
    if (newData!='') {
        let newElement = document.createElement("div");
        newElement.innerHTML=`<div class="dataShower">
        <div><p>${newData}</p><button class="deltask">Delete</button></div>
        </div>`;
        dataget.appendChild(newElement);
        document.querySelector("#newdata").value="";
    }
    else{
        alert("No Task Found!");
    }
}

function taskdeleter(event) {
    if (event.target.classList.contains("deltask")) {  
        let taskItem = event.target.closest(".  dataShower");
        if (taskItem)taskItem.remove();
    }
}

// The below eventlistener call the task adding function when some write and click on Add button
addtask.addEventListener("click",()=>{
    taskadder();
});

// The below eventlistener call the task adding function when some write and press the Enter key
inputfield = document.querySelector("#newdata");
inputfield.addEventListener('keydown',(event)=>{
    if(event.code==='Enter')taskadder();
});

// The below eventlistener call the task delteing function when some click on Delete button
datashow.addEventListener('click',(event)=>{
    taskdeleter(event);
});