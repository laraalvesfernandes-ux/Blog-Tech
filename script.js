const botoes = document.querySelectorAll("button");

botoes.forEach(function (botao) {

    let curtiu = false;

    botao.addEventListener("click", function () {

        const contador = botao.querySelector("span");

        if (!curtiu) {
            contador.textContent = Number(contador.textContent) + 1;
            curtiu = true;
        } else {
            contador.textContent = Number(contador.textContent) - 1;
            curtiu = false;
        }

    });

});