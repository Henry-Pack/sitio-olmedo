const reservasPagas = [
  {
    nome: "Carlos Silva",
    entrada: "2026-03-10",
    saida: "2026-03-12",
    valor: 2400
  },    
  {
    nome: "Mariana Souza",
    entrada: "2026-03-14",
    saida: "2026-03-16",
    valor: 3600
  }
];

const tabela = document.getElementById("listaFaturamento");
const totalEl = document.getElementById("faturamentoTotal");

function calcularDias(inicio, fim) {
  const dataInicio = new Date(inicio);
  const dataFim = new Date(fim);
  const diff = dataFim - dataInicio;
  return diff / (1000 * 60 * 60 * 24);
}

function renderFaturamento() {
  let total = 0;
  tabela.innerHTML = "";

  reservasPagas.forEach(reserva => {
    const dias = calcularDias(reserva.entrada, reserva.saida);
    total += reserva.valor;

    const row = `
      <tr>
        <td>${reserva.nome}</td>
        <td>${new Date(reserva.entrada).toLocaleDateString("pt-BR")}</td>
        <td>${new Date(reserva.saida).toLocaleDateString("pt-BR")}</td>
        <td>${dias}</td>
        <td>R$ ${reserva.valor.toLocaleString("pt-BR")}</td>
      </tr>
    `;

    tabela.innerHTML += row;
  });

  totalEl.innerText = "R$ " + total.toLocaleString("pt-BR");
}

renderFaturamento();