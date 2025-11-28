let nombre = prompt ("Ingresa tu nombre:");
let email = prompt ("Ingresa tu correo electrónico:");
let password = prompt ("Ingresa tu contraseña:");

if (nombre === null || nombre === "") {
    console.log("El nombre es obligatorio.");}
else if (email === null || email === "") {
    console.log("El correo electrónico es obligatorio.");}
else if (password === null || password === "") {
    console.log("La contraseña es obligatoria.");}
    else if (password.length < 8) {
    console.log("La contraseña debe tener al menos 8 caracteres.");}
    else {
    console.log(`✅ Registro exitoso. ¡Bienvenido, ${nombre}!`);}
