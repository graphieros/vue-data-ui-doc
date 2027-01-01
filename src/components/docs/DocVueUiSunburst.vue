<script setup>
import { copySelection } from "../../clipboard.js";

import { useDocConfigState } from "../../useDocConfigState";
import VueUiSunburstConfigFields from "./configuration/VueUiSunburstConfigFields.vue";
import { ref, watch, nextTick, computed, onMounted } from "vue";
import Box from "../Box.vue";
import { CopyIcon } from "vue-tabler-icons";
import { useMainStore } from "../../stores";
import ResponsiveUnit from "./responsive/ResponsiveUnit.vue";
import { useConfig } from "../../assets/useConfig";
import BaseDocHeaderActions from "../BaseDocHeaderActions.vue";
import { useConfigCode } from "../../useConfigCode";
import BaseRandomButton from "../BaseRandomButton.vue";
import BaseViewExampleButton from "../BaseViewExampleButton.vue";
import BaseSlotDocumenter from "../BaseSlotDocumenter.vue";
import useMobile from "../../useMobile";
import DocSnapper from "../DocSnapper.vue";
import ExposedMethods from "../ExposedMethods.vue";
import Rater from "../Rater.vue";
import BaseDocTitle from "../BaseDocTitle.vue";
import CodeParser from "../customization/CodeParser.vue";
import BaseMigrationInfo from "../BaseMigrationInfo.vue";
import BaseCard from "../BaseCard.vue";
import UserOptionCallbacks from "../UserOptionCallbacks.vue";
import { useRouter } from "vue-router";
import BaseDocDescription from "../BaseDocDescription.vue";
import ThemesVueUiSunburst from "../themes/ThemesVueUiSunburst.vue";
import ComponentEmits from "../ComponentEmits.vue";
import BaseSlotsImplementationLink from "../Base/BaseSlotsImplementationLink.vue";
import DebugHint from "../DebugHint.vue";
import BaseCopyConfig from "../BaseCopyConfig.vue";
import { COLOR_PICKER_PALETTE } from "../../consts.js";

const mainConfig = useConfig();

const store = useMainStore();
const key = ref(0);
const translations = computed(() => store.translations);

onMounted(() => (store.docSnap = false));
const { isMobile } = useMobile();

watch(
    () => store.isDarkMode,
    (val) => {
        nextTick(() => {
            key.value += 1;
        });
    },
);

const isDarkMode = computed(() => {
    return store.isDarkMode;
});

const dataset = ref([
    {
        name: "Research",
        children: [
            {
                name: "Labs",
                children: [
                    { name: "Equipment", value: 42 },
                    { name: "Materials", value: 23 },
                    { name: "Safety", value: 11 },
                ],
            },
            { name: "Fieldwork", value: 34 },
            { name: "Publishing", value: 18 },
        ],
    },
    {
        name: "Teaching",
        children: [
            {
                name: "Science",
                children: [
                    { name: "Physics", value: 26 },
                    { name: "Biology", value: 21 },
                    { name: "Chemistry", value: 17 },
                ],
            },
            {
                name: "Arts",
                children: [
                    { name: "Music", value: 15 },
                    { name: "Design", value: 19 },
                ],
            },
            { name: "Languages", value: 22 },
        ],
    },
    {
        name: "Campus",
        children: [
            { name: "Housing", value: 38 },
            { name: "Energy", value: 24 },
            { name: "Catering", value: 16 },
        ],
    },
    { name: "Library", value: 28 },
]);

