function togglePassword() {
    const password = document.getElementById("password");
    password.type = password.type === "password" ? "text" : "password";
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
