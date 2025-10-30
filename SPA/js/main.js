import { handleRouteChange } from './modules/spa.js';

window.addEventListener('hashchange', handleRouteChange);
window.addEventListener('load', handleRouteChange);