const configState = useDocConfigState(isDarkMode);
const config = computed({
    get: () =>
        configState.get({
            devHints: { enable: false },
            debug: false,
            loading: false,
            responsive: false,
            a11y: {
                includeTable: false,
                translations: {
                    keyboardNavigation:
                        "Use the left and right arrow keys to move between siblings, up and down to move between levels, Enter to drill down, and Escape to clear the selection",
                    tableAvailable:
                        "A data table for this chart is available below.",
                    tableCaption: "Chart data table",
                },
            },
            transitions: {
                enable: true,
                pauseOnLoad: true,
                pauseOnDatasetChange: false,
                activationDelayMs: 300,
            },
            userOptions: {
                annotator: {
                    showGroupActions: true,
                    useOutline: true,
                    outlineThickness: 1,
                    outlineColor: null,
                },
                annotatorPalette: COLOR_PICKER_PALETTE,
                show: true,
                showOnChartHover: false,
                keepStateOnChartLeave: true,
                position: "right",
                useCursorPointer: false,
                buttons: {
                    tooltip: true,
                    pdf: true,
                    img: true,
                    csv: true,
                    table: true,
                    fullscreen: true,
                    annotator: true,
                    svg: true,
                    altCopy: false,
                },
                buttonTitles: {
                    open: "Open options",
                    close: "Close options",
                    tooltip: "Toggle tooltip",
                    pdf: "Download PDF",
                    csv: "Download CSV",
                    img: "Download PNG",
                    table: "Toggle table",
                    fullscreen: "Toggle fullscreen",
                    annotator: "Toggle annotator",
                    svg: "Download SVG",
                    altCopy: "Copy alt text",
                },
                print: {
                    scale: 2,
                    orientation: "auto",
                    overflowTolerance: 0.2,
                },
            },
            style: {
                fontFamily: "inherit",
                chart: {
                    backgroundColor: isDarkMode.value ? "#2A2A2A" : "#f3f4f6",
                    color: isDarkMode.value ? "#CCCCCC" : "#2D353C",
                    height: 500,
                    width: 500,
                    padding: { top: 12, left: 12, bottom: 12, right: 12 },
                    layout: {
                        sorted: true,
                        maxDepth: 0,
                        startAngle: 0,
                        innerRadiusRatio: 0.2,
                        arcs: {
                            stroke: isDarkMode.value ? "#2A2A2A" : "#f3f4f6",
                            strokeWidth: 1,
                            lightenRatio: 0.15,
                            selected: {
                                stroke: isDarkMode.value
                                    ? "#2A2A2A"
                                    : "#f3f4f6",
                                strokeWidth: 1,
                                unselectedOpacity: 0.4,
                            },
                        },
                        labels: {
                            show: true,
                            fontSize: 14,
                            minFontSize: 8,
                            bold: false,
                            showValue: false,
                            hideUnderProportion: 0,
                            prefix: "",
                            suffix: "",
                            rounding: 0,
                            formatter: null,
                        },
                        center: {
                            show: true,
                            totalLabel: "Total",
                            name: {
                                show: true,
                                color: isDarkMode.value ? "#CCCCCC" : "#2D353C",
                                fontSize: 14,
                                bold: false,
                            },
                            value: {
                                show: true,
                                color: isDarkMode.value ? "#CCCCCC" : "#2D353C",
                                fontSize: 18,
                                bold: true,
                            },
                        },
                    },
                    legend: {
                        backgroundColor: isDarkMode.value
                            ? "#2A2A2A"
                            : "#F3F4F6",
                        color: isDarkMode.value ? "#CCCCCC" : "#2D353C",
                        show: true,
                        fontSize: 16,
                        bold: false,
                        roundingValue: 0,
                        roundingPercentage: 0,
                        showValue: true,
                        showPercentage: true,
                        position: "bottom",
                        selectAllToggle: {
                            show: false,
                            backgroundColor: isDarkMode.value
                                ? "#3A3A3A"
                                : "#E1E5E8",
                            color: isDarkMode.value ? "#CCCCCC" : "#1A1A1A",
                        },
                    },
                    title: {
                        text: "Title",
                        color: isDarkMode.value ? "#fafafa" : "#2D353C",
                        fontSize: 20,
                        bold: true,
                        textAlign: "center",
                        paddingLeft: 0,
                        paddingRight: 0,
                        subtitle: {
                            color: "#A1A1A1",
                            text: "Subtitle",
                            fontSize: 16,
                            bold: false,
                        },
                    },
                    tooltip: {
                        teleportTo: "body",
                        show: true,
                        color: isDarkMode.value ? "#CCCCCC" : "#2D353C",
                        backgroundColor: isDarkMode.value
                            ? "#2A2A2A"
                            : "#FFFFFF",
                        fontSize: 14,
                        showPercentage: true,
                        roundingValue: 0,
                        roundingPercentage: 0,
                        customFormat: null,
                        borderRadius: 4,
                        borderColor: isDarkMode.value ? "#3A3A3A" : "#e1e5e8",
                        borderWidth: 1,
                        backgroundOpacity: 30,
                        position: "center",
                        offsetY: 24,
                        offsetX: 0,
                        smooth: true,
                        smoothForce: 0.18,
                        smoothSnapThreshold: 0.25,
                    },
                },
            },
            table: {
                show: false,
                useDialog: false,
                responsiveBreakpoint: 400,
                columnNames: {
                    series: "Series",
                    value: "Value",
                    percentage: "Percentage",
                },
                th: {
                    backgroundColor: isDarkMode.value ? "#2A2A2A" : "#f3f4f6",
                    color: isDarkMode.value ? "#CCCCCC" : "#2D353C",
                    outline: "none",
                },
                td: {
                    backgroundColor: isDarkMode.value ? "#2A2A2A" : "#f3f4f6",
                    color: isDarkMode.value ? "#CCCCCC" : "#2D353C",
                    outline: "none",
                    roundingValue: 0,
                    roundingPercentage: 0,
                },
            },
        }),
    set: configState.set,
});

