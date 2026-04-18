const togglePassword = document.getElementById("togglePassword");
const senhaInput = document.getElementById("senha");
const loginForm = document.getElementById("loginForm");

// Mostrar/ocultar senha
togglePassword.addEventListener("click", () => {
  const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);
});

// Envio do formulário
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const senha = senhaInput.value;

  try {
    const response = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, senha }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);

      window.location.href = "./agendamento.html";
    } else {
      alert(data.message || "Erro ao fazer login");
    }

  } catch (error) {
    alert(data.error);
  }
});