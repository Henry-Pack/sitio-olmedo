const motivo = document.getElementById("motivo");
const contador = document.getElementById("contador");

motivo.addEventListener("input", () => {
  contador.innerText = motivo.value.length;
});

function sanitizeInput(str) {
  return str.replace(/[<>]/g, "");
}

document.getElementById("reservarBtn").addEventListener("click", () => {

  const dados = {
    checkin: document.getElementById("checkin").value,
    checkout: document.getElementById("checkout").value,
    pessoas: document.getElementById("pessoas").value,
    motivo: sanitizeInput(motivo.value)
  };

  console.log("Dados enviados:", dados);

  alert("Reserva enviada com sucesso!");
});

const imagens = [
  "assets/casa.png",
  "assets/piscina.png",
  "assets/fogueira.png"
]

let index = 0

const imagemPrincipal = document.getElementById("imagemPrincipal")
const thumbs = document.querySelectorAll(".thumb")

function atualizarImagem() {

  imagemPrincipal.src = imagens[index]

  thumbs.forEach(t => t.classList.remove("active"))
  thumbs[index].classList.add("active")

}

document.getElementById("next").onclick = () => {

  index++

  if (index >= imagens.length) {
    index = 0
  }

  atualizarImagem()

}

document.getElementById("prev").onclick = () => {

  index--

  if (index < 0) {
    index = imagens.length - 1
  }

  atualizarImagem()

}

thumbs.forEach((thumb, i) => {

  thumb.addEventListener("click", () => {

    index = i
    atualizarImagem()

  })

})