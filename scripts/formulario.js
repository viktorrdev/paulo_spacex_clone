// Aguarda todo o conteúdo HTML ser carregado antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // Seleciona o formulário da página
    const form = document.querySelector('form');

    // Seleciona a área onde os dados enviados serão exibidos
    const resultadoArea = document.querySelector('main > section > article:last-of-type');

    // Criar Overlay e Modal
    const overlay = document.createElement('section');
    const modal = document.createElement('section');

    // Adiciona os elementos criados ao final do body
    document.body.appendChild(overlay);
    document.body.appendChild(modal);

    // Define o conteúdo interno do modal
    modal.innerHTML = `
        <h2>Sucesso!</h2>
        <p>Seus dados foram enviados para a central da SpaceX.</p>
        <button>Fechar</button>
    `;

    // Seleciona o botão de fechar do modal
    const closeBtn = modal.querySelector('button');

    // Fecha o modal e o overlay ao clicar no botão
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        overlay.style.display = 'none';
    });

    // Verifica se o formulário existe na página
    if (form) {

        // Seleciona o botão de limpar
        const btnLimpar = form.querySelector('button[type="reset"]');

        // Verifica se o botão foi encontrado
        if (btnLimpar) {

            // Evento disparado ao clicar no botão limpar
            btnLimpar.addEventListener('click', () => {

                // Limpa também a área de resultados exibida na página
                if (resultadoArea) {
                    resultadoArea.innerHTML = '';
                    resultadoArea.style.display = 'none';
                }
            });
        }

        // Seleciona o campo de data
        const dateInput = form.querySelector('input[type="date"]');

        // Verifica se o campo existe
        if (dateInput) {

            // Data atual
            const today = new Date();

            // Data mínima permitida (120 anos atrás)
            const minDate = new Date();

            minDate.setFullYear(today.getFullYear() - 120);

            // Define a data máxima e mínima permitidas no input
            dateInput.max = today.toISOString().split('T')[0];
            dateInput.min = minDate.toISOString().split('T')[0];
        }

        // Evento de envio do formulário
        form.addEventListener('submit', (event) => {

            // Impede o recarregamento da página
            event.preventDefault();

            // Solicita confirmação antes do envio
            const confirmar = confirm('Deseja confirmar o envio dos dados?');

            // Cancela o processo caso o usuário não confirme
            if (!confirmar) return;

            // Captura todos os dados do formulário
            const formData = new FormData(form);

            // Objeto que armazenará os dados capturados
            const data = {};

            // Converte os dados do formulário em pares chave/valor
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Exibe os dados enviados na página
            exibirDados(data);

            // Exibe o modal e o overlay
            modal.style.display = 'block';
            overlay.style.display = 'block';

            // Limpa os campos do formulário após o envio
            form.reset();
        });
    }

    // Função responsável por exibir os dados enviados
    function exibirDados(data) {

        // Interrompe a execução caso a área de resultado não exista
        if (!resultadoArea) return;

        // Limpa qualquer conteúdo anterior
        resultadoArea.innerHTML = '';

        // Torna a área visível
        resultadoArea.style.display = 'block';

        // Cria o título da seção de resultados
        const titulo = document.createElement('h3');
        titulo.textContent = 'Dados Confirmados:';
        titulo.style.color = '#005288';
        titulo.style.marginBottom = '1.5rem';

        // Adiciona o título à área de resultados
        resultadoArea.appendChild(titulo);

        // Objeto com os nomes amigáveis dos campos
        const labels = {
            nome: 'Nome',
            email: 'E-mail',
            data: 'Data de Nascimento',
            interesse: 'Área de Interesse',
            mensagem: 'Mensagem'
        };

        // Percorre todos os dados enviados
        for (const key in data) {

            // Cria um parágrafo para cada informação
            const p = document.createElement('p');

            // Define o conteúdo do parágrafo
            p.innerHTML = `
                <strong style="color: #fff">
                    ${labels[key] || key}:
                </strong>
                ${data[key]}
            `;

            // Estilização visual do item exibido
            p.style.borderBottom = '1px solid #222';
            p.style.padding = '0.5rem 0';

            // Adiciona o parágrafo à área de resultados
            resultadoArea.appendChild(p);
        }

        // Faz a página rolar suavemente até a área de resultados
        resultadoArea.scrollIntoView({
            behavior: 'smooth'
        });
    }
});