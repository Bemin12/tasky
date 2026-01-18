const users = JSON.parse(localStorage.getItem('users')) || [];

const currentUserId = localStorage.getItem('currentUserId');
const currentUser = users.find((user) => user.id === +currentUserId);

if (currentUser) {
  location.replace('/home.html');
}

const loginInstructions = document.querySelector('.login-instructions');

document.getElementById('login-form').addEventListener('submit', (e) => {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  const user = users.find((user) => user.username === username);
  if (!user || user.password !== password) {
    e.preventDefault();
    loginInstructions.style.display = 'block';
    return;
  }
  localStorage.setItem('currentUserId', user.id);
});
