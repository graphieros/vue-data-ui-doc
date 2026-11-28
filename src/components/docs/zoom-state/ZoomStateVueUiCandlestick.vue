<script setup>
import { ref, computed } from "vue";
import { useMainStore } from "../../../stores";
import { useCaseStore } from "../../../stores/cases";
import VueUiCandlestick from "vue-data-ui/vue-ui-candlestick";
import { generateRandomCandlestickData } from "../../../generateRandomCandlestickData.js";

const store = useMainStore();
const caseStore = useCaseStore();
const isDarkMode = computed(() => store.isDarkMode);
const selectedXIndex = ref(undefined);

const datasets = ref({
    A: generateRandomCandlestickData({ count: 60 }),
    B: generateRandomCandlestickData({ count: 60 }),
});

const config = computed(() => ({
    theme: isDarkMode.value ? "dark" : "",
    type: "ohlc",
    userOptions: { show: false },
    events: {
        datapointEnter: ({ seriesIndex }) => {
            selectedXIndex.value = seriesIndex;
        },
        datapointLeave: () => {
            selectedXIndex.value = undefined;
        },
    },
    style: {
        backgroundColor: isDarkMode.value ? "#2A2A2A" : "#FFFFFF",
        layout: {
            grid: {
                horizontalLines: { show: true },
                xAxis: {
                    dataLabels: {
                        showOnlyAtModulo: true,
                        rotation: -45,
                        autoRotate: {
                            enable: false,
                        },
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
                yAxis: {
                    position: "right",
                },
            },
            padding: {
                top: 42,
                right: 12,
                left: 36,
            },
        },
        tooltip: {
            backgroundColor: isDarkMode.value ? "#2A2A2A" : "#FFFFFF",
            backgroundOpacity: 0,
        },
        zoom: {
            autoFit: true,
            minimap: {
                show: true,
                additionalHeight: -12,
                frameColor: "transparent",
            },
            dragToZoom: {
                show: true,
            },
        },
    },
}));

const zoomState = ref(null);
</script>

<template>
    <div
        dir="ltr"
        class="mb-4 grid grid-cols-1 lg:grid-cols-2 gap-8 p-2 bg-[#FFFFFF] dark:bg-[#2A2A2A] rounded-lg"
    >
        <VueUiCandlestick
            :dataset="datasets.A"
            :config
            :selectedXIndex="selectedXIndex"
            v-model:zoomState="zoomState"
        />
        <VueUiCandlestick
            :dataset="datasets.B"
            :config
            :selectedXIndex="selectedXIndex"
            v-model:zoomState="zoomState"
        />
    </div>

    <a
        href="https://github.com/graphieros/vue-data-ui-doc/blob/master/src/components/docs/zoom-state/ZoomStateVueUiCandlestick.vue"
        target="_blank"
        class="underline text-app-blue mt-4"
        >{{ caseStore.code[store.lang] }}</a
    >
</template>
