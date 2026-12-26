
// Shared account header for Home and About pages.

document.addEventListener("DOMContentLoaded", function() {
  const nav = document.getElementById("navAccount");

  if (!nav) return;

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("loggedInUser"));
  } catch (_) {
    user = null;
  }

  if (user && user.name) {
    nav.innerHTML = `
      <li class="account-greeting">
        <i class="fa fa-user-circle"></i>
        ${escapeText(user.name)}
      </li>

      <li>
        <button class="logout-link" id="logoutButton" type="button">
          Log out
        </button>
      </li>
    `;

    document.getElementById("logoutButton").addEventListener("click", function() {
      localStorage.removeItem("loggedInUser");
      window.location.reload();
    });
  }
});

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}
