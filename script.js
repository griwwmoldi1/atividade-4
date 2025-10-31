/* =================================================== */
/* ATIVIDADE 3: JAVASCRIPT (VALIDAÇÃO E INTERATIVIDADE) */
/* =================================================== */

// Espera o documento carregar antes de rodar o JS
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONFIGURAÇÃO DO MENU MOBILE (Hambúrguer) ---
    configurarMenuMobile();
    
    
    // --- 2. VALIDAÇÃO DO FORMULÁRIO (Página de Cadastro) ---
    const form = document.querySelector('form');
    
    // Só roda o código de validação se estiver na página que tem um formulário
    if (form) {
        // Remove a validação nativa do navegador para usarmos o JS
        form.setAttribute('novalidate', true);
        
        // Adiciona ouvintes (listeners) para validar em tempo real
        document.getElementById('cpf').addEventListener('blur', validarCPF);
        document.getElementById('telefone').addEventListener('blur', validarTelefone);
        document.getElementById('cep').addEventListener('blur', validarCEP);

        // Ouve o evento de SUBMIT (envio)
        form.addEventListener('submit', (event) => {
            // Previne o envio padrão do formulário
            event.preventDefault();
            
            // Roda todas as validações
            if (validarFormularioCompleto(form)) {
                alert('Formulário enviado com sucesso! (Simulação JS)');
                form.reset(); // Limpa o formulário
                document.querySelectorAll('.error-message').forEach(e => e.remove());
                document.querySelectorAll('.invalido').forEach(e => e.classList.remove('invalido'));
            } else {
                alert('Por favor, corrija os campos inválidos destacados.');
            }
        });
    }
});


/* ================================= */
/* 1. FUNÇÕES DO MENU MOBILE */
/* ================================= */
function configurarMenuMobile() {
    const botaoToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu-principal');

    if (botaoToggle && menu) {
        botaoToggle.addEventListener('click', () => {
            // Alterna a classe que mostra/esconde o menu
            menu.classList.toggle('menu-open');
            
            // Atualiza o atributo de acessibilidade (ARIA)
            const isExpanded = menu.classList.contains('menu-open');
            botaoToggle.setAttribute('aria-expanded', isExpanded);
        });
    }
}


/* ================================= */
/* 2. FUNÇÕES DE VALIDAÇÃO GERAL */
/* ================================= */

// Função principal que checa todos os campos antes do envio
function validarFormularioCompleto(form) {
    let isFormValid = true;

    // Força a validação nativa (para campos 'required' e 'email')
    // Inputs visíveis que são inválidos
    const invalidNativeFields = form.querySelectorAll('input:not(:disabled):invalid');
    if (invalidNativeFields.length > 0) {
        isFormValid = false;
        // Foca no primeiro campo nativo inválido
        invalidNativeFields[0].focus();
    }
    
    // Força as validações customizadas (JS)
    // Usamos o '!' para inverter o resultado (se for false, vira true e entra no if)
    if (!validarCPF()) isFormValid = false;
    if (!validarTelefone()) isFormValid = false;
    if (!validarCEP()) isFormValid = false;
    
    return isFormValid;
}

// Função auxiliar para mostrar e esconder erros
function aplicarErro(inputElement, isErro, mensagem) {
    // Pega o <fieldset> ou <form> (o 'pai') do input
    const container = inputElement.closest('fieldset') || inputElement.closest('form'); 
    let errorText = container.querySelector(`#error-for-${inputElement.id}`);

    if (isErro) {
        inputElement.classList.add('invalido'); // Adiciona classe para o CSS (borda vermelha)
        
        // Cria a mensagem de erro se ela não existir
        if (!errorText) {
            errorText = document.createElement('span');
            errorText.className = 'error-message'; // Classe para estilizar
            errorText.id = `error-for-${inputElement.id}`; // ID para encontrar depois
            
            // Insere a mensagem logo após o input
            inputElement.insertAdjacentElement('afterend', errorText);
        }
        errorText.textContent = mensagem; // Define o texto da mensagem
    } else {
        inputElement.classList.remove('invalido');
        if (errorText) {
            errorText.remove(); // Remove a mensagem de erro
        }
    }
}


/* ================================= */
/* 3. FUNÇÕES DE VALIDAÇÃO ESPECÍFICAS */
/* ================================= */

// Validação de CPF (Formato e Algoritmo Básico)
function validarCPF() {
    const cpfInput = document.getElementById('cpf');
    if (!cpfInput) return true; // Se não achar o campo, não valida

    const cpfLimpo = cpfInput.value.replace(/[^\d]/g, ''); // Remove pontos e traços
    
    // Regex que checa se todos os dígitos são iguais (ex: 111.111.111-11)
    if (cpfLimpo.length !== 11 || /^(\d)\1+$/.test(cpfLimpo)) {
        aplicarErro(cpfInput, true, 'CPF inválido. Verifique os 11 dígitos.');
        return false;
    }
    
    // (Simulação de validação de dígito verificador - projetos reais usam um algoritmo completo)
    aplicarErro(cpfInput, false, '');
    return true;
}

// Validação de Telefone (Formato (XX) 9XXXX-XXXX)
function validarTelefone() {
    const telefoneInput = document.getElementById('telefone');
    if (!telefoneInput) return true;

    // Regex para validar telefone brasileiro (com ou sem 9º dígito)
    const regexTelefone = /^\(?([0-9]{2})\)?\s?([0-9]{4,5})-?([0-9]{4})$/;

    if (!regexTelefone.test(telefoneInput.value)) {
        aplicarErro(telefoneInput, true, 'Formato inválido. Use (XX) 9XXXX-XXXX.');
        return false;
    } else {
        aplicarErro(telefoneInput, false, '');
        return true;
    }
}

// Validação de CEP (Formato XXXXX-XXX)
function validarCEP() {
    const cepInput = document.getElementById('cep');
    if (!cepInput) return true;

    const regexCEP = /^\d{5}-?\d{3}$/; // Aceita 00000-000 ou 00000000

    if (!regexCEP.test(cepInput.value)) {
        aplicarErro(cepInput, true, 'Formato de CEP inválido. Use 00000-000.');
        return false;
    } else {
        aplicarErro(cepInput, false, '');
        return true;
    }
}