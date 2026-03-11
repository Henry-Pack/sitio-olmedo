const clientes = [
  {
    nome: "Carlos Silva",
    telefone: "11999999999",
    ultimaReserva: "10/03/2026",
    motivo: "Festa de aniversário"
  },
  {
    nome: "Mariana Souza",
    telefone: "11988888888",
    ultimaReserva: "05/02/2026",
    motivo: "Confraternização da empresa"
  }
];

const tabela = document.getElementById("listaClientes");

function renderClientes(lista) {
  tabela.innerHTML = "";

  lista.forEach(cliente => {
    const row = `
      <tr>
        <td>${cliente.nome}</td>
        <td>${cliente.telefone}</td>
        <td>${cliente.ultimaReserva}</td>
        <td>${cliente.motivo}</td>
        <td>
          <button onclick="enviarWhats('${cliente.telefone}', '${cliente.nome}')">
            Lembrar
          </button>
        </td>
      </tr>
    `;
    tabela.innerHTML += row;
  });
}

function enviarWhats(telefone, nome) {
  const mensagem = `Olá ${nome}, tudo bem? Ano passado você alugou nosso sítio 😊 Já pensou em reservar novamente este ano?`;
  const url = `https://wa.me/55${telefone}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}

document.getElementById("searchCliente").addEventListener("input", function() {
  const valor = this.value.toLowerCase();

  const filtrado = clientes.filter(c =>
    c.nome.toLowerCase().includes(valor)
  );

  renderClientes(filtrado);
});

renderClientes(clientes);