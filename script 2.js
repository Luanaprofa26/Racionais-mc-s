document.addEventListener('DOMContentLoaded', function () {
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');

    // Controle de visibilidade do menu de acessibilidade
    botaoDeAcessibilidade.addEventListener('click', function () {
        botaoDeAcessibilidade.classList.toggle('rotacao-botao');
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
    });

    // Definindo a referência para os botões de aumentar e diminuir fonte
    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');

    // Tamanho de fonte inicial
    let tamanhoAtualFonte = parseFloat(getComputedStyle(document.body).fontSize) / 16; // pega o valor da fonte padrão (1rem = 16px)

    // Função para atualizar o tamanho da fonte
    function atualizarTamanhoFonte() {
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
    }

    // Evento para aumentar o tamanho da fonte
    aumentaFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte += 0.1;
        atualizarTamanhoFonte();
    });

    // Evento para diminuir o tamanho da fonte
    diminuiFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte -= 0.1;
        if (tamanhoAtualFonte < 0.8) { // Impede que o tamanho da fonte fique muito pequeno
            tamanhoAtualFonte = 0.8;
        }
        atualizarTamanhoFonte();
    });

    // Define o tamanho de fonte inicial ao carregar a página
    atualizarTamanhoFonte();
});
