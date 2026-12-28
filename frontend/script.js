
const $ = id => document.getElementById(id);

const modal = $('taskModal'), form = $('taskForm');
const columns = ['todo', 'inprogress', 'done'];

let tasks = JSON.parse(localStorage.getItem('kanban_tasks')) || [
    {id:'t1', title:'Design homepage', desc:'Create homepage layout', priority:'high', status:'todo'},
    {id:'t2', title:'Complete drag and drop', desc:'Move tasks between columns', priority:'medium', status:'inprogress'},
    {id:'t3', title:'Create project files', desc:'Setup HTML, CSS and JS', priority:'low', status:'done'}
];

let priority = 'all', search = '';

function save() {
    localStorage.setItem('kanban_tasks', JSON.stringify(tasks));
}

function openForm(task) {
    form.reset();
    $('taskId').value = task?.id || '';
    $('modalTitle').textContent = task ? 'Edit Task' : 'Add New Task';
    $('taskTitle').value = task?.title || '';
    $('taskDesc').value = task?.desc || '';
    $('taskPriority').value = task?.priority || 'medium';
    $('taskStatus').value = task?.status || 'todo';
    modal.classList.add('show');
    $('taskTitle').focus();
}

function closeForm() {
    modal.classList.remove('show');
}

$('openModalBtn').onclick = () => openForm();
$('cancelBtn').onclick = closeForm;
$('closeModalBtn')?.addEventListener('click', closeForm);

modal.onclick = e => {
    if (e.target === modal) closeForm();
};

form.onsubmit = e => {
    e.preventDefault();

    const id = $('taskId').value;
    const task = {
        id: id || 't' + Date.now(),
        title: $('taskTitle').value.trim(),
        desc: $('taskDesc').value.trim(),
        priority: $('taskPriority').value,
        status: $('taskStatus').value
    };

    if (id) tasks = tasks.map(t => t.id === id ? task : t);
    else tasks.push(task);

    save();
    display();
    closeForm();
};

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    save();
    display();
}

function display() {
    const lists = Object.fromEntries(
        columns.map(s => [s, $(s + '-list')])
    );

    Object.values(lists).forEach(list => list.innerHTML = '');

    const counts = {todo:0, inprogress:0, done:0};

    tasks.filter(t =>
        (priority === 'all' || t.priority === priority) &&
        (t.title + t.desc).toLowerCase().includes(search)
    ).forEach(t => {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.draggable = true;
        card.dataset.id = t.id;
        card.dataset.priority = t.priority;

        const top = document.createElement('div');
        top.className = 'task-top';

        const badge = document.createElement('span');
        badge.className = 'badge ' + t.priority;
        badge.textContent = t.priority;

        const actions = document.createElement('div');
        actions.className = 'card-actions';

        [['✎', () => openForm(t)], ['✕', () => deleteTask(t.id)]]
        .forEach(([symbol, action]) => {
            const btn = document.createElement('button');
            btn.className = 'icon-btn';
            btn.textContent = symbol;
            btn.onclick = action;
            actions.append(btn);
        });

        const title = document.createElement('div');
        title.className = 'task-title';
        title.textContent = t.title;

        const desc = document.createElement('div');
        desc.className = 'task-desc';
        desc.textContent = t.desc;

        top.append(badge, actions);
        card.append(top, title, desc);

        card.ondragstart = () => card.classList.add('dragging');
        card.ondragend = () => card.classList.remove('dragging');

        lists[t.status].append(card);
        counts[t.status]++;
    });

    columns.forEach(s => $('count-' + s).textContent = counts[s]);
}

// Priority filters
document.querySelectorAll('.box').forEach(btn => {
    btn.onclick = () => {
        document.querySelector('.box.active').classList.remove('active');
        btn.classList.add('active');
        priority = btn.dataset.priority;
        display();
    };
});

// Search
$('searchInput').oninput = e => {
    search = e.target.value.toLowerCase();
    display();
};

// Drag and drop
document.querySelectorAll('.task-list').forEach(list => {
    list.ondragover = e => {
        e.preventDefault();
        list.classList.add('drag-over');
    };

    list.ondragleave = () => list.classList.remove('drag-over');

    list.ondrop = e => {
        e.preventDefault();
        list.classList.remove('drag-over');

        const card = document.querySelector('.dragging');
        if (!card) return;

        const task = tasks.find(t => t.id === card.dataset.id);
        if (task) {
            task.status = list.parentElement.dataset.status;
            save();
            display();
        }
    };
});
fetch('http://localhost:3000/tasks')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.log(error));
