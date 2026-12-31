const $ = (id) => document.getElementById(id);

const modal = $("taskModal"),
  form = $("taskForm");
const columns = ["todo", "inprogress", "done"];

let priority = "all",
  search = "";

function save() {
  localStorage.setItem("kanban_tasks", JSON.stringify(tasks));
}

function openForm(task) {
  form.reset();
  $("taskId").value = task?.id || "";
  $("modalTitle").textContent = task ? "Edit Task" : "Add New Task";
  $("taskTitle").value = task?.title || "";
  $("taskDesc").value = task?.desc || "";
  $("taskPriority").value = task?.priority || "medium";
  $("taskStatus").value = task?.status || "todo";
  modal.classList.add("show");
  $("taskTitle").focus();
}

function closeForm() {
  modal.classList.remove("show");
}

$("openModalBtn").onclick = () => openForm();
$("cancelBtn").onclick = closeForm;
$("closeModalBtn")?.addEventListener("click", closeForm);

modal.onclick = (e) => {
  if (e.target === modal) closeForm();
};

form.onsubmit = (e) => {
  e.preventDefault();

  const id = $("taskId").value;
  const task = {
    id: id || "t" + Date.now(),
    title: $("taskTitle").value.trim(),
    desc: $("taskDesc").value.trim(),
    priority: $("taskPriority").value,
    status: $("taskStatus").value,
  };

  if (id) tasks = tasks.map((t) => (t.id === id ? task : t));
  else tasks.push(task);

  save();
  display();
  closeForm();
};

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  save();
  display();
}

// Priority filters
document.querySelectorAll(".box").forEach((btn) => {
  btn.onclick = () => {
    document.querySelector(".box.active").classList.remove("active");
    btn.classList.add("active");
    priority = btn.dataset.priority;
    display();
  };
});

// Search
$("searchInput").oninput = (e) => {
  search = e.target.value.toLowerCase();
  display();
};

let tasks = [];
// fetch("http://localhost:3000/tasks")
//   .then((response) => response.json())
//   .then((data) => {
//     tasks = data;
//     console.log(tasks);
//     display();
//   })
//   .catch((error) => {
//     console.log("Error fetching data:", error);
//   });
// function getTasks() {
//     fetch('http://localhost:3000/tasks')
//         .then(response =>{
//             if(!response.ok){
//                 throw new Error('Network response was not fine');
//             }
//             return response,json();
//         } )
//         .then(data => {tasks=data; console.log(tasks); display();}
//         )
//         .catch(error => {
//             console.log("Error fetching data:", error);
//         });
// }
// console.log("frontend JS loaded");

// getTasks()

async function getTasks(){
    try{
        const response = await fetch('http://localhost:3000/tasks');

        if(!response.ok){
            throw new Error('Network response was not fine');
        }
        const data = await response.json();
        tasks= data;
        console.log(tasks);
         
    }  catch(error){
    console.log("Error fetching data:", error);
    } 
}
getTasks()
 
