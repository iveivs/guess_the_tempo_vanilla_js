export function createMetronome(audioSrc, onTick) {
    const sound = new Audio(audioSrc);
    sound.preload = 'auto';

    let isRunning = false;

    function playClick() {
        sound.currentTime = 0;
        sound.play();
    }

    function start(bpm) {
        const interval = 60000 / bpm;
        let expected = performance.now() + interval;

        isRunning = true;

        function step() {
            if (!isRunning) return;

            const drift = performance.now() - expected;

            playClick();
            if (onTick) onTick();

            expected += interval;
            setTimeout(step, Math.max(0, interval - drift));
        }

        setTimeout(step, interval);
    }

    function stop() {
        isRunning = false;
    }

    return { start, stop };
}