// Ver mais / ver menos

document.addEventListener('DOMContentLoaded', function() {
    const btnLeiaMais = document.getElementById('btn-leia-mais');
    const pratosExtras = document.querySelectorAll('.prato-extra');

    if(btnLeiaMais) {
        btnLeiaMais.addEventListener('click', function() {
            pratosExtras.forEach(prato => {
                // Toggle remove a classe d-none se ela existir, ou adiciona se não existir
                prato.classList.toggle('d-none');
            });

            // Troca o texto do botão
            if (btnLeiaMais.innerText === 'Ver cardápio completo') {
                btnLeiaMais.innerText = 'Ver menos';
            } else {
                btnLeiaMais.innerText = 'Ver cardápio completo';
            }
        });
    }
});

//Formulário de reservas 

const formReservas = document.getElementById('form-reservas');

if(formReservas) {
    formReservas.addEventListener('submit', function(event) {
        // Impede o envio padrão do formulário (recarregar a página)
        event.preventDefault();

        // Captura os valores dos campos
        const nome = document.getElementById('inputNome').value;
        const data = document.getElementById('inputData').value;
        const horario = document.getElementById('inputHorario').value;

        // Validação simples (embora o HTML já tenha 'required')
        if (nome && data && horario) {
            // Formata a data para o padrão brasileiro
            const dataFormatada = new Date(data).toLocaleDateString('pt-BR');

            // Exibe mensagem de sucesso (Feedback ao usuário)
            alert(`Obrigado, ${nome}! \nSua pré-reserva para o dia ${dataFormatada} às ${horario} foi recebida com sucesso.\nEntraremos em contato por e-mail para confirmar.`);
            
            // Limpa o formulário
            formReservas.reset();
        } 
    });
}

// botão voltar ao topo 

const btnVoltarTopo = document.getElementById('btn-voltar-topo');

// Monitora a rolagem da página (scroll)
window.addEventListener('scroll', function() {
    // Se rolar mais de 300px, mostra o botão
    if (window.scrollY > 300) {
        btnVoltarTopo.style.display = 'block';
    } else {
        btnVoltarTopo.style.display = 'none';
    }
});

// Ação de clicar no botão
if(btnVoltarTopo) {
    btnVoltarTopo.addEventListener('click', function() {
        // Rola suavemente para o topo
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}