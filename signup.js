const users = JSON.parse(localStorage.getItem('users')) || [];

const currentUserId = localStorage.getItem('currentUserId');
const currentUser = users.find((user) => user.id === +currentUserId);

if (currentUser) {
  location.replace('/home.html');
}

const avatarContainer = document.getElementById('avatarContainer');
const avatar = document.getElementById('avatar');
const fileInput = document.getElementById('fileInput');

avatarContainer.addEventListener('click', (e) => fileInput.click());
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      avatar.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

const username = document.getElementById('username');
const password = document.getElementById('password');
const instructions = document.getElementsByClassName('instructions');
const usernameInstructions = instructions[0];
const passwordInstructions = instructions[1];
document.getElementById('signup-form').addEventListener('submit', (e) => {
  const usernameVal = username.value;
  const passwordVal = password.value;
  const existingUser = users.find((user) => user.username === usernameVal);
  const validUsername = validateUsername();
  const validPassword = validatePassword();
  if (!validUsername || !validPassword) {
    e.preventDefault();
    // usernameInstructions.textContent = 'Username taken. Choose another one ';
    return;
  }
  const lastUserId = users.at(-1)?.id || 0;
  const id = lastUserId + 1;
  users.push({
    id,
    username: usernameVal,
    password: passwordVal,
    // avatar: avatar.src,
    avatar: 'assets/user.png',
  });
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('currentUserId', id);
});

username.addEventListener('input', (e) => {
  validateUsername();
});

password.addEventListener('input', (e) => {
  validatePassword();
});

function validateUsername() {
  let valid = true;
  const usernameVal = username.value;
  console.log(usernameVal);
  const existingUser = users.find((user) => user.username === usernameVal);
  if (!usernameVal) {
    usernameInstructions.textContent = 'Username is required';
    valid = false;
  } else if (usernameVal.length < 3) {
    usernameInstructions.textContent = 'Username must be at least 3 characters';
    valid = false;
  } else if (!/^\w+$/.test(usernameVal)) {
    usernameInstructions.textContent =
      'Username can contain only letters, numbers, and _';
    valid = false;
  } else if (/^\d/.test(usernameVal)) {
    usernameInstructions.textContent = 'Username can not start with numbers';
    valid = false;
  } else if (existingUser) {
    usernameInstructions.textContent = 'Username taken. Choose another one';
    valid = false;
  } else {
    usernameInstructions.textContent = 'Valid username';
    usernameInstructions.style.color = '#4F8F6A';
    username.style.borderColor = '#4F8F6A';
    username.style.outline = '#4F8F6A';
  }

  if (!valid) {
    usernameInstructions.style.color = '#B04A4A';
    username.style.borderColor = '#B04A4A';
    username.style.outline = '#B04A4A';
  }

  return valid;
}

function validatePassword() {
  let valid = true;
  const pass = password.value;

  if (!pass) {
    passwordInstructions.textContent = 'Password is required';
    valid = false;
  }
  // else if (!/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W).+$/.test(pass)) {
  //   valid = false;
  //   passwordInstructions.textContent =
  //     'Password must contain uppercase, lowercase, a number, and a special character';
  // }
  else if (!/[a-z]/.test(pass)) {
    valid = false;
    passwordInstructions.textContent =
      'Include at least one lowercase letter (a-z)';
  } else if (!/[A-Z]/.test(pass)) {
    valid = false;
    passwordInstructions.textContent =
      'Include at least one uppercase letter (A-Z)';
  } else if (!/\d/.test(pass)) {
    valid = false;
    passwordInstructions.textContent = 'Add at least one number (0-9)';
  } else if (!/\W/.test(pass)) {
    valid = false;
    passwordInstructions.textContent =
      'Use at least one special character (e.g. ! @ # $ %)';
  } else if (pass.length < 8) {
    valid = false;
    passwordInstructions.textContent =
      'Password must be at least 8 characters long';
  } else {
    passwordInstructions.textContent = 'Strong password format confirmed';
    passwordInstructions.style.color = '#4F8F6A';
    password.style.borderColor = '#4F8F6A';
    password.style.outline = '#4F8F6A';
  }

  if (!valid) {
    passwordInstructions.style.color = '#B04A4A';
    password.style.borderColor = '#B04A4A';
    password.style.outline = '#B04A4A';
  }

  return valid;
}
