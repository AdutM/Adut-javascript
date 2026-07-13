let inputusername = document.getElementById("username");
let inputpassword = document.getElementById("password");
let loginButton = document.getElementById("loginButton");
let messageinput = document.getElementById("message");

let user = {
    username: "admin",
    password: "1234"
};

localStorage.setItem("user", JSON.stringify(user));
let storedUser = JSON.parse(localStorage.getItem("user"));
console.log(storedUser);

localStorage.setItem("loggedin", true);


loginButton.addEventListener("click", function(){
    if(inputusername.value === "storedUser.username" && inputpassword.value === storedUser.password) {
        window.location.href = "dashboard.html";
       
    } else {
        messageinput.textContent = "Invalid username or password.";
        messageinput.classList.add("text-danger");
    }
});