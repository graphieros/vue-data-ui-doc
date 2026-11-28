export function generateRandomCandlestickData({
    count = 12,
    startDate = Date.UTC(2026, 0, 1), // starting date
    interval = 30 * 24 * 60 * 60 * 1000, // 1 month in ms
    startPrice = 100,
    volatility = 0.2, // 20% volatility
} = {}) {
    const data = [];
    let lastClose = startPrice;

    for (let i = 0; i < count; i++) {
        const timestamp = startDate + i * interval;
        const changePercent = (Math.random() - 0.5) * volatility;
        const open = lastClose;
        const close = open * (1 + changePercent);
        const high = Math.max(open, close) * (1 + Math.random() * volatility);
        const low = Math.min(open, close) * (1 - Math.random() * volatility);
        const volume = Math.round(1000 + Math.random() * 9000);

        data.push([
            timestamp,
            Math.round(open),
            Math.round(high),
            Math.round(low),
            Math.round(close),
            volume,
        ]);

        lastClose = close;
    }
    return data;
}
