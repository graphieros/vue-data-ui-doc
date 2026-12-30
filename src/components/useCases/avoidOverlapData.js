const dateFormat = new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
});

/** Formatted dates starting on January 1st 2026, one every `step` days. */
export function createDates(length, step = 1) {
    return Array.from({ length }, (_, i) =>
        dateFormat.format(new Date(Date.UTC(2026, 0, 1 + i * step))),
    );
}

/** Deterministic wavy series, so that examples look the same on each visit. */
export function createSeries({ length, base, amplitude, period, trend = 0 }) {
    return Array.from({ length }, (_, i) =>
        Math.round(
            base +
                trend * i +
                amplitude * Math.sin((2 * Math.PI * i) / period) +
                amplitude * 0.3 * Math.sin(i * 2.3),
        ),
    );
}
