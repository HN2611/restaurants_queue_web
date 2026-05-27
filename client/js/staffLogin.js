const loginForm =
  document.getElementById("loginForm");

const loginError =
  document.getElementById("loginError");

loginForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const username =
    document.getElementById("username").value;

  const password =
    document.getElementById("password").value;

  try {

    const response = await fetch(
      "http://localhost:5000/api/staff/login",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          username,
          password
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {

      loginError.classList.remove("hidden");

      return;

    }

    localStorage.setItem(
      "staff",
      JSON.stringify(data)
    );

    window.location.href =
"./staff-dashboard.html";

    /*
      sau này:
      chuyển dashboard staff
    */

    // window.location.href =
    // "./staff-dashboard.html";

  }
  catch (error) {

    console.log(error);

    loginError.classList.remove("hidden");

  }

});
const passwordInput =
  document.getElementById("password");

const togglePasswordBtn =
  document.getElementById("togglePassword");

togglePasswordBtn.addEventListener("click", () => {

  if (passwordInput.type === "password") {

    passwordInput.type = "text";

    togglePasswordBtn.innerText = "Hide";

  }
  else {

    passwordInput.type = "password";

    togglePasswordBtn.innerText = "Show";

  }

});