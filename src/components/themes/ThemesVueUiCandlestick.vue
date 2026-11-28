<script setup>
import { ref } from "vue";
import BaseThemeUnit from "./BaseThemeUnit.vue";
import { generateRandomCandlestickData } from "../../generateRandomCandlestickData.js";

const dataset = ref(generateRandomCandlestickData({ count: 60 }));

const config = ref({
    style: {
        title: {
            text: "Title",
            subtitle: {
                text: "Subtitle",
            },
        },
        layout: {
            grid: {
                xAxis: {
                    dataLabels: {
                        showOnlyAtModulo: true,
                        modulo: 12,
                        datetimeFormatter: {
                            enable: true,
                            locale: "en",
                            useUTC: false,
                            januaryAsYear: false,
                            options: {
                                year: "yyyy",
                                month: `MMM 'yy`,
                                day: "dd MMM",
                                hour: "HH:mm",
                                minute: "HH:mm:ss",
                                second: "HH:mm:ss",
                            },
                        },
                    },
                },
            },
            volume: {
                show: true,
            },
        },
        zoom: {
            minimap: {
                show: true,
            },
            dragToZoom: {
                show: true,
            },
        },
    },
});
</script>

<template>
    <BaseThemeUnit
        :config="config"
        :dataset="dataset"
        component="VueUiCandlestick"
        componentTheme="vue_ui_candlestick"
    />
</template>
