const botonModo = document.getElementById("modo-oscuro");

botonModo.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});