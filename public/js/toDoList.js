// MY CODE

function addTask() {
    const taskElement = document.getElementById("taskElement");
    const list = document.getElementById("list");
    const newDiv = document.createElement("div");
    const newLine = document.createElement("li");
    const deleteButton = document.createElement("button");
    
    let task = taskElement.value;

    newLine.innerText = task;

    newDiv.id = "newDiv";
    deleteButton.id = "deleteButton";

    deleteButton.setAttribute("onclick", "deleteTask()")

    deleteButton.innerText = "-"

    list.append(newDiv);
    newDiv.append(newLine);
    newDiv.append(deleteButton);

    taskElement.value = ""

    console.log(task)
}

function deleteTask() {
    const newDiv = document.getElementById("newDiv");

    newDiv.remove()
}

// function addTask() {
//   const taskElement = document.getElementById("taskElement");
//   const list = document.getElementById("list");

//   const newDiv = document.createElement("div");
//   const newLine = document.createElement("li");
//   const deleteButton = document.createElement("button");

//   let task = taskElement.value;
//   newLine.innerText = task;

//   deleteButton.innerText = "-";

//   // quando clicar, remove a div que contém a tarefa
//   deleteButton.onclick = function() {
//     newDiv.remove();
//   };

//   newDiv.append(newLine);
//   newDiv.append(deleteButton);
//   list.append(newDiv);

//   taskElement.value = "";
// }
