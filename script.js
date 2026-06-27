var resultado = document.getElementById('operacao').value;


let numero = document.getElementById('n1').value;
let numero2 = document.getElementById('n2').value;

function calcular(numero, numero2) {

    resultado = document.getElementById('operacao').value;

    resultadoFinal = document.getElementById('resultado-final');

    numero = document.getElementById('n1').value;

    numero2 = document.getElementById('n2').value;

    if(resultado == 'Divisão' ) {

        if(numero === "" && numero2 === ""){
            alert("Preencha os campos!");
        }else{
            let calculo = numero / numero2;
            resultadoFinal.innerHTML = `O resultado final da operação de Divisão, é igual a: ${calculo} `;
        }
        
    }else if(resultado == 'Multiplicação') {
        if(numero === "" && numero2 === ""){
            alert("Preencha os campos!");
        }else{
            calculo = numero * numero2;
            resultadoFinal.innerHTML = `O resultado final da operação de Multiplicação, é igual a: ${calculo} `;
        }
        
    }else if (resultado == 'Subtração') {
        if(numero === "" && numero2 === "") {
            alert("Preencha os campos!");
        }else{
            calculo = numero - numero2;
            resultadoFinal.innerHTML = `O resultado final da operação de Subtração, é igual a: ${calculo} `;
        }
        
    }else if(resultado === 'Adição') {
        if(numero === "" && numero2 === "") {
            alert("Preencha os campos!");
        }else {
            calculo = Number(numero) + Number(numero2);
            resultadoFinal.innerHTML = `O resultado final da operação de Adição, é igual a: ${calculo} `;
        }
        
    }

};

calcular(numero, numero2);

function resetar() {
    let numero = document.getElementById('n1').value = '';
    let numero2 = document.getElementById('n2').value = '';
    resultadoFinal.innerHTML = '';
}

