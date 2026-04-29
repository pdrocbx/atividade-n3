const campos = document.querySelectorAll("input");
const botao = document.getElementById("btnCalcular");

function converter(valor) {
  return parseFloat(valor.replace(",", "."));
}

function validarCampo(input) {
  const valor = converter(input.value);
  const erro = document.getElementById("erro-" + input.id);

  if (input.value.trim() === "") {
    erro.textContent = "Campo obrigatório";
    input.classList.add("invalido");
    return false;
  }

  if (isNaN(valor)) {
    erro.textContent = "Digite um número válido";
    input.classList.add("invalido");
    return false;
  }

  if (valor < 0 || valor > 10) {
    erro.textContent = "Entre 0 e 10";
    input.classList.add("invalido");
    return false;
  }

  erro.textContent = "";
  input.classList.remove("invalido");
  input.classList.add("valido");
  return true;
}

function validarFormulario() {
  let valido = true;

  campos.forEach(campo => {
    if (!validarCampo(campo)) valido = false;
  });

  botao.disabled = !valido;
}

campos.forEach(campo => {
  campo.addEventListener("input", () => {
    validarCampo(campo);
    validarFormulario();
  });
});

document.getElementById("formNotas").addEventListener("submit", function(e) {
  e.preventDefault();

  let atv1 = converter(document.getElementById("atv1").value);
  let prova1 = converter(document.getElementById("prova1").value);
  let provaIntegrada = converter(document.getElementById("provaIntegrada").value);
  let atv2 = converter(document.getElementById("atv2").value);
  let prova2 = converter(document.getElementById("prova2").value);

  let n1 = (atv1 + prova1) / 2;
  let n2 = provaIntegrada;
  let n3 = (atv2 + prova2) / 2;

  let media = (n1 + n2 + n3) / 3;

  let situacao = media >= 7 ? "Aprovado" : "Reprovado";

  document.getElementById("resultado").innerHTML =
    `N1: ${n1.toFixed(2)} <br>
     N2: ${n2.toFixed(2)} <br>
     N3: ${n3.toFixed(2)} <br><br>
     Média Final: ${media.toFixed(2)} <br>
     Situação: ${situacao}`;
});