function resetDefault() {
    configState.reset();
}

function forceChartUpdate() {
    key.value += 1;
}

function copyToClipboard(conf) {
    let selBox = document.createElement("textarea");
    selBox.style.position = "fixed";
    selBox.style.left = "0";
    selBox.style.top = "0";
    selBox.style.opacity = "0";
    selBox.value = JSON.stringify(conf);
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    copySelection();
    document.body.removeChild(selBox);
    store.copy();
}

const isFixed = ref(false);

function fixChart() {
    isFixed.value = !isFixed.value;
    store.docSnap = !store.docSnap;
}

const { configCode, showAllConfig } = useConfigCode();

function randomizeData() {
    const randomize = (nodes) =>
        nodes.map((node) =>
            node.children
                ? { ...node, children: randomize(node.children) }
                : { ...node, value: Math.round(Math.random() * 40) + 10 },
        );
    dataset.value = randomize(dataset.value);
}

const dsTypeCode = computed(() => {
    return `type VueUiSunburstDatasetItem = {
    name: string
    value?: number // Defaults to the sum of the children
    color?: string // Children without a color get a lighter shade
    children?: VueUiSunburstDatasetItem[]
}`;
});

const codeDataset = ref(`const dataset: VueUiSunburstDatasetItem[] = [
    {
        name: "Research",
        children: [
            {
                name: "Labs",
                children: [
                    { name: "Equipment", value: 42 },
                    { name: "Materials", value: 23 },
                    { name: "Safety", value: 11 },
                ],
            },
            { name: "Fieldwork", value: 34 },
            { name: "Publishing", value: 18 },
        ],
    },
    {
        name: "Teaching",
        children: [
            {
                name: "Science",
                children: [
                    { name: "Physics", value: 26 },
                    { name: "Biology", value: 21 },
                    { name: "Chemistry", value: 17 },
                ],
            },
            {
                name: "Arts",
                children: [
                    { name: "Music", value: 15 },
                    { name: "Design", value: 19 },
                ],
            },
            { name: "Languages", value: 22 },
        ],
    },
    {
        name: "Campus",
        children: [
            { name: "Housing", value: 38 },
            { name: "Energy", value: 24 },
            { name: "Catering", value: 16 },
        ],
    },
    { name: "Library", value: 28 },
]`);

const box = ref(null);

function setActiveTab(tab) {
    if (!box.value) return;
    box.value.setActiveTab(tab);
}

const router = useRouter();
function goToPage(route) {
    router.push(route);
}

