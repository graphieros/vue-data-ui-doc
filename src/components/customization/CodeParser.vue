<script setup>
import { computed, watch, ref } from "vue";
import { VueHiCode } from "vue-hi-code";
import "vue-hi-code/style.css";
import { useMainStore } from "../../stores";
import { getAllTypes } from "../../emit-mapping";
import { getCopyFeedbackTarget } from "../../clipboard.js";

const props = defineProps({
    content: {
        type: [String, Number],
        required: true,
    },
    language: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        default: "",
    },
    withCopy: {
        type: Boolean,
        default: true,
    },
    noPointerEvents: {
        type: Boolean,
        default: false,
    },
    borderRadius: {
        type: String,
        default: "0.3rem",
    },
    fontSize: {
        type: String,
        default: "0.8rem",
    },
    lineHeight: {
        type: String,
        default: "1.4rem",
    },
    tw: {
        type: String,
        default: "",
    },
});

const emit = defineEmits(["copy"]);
let copyTarget;
function captureCopy(event) {
    if (event.target.closest?.(".code-copy"))
        copyTarget = getCopyFeedbackTarget();
}
function onCopy(content) {
    store.copy({ target: copyTarget });
    emit("copy", content);
}

const store = useMainStore();
const isDarkMode = computed(() => store.isDarkMode);
const step = ref(0);

const emitTypes = computed(() => {
    return getAllTypes();
});

