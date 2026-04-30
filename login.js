const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // get stored users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // find user
    const user = users.find(u => u.email === email && u.password === password);

    if(user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        alert("Login Successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid Email or Password");
    }
});