const customFormatCode =
    ref(`customFormat: ({ seriesIndex, datapoint, series, config }) => {
    // ${translations.value.customFormatArgs[store.lang]}
    const content = "My custom content";
    return \`<div>\${content}</div>\`;
}`);
</script>

<template>
    <div dir="ltr">
        <BaseDocTitle name="VueUiSunburst" />

        <BaseDocDescription
            :text="translations.docs.tooltips.sunburst[store.lang]"
        />

        <BaseDocHeaderActions
            targetLink="vue-ui-sunburst"
            targetMaker="VueUiSunburst"
            :configSource="mainConfig.vue_ui_sunburst"
        />

        <div :class="`transition-all mx-auto w-full sm:w-2/4`">
            <DocSnapper
                component="vue_ui_sunburst"
                :config="config"
                :isFixed="isFixed"
                :disabled="!isFixed || isMobile"
                @fixChart="fixChart"
                @resetDefault="resetDefault"
                @copyToClipboard="copyToClipboard(config)"
            >
                <BaseCard dir="ltr">
                    <VueDataUi
                        component="VueUiSunburst"
                        :dataset="dataset"
                        :config="config"
                        :key="key"
                    />
                </BaseCard>
            </DocSnapper>
            <BaseRandomButton @click="randomizeData" />
        </div>

        <div class="w-full flex justify-center mt-6">
            <BaseViewExampleButton
                link="/examples/categories#vue-ui-sunburst"
            />
        </div>

        <Rater itemId="vue_ui_sunburst" />

        <BaseMigrationInfo debug padding />

        <Box
            ref="box"
            showEmits
            showSlots
            showTooltip
            showCallbacks
            showThemes
            showResponsive
            schema="vue_ui_sunburst"
            signInfo="positiveOnly"
        >
            <template #dataset>
                <div class="w-full overflow-x-auto">
                    <CodeParser
                        language="typescript"
                        @copy="store.copy()"
                        :content="dsTypeCode"
                        :title="translations.docs.datastructure[store.lang]"
                        class="my-6"
                    />
                </div>

                <div class="w-full overflow-x-auto">
                    <CodeParser
                        language="typescript"
                        @copy="store.copy()"
                        :content="codeDataset"
                        :title="translations.docs.example[store.lang]"
                    />
                </div>
            </template>

            <template #configuration>
                <DebugHint
                    component="VueUiSunburst"
                    configType="VueUiSunburstConfig"
                />

                <BaseCopyConfig :config="config" @reset="resetDefault" />

                <div class="mt-4">
                    TS type:
                    <code class="text-app-blue">VueUiSunburstConfig</code>
                </div>

                <div class="my-4">
                    Toggle tree view:
                    <input type="checkbox" v-model="showAllConfig" />
                </div>

                <code ref="configCode">
                    <VueUiSunburstConfigFields
                        :config="config"
                        :context="{
                            forceChartUpdate,
                            goToPage,
                            setActiveTab,
                            store,
                            translations,
                        }"
                    />
                </code>
            </template>

            <template #events-and-methods>
                <ComponentEmits
                    component="VueUiSunburst"
                    :names="['selectLegend', 'selectDatapoint', 'copyAlt']"
                />

                <ExposedMethods
                    component="VueUiSunburst"
                    getImage
                    showHideSeries
                    :names="[
                        'generatePdf',
                        'generateCsv',
                        'generateImage',
                        'generateSvg',
                        'toggleTable',
                        'toggleTooltip',
                        'toggleAnnotator',
                        'toggleFullscreen',
                        'copyAlt',
                        'resetDrill',
                    ]"
                />

                <div class="pt-4 border-t border-gray-700 overflow-x-auto">
                    <div><code>getData</code></div>
                    <div class="text-gray-400 ps-5 mb-4">
                        {{ translations.docs.emits.xy.getData[store.lang] }}
                    </div>
                    <pre>
    <span class="text-black dark:text-app-green">Using composition API:</span>
    <code>
        <span class="text-gray-400">&lt;script setup&gt;</span>
            import { ref, onMounted } from "vue";

            const sunburstChart = ref(null);
            const sunburstDataset = ref([]);

            onMounted(async () => {
                sunburstDataset.value = await sunburstChart.value.getData();
            });

            const config = ref({
                <span class="text-gray-500">// {{ translations.docs.comments.yourConfigHere[store.lang] }}</span>
            });
            const dataset = ref([
                <span class="text-gray-500">// {{ translations.docs.comments.yourDatasetHere[store.lang] }}</span>
            ]);

        <span class="text-gray-400">&lt;/script&gt;</span>

        <span class="text-gray-400">&lt;template&gt;</span>
            &lt;VueUiSunburst
                ref="sunburstChart"
                :config="config"
                :dataset="dataset"
            /&gt;
        <span class="text-gray-400">&lt;/template&gt;</span>
    </code>
    <span class="text-black dark:text-app-green">Using options API:</span>
    <code>
        <span class="text-gray-400">&lt;template&gt;</span>
            &lt;VueUiSunburst
                ref="sunburstChart"
                :config="config"
                :dataset="dataset"
            /&gt;
        <span class="text-gray-400">&lt;/template&gt;</span>

        <span class="text-gray-400">&lt;script&gt;</span>
            export default {
                data() {
                    return {
                        sunburstDataset: [],
                        config: {
                            <span class="text-gray-500">// {{ translations.docs.comments.yourConfigHere[store.lang] }}</span>
                        },
                        dataset: [
                            <span class="text-gray-500">// {{ translations.docs.comments.yourDatasetHere[store.lang] }}</span>
                        ]
                    }
                },
                async mounted () {
                    this.sunburstDataset = await this.$refs.sunburstChart.getData();
                }
            }
        <span class="text-gray-400">&lt;/script&gt;</span>
    </code>
    </pre>
                </div>
            </template>

            <template #slots>
                <BaseSlotDocumenter
                    componentName="VueUiSunburst"
                    :types="[
                        'svg-underlayer',
                        'hint',
                        'svg',
                        'center',
                        'legend',
                        'tooltip-before',
                        'tooltip',
                        'tooltip-after',
                        'watermark',
                        'source',
                        'breadcrumb-label',
                        'breadcrumb-arrow',
                        'user-menu',
                        'annotator-actions',
                    ]"
                >
                    <template #top>
                        <BaseSlotsImplementationLink
                            link="https://github.com/graphieros/vue-data-ui/blob/master/ts-playground/src/components/charts/ts-vue-ui-sunburst.vue"
                        />
                    </template>
                </BaseSlotDocumenter>
            </template>

            <template #custom-tooltip>
                <h3 class="mb-4">
                    {{ translations.customFormat[store.lang] }}
                </h3>
                <code class="text-gray-500 dark:text-[#8A8A8A]"
                    >config.style.chart.tooltip.customFormat</code
                >
                <CodeParser
                    class="mt-4"
                    language="javascript"
                    :content="customFormatCode"
                />

                <h3 class="my-4">
                    {{ translations.customFormatCss[store.lang] }}
                </h3>
                <CodeParser
                    language="css"
                    content=".vue-data-ui-custom-tooltip{ }"
                />
            </template>

            <template #themes>
                <ThemesVueUiSunburst :dataset="dataset" />
            </template>

            <template #responsive>
                <ResponsiveUnit>
                    <template #chart>
                        <VueDataUi
                            component="VueUiSunburst"
                            :dataset="dataset"
                            :config="{
                                ...config,
                                responsive: true,
                            }"
                            :key="key"
                        />
                    </template>
                </ResponsiveUnit>
            </template>

            <template #callbacks>
                <UserOptionCallbacks
                    :items="[
                        'annotator',
                        'csv',
                        'fullscreen',
                        'img',
                        'pdf',
                        'table',
                        'tooltip',
                        'svg',
                        'altCopy',
                    ]"
                />
            </template>
        </Box>
    </div>
</template>
