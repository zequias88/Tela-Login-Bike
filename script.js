function toggle(){
document.getElementById('loginBox').classList.toggle('hidden');
document.getElementById('registerBox').classList.toggle('hidden');
}

// Simples armazenamento local
let users = JSON.parse(localStorage.getItem('users')) || [];

document.getElementById("registerForm").addEventListener("submit", function(e){
e.preventDefault();

let user = {
name: document.getElementById("name").value,
email: document.getElementById("registerEmail").value,
password: document.getElementById("registerPassword").value
};

users.push(user);
localStorage.setItem("users", JSON.stringify(users));

alert("Usuário cadastrado!");
toggle();
});

document.getElementById("loginForm").addEventListener("submit", function(e){
e.preventDefault();

let email = document.getElementById("loginEmail").value;
let password = document.getElementById("loginPassword").value;

let user = users.find(u => u.email === email && u.password === password);

if(user){
alert("Bem-vindo " + user.name);
window.location.href = "dashboard.html";
}else{
alert("Login inválido");
}
});
