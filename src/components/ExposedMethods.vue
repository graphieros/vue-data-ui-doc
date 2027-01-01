<script setup>
import { ref, computed } from "vue";
import { useMainStore } from "../stores";
import BaseExposedMethod from "./BaseExposedMethod.vue";
import ExposedGetImage from "./ExposedGetImage.vue";
import ExposedShowHide from "./ExposedShowHide.vue";

const props = defineProps({
    component: {
        type: String,
    },
    names: {
        type: Array,
        default() {
            return [];
        },
    },
    getImage: {
        type: Boolean,
        default: false,
    },
    showHideSeries: {
        type: Boolean,
        default: false,
    },
});

const store = useMainStore();
const translations = computed(() => store.translations);

const methodMap = computed(() => {
    return {
        fitToView: {
            name: "fitToView",
            description:
                translations.value.docs.emits.graph.fitToView[store.lang],
        },
        focusNode: {
            name: "focusNode",
            description:
                translations.value.docs.emits.graph.focusNode[store.lang],
        },
        resetLayout: {
            name: "resetLayout",
            description:
                translations.value.docs.emits.graph.resetLayout[store.lang],
        },
        toggleZoom: {
            name: "toggleZoom",
            description:
                translations.value.docs.emits.graph.toggleZoom[store.lang],
        },
        copyAlt: {
            name: "copyAlt",
            description:
                translations.value.docs.emits.graph.copyAlt[store.lang],
        },
        generatePdf: {
            name: "generatePdf",
            description: translations.value.docs.emits.generatePdf[store.lang],
        },
        generateCsv: {
            name: "generateCsv",
            description: translations.value.docs.emits.generateCsv[store.lang],
        },
        generateImage: {
            name: "generateImage",
            description:
                translations.value.docs.emits.generateImage[store.lang],
        },
        generateSvg: {
            name: "generateSvg",
            description: translations.value.docs.emits.generateSvg[store.lang],
        },
        toggleTable: {
            name: "toggleTable",
            description: translations.value.docs.emits.toggleTable[store.lang],
        },
        toggleStack: {
            name: "toggleStack",
            description: translations.value.docs.emits.toggleStack[store.lang],
        },
        toggleLabels: {
            name: "toggleLabels",
            description: translations.value.docs.emits.toggleLabels[store.lang],
        },
        toggleSort: {
            name: "toggleSort",
            description: translations.value.docs.emits.toggleSort[store.lang],
        },
        toggleTooltip: {
            name: "toggleTooltip",
            description:
                translations.value.docs.emits.toggleTooltip[store.lang],
        },
        toggleFullscreen: {
            name: "toggleFullscreen",
            description:
                translations.value.docs.emits.toggleFullscreen[store.lang],
        },
        toggleAnnotator: {
            name: "toggleAnnotator",
            description:
                translations.value.docs.emits.toggleAnnotator[store.lang],
        },
        focusLocation: {
            name: "focusLocation",
            description:
                translations.value.docs.emits.focusLocation[store.lang],
        },
        toggleAnimation: {
            name: "toggleAnimation",
            description:
                translations.value.docs.emits.toggleAnimation[store.lang],
        },
        pauseAnimation: {
            name: "pauseAnimation",
            description:
                translations.value.docs.emits.pauseAnimation[store.lang],
        },
        resumeAnimation: {
            name: "resumeAnimation",
            description:
                translations.value.docs.emits.resumeAnimation[store.lang],
        },
        toggleReadonly: {
            name: "toggleReadonly",
            description:
                translations.value.docs.emits.rating.toggleReadonly[store.lang],
        },
        autoSize: {
            name: "autoSize",
            description: translations.value.docs.emits.autoSize[store.lang],
        },
        resetZoom: {
            name: "resetZoom",
            description: translations.value.docs.emits.resetZoom[store.lang],
        },
        resetDrill: {
            name: "resetDrill",
            description: translations.value.docs.emits.resetDrill[store.lang],
        },
        zoomIn: {
            name: "zoomIn",
            description: translations.value.docs.emits.zoomIn[store.lang],
        },
        zoomOut: {
            name: "zoomOut",
            description: translations.value.docs.emits.zoomOut[store.lang],
        },
        switchDirection: {
            name: "switchDirection",
            description:
                translations.value.docs.emits.switchDirection[store.lang],
        },
        getData: {
            name: "getData",
            description: translations.value.docs.emits.getData[store.lang],
        },

        // VueUiTimer specials:
        start: {
            name: "start",
            description: translations.value.docs.emits.start[store.lang],
        },
        pause: {
            name: "pause",
            description: translations.value.docs.emits.pause[store.lang],
        },
        reset: {
            name: "reset",
            description: translations.value.docs.emits.reset[store.lang],
        },
        restart: {
            name: "restart",
            description: translations.value.docs.emits.restart[store.lang],
        },
        lap: {
            name: "lap",
            description: translations.value.docs.emits.lap[store.lang],
        },

        // VueUiLabel specials:
        reorder: {
            name: "reorder",
            description: translations.value.docs.emits.reorder[store.lang],
        },
    };
});
</script>

<template>
    <slot name="before" />
    <BaseExposedMethod
        v-for="m in names"
        :component="component"
        :name="m"
        :description="methodMap[m].description"
    />
    <ExposedShowHide v-if="showHideSeries" :component="component" />
    <ExposedGetImage v-if="getImage" :component="component" />
    <slot name="after" />
</template>
