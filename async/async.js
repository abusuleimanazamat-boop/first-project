const loadUsersBtn = document.getElementById("load-users");
const clearUsersBtn = document.getElementById("clear-users");
const usersList = document.getElementById("users-list");
const statusUsers = document.getElementById("status");

loadUsersBtn.addEventListener("click", () => {
  const users = JSON.parse(localStorage.getItem("users"));
  if (users !== null && users.length > 0) {
    statusUsers.textContent = "Все пользователи уже отображены";
  } else {
    loadUsers();
  }
});

clearUsersBtn.addEventListener("click", () => {
  usersList.innerHTML = "";
  statusUsers.textContent = "Список пользователей очищен";
  localStorage.setItem("users", JSON.stringify([]));
});

const renderUsers = (users) => {
  users.forEach((user) => {
    const userItem = document.createElement("li");
    userItem.textContent = `${user.name},${user.surname}`;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Удалить";
    userItem.appendChild(deleteBtn);
    usersList.appendChild(userItem);

    deleteBtn.addEventListener("click", () => {
      const updateUsers = users.filter((item) => item.id !== user.id);
      localStorage.setItem("users", JSON.stringify(updateUsers));

      usersList.innerHTML = "";
      renderUsers(updateUsers);
    });
  });
};

const initUsers = () => {
  const data = localStorage.getItem("users");
  if (data === null) {
    statusUsers.textContent = "Данные загружаются";
    loadUsers();
  } else {
    const users = JSON.parse(data);
    if (users.length === 0) {
      statusUsers.textContent = "Список пользователей пуст";
    } else {
      statusUsers.textContent = "";
      renderUsers(users);
    }
  }
};

const loadUsers = () => {
  setTimeout(() => {
    fetch("./users.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка при загрузке данных");
        }
        return response.json();
      })
      .then((users) => {
        localStorage.setItem("users", JSON.stringify(users));
        statusUsers.textContent = "";
        renderUsers(users);
      })
      .catch((error) => {
        console.error(error);
        statusUsers.textContent = "Ошибка при загрузке данных";
      });
  }, 2000);
};
initUsers();
