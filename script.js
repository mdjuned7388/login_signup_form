
// Get forms
let loginBox = document.getElementById("loginBox");
let signupBox = document.getElementById("signupBox");

let showSignup = document.getElementById("showSignup");
let showLogin = document.getElementById("showLogin");


// Show Signup
showSignup.addEventListener("click", function(event) {

    event.preventDefault();

    loginBox.style.display = "none";
    signupBox.style.display = "block";

});


// Show Login
showLogin.addEventListener("click", function(event) {

    event.preventDefault();

    signupBox.style.display = "none";
    loginBox.style.display = "block";

});


// Signup
let signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let username = document.getElementById("signupUsername").value;
    let password = document.getElementById("signupPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;


    // Check empty fields
    if (
        name === "" ||
        email === "" ||
        username === "" ||
        password === "" ||
        confirmPassword === ""
    ) {
        alert("Please fill all fields!");
        return;
    }


    // Check password
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }


    // Save account
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);


    alert("Signup Successful! 🎉");


    // Clear signup form
    signupForm.reset();


    // Go to Login
    signupBox.style.display = "none";
    loginBox.style.display = "block";

});


// Login
let loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;


    // Get saved account
    let savedUsername = localStorage.getItem("username");
    let savedPassword = localStorage.getItem("password");


    // Check login details
    if (username === savedUsername && password === savedPassword) {

        alert("Login Successful! 🎉");

    } else {

        alert("Invalid Username or Password!");

    }

});

