greetUser();

function greetUser() {
    let username = prompt("Please enter your name:");
    document.getElementById("welcome-speech").innerText = username;
}

function validateForm() {
    /// Initialize variables to store form data
    let name = document.getElementById("name-input").value;
    let email = document.getElementById("email-input").value;
    let message = document.getElementById("message-input").value;

    /// Check if any field is empty and alert the user
    console.log(name, email, message);
    if (name === "" || email === "" || message === "") {
        /// if any field is empty, alert the user
        alert("please fill out all fields.");
    } else {
        /// if all fields are filled, proceed to submit the form
        alert("Thank you for your message, " + name + "!");
    }
}
