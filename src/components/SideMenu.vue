<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { ChevronLeftIcon, ChevronRightIcon } from "vue-tabler-icons";
import { useRouter } from "vue-router";
import LinkTooltip from "../components/LinkTooltip.vue";
import DynamicTooltip from "./DynamicTooltip.vue";
import { useMainStore } from "../stores";
import Dropdown from "./Dropdown.vue";

const router = useRouter();
const componentSearch = ref(null);

const currentRoute = computed(() => {
    return router.currentRoute.value.path + router.currentRoute.value.hash;
});

const store = useMainStore();
const isDarkMode = computed(() => {
    return store.isDarkMode;
});

const translations = computed(() => store.translations);

const isOpen = ref(window.innerWidth > 768);

watch(
    isOpen,
    (open) => {
        store.isMenuOpen = open;
    },
    { immediate: true },
);

const emit = defineEmits(["toggle"]);

onMounted(() => {
    if (window.innerWidth > 768) {
        emit("toggle", true);
    }
});

function toggle() {
    isOpen.value = !isOpen.value;
    emit("toggle", isOpen.value);
}

function closeIfOpen() {
    if (window.innerWidth <= 768 && isOpen.value) {
        isOpen.value = false;
        emit("toggle", isOpen.value);
    }
}

function isSelected(route) {
    return currentRoute.value === route;
}

