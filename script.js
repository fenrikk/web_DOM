const getUsersBtn = document.getElementById("getUsersBtn");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");
const usersContainer = document.getElementById("usersContainer");

const USERS_URL = "https://jsonplaceholder.typicode.com/users";

function createUserCard(user) {
  const card = document.createElement("article");
  card.className = "user-card";

  const name = document.createElement("h3");
  name.textContent = user.name;

  const email = document.createElement("p");
  email.textContent = `Email: ${user.email}`;

  const phone = document.createElement("p");
  phone.textContent = `Phone: ${user.phone}`;

  const company = document.createElement("p");
  company.textContent = `Company: ${user.company.name}`;

  card.append(name, email, phone, company);
  return card;
}

async function loadUsers() {
  usersContainer.textContent = "";
  errorMessage.hidden = true;
  loader.hidden = false;

  try {
    const response = await fetch(USERS_URL);

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const users = await response.json();

    users.forEach((user) => {
      const userCard = createUserCard(user);
      usersContainer.append(userCard);
    });
  } catch (error) {
    errorMessage.hidden = false;
  } finally {
    loader.hidden = true;
  }
}

getUsersBtn.addEventListener("click", loadUsers);
