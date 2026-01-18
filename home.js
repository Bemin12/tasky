const users = JSON.parse(localStorage.getItem('users')) || [];
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const currentUserId = localStorage.getItem('currentUserId');
const currentUser = users.find((user) => user.id === +currentUserId);

if (!currentUser) {
  location.replace('/');
}

let lastTaskId = 0;
let currentUserTasks = [];
if (tasks.length) {
  // console.log(tasks);
  currentUserTasks = tasks.filter((task) => task.userId === +currentUserId);
  // console.log(currentUserTasks);
  lastTaskId = currentUserTasks.at(-1)?.id || 0;
}

let all = document.getElementById('all');
let active = document.getElementById('active');
let completed = document.getElementById('completed');

const avatar = document.getElementById('avatar');
avatar.src = currentUser.avatar;
const username = document.getElementById('username');
username.textContent = currentUser.username;
const modalOverlay = document.getElementById('confirmModal');

const tasksContainer = document.querySelector('.tasks');

function calcStatistics() {
  all.textContent = currentUserTasks.length;
  let activeCount = 0;
  let completedCount = 0;

  currentUserTasks.forEach((task) => {
    if (task.completed) completedCount++;
    else activeCount++;
  });

  active.textContent = activeCount;
  completed.textContent = completedCount;
}

function createTask(task) {
  const taskElement = document.createElement('div');
  taskElement.innerHTML = `
      <div class="task-container ${task.completed ? 'completed' : ''}" id="${task.id}">
        <div class="task">
          <div class="task-left-section">
            <input type="checkbox" name="" ${task.completed ? 'checked' : ''}/>
            <input type="text" name="" placeholder="task name" value="${task.title}"/>
          </div>
          <div class="task-right-section">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              class="check-icon"
            >
              <!--!Font Awesome Free v7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
              <path
                d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"
              />
            </svg>
            <svg
              class="delete-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path
                d="M432 32H312l-9.4-18.7A24 24 0 0 0 281.1 0H166.8a23.72 23.72 0 0 0-21.4 13.3L136 32H16A16 16 0 0 0 0 48v32a16 16 0 0 0 16 16h416a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16zM53.2 467a48 48 0 0 0 47.9 45h245.8a48 48 0 0 0 47.9-45L416 128H32z"
              />
            </svg>
          </div>
        </div>
        <time datetime="${task.date}" class="task-date">${task.date}</time>
      </div>
  `;

  return taskElement;
}

function appendTask(task) {
  tasksContainer.appendChild(createTask(task));
  calcStatistics();
}

function renderTasks(tasks) {
  tasksContainer.innerHTML = '';
  if (tasks.length) {
    tasks.forEach((task) => tasksContainer.appendChild(createTask(task)));
  }
  calcStatistics();
}

function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  currentUserTasks = currentUserTasks.filter((task) => task.id !== taskId);

  localStorage.setItem('tasks', JSON.stringify(tasks));

  renderTasks(currentUserTasks);
  modalOverlay.style.display = 'none';
}

const addBtn = document.getElementById('add-btn');
const titleInput = document.getElementById('task-title');
addBtn.addEventListener('click', (e) => {
  const title = titleInput.value;
  const id = lastTaskId + 1;
  const date = new Date().toISOString().split('T')[0];

  if (title) {
    const task = { id, userId: currentUser.id, title, date, completed: false };
    tasks.push(task);
    currentUserTasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    lastTaskId++;
    titleInput.value = '';
    appendTask(task);
  }
});

titleInput.addEventListener('keyup', (e) => {
  if (e.code === 'Enter') addBtn.click();
});

renderTasks(currentUserTasks);

tasksContainer.addEventListener('click', (e) => {
  const deleteIcon = e.target.closest('.delete-icon');
  if (deleteIcon) {
    const taskId = e.target.closest('.task-container').id;
    modalOverlay.setAttribute('data-task-id', taskId);
    modalOverlay.style.display = 'flex';
  }
});

tasksContainer.addEventListener('change', (e) => {
  const checkbox = e.target.closest('input[type="checkbox"]');
  if (checkbox) {
    const taskContainer = e.target.closest('.task-container');
    const taskId = +taskContainer.id;
    if (checkbox.checked) {
      taskContainer.classList.add('completed');
      completed.textContent = +completed.textContent + 1;
      active.textContent = +active.textContent - 1;
    } else {
      taskContainer.classList.remove('completed');
      completed.textContent = +completed.textContent - 1;
      active.textContent = +active.textContent + 1;
    }
    const task = tasks.find((task) => task.id === taskId);
    task.completed = checkbox.checked;
    const userTask = currentUserTasks.find((task) => task.id === taskId);
    userTask.completed = checkbox.checked;
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
});

// tasksContainer.addEventListener('keyup', (e) => {
//   const textInput = e.target.closest('input[type="text"]');
//   if (textInput) {
//     const taskContainer = e.target.closest('.task-container');
//     const taskId = taskContainer.id;
//     const task = currentUserTasks.find((task) => task.id === +taskId);
//     // const checkIcon = taskContainer.closest('.check-icon');
//     if (textInput.value !== task.title) {

//     }
//   }
//   console.log(checkIcon);
// });

tasksContainer.addEventListener('input', (e) => {
  const textInput = e.target.closest('input[type="text"]');
  if (textInput) {
    const taskContainer = textInput.closest('.task-container');
    const taskId = +taskContainer.id;
    const task = currentUserTasks.find((task) => task.id === taskId);
    // const checkIcon = taskContainer.querySelector('.check-icon');

    // if (textInput.value !== task.title) {
    //   // checkIcon.style.display = 'block';
    // }
    task.title = textInput.value;
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
});

document.getElementById('confirmYes').addEventListener('click', (e) => {
  const taskId = +modalOverlay.dataset.taskId;
  deleteTask(taskId);
});

document.getElementById('confirmNo').addEventListener('click', (e) => {
  modalOverlay.style.display = 'none';
});

// Filtering
const allBtn = document.getElementById('allBtn');
const activeBtn = document.getElementById('activeBtn');
const completedBtn = document.getElementById('completedBtn');

function clearSelected() {
  allBtn.classList.remove('selected');
  activeBtn.classList.remove('selected');
  completedBtn.classList.remove('selected');
}

allBtn.addEventListener('click', (e) => {
  clearSelected();
  e.target.classList.add('selected');
  renderTasks(currentUserTasks);
});

activeBtn.addEventListener('click', (e) => {
  clearSelected();
  e.target.classList.add('selected');
  const tasks = currentUserTasks.filter((task) => !task.completed);
  renderTasks(tasks);
});

completedBtn.addEventListener('click', (e) => {
  clearSelected();
  e.target.classList.add('selected');
  const tasks = currentUserTasks.filter((task) => task.completed);
  renderTasks(tasks);
});

document.getElementById('logout-btn').addEventListener('click', (e) => {
  localStorage.removeItem('currentUserId');
});