const config = computed(() => {
    return {
        withLineNumbers: false,
        fontSize: props.fontSize,
        lineHeight: props.lineHeight,
        title: props.title,
        withCopy: props.withCopy,
        borderRadius: props.borderRadius,
        backgroundColor: isDarkMode.value ? "rgb(32, 32, 32)" : "#FAF9F9",
        baseTextColor: isDarkMode.value ? "#CCCCCC" : "#2A2A2A",
        copyIconColor: isDarkMode.value ? "#CCCCCC" : "#3A3A3A",
        colorFunction: isDarkMode.value ? "#DCDCAA" : "#559AD3",
        colorVariableKeyword: isDarkMode.value
            ? "#559AD3"
            : "rgb(161, 82, 152)",
        colorKeywords:
            props.language === "typescript"
                ? "#559AD3"
                : isDarkMode.value
                  ? "#B37BAE"
                  : "rgb(161, 82, 152)",
        colorString: isDarkMode.value ? "#CD9077" : "rgb(112, 168, 118)",
        colorNumber: isDarkMode.value ? "#AEC6A1" : "rgb(149, 116, 42)",
        colorBrackets: isDarkMode.value ? "#CCCCCC" : "#2A2A2A",
        colorPunctuation: isDarkMode.value ? "#E1E5E8" : "#3A3A3A",
        colorParenthesis: isDarkMode.value ? "#8A8A8A" : "#3A3A3A",
        colorTitle: isDarkMode.value ? "#CCCCCC" : "#1A1A1A",
        fontFamily: "JetBrainsMono",
        tsTypesCustom: [
            "VueUiSparklineDatasetItem",
            "VueUiSparklineConfig",
            "VueUiSparkbarDatasetItem",
            "VueUiSparkbarConfig",
            "VueUiSparkStackbarDatasetItem",
            "VueUiSparkStackbarConfig",
            "VueUiSparkHistogramDatasetItem",
            "VueUiSparkHistogramConfig",
            "VueUiSparkgaugeDataset",
            "VueUiSparkgaugeConfig",
            "VueUiSparkTrendConfig",
            "VueUiGizmoConfig",
            "VueUiKpiConfig",
            "VueUiQuickChartDataset",
            "VueUiQuickChartConfig",
            "VueUiXyDatasetItem",
            "VueUiXyConfig",
            "VueUiXyCanvasDatasetItem",
            "VueUiXyCanvasConfig",
            "VueUiHorizontalBarDatasetItem",
            "VueUiHorizontalBarConfig",
            "VueUiParallelCoordinatePlotDatasetItem",
            "VueUiParallelCoordinatePlotConfig",
            "VueUiFlowDatasetItem",
            "VueUiFlowConfig",
            "OHLC",
            "VueUiCandlestickConfig",
            "VueUiAgePyramidConfig",
            "VueUiStackbarDatasetItem",
            "VueUiStackbarConfig",
            "VueUiFunnelDatasetItem",
            "VueUiFunnelConfig",
            "VueUiHistoryPlotDatasetItem",
            "VueUiHistoryPlotConfig",
            "VueUiRidgelineDatasetItem",
            "VueUiRidgelineConfig",
            "VueUiDonutDatasetItem",
            "VueUiDonutConfig",
            "VueUiNestedDonutsDatasetItem",
            "VueUiNestedDonutsConfig",
            "VueUiWaffleDatasetItem",
            "VueUiWaffleConfig",
            "VueUiHeatmapDatasetItem",
            "VueUiHeatmapConfig",
            "VueUiTreemapDatasetItem",
            "VueUiSunburstDatasetItem",
            "VueUiTreemapConfig",
            "VueUiSunburstConfig",
            "VueUiRingsDatasetItem",
            "VueUiRingsConfig",
            "VueUiGalaxyDatasetItem",
            "VueUiGalaxyConfig",
            "VueUiDonutEvolutionDatasetItem",
            "VueUiDonutEvolutionConfig",
            "VueUiCirclePackDatasetItem",
            "VueUiCirclePackConfig",
            "VueUiGaugeDataset",
            "VueUiGaugeConfig",
            "VueUiBulletDataset",
            "VueUiBulletConfig",
            "VueUiOnionDatasetItem",
            "VueUiOnionConfig",
            "VueUiWheelDataset",
            "VueUiWheelConfig",
            "VueUiTiremarksDataset",
            "VueUiTiremarksConfig",
            "VueUiThermometerDataset",
            "VueUiThermometerConfig",
            "VueUiTimerConfig",
            "VueUiWordCloudDatasetItem",
            "VueUiWordCloudConfig",
            "VueUiRelationCircleDatasetItem",
            "VueUiRelationCircleConfig",
            "VueUiChordDataset",
            "VueUiChordConfig",
            "VueUiRadarDataset",
            "VueUiRadarConfig",
            "VueUiMoodRadarDataset",
            "VueUiMoodRadarConfig",
            "VueUiQuadrantDatasetItem",
            "VueUiQuadrantDatasetItem",
            "VueUiChestnutDatasetRoot",
            "VueUiChestnutConfig",
            "VueUiScatterDatasetItem",
            "VueUiScatterConfig",
            "VueUiMoleculeDatasetNode",
            "VueUiMoleculeConfig",
            "VueUiStripPlotDataset",
            "VueUiStripPlotConfig",
            "VueUiDumbbellDataset",
            "VueUiDumbbellConfig",
            "VueUiWorldDataset",
            "VueUiWorldConfig",
            "VueUi3dBarDataset",
            "VueUi3dBarConfig",
            "VueUiTableSparklineDatasetItem",
            "VueUiTableSparklineConfig",
            "VueUiTableHeatmapDatasetItem",
            "VueUiTableHeatmapConfig",
            "VueUiTableDataset",
            "VueUiTableConfig",
            "VueUiCarouselTableDataset",
            "VueUiCarouselTableConfig",
            "VueUiRatingDataset",
            "VueUiRatingConfig",
            "VueUiSmileyConfig",
            "VueUiAccordionConfig",
            "VueUiSkeletonConfig",
            "VueUiDashboardElement",
            "VueUiDashboardConfig",
            "VueUiAnnotatorDataset",
            "VueUiAnnotatorConfig",
            "VueUiDigitsConfig",
            "VueUiCursorConfig",
            "VueUiMiniLoaderConfig",
            "VueUiKpiConfig",
            "VueUiDagNode",
            "VueUiDagEdge",
            "VueUiDagDataset",
            "VueUiGeoDatasetItem",
            "VueUiStacklineDatasetItem",
            "VueUiBumpConfig",
            "VueUiBumpDatasetItem",
            "VueUiAgePyramidDataset",
            "VueUiDagConfig",
            "VueUiGeoConfig",
            "VueUiGizmoDataset",
            "VueUiQuadrantConfig",
            "VueUiStacklineConfig",
            "VueUiHillConfig",
            "VueUiHillDatasetItem",
            "VueUiDagFocusOnNodeOptions",
            "VueUiStackbarStandardDatasetItem",
            "VueUiStackbarWaterfallDatasetItem",
            "VueUiStackbarWaterfallKind",
            "VueUiStackbarDatasetItemWaterfallSeries",
            "VueUiStackbarWaterfallSegment",

            // components
            "VueUiSparkline",
            "VueUiSparkbar",
            "VueUiSparkStackbar",
            "VueUiSparkHistogram",
            "VueUiSparkgauge",
            "VueUiSparkTrend",
            "VueUiGizmo",
            "VueUiKpi",
            "VueUiQuickChart",
            "VueUiXy",
            "VueUiXyCanvas",
            "VueUiHorizontalBar",
            "VueUiParallelCoordinatePlot",
            "VueUiCandlestick",
            "VueUiAgePyramid",
            "VueUiStackbar",
            "VueUiStackline",
            "VueUiFunnel",
            "VueUiHistoryPlot",
            "VueUiRidgeline",
            "VueUiBump",
            "VueUiDonut",
            "VueUiNestedDonuts",
            "VueUiWaffle",
            "VueUiHeatmap",
            "VueUiTreemap",
            "VueUiSunburst",
            "VueUiRings",
            "VueUiGalaxy",
            "VueUiDonutEvolution",
            "VueUiCirclePack",
            "VueUiGauge",
            "VueUiBullet",
            "VueUiOnion",
            "VueUiWheel",
            "VueUiTiremarks",
            "VueUiThermometer",
            "VueUiTimer",
            "VueUiWordCloud",
            "VueUiRelationCircle",
            "VueUiChord",
            "VueUiGraph",
            "VueUiGraphId",
            "VueUiGraphNode",
            "VueUiGraphLink",
            "VueUiGraphDataset",
            "VueUiGraphConfig",
            "VueUiGraphViewport",
            "VueUiGraphExpose",
            "VueUiGraphEmits",
            "VueUiGraphTooltipSlotProps",
            "VueUiDag",
            "VueUiFlow",
            "VueUiMolecule",
            "VueUiRadar",
            "VueUiMoodRadar",
            "VueUiQuadrant",
            "VueUiChestnut",
            "VueUiScatter",
            "VueUiStripPlot",
            "VueUiDumbbell",
            "VueUiWorld",
            "VueUiGeo",
            "VueUi3dBar",
            "VueUiTableSparkline",
            "VueUiTableHeatmap",
            "VueUiTable",
            "VueUiCarouselTable",
            "VueUiRating",
            "VueUiSmiley",
            "VueUiAccordion",
            "VueUiSkeleton",
            "VueUiDashboard",
            "VueUiAnnotator",
            "VueUiIcon",
            "VueUiDigits",
            "VueUiCursor",
            "VueUiMiniLoader",
            "VueDataUi",
            "VueUiHill",
            "VueUiLabel",
            "VueUiLabelEmitDragStart",
            "VueUiLabelEmitDrag",
            "VueUiLabelEmitDragEnd",
            "VueUiLabelDataset",
            "VueUiLabelConfig",
            "VueUiZoomState",

            // Emits
            ...emitTypes.value,
        ],
    };
});

watch(
    () => isDarkMode.value,
    () => {
        step.value += 1;
    },
);
</script>

<template>
    <div
        dir="ltr"
        :class="`relative flex flex-row w-full place-items-center ${tw}`"
        :style="{
            pointerEvents: noPointerEvents ? 'none' : 'all',
        }"
        @click.capture="captureCopy"
    >
        <slot name="color" />
        <VueHiCode
            :key="step"
            class="w-full"
            :content="content"
            :language="language"
            v-bind="config"
            @copy="onCopy"
        />
    </div>
</template>
