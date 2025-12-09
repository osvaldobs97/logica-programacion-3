
const numero = document.getElementById("num");
const resultadoF = document.getElementById("resultadoF");
const resultadofTexto = document.getElementById("resultadofTexto");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");


btn1.addEventListener("click", function (event) {
event.preventDefault;

    let num = numero.value;
    if (!isNaN(num) && num >= 0) {
        let res = 1;
        for (let i = 1; i <= num; i++) {
            res *= i;
        }
        resultadofTexto.innerHTML = `El factorial es: ${res}`;
        resultadoF.classList.remove("d-none");
    } else {
        alert("Introduzca un número válido");
    }

});

btn2.addEventListener("click", function (event) {
    event.preventDefault();
    num.value = "";
    num.focus();
    resultadoF.classList.add("d-none");
});