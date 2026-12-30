<script setup>
import AvoidOverlapExample from "./AvoidOverlapExample.vue";
import { createDates, createSeries } from "./avoidOverlapData.js";

const length = 52;
const weeks = createDates(length, 7);
const dataset = [
    {
        name: "Hydro",
        series: createSeries({ length, base: 320, amplitude: 50, period: 52 }),
    },
    {
        name: "Wind",
        series: createSeries({ length, base: 240, amplitude: 70, period: 13 }),
    },
    {
        name: "Solar",
        series: createSeries({ length, base: 160, amplitude: 60, period: 40 }),
    },
];

function createConfig({ labels, isDarkMode, backgroundColor }) {
    return {
        theme: isDarkMode ? "dark" : "",
        style: {
            chart: {
                backgroundColor,
                legend: { backgroundColor },
                bars: {
                    dataLabels: { show: false },
                    totalValues: { show: false },
                },
                title: { text: "Weekly electricity production (MWh)" },
                grid: { x: { timeLabels: { values: weeks, ...labels } } },
                zoom: { show: true, minimap: { show: true } },
            },
        },
    };
}
</script>

<template>
    <AvoidOverlapExample
        component="VueUiStackbar"
        labels-path="style.chart.grid.x.timeLabels"
        source="uc-stackbar-avoid-overlap.vue"
        :dataset="dataset"
        :create-config="createConfig"
    />
</template>
