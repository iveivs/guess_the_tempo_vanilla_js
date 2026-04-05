import { generateBpm, checkBpm } from '../model/game.js';
import { createMetronome } from '../utils/metronome.js';
import { showResult, resetUI } from '../view/ui.js';

export function initGame(ui) {
    let currentBpm = null;
    let level = ui.level.value;

    const appEl = document.querySelector('.app');

    const metronome = createMetronome('./assets/metr4.mp3', () => {
        appEl.classList.remove('pulse');
        void appEl.offsetWidth; 
        appEl.classList.add('pulse');
    });

    ui.level.addEventListener('change', () => {
        level = ui.level.value;
    });

    window.toggleMetronome = function () {
        if (currentBpm !== null) {
            metronome.stop();
            currentBpm = null;
            ui.input.disabled = true;
            return;
        }

        resetUI(ui.result, ui.tempo, ui.input);

        currentBpm = generateBpm(level);
        metronome.start(currentBpm);

        ui.input.disabled = false;
        // ui.input.focus();
    };

    window.check = function (event) {
        event.preventDefault();

        const value = Number(ui.input.value);

        if (!currentBpm || isNaN(value)) return;

        const { message, diff } = checkBpm(value, currentBpm);

        showResult(ui.result, ui.tempo, message, diff, currentBpm);

        ui.input.value = '';
        ui.input.disabled = true;

        metronome.stop();
        currentBpm = null;
    };
}