<script setup>
import AvoidOverlapExample from "./AvoidOverlapExample.vue";
import { createDates, createSeries } from "./avoidOverlapData.js";

const length = 52;
const weeks = createDates(length, 7);
const dataset = [
    {
        name: "Television",
        series: createSeries({ length, base: 520, amplitude: 70, period: 26 }),
    },
    {
        name: "Mobile",
        series: createSeries({ length, base: 340, amplitude: 45, period: 13 }),
    },
    {
        name: "Tablet",
        series: createSeries({ length, base: 150, amplitude: 25, period: 9 }),
    },
];

function createConfig({ labels, isDarkMode, backgroundColor }) {
    return {
        theme: isDarkMode ? "dark" : "",
        style: {
            chart: {
                backgroundColor,
                legend: { backgroundColor },
                lines: {
                    dataLabels: { show: false },
                    totalValues: { show: false },
                },
                title: { text: "Weekly streaming hours by device" },
                grid: { x: { timeLabels: { values: weeks, ...labels } } },
                zoom: { show: true, minimap: { show: true } },
            },
        },
    };
}
</script>

<template>
    <AvoidOverlapExample
        component="VueUiStackline"
        labels-path="style.chart.grid.x.timeLabels"
        source="uc-stackline-avoid-overlap.vue"
        :dataset="dataset"
        :create-config="createConfig"
    />
</template>
