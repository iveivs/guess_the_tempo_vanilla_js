export function getUI() {
    return {
        level: document.getElementById('level'),
        input: document.getElementById('bpmInput'),
        result: document.getElementById('result'),
        tempo: document.getElementById('tempo'),
    };
}

export function showResult(resultEl, tempoEl, message, diff, bpm) {
    resultEl.textContent = `${message} (разница: ${diff})`;
    tempoEl.textContent = `темп: ${bpm}`;
}

// export function resetResult(resultEl) {
//     resultEl.textContent = '';
// }

export function resetUI(resultEl, tempoEl, inputEl) {
    resultEl.textContent = '';
    tempoEl.textContent = '?';
    inputEl.value = '';
}