document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    let isValid = true;

    // Username validation
    if (username === "") {
        document.getElementById("userError").textContent = "Username is required";
        isValid = false;
    } else {
        document.getElementById("userError").textContent = "";
    }

    // Password validation
    if (password === "") {
        document.getElementById("passError").textContent = "Password is required";
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById("passError").textContent =
            "Password must be at least 6 characters";
        isValid = false;
    } else {
        document.getElementById("passError").textContent = "";
    }

    if (isValid) {
        alert("Login successful (demo only)");
    }
});
