<script setup>
import { computed, ref } from "vue";
import { useMainStore } from "../../stores";
import { avoidOverlapTranslations } from "../../translations/avoidOverlap.js";
import UseCaseTitle from "./UseCaseTitle.vue";
import CodeParser from "../customization/CodeParser.vue";

const props = defineProps({
    component: { type: String, required: true },
    dataset: { type: Array, required: true },
    /** Receives { labels, isDarkMode, backgroundColor }, returns the chart config */
    createConfig: { type: Function, required: true },
    /** Path of the object holding the time labels config, e.g. "chart.grid.labels.xAxisLabels" */
    labelsPath: { type: String, required: true },
    source: { type: String, required: true },
});

const store = useMainStore();
const text = computed(
    () => avoidOverlapTranslations[store.lang] ?? avoidOverlapTranslations.en,
);
const enable = ref(true);
const minGap = ref(8);
const labels = computed(() => ({
    rotation: -30,
    // A fixed rotation is used instead, so that label spacing accounts for it
    autoRotate: { enable: false },
    showFirstAndLast: true,
    avoidOverlap: { enable: enable.value, minGap: minGap.value },
}));

const config = computed(() =>
    props.createConfig({
        labels: labels.value,
        isDarkMode: store.isDarkMode,
        backgroundColor: store.isDarkMode ? "#2A2A2A" : "#FFFFFF",
    }),
);

const code = computed(() => {
    const nested = props.labelsPath
        .split(".")
        .reduceRight((value, key) => ({ [key]: value }), labels.value);
    const literal = JSON.stringify(nested, null, 4)
        .replace(/"(\w+)":/g, "$1:")
        .replace(/([}\w])$/gm, "$1,")
        .replace(/,$/, "");
    return `const config = ref(${literal});`;
});
</script>

<template>
    <section class="mb-12">
        <UseCaseTitle>
            <template #title>{{ text.title }}</template>
            <template #description
                >{{ text.description }} {{ text.illustrative }}</template
            >
        </UseCaseTitle>
        <div dir="ltr" class="flex flex-wrap items-center gap-6 mb-4 font-mono">
            <label class="flex items-center gap-2 cursor-pointer">
                <input
                    v-model="enable"
                    type="checkbox"
                    class="accent-app-blue"
                />
                avoidOverlap.enable
            </label>
            <label class="flex items-center gap-2">
                avoidOverlap.minGap
                <input
                    v-model.number="minGap"
                    type="range"
                    min="0"
                    max="100"
                    :disabled="!enable"
                    class="accent-app-blue disabled:opacity-50"
                />
                <span class="w-8 tabular-nums">{{ minGap }}</span>
            </label>
        </div>
        <div
            dir="ltr"
            class="w-full rounded py-2 px-6 mb-6 bg-white dark:bg-[#2A2A2A]"
        >
            <VueDataUi
                :key="`${enable}_${store.isDarkMode}`"
                :component="component"
                :dataset="dataset"
                :config="config"
            />
        </div>
        <CodeParser
            :content="code"
            language="javascript"
            @copy="store.copy()"
        />
        <div class="flex justify-center mt-6">
            <a
                class="py-1 px-4 bg-gray-100 dark:bg-[#FFFFFF20] hover:bg-gray-200 dark:hover:bg-[#FFFFFF30] transition-colors"
                :href="`https://github.com/graphieros/vue-data-ui-doc/blob/master/src/components/useCases/${source}`"
                target="_blank"
                rel="noopener noreferrer"
                >{{ store.translations.githubCode[store.lang] }}</a
            >
        </div>
    </section>
</template>
