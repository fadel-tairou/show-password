let eyeicon = document.getElementById("eyeicon");
let password = document.getElementById("password");


eyeicon.addEventListener("click", function () {
    if (password.type == "password") {
        password.type = "text";
        eyeicon.src = "open-eye.png";
    } else {
        password.type = "password";
        eyeicon.src = "close-eye.png";
    }
});
