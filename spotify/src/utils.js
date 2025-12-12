
export function formatDuration(ms) {
    if (!ms) return '0:00';
    
    const minutes = Math.floor(ms / 60000);
    const seconds = ((ms % 60000) / 1000).toFixed(0);
    
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

export function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bună dimineața';
    if (hour < 18) return 'Bună ziua';
    return 'Bună seara';
}