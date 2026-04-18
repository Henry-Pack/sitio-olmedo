const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const cadastroForm = document.getElementById("cadastroForm");

// Mostrar/ocultar senha
togglePassword.addEventListener("click", () => {
  const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);
});

// Envio do formulário
cadastroForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value
  const email = document.getElementById("email").value;
  const numero = document.getElementById("numero").value
  const senha = passwordInput.value;

  if (!nome || !email || !senha || !numero) {
  alert("Preencha todos os campos");
  return;
}

  try {
    const response = await fetch("http://localhost:3000/auth/cadastro", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, email, numero, senha }),
    });

    const data = await response.json();

    if (response.ok) {
      window.location.href = "./login.html";
    } else {
      alert(data.message || "Erro ao fazer cadastro");
    }

  } catch (error) {
    alert("Erro na requisição");
    console.error(error);
  }
});