const smallMenu = ref([
    {
        route: "/docs#vue-ui-sparkline",
        icon: "chartSparkline",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Sparkline",
        thumb: new URL("../assets/thumb_sparkline.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_sparkline_light.png",
            import.meta.url,
        ).href,
        component: "Sparkline",
    },
    {
        route: "/docs#vue-ui-sparkbar",
        icon: "chartSparkbar",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Sparkbar",
        thumb: new URL("../assets/thumb_sparkbar.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_sparkbar_light.png",
            import.meta.url,
        ).href,
        component: "Sparkbar",
    },
    {
        route: "/docs#vue-ui-sparkstackbar",
        icon: "chartSparkStackbar",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "SparkStackbar",
        thumb: new URL("../assets/thumb_stackbar.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_stackbar_light.png",
            import.meta.url,
        ).href,
        component: "SparkStackbar",
    },
    {
        route: "/docs#vue-ui-sparkhistogram",
        icon: "chartSparkHistogram",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "SparkHistogram",
        thumb: new URL("../assets/thumb_histogram.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_histogram_light.png",
            import.meta.url,
        ).href,
        component: "SparkHistogram",
    },
    {
        route: "/docs#vue-ui-sparkgauge",
        icon: "chartGauge",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Sparkgauge",
        thumb: new URL("../assets/thumb_sparkgauge.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_sparkgauge_light.png",
            import.meta.url,
        ).href,
        component: "Sparkgauge",
    },
    {
        route: "/docs#vue-ui-spark-trend",
        icon: "trend",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "SparkTrend",
        thumb: new URL("../assets/thumb_spark_trend.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_spark_trend_light.png",
            import.meta.url,
        ).href,
        component: "SparkTrend",
    },
    {
        route: "/docs#vue-ui-gizmo",
        icon: "battery",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Gizmo",
        thumb: new URL("../assets/thumb_gizmo.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_gizmo_light.png", import.meta.url)
            .href,
        component: "Gizmo",
    },
    {
        route: "/docs#vue-ui-quick-chart",
        icon: "vueDataUi",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "QuickChart",
        thumb: new URL("../assets/thumb_quick_chart.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_quick_chart_light.png",
            import.meta.url,
        ).href,
        component: "QuickChart",
    },
    {
        route: "/docs#vue-ui-bullet",
        icon: "chartBullet",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Bullet",
        thumb: new URL("../assets/thumb_bullet.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_bullet_light.png", import.meta.url)
            .href,
        component: "Bullet",
    },
    {
        route: "/docs#vue-ui-xy",
        icon: "chartLine",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Xy",
        thumb: new URL("../assets/thumb_xy.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_xy_light.png", import.meta.url)
            .href,
        component: "Xy",
    },
    {
        route: "/docs#vue-ui-xy-canvas",
        icon: "chartLine",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "XyCanvas",
        thumb: new URL("../assets/thumb_xy_canvas.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_xy_canvas_light.png",
            import.meta.url,
        ).href,
        component: "XyCanvas",
    },
    {
        route: "/docs#vue-ui-horizontal-bar",
        icon: "chartVerticalBar",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "HorizontalBar",
        thumb: new URL("../assets/thumb_vertical_bar.png", import.meta.url)
            .href,
        thumbLight: new URL(
            "../assets/thumb_vertical_bar_light.png",
            import.meta.url,
        ).href,
        component: "HorizontalBar",
    },
    {
        route: "/docs#vue-ui-parallel-coordinate-plot",
        icon: "chartParallelCoordinatePlot",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "ParallelCoordinatePlot",
        thumb: new URL("../assets/thumb_pcp.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_pcp_light.png", import.meta.url)
            .href,
        component: "PCP",
    },
    {
        route: "/docs#vue-ui-flow",
        icon: "chartFlow",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Flow",
        thumb: new URL("../assets/thumb_flow.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_flow_light.png", import.meta.url)
            .href,
        component: "Flow",
    },
    {
        route: "/docs#vue-ui-candlestick",
        icon: "chartCandlestick",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Candlestick",
        thumb: new URL("../assets/thumb_candlestick.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_candlestick_light.png",
            import.meta.url,
        ).href,
        component: "Candlestick",
    },
    {
        route: "/docs#vue-ui-age-pyramid",
        icon: "chartAgePyramid",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "AgePyramid",
        thumb: new URL("../assets/thumb_age_pyramid.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_age_pyramid_light.png",
            import.meta.url,
        ).href,
        component: "AgePyramid",
    },
    {
        route: "/docs#vue-ui-stackbar",
        icon: "chartStackbar",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Stackbar",
        thumb: new URL("../assets/thumb_stack_bar.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_stack_bar_light.png",
            import.meta.url,
        ).href,
        component: "Stackbar",
    },
    {
        route: "/docs#vue-ui-stackline",
        icon: "chartStackline",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Stackline",
        thumb: new URL("../assets/thumb_stack_line.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_stack_line_light.png",
            import.meta.url,
        ).href,
        component: "Stackline",
    },
    {
        route: "/docs#vue-ui-donut-evolution",
        icon: "chartDonutEvolution",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "DonutEvolution",
        thumb: new URL("../assets/thumb_donut_evolution.png", import.meta.url)
            .href,
        thumbLight: new URL(
            "../assets/thumb_donut_evolution_light.png",
            import.meta.url,
        ).href,
        component: "DonutEvolution",
    },
    {
        route: "/docs#vue-ui-funnel",
        icon: "chartFunnel",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Funnel",
        thumb: new URL("../assets/thumb_funnel.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_funnel_light.png", import.meta.url)
            .href,
        component: "Funnel",
    },
    {
        route: "/docs#vue-ui-history-plot",
        icon: "chartHistoryPlot",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "HistoryPlot",
        thumb: new URL("../assets/thumb_history_plot.png", import.meta.url)
            .href,
        thumbLight: new URL(
            "../assets/thumb_history_plot_light.png",
            import.meta.url,
        ).href,
        component: "HistoryPlot",
    },
    {
        route: "/docs#vue-ui-ridgeline",
        icon: "chartRidgeline",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Ridgeline",
        thumb: new URL("../assets/thumb_ridgeline.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_ridgeline_light.png",
            import.meta.url,
        ).href,
        component: "Ridgeline",
    },
    {
        route: "/docs#vue-ui-bump",
        icon: "chartBump",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Bump",
        thumb: new URL("../assets/thumb_bump.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_bump_light.png", import.meta.url)
            .href,
        component: "Bump",
    },
    {
        route: "/docs#vue-ui-donut",
        icon: "chartDonut",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Donut",
        thumb: new URL("../assets/thumb_donut.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_donut_light.png", import.meta.url)
            .href,
        component: "Donut",
    },
    {
        route: "/docs#vue-ui-nested-donuts",
        icon: "chartNestedDonuts",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "NestedDonuts",
        thumb: new URL("../assets/thumb_nested_donuts.png", import.meta.url)
            .href,
        thumbLight: new URL(
            "../assets/thumb_nested_donuts_light.png",
            import.meta.url,
        ).href,
        component: "NestedDonuts",
    },
    {
        route: "/docs#vue-ui-waffle",
        icon: "chartWaffle",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Waffle",
        thumb: new URL("../assets/thumb_waffle.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_waffle_light.png", import.meta.url)
            .href,
        component: "Waffle",
    },
    {
        route: "/docs#vue-ui-heatmap",
        icon: "chartHeatmap",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Heatmap",
        thumb: new URL("../assets/thumb_heatmap.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_heatmap_light.png",
            import.meta.url,
        ).href,
        component: "Heatmap",
    },
    {
        route: "/docs#vue-ui-treemap",
        icon: "chartTreemap",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Treemap",
        thumb: new URL("../assets/thumb_treemap.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_treemap_light.png",
            import.meta.url,
        ).href,
        component: "Treemap",
    },
    {
        route: "/docs#vue-ui-sunburst",
        icon: "chartSunburst",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Sunburst",
        thumb: new URL("../assets/thumb_sunburst.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_sunburst_light.png",
            import.meta.url,
        ).href,
        component: "Sunburst",
    },
    {
        route: "/docs#vue-ui-rings",
        icon: "chartRings",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Rings",
        thumb: new URL("../assets/thumb_rings.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_rings_light.png", import.meta.url)
            .href,
        component: "Rings",
    },
    {
        route: "/docs#vue-ui-galaxy",
        icon: "chartGalaxy",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Galaxy",
        thumb: new URL("../assets/thumb_galaxy.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_galaxy_light.png", import.meta.url)
            .href,
        component: "Galaxy",
    },
    {
        route: "/docs#vue-ui-circle-pack",
        icon: "chartCirclePack",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "CirclePack",
        thumb: new URL("../assets/thumb_circle_pack.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_circle_pack_light.png",
            import.meta.url,
        ).href,
        component: "CirclePack",
    },
    {
        route: "/docs#vue-ui-chestnut",
        icon: "chartChestnut",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Chestnut",
        thumb: new URL("../assets/thumb_chestnut.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_chestnut_light.png",
            import.meta.url,
        ).href,
        component: "Chestnut",
    },
    {
        route: "/docs#vue-ui-gauge",
        icon: "chartGauge",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Gauge",
        thumb: new URL("../assets/thumb_gauge.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_gauge_light.png", import.meta.url)
            .href,
        component: "Gauge",
    },
    {
        route: "/docs#vue-ui-onion",
        icon: "chartOnion",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Onion",
        thumb: new URL("../assets/thumb_onion.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_onion_light.png", import.meta.url)
            .href,
        component: "Onion",
    },
    {
        route: "/docs#vue-ui-wheel",
        icon: "chartWheel",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Wheel",
        thumb: new URL("../assets/thumb_wheel.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_wheel_light.png", import.meta.url)
            .href,
        component: "Wheel",
    },
    {
        route: "/docs#vue-ui-tiremarks",
        icon: "chartTiremarks",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Tiremarks",
        thumb: new URL("../assets/thumb_tiremarks.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_tiremarks_light.png",
            import.meta.url,
        ).href,
        component: "Tiremarks",
    },
    {
        route: "/docs#vue-ui-thermometer",
        icon: "chartThermometer",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Thermometer",
        thumb: new URL("../assets/thumb_thermometer.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_thermometer_light.png",
            import.meta.url,
        ).href,
        component: "Thermometer",
    },
    {
        route: "/docs#vue-ui-word-cloud",
        icon: "chartWordCloud",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "WordCloud",
        thumb: new URL("../assets/thumb_word_cloud.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_word_cloud_light.png",
            import.meta.url,
        ).href,
        component: "WordCloud",
    },
    {
        route: "/docs#vue-ui-relation-circle",
        icon: "chartRelationCircle",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "RelationCircle",
        thumb: new URL("../assets/thumb_relation_circle.png", import.meta.url)
            .href,
        thumbLight: new URL(
            "../assets/thumb_relation_circle_light.png",
            import.meta.url,
        ).href,
        component: "RelationCircle",
    },
    {
        route: "/docs#vue-ui-chord",
        icon: "chartChord",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Chord",
        thumb: new URL("../assets/thumb_chord.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_chord_light.png", import.meta.url)
            .href,
        component: "Chord",
    },
    {
        route: "/docs#vue-ui-radar",
        icon: "chartRadar",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Radar",
        thumb: new URL("../assets/thumb_radar.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_radar_light.png", import.meta.url)
            .href,
        component: "Radar",
    },
    {
        route: "/docs#vue-ui-mood-radar",
        icon: "chartMoodRadar",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "MoodRadar",
        thumb: new URL("../assets/thumb_mood_radar.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_mood_radar_light.png",
            import.meta.url,
        ).href,
        component: "MoodRadar",
    },
    {
        route: "/docs#vue-ui-quadrant",
        icon: "chartQuadrant",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Quadrant",
        thumb: new URL("../assets/thumb_quadrant.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_quadrant_light.png",
            import.meta.url,
        ).href,
        component: "Quadrant",
    },
    {
        route: "/docs#vue-ui-scatter",
        icon: "chartScatter",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Scatter",
        thumb: new URL("../assets/thumb_scatter.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_scatter_light.png",
            import.meta.url,
        ).href,
        component: "Scatter",
    },
    {
        route: "/docs#vue-ui-molecule",
        icon: "chartCluster",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Molecule",
        thumb: new URL("../assets/thumb_molecule.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_molecule_light.png",
            import.meta.url,
        ).href,
        component: "Molecule",
    },
    {
        route: "/docs#vue-ui-strip-plot",
        icon: "chartStripPlot",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "StripPlot",
        thumb: new URL("../assets/thumb_strip_plot.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_strip_plot_light.png",
            import.meta.url,
        ).href,
        component: "StripPlot",
    },
    {
        route: "/docs#vue-ui-dumbbell",
        icon: "chartDumbbell",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Dumbbell",
        thumb: new URL("../assets/thumb_dumbbell.png", import.meta.url).href,
        thumbLight: new URL(
            "../assets/thumb_dumbbell_light.png",
            import.meta.url,
        ).href,
        component: "Dumbbell",
    },
    {
        route: "/docs#vue-ui-world",
        icon: "world",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "World",
        thumb: new URL("../assets/thumb_world.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_world_light.png", import.meta.url)
            .href,
        component: "World",
    },
    {
        route: "/docs#vue-ui-geo",
        icon: "chartGeo",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Geo",
        thumb: new URL("../assets/thumb_geo.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_geo_light.png", import.meta.url)
            .href,
        component: "Geo",
    },
    {
        route: "/docs#vue-ui-graph",
        icon: "chartGraph",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Graph",
        thumb: new URL("../assets/thumb_graph.svg", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_graph_light.svg", import.meta.url)
            .href,
        component: "Graph",
    },
    {
        route: "/docs#vue-ui-dag",
        icon: "chartDag",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Dag",
        thumb: new URL("../assets/thumb_dag.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_dag_light.png", import.meta.url)
            .href,
        component: "Dag",
    },
    {
        route: "/docs#vue-ui-3d-bar",
        icon: "chart3dBar",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "3dBar",
        thumb: new URL("../assets/thumb_3d_bar.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_3d_bar_light.png", import.meta.url)
            .href,
        component: "3dBar",
    },
    {
        route: "/docs#vue-ui-table-sparkline",
        icon: "chartTableSparkline",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "TableSparkline",
        thumb: new URL("../assets/thumb_table_sparkline.png", import.meta.url)
            .href,
        thumbLight: new URL(
            "../assets/thumb_table_sparkline_light.png",
            import.meta.url,
        ).href,
        component: "TableSparkline",
    },
    {
        route: "/docs#vue-ui-table-heatmap",
        icon: "chartTable",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "TableHeatmap",
        thumb: new URL("../assets/thumb_table_heatmap.png", import.meta.url)
            .href,
        thumbLight: new URL(
            "../assets/thumb_table_heatmap_light.png",
            import.meta.url,
        ).href,
        component: "TableHeatmap",
    },
    {
        route: "/docs#vue-ui-table",
        icon: "chartTable",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Table",
        thumb: new URL("../assets/thumb_table.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_table_light.png", import.meta.url)
            .href,
        component: "Table",
    },
    {
        route: "/docs#vue-ui-carousel-table",
        icon: "carouselTable",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "CarouselTable",
        thumb: new URL("../assets/thumb_carousel_table.png", import.meta.url)
            .href,
        thumbLight: new URL(
            "../assets/thumb_carousel_table_light.png",
            import.meta.url,
        ).href,
        component: "CarouselTable",
    },
    {
        route: "/docs#vue-ui-rating",
        icon: "star",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Rating",
        thumb: new URL("../assets/thumb_rating.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_rating_light.png", import.meta.url)
            .href,
        component: "Rating",
    },
    {
        route: "/docs#vue-ui-smiley",
        icon: "smiley",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Smiley",
        thumb: new URL("../assets/thumb_smiley.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_smiley_light.png", import.meta.url)
            .href,
        component: "Smiley",
    },
    {
        route: "/docs#vue-ui-hill",
        icon: "chartHill",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Hill",
        thumb: new URL("../assets/thumb_hill.png", import.meta.url).href,
        thumbLight: new URL("../assets/thumb_hill_light.png", import.meta.url)
            .href,
        component: "Hill",
    },
    {
        route: "/docs#vue-ui-accordion",
        icon: "accordion",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Accordion",
        component: "Accordion",
    },
    {
        route: "/docs#vue-ui-skeleton",
        icon: "skeleton",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Skeleton",
        component: "Skeleton",
    },
    {
        route: "/docs#vue-ui-dashboard",
        icon: "dashboard",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Dashboard",
        component: "Dashboard",
    },
    {
        route: "/docs#vue-ui-annotator",
        icon: "annotator",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Annotator",
        component: "Annotator",
    },
    {
        route: "/docs#vue-ui-label",
        icon: "labelOpen",
        classClasses: "",
        isSelected: isSelected,
        tooltipContent: "Label",
        component: "Label",
    },
    {
        route: "/docs#vue-ui-icon",
        icon: "icons",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Icon",
        component: "Icon",
    },
    {
        route: "/docs#vue-ui-digits",
        icon: "digit8",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Digits",
        component: "Digits",
    },
    {
        route: "/docs#vue-ui-cursor",
        icon: "cursor",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Cursor",
        component: "Cursor",
    },
    {
        route: "/docs#vue-ui-mini-loader",
        icon: "chartWheel",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "MiniLoader",
        component: "MiniLoader",
    },
    {
        route: "/docs#vue-ui-kpi",
        icon: "kpiBox",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Kpi",
        component: "Kpi",
    },
    {
        route: "/docs#vue-ui-timer",
        icon: "lap",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "Timer",
        component: "Timer",
    },
    {
        route: "/docs#utility-functions",
        icon: "func",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "",
        component: "Utils",
    },
    {
        route: "/docs#composables",
        icon: "vueDataUi",
        cssClasses: "",
        isSelected: isSelected,
        tooltipContent: "",
        component: "Composables",
    },
]);

const isTooltip = ref(false);
const tooltipContent = ref("");

function showTooltip(source) {
    isTooltip.value = true;

    if (source.route === "/docs#utility-functions") {
        tooltipContent.value = `<div>${translations.value.utilityFunctions[store.lang]}</div>`;
    } else if (source.route === "/docs#composables") {
        tooltipContent.value = "<div>Composables</div>";
    } else {
        tooltipContent.value = `<div class="flex flex-center flex-col gap-2 place-items-center"><div class="flex flex-row place-items-center"><span>VueUi</span><b class="text-app-blue">${source.tooltipContent}</b></div>${
            source.thumb
                ? `<img class="h-12 max-w-[150px]" src="${
                      isDarkMode.value ? source.thumb : source.thumbLight
                  }">`
                : ""
        }</div>`;
    }
}

function nukeTooltip() {
    isTooltip.value = false;
    tooltipContent.value = "";
}

const thisApp = computed(() => {
    return document.getElementById("app");
});

const sideMenuItems = computed(() => {
    return [
        {
            title: translations.value.sideMenu.miniCharts[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-sparkline",
                    componentName: "Sparkline",
                    icon: "chartSparkline",
                    description:
                        translations.value.docs.tooltips.donut[store.lang],
                },
                {
                    route: "/docs#vue-ui-sparkbar",
                    componentName: "Sparkbar",
                    icon: "chartSparkbar",
                    description:
                        translations.value.docs.tooltips.sparkbar[store.lang],
                },
                {
                    route: "/docs#vue-ui-sparkstackbar",
                    componentName: "SparkStackbar",
                    icon: "chartSparkStackbar",
                    description:
                        translations.value.docs.tooltips.stackbar[store.lang],
                },
                {
                    route: "/docs#vue-ui-sparkhistogram",
                    componentName: "SparkHistogram",
                    icon: "chartSparkHistogram",
                    description:
                        translations.value.docs.tooltips.histogram[store.lang],
                },
                {
                    route: "/docs#vue-ui-sparkgauge",
                    componentName: "Sparkgauge",
                    icon: "chartGauge",
                    description:
                        translations.value.docs.tooltips.gauge[store.lang],
                },
                {
                    route: "/docs#vue-ui-spark-trend",
                    componentName: "SparkTrend",
                    icon: "trend",
                    description:
                        translations.value.docs.tooltips.trend[store.lang],
                },
                {
                    route: "/docs#vue-ui-gizmo",
                    componentName: "Gizmo",
                    icon: "battery",
                    description:
                        translations.value.docs.tooltips.gizmo[store.lang],
                },
                {
                    route: "/docs#vue-ui-kpi",
                    componentName: "Kpi",
                    icon: "kpiBox",
                    description:
                        translations.value.docs.tooltips.kpi[store.lang],
                },
            ],
            icon: "chartSparkline",
        },
        {
            title: translations.value.sideMenu.lineAndBars[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-quick-chart",
                    componentName: "QuickChart",
                    icon: "vueDataUi",
                    description:
                        translations.value.docs.tooltips.quickChart[store.lang],
                },
                {
                    route: "/docs#vue-ui-xy",
                    componentName: "Xy",
                    icon: "chartLine",
                    description:
                        translations.value.docs.tooltips.xy[store.lang],
                },
                {
                    route: "/docs#vue-ui-xy-canvas",
                    componentName: "XyCanvas",
                    icon: "chartLine",
                    description:
                        translations.value.docs.tooltips.xyCanvas[store.lang],
                },
                {
                    route: "/docs#vue-ui-horizontal-bar",
                    componentName: "HorizontalBar",
                    icon: "chartVerticalBar",
                    description:
                        translations.value.docs.tooltips.verticalBar[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-parallel-coordinate-plot",
                    componentName: "ParallelCoordinatePlot",
                    icon: "chartParallelCoordinatePlot",
                    description:
                        translations.value.docs.tooltips.pcp[store.lang],
                },
                {
                    route: "/docs#vue-ui-candlestick",
                    componentName: "Candlestick",
                    icon: "chartCandlestick",
                    description:
                        translations.value.docs.tooltips.candlestick[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-age-pyramid",
                    componentName: "AgePyramid",
                    icon: "chartAgePyramid",
                    description:
                        translations.value.docs.tooltips.agePyramid[store.lang],
                },
                {
                    route: "/docs#vue-ui-stackbar",
                    componentName: "Stackbar",
                    icon: "chartStackbar",
                    description:
                        translations.value.docs.tooltips.stackbarBig[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-stackline",
                    componentName: "Stackline",
                    icon: "chartStackline",
                    description:
                        translations.value.docs.tooltips.stackline[store.lang],
                },
                {
                    route: "/docs#vue-ui-funnel",
                    componentName: "Funnel",
                    icon: "chartFunnel",
                    description:
                        translations.value.docs.tooltips.funnel[store.lang],
                },
                {
                    route: "/docs#vue-ui-history-plot",
                    componentName: "HistoryPlot",
                    icon: "chartHistoryPlot",
                    description:
                        translations.value.docs.tooltips.historyPlot[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-ridgeline",
                    componentName: "Ridgeline",
                    icon: "chartRidgeline",
                    description:
                        translations.value.docs.tooltips.ridgeline[store.lang],
                },
                {
                    route: "/docs#vue-ui-bump",
                    componentName: "Bump",
                    icon: "chartBump",
                    description:
                        translations.value.docs.tooltips.bump[store.lang],
                },
            ],
            icon: "chartLine",
        },
        {
            title: translations.value.sideMenu.donuts[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-donut",
                    componentName: "Donut",
                    icon: "chartDonut",
                    description:
                        translations.value.docs.tooltips.donut[store.lang],
                },
                {
                    route: "/docs#vue-ui-nested-donuts",
                    componentName: "NestedDonuts",
                    icon: "chartNestedDonuts",
                    description:
                        translations.value.docs.tooltips.nestedDonuts[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-waffle",
                    componentName: "Waffle",
                    icon: "chartWaffle",
                    description:
                        translations.value.docs.tooltips.waffle[store.lang],
                },
                {
                    route: "/docs#vue-ui-heatmap",
                    componentName: "Heatmap",
                    icon: "chartHeatmap",
                    description:
                        translations.value.docs.tooltips.heatmap[store.lang],
                },
                {
                    route: "/docs#vue-ui-treemap",
                    componentName: "Treemap",
                    icon: "chartTreemap",
                    description:
                        translations.value.docs.tooltips.treemap[store.lang],
                },
                {
                    route: "/docs#vue-ui-sunburst",
                    componentName: "Sunburst",
                    icon: "chartSunburst",
                    description:
                        translations.value.docs.tooltips.sunburst[store.lang],
                },
                {
                    route: "/docs#vue-ui-rings",
                    componentName: "Rings",
                    icon: "chartRings",
                    description:
                        translations.value.docs.tooltips.rings[store.lang],
                },
                {
                    route: "/docs#vue-ui-galaxy",
                    componentName: "Galaxy",
                    icon: "chartGalaxy",
                    description:
                        translations.value.docs.tooltips.galaxy[store.lang],
                },
                {
                    route: "/docs#vue-ui-donut-evolution",
                    componentName: "DonutEvolution",
                    icon: "chartDonutEvolution",
                    description:
                        translations.value.docs.tooltips.donutEvolution[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-circle-pack",
                    componentName: "CirclePack",
                    icon: "chartCirclePack",
                    description:
                        translations.value.docs.tooltips.circlePack[store.lang],
                },
            ],
            icon: "chartDonut",
        },
        {
            title: translations.value.sideMenu.gauges[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-gauge",
                    componentName: "Gauge",
                    icon: "chartGauge",
                    description:
                        translations.value.docs.tooltips.gauge[store.lang],
                },
                {
                    route: "/docs#vue-ui-bullet",
                    componentName: "Bullet",
                    icon: "chartBullet",
                    description:
                        translations.value.docs.tooltips.bullet[store.lang],
                },
                {
                    route: "/docs#vue-ui-onion",
                    componentName: "Onion",
                    icon: "chartOnion",
                    description:
                        translations.value.docs.tooltips.onion[store.lang],
                },
                {
                    route: "/docs#vue-ui-wheel",
                    componentName: "Wheel",
                    icon: "chartWheel",
                    description:
                        translations.value.docs.tooltips.wheel[store.lang],
                },
                {
                    route: "/docs#vue-ui-tiremarks",
                    componentName: "Tiremarks",
                    icon: "chartTiremarks",
                    description:
                        translations.value.docs.tooltips.tiremarks[store.lang],
                },
                {
                    route: "/docs#vue-ui-thermometer",
                    componentName: "Thermometer",
                    icon: "chartThermometer",
                    description:
                        translations.value.docs.tooltips.thermometer[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-timer",
                    componentName: "Timer",
                    icon: "lap",
                    description:
                        translations.value.docs.tooltips.timer[store.lang],
                },
            ],
            icon: "chartGauge",
        },
        {
            title: translations.value.sideMenu.semantic[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-word-cloud",
                    componentName: "WordCloud",
                    icon: "chartWordCloud",
                    description:
                        translations.value.docs.tooltips.wordCloud[store.lang],
                },
                {
                    route: "/docs#vue-ui-relation-circle",
                    componentName: "RelationCircle",
                    icon: "chartRelationCircle",
                    description:
                        translations.value.docs.tooltips.relationCircle[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-chord",
                    componentName: "Chord",
                    icon: "chartChord",
                    description:
                        translations.value.docs.tooltips.chord[store.lang],
                },
            ],
            icon: "chartWordCloud",
        },
        {
            title: translations.value.sideMenu.graphs[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-graph",
                    componentName: "Graph",
                    icon: "chartGraph",
                    description:
                        translations.value.docs.tooltips.graph[store.lang],
                },
                {
                    route: "/docs#vue-ui-dag",
                    componentName: "Dag",
                    icon: "chartDag",
                    description:
                        translations.value.docs.tooltips.dag[store.lang],
                },
                {
                    route: "/docs#vue-ui-flow",
                    componentName: "Flow",
                    icon: "chartFlow",
                    description:
                        translations.value.docs.tooltips.flow[store.lang],
                },
                {
                    route: "/docs#vue-ui-molecule",
                    componentName: "Molecule",
                    icon: "chartCluster",
                    description:
                        translations.value.docs.tooltips.molecule[store.lang],
                },
            ],
            icon: "chartDag",
        },
        {
            title: translations.value.sideMenu.radars[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-radar",
                    componentName: "Radar",
                    icon: "chartRadar",
                    description:
                        translations.value.docs.tooltips.radar[store.lang],
                },
                {
                    route: "/docs#vue-ui-mood-radar",
                    componentName: "MoodRadar",
                    icon: "chartMoodRadar",
                    description:
                        translations.value.docs.tooltips.moodRadar[store.lang],
                },
            ],
            icon: "chartRadar",
        },
        {
            title: translations.value.sideMenu.misc[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-quadrant",
                    componentName: "Quadrant",
                    icon: "chartQuadrant",
                    description:
                        translations.value.docs.tooltips.quadrant[store.lang],
                },
                {
                    route: "/docs#vue-ui-chestnut",
                    componentName: "Chestnut",
                    icon: "chartChestnut",
                    description:
                        translations.value.docs.tooltips.chestnut[store.lang],
                },
                {
                    route: "/docs#vue-ui-scatter",
                    componentName: "Scatter",
                    icon: "chartScatter",
                    description:
                        translations.value.docs.tooltips.scatter[store.lang],
                },
                {
                    route: "/docs#vue-ui-strip-plot",
                    componentName: "StripPlot",
                    icon: "chartStripPlot",
                    description:
                        translations.value.docs.tooltips.stripPlot[store.lang],
                },
                {
                    route: "/docs#vue-ui-dumbbell",
                    componentName: "Dumbbell",
                    icon: "chartDumbbell",
                    description:
                        translations.value.docs.tooltips.dumbbell[store.lang],
                },
                {
                    route: "/docs#vue-ui-world",
                    componentName: "World",
                    icon: "world",
                    description:
                        translations.value.docs.tooltips.world[store.lang],
                },
                {
                    route: "/docs#vue-ui-geo",
                    componentName: "Geo",
                    icon: "chartGeo",
                    description:
                        translations.value.docs.tooltips.geo[store.lang],
                },
            ],
            icon: "chartScatter",
        },
        {
            title: translations.value.sideMenu.charts3d[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-3d-bar",
                    componentName: "3dBar",
                    icon: "chart3dBar",
                    description:
                        translations.value.docs.tooltips.bar3d[store.lang],
                },
            ],
            icon: "chart3dBar",
        },
        {
            title: translations.value.sideMenu.tables[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-table-sparkline",
                    componentName: "TableSparkline",
                    icon: "chartTableSparkline",
                    description:
                        translations.value.docs.tooltips.sparklineTable[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-table-heatmap",
                    componentName: "TableHeatmap",
                    icon: "chartTable",
                    description:
                        translations.value.docs.tooltips.tableHeatmap[
                            store.lang
                        ],
                },
                {
                    route: "/docs#vue-ui-table",
                    componentName: "Table",
                    icon: "chartTable",
                    description:
                        translations.value.docs.tooltips.table[store.lang],
                },
                {
                    route: "/docs#vue-ui-carousel-table",
                    componentName: "CarouselTable",
                    icon: "carouselTable",
                    description:
                        translations.value.docs.tooltips.carouselTable[
                            store.lang
                        ],
                },
            ],
            icon: "chartTable",
        },
        {
            title: translations.value.sideMenu.rating[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-rating",
                    componentName: "Rating",
                    icon: "star",
                    description:
                        translations.value.docs.comments.rating.p1[store.lang],
                },
                {
                    route: "/docs#vue-ui-smiley",
                    componentName: "Smiley",
                    icon: "smiley",
                    description:
                        translations.value.docs.comments.smiley.p1[store.lang],
                },
            ],
            icon: "starFill",
        },
        {
            title: translations.value.sideMenu.productivity[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-hill",
                    componentName: "Hill",
                    icon: "chartHill",
                    description:
                        translations.value.docs.tooltips.hill[store.lang],
                },
            ],
            icon: "monitor",
        },
        {
            title: translations.value.sideMenu.utilities[store.lang],
            items: [
                {
                    route: "/docs#vue-ui-label",
                    componentName: "Label",
                    icon: "labelOpen",
                    description:
                        translations.value.docs.tooltips.label[store.lang],
                },
                {
                    route: "/docs#vue-ui-accordion",
                    componentName: "Accordion",
                    icon: "accordion",
                    description:
                        translations.value.docs.tooltips.accordion[store.lang],
                },
                {
                    route: "/docs#vue-ui-skeleton",
                    componentName: "Skeleton",
                    icon: "skeleton",
                    description:
                        translations.value.docs.tooltips.skeleton[store.lang],
                },
                {
                    route: "/docs#vue-ui-dashboard",
                    componentName: "Dashboard",
                    icon: "dashboard",
                    description:
                        translations.value.docs.tooltips.dashboard[store.lang],
                },
                {
                    route: "/docs#vue-ui-annotator",
                    componentName: "Annotator",
                    icon: "annotator",
                    description:
                        translations.value.docs.tooltips.annotator[store.lang],
                },
                {
                    route: "/docs#vue-ui-icon",
                    componentName: "Icon",
                    icon: "icons",
                    description:
                        translations.value.docs.tooltips.icon[store.lang],
                },
                {
                    route: "/docs#vue-ui-digits",
                    componentName: "Digits",
                    icon: "digit8",
                    description:
                        translations.value.docs.tooltips.digits[store.lang],
                },
                {
                    route: "/docs#vue-ui-cursor",
                    componentName: "Cursor",
                    icon: "cursor",
                    description:
                        translations.value.docs.tooltips.cursor[store.lang],
                },
                {
                    route: "/docs#vue-ui-mini-loader",
                    componentName: "MiniLoader",
                    icon: "chartWheel",
                    description:
                        translations.value.docs.tooltips.miniLoader[store.lang],
                },
                {
                    route: "/docs#utility-functions",
                    componentName:
                        translations.value.utilityFunctions[store.lang],
                    icon: "func",
                },
                {
                    route: "/docs#composables",
                    componentName: "Composables",
                    icon: "vueDataUi",
                },
            ],
            icon: "func",
        },
    ];
});

/**
 * Autocomplete search over all sideMenuItems
 */
const searchInputQuery = ref("");
const isSearchMenuOpen = ref(false);
const activeSearchResultIndex = ref(0);

const flatSideMenuItems = computed(() => {
    return sideMenuItems.value.flatMap((group) =>
        group.items.map((item) => ({
            label: item.componentName,
            route: item.route,
            icon: item.icon,
            groupTitle: group.title,
        })),
    );
});

const filteredSideMenuItems = computed(() => {
    const query = searchInputQuery.value.trim().toLowerCase();
    if (!query) {
        return [];
    }

    return flatSideMenuItems.value
        .filter((item) => {
            return (
                item.label.toLowerCase().includes(query) ||
                item.groupTitle.toLowerCase().includes(query)
            );
        })
        .slice(0, 15);
});

watch(searchInputQuery, (value) => {
    if (!value.trim()) {
        activeSearchResultIndex.value = 0;
        return;
    }
    if (activeSearchResultIndex.value >= filteredSideMenuItems.value.length) {
        activeSearchResultIndex.value = 0;
    }
});

function handleSearchFocus() {
    isSearchMenuOpen.value = true;
}

function handleSearchBlur() {
    // Delay closing to allow click on an item
    setTimeout(() => {
        isSearchMenuOpen.value = false;
    }, 150);
}

function moveSearchSelection(step) {
    const length = filteredSideMenuItems.value.length;
    if (!length) {
        return;
    }
    const nextIndex = activeSearchResultIndex.value + step;
    if (nextIndex < 0) {
        activeSearchResultIndex.value = length - 1;
    } else if (nextIndex >= length) {
        activeSearchResultIndex.value = 0;
    } else {
        activeSearchResultIndex.value = nextIndex;
    }
}

function goToMenuItem(item) {
    router.push(item.route);
    searchInputQuery.value = "";
    activeSearchResultIndex.value = 0;
    isSearchMenuOpen.value = false;
    if (componentSearch.value) {
        componentSearch.value.blur();
    }
    closeIfOpen();
}

function handleSearchEnter() {
    if (!filteredSideMenuItems.value.length) {
        return;
    }
    const selectedItem =
        filteredSideMenuItems.value[activeSearchResultIndex.value];
    if (selectedItem) {
        goToMenuItem(selectedItem);
    }
}
</script>

<template>
    <button
        class="fixed start-[282px] top-[73px] z-30 rounded-full bg-gray-200 dark:bg-[#2A2A2A] hover:bg-gray-100 dark:hover:bg-[#3A3A3A] shadow-[inset_0_2px_2px_#FFFFFF,0_4px_6px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_2px_2px_#4A4A4A,0_4px_6px_rgba(0,0,0,0.5)]"
        v-if="isOpen"
        data-testid="side-menu-toggle"
        @click="toggle"
    >
        <component
            :is="store.lang === 'ar' ? ChevronRightIcon : ChevronLeftIcon"
            class="text-black dark:text-app-blue"
        />
    </button>

    <button
        class="fixed start-[42px] top-[73px] z-30 rounded-full bg-gray-200 dark:bg-[#2A2A2A] hover:bg-gray-100 dark:hover:bg-[#3A3A3A] shadow-[inset_0_2px_2px_#FFFFFF,0_4px_6px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_2px_2px_#4A4A4A,0_4px_6px_rgba(0,0,0,0.5)]"
        v-if="!isOpen"
        data-testid="side-menu-toggle"
        @click="toggle"
    >
        <component
            :is="store.lang === 'ar' ? ChevronLeftIcon : ChevronRightIcon"
            class="text-black dark:text-app-blue animate-ping sm:animate-none"
        />
    </button>

    <aside
        :class="`transition-all fixed start-0 top-[49px] ${
            isOpen ? 'w-[300px]' : 'w-[59px]'
        } h-[calc(100svh_-_114px)] bg-gray-300 dark:bg-black overflow-y-auto overflow-x-hidden border-e dark:border-[#2A2A2A] p-6 shadow-2xl z-20`"
    >
        <template v-if="isOpen">
            <div class="mt-8 flex flex-col gap-3">
                <!-- INPUT WITH AUTOCOMPLETE -->
                <div class="relative mb-2">
                    <VueUiIcon
                        name="magnify"
                        :stroke="isDarkMode ? '#83a4f2' : '#8A8A8A'"
                        class="absolute top-3 start-3"
                        :size="20"
                    />
                    <input
                        ref="componentSearch"
                        v-model="searchInputQuery"
                        type="text"
                        class="w-full !rounded-full border border-gray-400 dark:border-[#3A3A3A] bg-gray-100 dark:bg-[#2A2A2A] px-4 py-2.5 !ps-12 text-sm outline-none focus:ring-2 focus:ring-app-blue"
                        :placeholder="
                            translations.sideMenu.searchPlaceholder[store.lang]
                        "
                        @focus="handleSearchFocus"
                        @blur="handleSearchBlur"
                        @keydown.down.prevent="moveSearchSelection(1)"
                        @keydown.up.prevent="moveSearchSelection(-1)"
                        @keydown.enter.prevent="handleSearchEnter"
                    />
                    <button
                        v-if="searchInputQuery"
                        class="absolute top-[7px] end-3 rounded-full w-7 h-7 flex items-center hover:bg-white hover:shadow transition-all dark:hover:bg-[#3A3A3A] p-1 shadow-[inset_0_2px_2px_#FFFFFF,0_4px_6px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_2px_2px_#4A4A4A,0_4px_6px_rgba(0,0,0,0.5)]"
                        @click="searchInputQuery = ''"
                    >
                        <VueUiIcon
                            name="close"
                            :size="20"
                            :stroke="isDarkMode ? '#83a4f2' : '#8A8A8A'"
                        />
                    </button>

                    <ul
                        v-if="isSearchMenuOpen && filteredSideMenuItems.length"
                        class="absolute start-0 end-0 mt-1 max-h-72 overflow-y-auto rounded-2xl border border-gray-300 dark:border-[#3A3A3A] bg-white dark:bg-[#151515] shadow-xl z-40"
                    >
                        <li
                            v-for="(item, index) in filteredSideMenuItems"
                            :key="item.route"
                            class="cursor-pointer px-3 py-2 text-sm flex flex-row items-center justify-between gap-3"
                            :class="
                                index === activeSearchResultIndex
                                    ? 'bg-gray-200 dark:bg-[#262626]'
                                    : 'hover:bg-gray-100 dark:hover:bg-[#222222]'
                            "
                            @mousedown.prevent="goToMenuItem(item)"
                        >
                            <div class="flex flex-col">
                                <div class="flex flex-row items-center gap-2">
                                    <VueUiIcon
                                        :name="item.icon"
                                        :stroke="
                                            isDarkMode ? '#83a4f2' : '#8A8A8A'
                                        "
                                        class="w-4 h-4"
                                    />
                                    <span class="font-inter-medium"
                                        ><span
                                            class="text-[#BBBBBB] dark:text-[#5A5A5A]"
                                            >VueUi</span
                                        >{{ item.label }}</span
                                    >
                                </div>
                                <span
                                    class="text-xs text-gray-500 dark:text-gray-400 ps-6"
                                >
                                    {{ item.groupTitle }}
                                </span>
                            </div>
                        </li>
                    </ul>
                </div>

                <RouterLink to="/types">
                    <button
                        class="border dark:border-[#6A6A6A] w-full my-2 rounded-full py-2 bg-gradient-to-br from-app-blue to-app-green hover:from-app-green hover:to-app-blue text-black font-inter-medium shadow-md"
                    >
                        {{ translations.menu.typesDirectory[store.lang] }}
                    </button>
                </RouterLink>

                <Dropdown
                    v-for="(menu, i) in sideMenuItems"
                    :key="menu.title"
                    :open="
                        menu.items.some((item) => item.route === currentRoute)
                    "
                    :title="menu.title"
                    :items="menu.items"
                    :icon="menu.icon"
                    :description="menu.description"
                    @close="closeIfOpen"
                />

                <RouterLink to="/universal-component">
                    <div
                        class="w-full mt-2 mb-6 border-b border-gray-500 dark:border-[#3A3A3A]"
                    ></div>
                    <button
                        :class="`w-full py-2 rounded-full text-center relative text-sm shadow-[inset_0_2px_2px_#FFFFFF,0_4px_6px_rgba(0,0,0,0.1)]
        dark:shadow-[inset_0_2px_2px_#4A4A4A,0_4px_6px_rgba(0,0,0,0.5)] ${
            currentRoute === '/universal-component'
                ? isDarkMode
                    ? 'bg-gradient-to-r from-[#5f8aee50] to-[#5f8aee20] shadow'
                    : 'bg-app-blue-light'
                : 'bg-gray-200 dark:bg-[#242424]'
        }`"
                    >
                        <div
                            class="flex flex-row place-items-center justify-center gap-4"
                        >
                            <VueUiIcon
                                name="vueDataUi"
                                :stroke="`${
                                    currentRoute === '/universal-component'
                                        ? isDarkMode
                                            ? '#83a4f2'
                                            : '#5f8aee'
                                        : '#6A6A6A'
                                }`"
                            />
                            <div
                                style="white-space: nowrap"
                                :class="`${
                                    currentRoute === '/universal-component'
                                        ? 'font-inter-medium'
                                        : ''
                                }`"
                            >
                                Universal component
                            </div>
                        </div>
                    </button>
                </RouterLink>
            </div>
        </template>
        <template v-else>
            <LinkTooltip
                v-for="(lt, i) in smallMenu"
                :key="lt.route"
                :index="i"
                v-bind="lt"
                @mouseenter="() => showTooltip(lt)"
                @mouseleave="nukeTooltip"
            />
        </template>
    </aside>
    <DynamicTooltip
        v-if="isTooltip"
        :content="tooltipContent"
        :parent="thisApp"
        :show="true"
        :backgroundColor="isDarkMode ? 'rgb(35,35,35)' : 'rgb(243,244, 246)'"
        :color="isDarkMode ? '#CCCCCC' : '#1A1A1A'"
        maxWidth="400px"
    />
</template>
