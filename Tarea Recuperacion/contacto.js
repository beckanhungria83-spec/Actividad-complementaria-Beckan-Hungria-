const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const comentario = document.getElementById("comentario").value.trim();

    if(nombre === ""){
        alert("Por favor ingrese su nombre.");
        return;
    }

    if(email === ""){
        alert("Por favor ingrese su correo electrónico.");
        return;
    }

    if(!email.includes("@") || !email.includes(".")){
        alert("Ingrese un correo electrónico válido.");
        return;
    }

    if(comentario === ""){
        alert("Por favor escriba un comentario.");
        return;
    }

    alert("Formulario enviado correctamente.");

    formulario.reset();

});