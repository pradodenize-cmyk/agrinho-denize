/* ==========================
ACESSIBILIDADE
========================== */

const body = document.body;

let fontScale = 1;

/* Aumentar Fonte */

document
.getElementById("increaseFont")
.addEventListener("click", () => {

    fontScale += 0.1;

    document.documentElement
    .style
    .setProperty("--font-scale", fontScale);

});

/* Diminuir Fonte */

document
.getElementById("decreaseFont")
.addEventListener("click", () => {

    fontScale = Math.max(0.8, fontScale - 0.1);

    document.documentElement
    .style
    .setProperty("--font-scale", fontScale);

});

/* Tema Escuro / Claro */

document
.getElementById("toggleTheme")
.addEventListener("click", () => {

    body.classList.toggle("dark-mode");

});

/* ==========================
LEITURA DE VOZ
SpeechSynthesis API
========================== */

let speech = null;

document
.getElementById("readContent")
.addEventListener("click", () => {

    window.speechSynthesis.cancel();

    const content =
        document.getElementById("main-content").innerText;

    speech = new SpeechSynthesisUtterance(content);

    speech.lang = "pt-BR";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

});

/* Parar Leitura */

document
.getElementById("stopReading")
.addEventListener("click", () => {

    window.speechSynthesis.cancel();

});

/* ==========================
FORMULÁRIO
========================== */

const form = document.querySelector("form");

form.addEventListener("submit", function(event){

    event.preventDefault();

    alert(
        "Inscrição realizada com sucesso! Obrigado pelo interesse."
    );

    form.reset();

});

/* ==========================
COMENTÁRIOS
========================== */

const commentButton =
document.querySelector(".comments button");

const commentArea =
document.querySelector(".comments textarea");

commentButton.addEventListener("click", () => {

    if(commentArea.value.trim() === ""){
        alert("Digite um comentário.");
        return;
    }

    alert("Comentário enviado com sucesso!");

    commentArea.value = "";

});









































