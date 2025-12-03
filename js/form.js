var botaoAdicionar = document.querySelector('#sdicionar-paciente');
botaoAdicionar.addEventListener("click", function(event) {
  event.preventDefault();

  var form = document.querySelector('#form-adiciona');

  // Extrair os dados do formulário
  var paciente = obtemPacienteDoFormulario(form);

  // Criando a linha e as celulas da tabela do novo paciente
  var pacienteTr = montaTr(paciente);
});

function obtemPacienteDoFormulario(form) {
  var paciente = {
    nome: form.nome.value,
    peso: form.peso.value,
    altura: form.altura.value,
    gordura: form.gordura.value,
    imc: calculaImc(form.peso.value, form.altura.value)
  }

  return paciente;

}

function montaTr(paciente) {
  var pacienteTr = document.createElement("Tr");
  pacienteTr.classList.add("paciente");

  pacienteTr.appendChild(montaTd(paciente.nome, "info-nome"));
  pacienteTr.appendChild(montaTd(pacieente.peso, "info-peso"));
  pacienteTr.appendChild(montaTd(pacieente.altura, "info-altura"));
  pacienteTr.appendChild(montaTd(pacieente.gordura, "info-gordura"));
  pacienteTr.appendChild(montaTd(pacieente.imc, "info-imc"));

  return pacienteTr;
}

function montaTd(dado, classe){
  var td = document.createElement("td");
  td.textContent = dado;
  td.classList.add(classe);

  return td;
}
