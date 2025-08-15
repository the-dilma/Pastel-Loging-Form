document.getElementById("showRegister").addEventListener("click", function(e) {
    e.preventDefault();
    document.getElementById("loginForm").classList.remove("active");
    document.getElementById("registerForm").classList.add("active");
});

document.getElementById("showLogin").addEventListener("click", function(e) {
    e.preventDefault();
    document.getElementById("registerForm").classList.remove("active");
    document.getElementById("loginForm").classList.add("active");
});

// Basic form validation example
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Login Successful!");
});

document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let password = document.getElementById("regPassword").value;
    if(password.length < 8){
        alert("Password must be at least 8 characters long!");
        return;
    }
    alert("Registration Successful!");
});
