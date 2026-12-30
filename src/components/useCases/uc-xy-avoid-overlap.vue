<script setup>
import AvoidOverlapExample from "./AvoidOverlapExample.vue";
import { createDates, createSeries } from "./avoidOverlapData.js";

const length = 90;
const dates = createDates(length);
const dataset = [
    {
        name: "Visitors",
        type: "line",
        smooth: true,
        series: createSeries({
            length,
            base: 1200,
            amplitude: 180,
            period: 7,
            trend: 6,
        }),
    },
    {
        name: "Sign-ups",
        type: "bar",
        series: createSeries({
            length,
            base: 240,
            amplitude: 60,
            period: 7,
            trend: 2,
        }),
    },
];

function createConfig({ labels, isDarkMode, backgroundColor }) {
    return {
        theme: isDarkMode ? "dark" : "",
        chart: {
            backgroundColor,
            title: { text: "Daily website traffic" },
            grid: {
                labels: { xAxisLabels: { values: dates, ...labels } },
            },
            zoom: { show: true, minimap: { show: true } },
        },
    };
}
</script>

<template>
    <AvoidOverlapExample
        component="VueUiXy"
        labels-path="chart.grid.labels.xAxisLabels"
        source="uc-xy-avoid-overlap.vue"
        :dataset="dataset"
        :create-config="createConfig"
    />
</template>
