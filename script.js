// 1. Select Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// 2. Function to Add Task
function addTask() {
    const taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create the List Item (li)
    const li = document.createElement('li');
    
    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button class="delete-btn">Delete</button>
    `;

    // Toggle Completed (Click on text)
    li.querySelector('.task-text').addEventListener('click', function() {
        this.classList.toggle('completed');
    });

    // Delete Task (Click on button)
    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.remove();
    });

    // Append to List and Clear Input
    taskList.appendChild(li);
    taskInput.value = "";
}

// 3. Event Listeners
addBtn.addEventListener('click', addTask);

// Allow "Enter" key to add task
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});