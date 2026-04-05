export const MIN_BPM = 50;
export const MAX_BPM = 240;

export function generateBpm(level) {
    const random = Math.floor(Math.random() * (MAX_BPM - MIN_BPM + 1)) + MIN_BPM

    switch (level) {
        case 'easy':
            return random - (random % 10)
        case 'medium':
            return random - (random % 5)
        case 'hard':
        default:
            return random
    }
}

export function checkBpm(userBpm, actualBpm) {
    const diff = Math.abs(userBpm - actualBpm);

    if (diff === 0) return { message: '🔥 идеально', diff };
    if (diff <= 5) return { message: '👍 близко', diff };
    if (diff <= 10) return { message: '👌 нормально', diff };

    return { message: '❌ мимо', diff };
}
