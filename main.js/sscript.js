let refForm = document.getElementById("myform");


let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let confirmPasswordInput = document.getElementById("confirmPassword");
let check = document.getElementById("check");

let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");
let confirmPasswordError = document.getElementById("confirmPasswordError");
let checkError = document.getElementById("checkError");




nameInput.addEventListener("input", () => {
    if (nameInput.value.trim().length >= 3) {
        nameError.textContent = "";
    }
});


let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
emailInput.addEventListener("input", () => {
    if (emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "";
    }
});

passwordInput.addEventListener("input", () => {
    if (passwordInput.value.trim().length >= 6) {
        passwordError.textContent = "";
    }


    if (passwordInput.value === confirmPasswordInput.value) {
        confirmPasswordError.textContent = "";
    }
});


confirmPasswordInput.addEventListener("input", () => {
    if (passwordInput.value === confirmPasswordInput.value) {
        confirmPasswordError.textContent = "";
    }
});


check.addEventListener("change", () => {
    if (check.checked) {
        checkError.textContent = "";
    }
});



// submit-function

refForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let fullname = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    console.log(fullname, email, password, confirmPassword);


    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    checkError.textContent = ""


    if (fullname.length < 3) {
        nameError.textContent = "Full name must be at least 3 characters.";
        return;
    }


    if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email (e.g., name@example.com"
        return;
    }


    if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        confirmPasswordError.textContent = "Oops! Passwords don't match yet.";
        return;
    }


    if (!check.checked) {
        checkError.textContent = "please tick"
        return;
    }

    refForm.reset();


})
