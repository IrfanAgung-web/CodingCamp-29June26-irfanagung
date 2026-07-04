// --- 1. GREETING, TIME, & DATE ---
function updateClock() {
    const now = new Date();
    
    // Format Time
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    document.getElementById('time-display').innerText = now.toLocaleTimeString('en-US', timeOptions);
    
    // Format Date
    const dateOptions = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
    document.getElementById('date-display').innerText = now.toLocaleDateString('en-US', dateOptions);
    
    // Update Greeting based on hour
    const hour = now.getHours();
    let greeting = "Good Evening";
    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 18) {
        greeting = "Good Afternoon";
    }
    document.getElementById('greeting-text').innerText = greeting;
}
setInterval(updateClock, 1000);
updateClock();


// --- 2. FOCUS TIMER (POMODORO) ---
let timerInterval = null;
let totalSeconds = 25 * 60; // 25 Menit default

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

function updateTimerDisplay() {
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    timerDisplay.innerText = `${minutes}:${seconds}`;
}

startBtn.addEventListener('click', () => {
    if (timerInterval !== null) return;
    timerInterval = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Time's up! Take a break.");
        }
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    totalSeconds = 25 * 60;
    updateTimerDisplay();
});


// --- 3. TO-DO LIST (WITH LOCAL STORAGE) ---
let tasks = JSON.parse(localStorage.getItem('dashboard-tasks')) || [];

const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

function saveTasks() {
    localStorage.setItem('dashboard-tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        
        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
                <span class="${task.completed ? 'completed-task' : ''}">${task.text}</span>
            </div>
            <button class="btn btn-danger delete-task-btn" data-index="${index}">Delete</button>
        `;
        taskList.appendChild(li);
    });
}

addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text === '') return;
    tasks.push({ text: text, completed: false });
    taskInput.value = '';
    saveTasks();
    renderTasks();
});

taskList.addEventListener('click', (e) => {
    const index = e.target.getAttribute('data-index');
    if (index === null) return;

    if (e.target.type === 'checkbox') {
        tasks[index].completed = e.target.checked;
    } else if (e.target.classList.contains('delete-task-btn')) {
        tasks.splice(index, 1);
    }
    saveTasks();
    renderTasks();
});


// --- 4. QUICK LINKS (WITH LOCAL STORAGE) ---
let links = JSON.parse(localStorage.getItem('dashboard-links')) || [
    { name: 'Google', url: 'https://google.com' },
    { name: 'Gmail', url: 'https://gmail.com' }
];

const linkNameInput = document.getElementById('link-name');
const linkUrlInput = document.getElementById('link-url');
const addLinkBtn = document.getElementById('add-link-btn');
const linksContainer = document.getElementById('links-container');

function saveLinks() {
    localStorage.setItem('dashboard-links', JSON.stringify(links));
}

function renderLinks() {
    linksContainer.innerHTML = '';
    links.forEach((link, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'link-btn-wrapper';
        
        // Memastikan format url memiliki http/https
        let formattedUrl = link.url;
        if (!/^https?:\/\//i.test(formattedUrl)) {
            formattedUrl = 'https://' + formattedUrl;
        }

        wrapper.innerHTML = `
            <a href="${formattedUrl}" target="_blank" class="link-anchor">${link.name}</a>
            <button class="link-delete-btn" data-index="${index}">×</button>
        `;
        linksContainer.appendChild(wrapper);
    });
}

addLinkBtn.addEventListener('click', () => {
    const name = linkNameInput.value.trim();
    let url = linkUrlInput.value.trim();
    
    if (name === '' || url === '') return;

    links.push({ name: name, url: url });
    linkNameInput.value = '';
    linkUrlInput.value = '';
    saveLinks();
    renderLinks();
});

linksContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('link-delete-btn')) {
        const index = e.target.getAttribute('data-index');
        links.splice(index, 1);
        saveLinks();
        renderLinks();
    }
});

// Initial Render on Page Load
renderTasks();
renderLinks();