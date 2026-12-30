<script setup>
import AvoidOverlapExample from "./AvoidOverlapExample.vue";
import { createDates, createSeries } from "./avoidOverlapData.js";

const length = 60;
const dates = createDates(length);
const prices = createSeries({
    length: length + 1,
    base: 140,
    amplitude: 12,
    period: 24,
    trend: 0.5,
});
// [date, open, high, low, last, volume]
const dataset = dates.map((date, i) => {
    const open = prices[i];
    const last = prices[i + 1];
    return [
        date,
        open,
        Math.max(open, last) + 2 + (i % 3),
        Math.min(open, last) - 2 - (i % 4),
        last,
        10000 + (i % 7) * 1500,
    ];
});

function createConfig({ labels, isDarkMode, backgroundColor }) {
    return {
        theme: isDarkMode ? "dark" : "",
        style: {
            backgroundColor,
            title: { text: "Daily share price" },
            layout: {
                grid: {
                    xAxis: { dataLabels: labels },
                    yAxis: { scale: { min: 120 } },
                },
            },
            zoom: { show: true, minimap: { show: true } },
        },
    };
}
</script>

<template>
    <AvoidOverlapExample
        component="VueUiCandlestick"
        labels-path="style.layout.grid.xAxis.dataLabels"
        source="uc-candlestick-avoid-overlap.vue"
        :dataset="dataset"
        :create-config="createConfig"
    />
</template>
