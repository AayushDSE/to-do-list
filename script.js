const input= document.getElementById("username");
const button= document.getElementById("addBtn");
const taskList= document.getElementById("taskList");

button.addEventListener("click", addTask);

function addTask(){
    const task= input.value;
    if (task== ""){
        alert("Enter task!");
        return;
    }

    const li= document.createElement("li");
    li.textContent= task;

    const delBtn = document.createElement("button");
    delBtn.textContent="Delete";
    delBtn.classList.add("delBtn");

    delBtn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
    input.value="";

}
