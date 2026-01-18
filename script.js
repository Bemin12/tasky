const users = JSON.parse(localStorage.getItem('users')) || [];

const currentUserId = localStorage.getItem('currentUserId');
const currentUser = users.find((user) => user.id === +currentUserId);

if (currentUser) {
  location.replace('/home.html');
}
