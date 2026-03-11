const calendarEl = document.getElementById("calendar");
const monthTitle = document.getElementById("monthTitle");

let currentDate = new Date();

// Dados simulados
const reservas = [
  {
    nome: "Carlos Silva",
    inicio: "2026-03-10",
    fim: "2026-03-12",
    motivo: "Festa de Aniversário"
  },
  {
    nome: "Mariana Souza",
    inicio: "2026-03-14",
    fim: "2026-03-16",
    motivo: "Confraternização da Empresa"
  }
];

function renderCalendar() {
  calendarEl.innerHTML = "";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const monthName = currentDate.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric"
  });

  monthTitle.innerText =
    monthName.charAt(0).toUpperCase() + monthName.slice(1);

  // Ajustar para começar na segunda-feira
  let startDay = firstDayOfMonth.getDay();
  startDay = startDay === 0 ? 6 : startDay - 1;

  const totalDays = lastDayOfMonth.getDate();

  // Total de células (mínimo 35 ou 42 para fechar linhas)
  const totalCells = Math.ceil((startDay + totalDays) / 7) * 7;

  for (let i = 0; i < totalCells; i++) {
    const dayDiv = document.createElement("div");
    dayDiv.classList.add("day");

    const dayNumber = i - startDay + 1;
    const dayDate = new Date(year, month, dayNumber);

    if (dayNumber > 0 && dayNumber <= totalDays) {
      const isoDate = dayDate.toISOString().split("T")[0];

      const reserva = reservas.find(r =>
        isoDate >= r.inicio && isoDate <= r.fim
      );

      if (reserva) {
        dayDiv.classList.add("occupied");
        dayDiv.innerHTML = `
          <h3>${dayNumber}</h3>
          <span>${reserva.nome}</span>
          <span>${reserva.motivo}</span>
        `;
      } else {
        dayDiv.classList.add("free");
        dayDiv.innerHTML = `
          <h3>${dayNumber}</h3>
          <span>Livre</span>
        `;
      }
    } else {
      dayDiv.style.background = "#f5f5f5";
      dayDiv.style.opacity = "0.4";
    }

    calendarEl.appendChild(dayDiv);
  }
}

document.getElementById("prevWeek").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
});

document.getElementById("nextWeek").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
});

renderCalendar();