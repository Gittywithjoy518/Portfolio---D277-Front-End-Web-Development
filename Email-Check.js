document.addEventListener("DOMContentLoaded", function() {
    // Get references to the email and confirm email fields
    const enterEmail = document.getElementById('enter_email');
    const confirmEmail = document.getElementById('confirm_email');
    // Compare values
    function checkEmailMatch() {
        if (enterEmail.value !== confirmEmail.value) {
            confirmEmail.setCustomValidity("Email addresses do not match.");
            alert("Email addresses do not match! Please try again.");
        }
        else {
            confirmEmail.setCustomValidity("");
            confirmEmail.style.borderColor = "darkgreen";
            alert("Huzzah! Email addresses match!");
        }
    }
    enterEmail.addEventListener('change', checkEmailMatch);
    confirmEmail.addEventListener('change', checkEmailMatch);
});