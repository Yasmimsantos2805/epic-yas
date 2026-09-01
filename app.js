// --- CONFIGURAÇÃO GLOBAL DE ACESSIBILIDADE ---
let leituraAtiva = false; 
const botaoLeitura = document.getElementById('botao-leitura'); 
const sintetizador = window.speechSynthesis;

// Alternar o estado da leitura quando o botão for clicado [2]
botaoLeitura.addEventListener('click', () => { 
    leituraAtiva = !leituraAtiva; 
    botaoLeitura.classList.toggle('ativo'); 
    botaoLeitura.textContent = leituraAtiva ? 'Desativar Leitura' : 'Ativar Leitura'; 
});

// Função para converter texto em fala em português [3]
function lerTexto(texto) { 
    if (leituraAtiva) { 
        sintetizador.cancel(); // Interrompe a leitura anterior para evitar sobreposição [3]
        const fala = new SpeechSynthesisUtterance(texto); 
        fala.lang = 'pt-BR'; 
        sintetizador.speak(fala); 
    } 
}

// --- FUNÇÃO PRINCIPAL DE CRIAÇÃO DOS CARTÕES [2] ---
function criaCartao(categoria, pergunta, resposta) { 
    let container = document.getElementById('container'); 
    let cartao = document.createElement('article'); 
    cartao.className = 'cartao';

    // Estrutura interna com faces de pergunta e resposta [1, 2]
    cartao.innerHTML = `
        <div class="cartao__conteudo">
            <div class="cartao__conteudo__pergunta">
                <h3>${categoria}</h3>
                <p>${pergunta}</p>
            </div>
            <div class="cartao__conteudo__resposta">
                <h3>${categoria}</h3>
                <p>${resposta}</p>
            </div>
        </div>
    `;

    // 1. LEITURA AO PASSAR O MOUSE (HOVER) [3]
    const elementosTexto = cartao.querySelectorAll('h3, p');
    elementosTexto.forEach(elemento => {
        elemento.addEventListener('mouseenter', () => {
            lerTexto(elemento.innerText);
        });
    });

    // 2. LEITURA AO CLICAR (VIRA O CARTÃO E LÊ A RESPOSTA) [1, 2]
    cartao.addEventListener('click', () => {
        // Alterna a classe 'active' para girar o cartão via CSS [1]
        cartao.classList.toggle('active');

        // Se o modo de leitura estiver ligado, lê o conteúdo correspondente ao lado visível
        if (leituraAtiva) {
            if (cartao.classList.contains('active')) {
                // Se virou para a resposta, lê o texto da resposta
                lerTexto(resposta);
            } else {
                // Se voltou para a frente, lê a pergunta novamente
                lerTexto(pergunta);
            }
        }
    });

    container.appendChild(cartao); 
}