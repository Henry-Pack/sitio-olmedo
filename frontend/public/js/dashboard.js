// Data atual
const currentDate = new Date();
document.getElementById("currentDate").innerText =
  currentDate.toLocaleDateString("pt-BR");

// Dados simulados
const reservas = [
  {
    nome: "Carlos Silva",
    entrada: "10/03/2026",
    saida: "12/03/2026",
    pessoas: 4,
    valor: 2400
  },
  {
    nome: "Mariana Souza",
    entrada: "13/03/2026",
    saida: "15/03/2026",
    pessoas: 6,
    valor: 3600
  }
];

// Métricas
document.getElementById("reservasMes").innerText = reservas.length;

const faturamentoTotal = reservas.reduce((acc, r) => acc + r.valor, 0);
document.getElementById("faturamentoMes").innerText =
  "R$ " + faturamentoTotal.toLocaleString("pt-BR");

const diasNoMes = 30;
const diasOcupados = 6; // exemplo
const ocupacao = ((diasOcupados / diasNoMes) * 100).toFixed(0);
document.getElementById("ocupacaoMes").innerText = ocupacao + "%";

// Lista reservas semana
const tabela = document.getElementById("listaReservasSemana");

reservas.forEach(r => {
  const row = `
    <tr>
      <td>${r.nome}</td>
      <td>${r.entrada}</td>
      <td>${r.saida}</td>
      <td>${r.pessoas}</td>
    </tr>
  `;
  tabela.innerHTML += row;
});