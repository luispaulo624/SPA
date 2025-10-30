export function inicializarValidacaoContato() {
    
    const form = document.getElementById('contact-form');
    
    if (!form) return; 

    form.addEventListener('submit', function(event) {
        
        event.preventDefault(); 
        
        let formularioValido = true; 

        const nomeInput = document.getElementById('nome');
        const emailInput = document.getElementById('email');
        const nomeError = document.getElementById('error-nome');
        const emailError = document.getElementById('error-email');

        nomeError.textContent = '';
        nomeInput.classList.remove('input-error');
        emailError.textContent = '';
        emailInput.classList.remove('input-error');

        if (nomeInput.value.trim() === '') {
            formularioValido = false;
            nomeError.textContent = 'O campo nome é obrigatório.';
            nomeInput.classList.add('input-error'); 
        }

        if (emailInput.value.trim() === '') {
            formularioValido = false;
            emailError.textContent = 'O campo e-mail é obrigatório.';
            emailInput.classList.add('input-error');
        } else if (!validarEmail(emailInput.value)) {
            formularioValido = false;
            emailError.textContent = 'Por favor, insira um e-mail válido (ex: seu.email@provedor.com).';
            emailInput.classList.add('input-error');
        }

        if (formularioValido) {
            alert('Formulário enviado com sucesso!');
            form.reset(); 
        } else {
            console.log('Formulário com preenchimento incorreto.');
        }
    });
}

function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}