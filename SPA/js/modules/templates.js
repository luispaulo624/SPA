export const templateHome = `
    <h2>Página Inicial</h2>
    <p>Bem-vindo ao nosso site dinâmico!</p>
    <p>Use o menu acima para navegar pelas seções.</p>
`;

export const templateSobre = `
    <h2>Sobre Nós</h2>
    <p>Este projeto demonstra a implementação de uma SPA (Single Page Application) básica, manipulação do DOM e validação de formulários com JavaScript modular.</p>
`;

export const templateContato = `
    <h2>Formulário de Contato</h2>
    <p>Envie-nos uma mensagem. Todos os campos são obrigatórios.</p>
    
    <form id="contact-form" novalidate>
        <div>
            <label for="nome">Nome:</label>
            <input type="text" id="nome" name="nome" placeholder="Digite seu nome">
            <span class="error-message" id="error-nome"></span>
        </div>
        
        <div>
            <label for="email">E-mail:</label>
            <input type="text" id="email" name="email" placeholder="Digite seu e-mail">
            <span class="error-message" id="error-email"></span>
        </div>
        
        <button type="submit">Enviar</button>
    </form>
`;