<script setup>
import { ref } from "vue";
import BaseThemeUnit from "./BaseThemeUnit.vue";

const props = defineProps({
    dataset: {
        type: Array,
        default() {
            return [];
        },
    },
});

const config = ref({
    style: {
        chart: {
            title: {
                text: "Title",
                subtitle: {
                    text: "Subtitle",
                },
            },
        },
    },
});
</script>

<template>
    <BaseThemeUnit
        :config="config"
        :dataset="dataset"
        component="VueUiSunburst"
        componentTheme="vue_ui_sunburst"
    />
</template>
