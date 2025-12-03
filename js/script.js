
var tituloPagina = document.getElementById('titulo-pagina');
tituloPagina.textContent = "Bruno Nutrição";

var pacientes = document.querySelectorAll(".paciente")
console.log(pacientes);

for (var contador = 0; contador <= 4; contador++) {

  var tdPeso = pacientes[contador].querySelector(".info-peso");
  var peso = tdPeso.textContent;

  var tdAltura = pacientes[contador].querySelector(".info-altura");
  var altura = tdAltura.textContent;

  var tdGordura = pacientes[contador].querySelector(".info-gordura");
  var gordura = tdGordura.textContent;

  var tdImc = pacientes[contador].querySelector(".info-imc");
  var imc = tdImc.textContent;

  var pesoEhValido = true;
  var alturaEhValida = true;

  if (peso < 0) {
    tdPeso.textContent = "Peso imválido";
  }
  if (altura < 0) {
    tdAltura.textContent = "Altura inválida";
  }
  if (gordura < 0) {
    tdGordura.textContent = "Gordura inválida";
  }
  if (imc < 0) {
    tdImc.textContent = "Imc inválido";
  }
}

function calculaImc(peso, altura) {
  var imc = 0;

  imc = peso / (altura * altura);

  return imc.toFixed(2);
}

//var nome = document.getElementById('nome');
//nome.textContent = "Beatriz";

//var celulaPeso = document.getElementById('peso');
//var peso = celulaPeso.textContent;

//var celulaAltura = document.getElementById('altura');= pacientes[contador].querySelectorAll(".pacientes")
//var altura = celulaAltura.textContent;

//var celulaGordura = document.getElementById('gordura');
//var gordura = celulaGordura.textContent;

//var celulaImc = document.getElementById('imc');
//var imc = celulaImc.textContent;

//if(peso < 0) {
// celulaPeso.textContent = "Peso inválido";
//}

//if(altura < 0) {
// celulaAltura.textContent = "Altura inválido";
//}

//if(gordura < 0) {
// celulaGordura.textContent = "Gordura inválido";
//}

//if(imc < 0) {
// celulaImc.textContent = "Imc inválido";
//}