// Pagina de login
function logar() {
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    if (email === "" || senha === "") {
        alert("Preencha todos os campos!");
        return;
    }

      if (!email.includes("@") || !email.includes(".")) {
        alert("Digite um e-mail válido!");
        return;
      }

    alert("Bem-vinda de volta!",);
}
// Pagina de cadastro


function criarConta() {

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let senha = document.getElementById("senha").value;

    if (nome === "" || email === "" || telefone === "" || senha === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Digite um e-mail válido!");
        return;
    }

    alert("Conta criada com sucesso!");

  }
  // Pagina de esqueceu senha
function formNovaSenha() {

    let novaSenha = document.getElementById("novaSenha").value;
    let confirmarSenha = document.getElementById("confirmarSenha").value;

    if (novaSenha === "" || confirmarSenha === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (novaSenha !== confirmarSenha) {
        alert("As senhas não são iguais!");
        return;
    }

    alert("Nova senha criada com sucesso!");

    window.location.href = "pagina_login.html";
    
  }