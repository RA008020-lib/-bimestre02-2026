const botoes = document.querySelectorAll(".pergunta");

    botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const item = botao.parentElement;
        const sinal = botao.querySelector("span");

    item.classList.toggle("aberto");

        
    if (item.classList.contains("aberto")) {
        sinal.textContent = "−";
    } else {
        sinal.textContent = "+";
    }
    });
});