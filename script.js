// ⬇️ Cole aqui a URL que o Apps Script gerou para você
const URL_PLANILHA = "https://script.google.com/macros/s/AKfycbwruKZ5-2pjcvAbed5A-2ICgTE1ZcB6EXYNXsDKp_vzIhuCYJ1ZZ3qWNyPD4f3qM4GCHQ/exec";

// Pega o formulário pelo id que colocamos no HTML
const formulario = document.getElementById("formulario");
const mensagem   = document.getElementById("mensagem");

// "Escuta" quando o formulário for enviado
formulario.addEventListener("submit", function(evento) {

  // Impede a página de recarregar
  evento.preventDefault();

  // Coleta os valores digitados pelo usuário
  const dados = {
    nome:  document.getElementById("nome").value,
    email: document.getElementById("email").value,
    turma: document.getElementById("turma").value
  };

  // Envia os dados para a planilha
  fetch(URL_PLANILHA, {
    method: "POST",
    body: JSON.stringify(dados)
  })
  .then(function() {
    // Exibe a mensagem de sucesso
    mensagem.style.display = "block";
    formulario.style.display = "none";
  })
  .catch(function() {
    alert("Algo deu errado. Tente novamente!");
  });

});