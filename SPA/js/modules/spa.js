import { templateHome, templateSobre, templateContato } from './templates.js';
import { inicializarValidacaoContato } from './validation.js';

const routes = {
    '#home': templateHome,
    '#sobre': templateSobre,
    '#contato': templateContato
};

const container = document.getElementById('app-container');

export function handleRouteChange() {
    const hash = window.location.hash || '#home'; 
    
    const template = routes[hash]; 

    if (template) {
        container.innerHTML = template;

        if (hash === '#contato') {
            inicializarValidacaoContato();
        }
    } else {
        container.innerHTML = '<h2>404 - Página não encontrada</h2><p>O link que você tentou acessar não existe.</p>';
    }
}