// ============================
// ELEMENTOS
// ============================

const tipo = document.getElementById("tipo");
const pessoasInput = document.getElementById("pessoas");
const checkinInput = document.getElementById("checkin");
const checkoutGroup = document.getElementById("checkoutGroup");
const regrasDiv = document.getElementById("regras");


const token = localStorage.getItem("token");

if (!token) {
  alert("Você precisa estar logado para agendar");
  window.location.href = "./login.html";
}

// ============================
// VER SE É FIM DE SEMANA
// ============================

function isFimDeSemana(data) {
  const dia = new Date(data).getDay();
  return dia === 0 || dia === 6;
}

// ============================
// ATUALIZA UI
// ============================

function atualizarRegras() {

  const tipoSelecionado = tipo.value;
  const data = checkinInput.value;

  // RESET PADRÃO
  regrasDiv.innerHTML = "";
  pessoasInput.min = 1;
  pessoasInput.max = 50;

  // ============================
  // DAY USE
  // ============================

  if (tipoSelecionado === "day_use") {

    // ESCONDE CHECKOUT COMPLETO
    checkoutGroup.style.display = "none";

    if (!data) {
      regrasDiv.innerHTML = "Selecione uma data para ver as regras.";
      return;
    }

    if (isFimDeSemana(data)) {

      regrasDiv.innerHTML = `
        Fim de semana:<br>
        • Mínimo 40 pessoas<br>
        • Pode adicionar pessoas extras
      `;

      pessoasInput.min = 40;
      pessoasInput.value = 40;

    } else {

      regrasDiv.innerHTML = `
        Dia de semana:<br>
        • Valores variam conforme o número de pessoas
      `;

    }
  }

  // ============================
  // PERNOITE
  // ============================

  if (tipoSelecionado === "pernoite") {

    // MOSTRA CHECKOUT COMPLETO
    checkoutGroup.style.display = "block";

    regrasDiv.innerHTML = `
      Pernoite:<br>
      • Máximo 12 pessoas para dormir na casa
  
    `;

    pessoasInput.max = 12;
  }
  calcularPreco();
}

// ============================
// EVENTOS (IMPORTANTE)
// ============================

tipo.addEventListener("change", atualizarRegras);
checkinInput.addEventListener("change", atualizarRegras);

// ============================
// CALCULAR NOITES PERNOITE
// ============================

function calcularNoites(checkin, checkout) {
  const data1 = new Date(checkin);
  const data2 = new Date(checkout);

  const diff = data2 - data1;

  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// ============================
// CALCULAR PREÇO
// ============================

function calcularPreco() {

  const tipoSelecionado = tipo.value;
  const data = checkinInput.value;
  const pessoas = Number(pessoasInput.value);

  if (!data || !pessoas) {
    document.getElementById("preco").innerText = "R$ 0";
    return;
  }

  const fimDeSemana = isFimDeSemana(data);

  let total = 0;

  // ============================
  // DAY USE
  // ============================

  if (tipoSelecionado === "day_use") {

    if (fimDeSemana) {

      // base fixa
      total = 1200;

      // extra acima de 40
      console.log("Pessoas:", pessoas);
      if (pessoas > 40) {
        const extras = pessoas - 40;
        total += extras * 25; // valor por pessoa extra (ajustável)
      }

    } else {

      // tabela simples (tu pode ajustar depois)
      if (pessoas <= 2) total = 300;
      else if (pessoas <= 5) total = 450;
      else if (pessoas <= 10) total = 700;
      else if (pessoas <= 20) total = 1000;
      else if (pessoas <= 40) total = 1200;
      else {
        const extras = pessoas - 40;
        total = 1200 + extras * 25;
      }

    }

    document.getElementById("preco").innerText =
      "R$ " + total.toLocaleString("pt-BR");

  }

  // ============================
  // PERNOITE
  // ============================

  if (tipoSelecionado === "pernoite") {

    const checkout = document.getElementById("checkout").value;

    if (!checkout) {
      document.getElementById("preco").innerText = "Selecione o check-out";
      return;
    }

    const noites = calcularNoites(data, checkout);

    if (noites <= 0) {
      document.getElementById("preco").innerText = "Datas inválidas";
      return;
    }

    let valorDiaria = 0;

    if (fimDeSemana) {
      valorDiaria = 2500; // fim de semana
    } else {

      // dia de semana varia por pessoas
      if (pessoas <= 2) valorDiaria = 800;
      else if (pessoas <= 5) valorDiaria = 1200;
      else if (pessoas <= 10) valorDiaria = 1600;
      else valorDiaria = 2000;

    }

    if (noites === 1) {
      total = valorDiaria;
    } else {
      total = valorDiaria + (noites - 1) * (valorDiaria / 2);
    }


    document.getElementById("preco").innerText =
      `R$ ${total.toLocaleString("pt-BR")} (${noites + 1} diárias)`;
  }
}

tipo.addEventListener("change", calcularPreco);
checkinInput.addEventListener("change", calcularPreco);
document.getElementById("checkout").addEventListener("change", calcularPreco);
pessoasInput.addEventListener("input", calcularPreco);
pessoasInput.addEventListener("change", calcularPreco);

// RODA UMA VEZ AO CARREGAR
window.addEventListener("DOMContentLoaded", atualizarRegras);

  // ============================
  // REQUISIÇÃO PARA O BACK
  // ============================


function sanitize(input) {
  return input.replace(/[<>"']/g, "");
}

const btn = document.getElementById("reservarBtn");

btn.addEventListener("click", async () => {

  const tipoValor = tipo.value;
  const dataInicio = checkinInput.value;
  const dataFim = document.getElementById("checkout").value || null;
  const pessoasValor = Number(pessoasInput.value);
  const motivoValor = sanitize(document.getElementById("motivo").value);

  if (!dataInicio || !pessoasValor) {
    alert("Preencha os campos obrigatórios");
    return;
  }

  if (tipoValor === "pernoite" && !dataFim) {
    alert("Informe o checkout");
    return;
  }


  const reserva = {
    tipo: tipoValor,
    dataInicio,
    dataFim,
    pessoas: pessoasValor,
    motivo: motivoValor
  };

  try {
    const response = await fetch("http://localhost:3000/agendamento", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(reserva)
    });

    const data = await response.json();

    if (response.ok) {
      alert("Reserva feita com sucesso!");
      console.log(data);
    } else {
      alert(data.error || "Erro ao reservar");
    }

  } catch (err) {
    console.error(err);
    alert("Erro ao conectar com o servidor");
  }


});
