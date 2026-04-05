import { getUI } from './src/view/ui.js';
import { initGame } from './src/controller/gameController.js';

const ui = getUI();
initGame(ui);