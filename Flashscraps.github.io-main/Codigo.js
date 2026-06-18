const formulario = document.getElementById("LoginForm");

formulario.addEventListener("submit", function (evento){

evento.preventDefault();

const usuarioregistrado = document.getElementById("username").value;
const contraseñaregistrada = document.getElementById("password").value;

if(usuarioregistrado === "admin" && contraseñaregistrada === "1234"){

alert("¡Inicio de sesion con exito! Sea bienvenido a la pagina");

}else{

alert("Usuario o contraseña incorrectos. Vuelva a intentarlo");

}

window.location.href = "Sistema1.html";

});





const formulario = document.getElementById("RegistroForm");

formulario.addEventListener("submit", function (evento){

evento.preventDefault();

const Usuarionombre = document.getElementById("Nombre").value;
const Usuarioemail = document.getElementById("Email").value;
const Usuarioedad = document.getElementById("Edad").value;
const Usuariocontraseña = document.getElementById("Contraseña").value;

console.log("¡Registro con exito! Sea bienvenido a la pagina");
console.log("Nombre:" + Usuarionombre);
console.log("Email:" + Usuarioemail);

formulario.requestFullscreen();
alert("Registro completado," + Usuarionombre + "!");

window.location.href = "Sistema1.html";

});