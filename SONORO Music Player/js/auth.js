
// Demo authentication using browser localStorage.
// This is for a student project, not production security.

const USERS_KEY = "sonoraUsers";
const SESSION_KEY = "loggedInUser";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}


// SIGNUP
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;

    const message = document.getElementById("signupMessage");
    const users = getUsers();

    if (password.length < 6) {
      message.textContent = "Password must contain at least 6 characters.";
      message.className = "form-message error";
      return;
    }

    if (users.some(user => user.email === email)) {
      message.textContent = "This email is already registered. Please log in.";
      message.className = "form-message error";
      return;
    }

    users.push({
      name: name,
      email: email,
      password: password
    });

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    message.textContent = "Account created successfully. Taking you to login...";
    message.className = "form-message success";

    signupForm.reset();

    setTimeout(() => {
      window.location.href = "login.html";
    }, 900);
  });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");

    const user = getUsers().find(item =>
      item.email === email && item.password === password
    );

    if (!user) {
      message.textContent = "Email or password is incorrect. Try again or create an account.";
      message.className = "form-message error";
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({
      name: user.name,
      email: user.email
    }));

    message.textContent = "Login successful. Opening SONORA...";
    message.className = "form-message success";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 600);
  });
}
