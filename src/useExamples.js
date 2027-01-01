import { graphDataset, createGraphConfig } from "./components/docs/graph";
import { ref, shallowRef, computed } from "vue";
import { useMainStore } from "./stores";
import { getCumulativeAverage, mergeConfigs } from "vue-data-ui/utils";
import { useExampleTicker } from "./performance/useExampleTicker.js";
import { shiftHue } from "./components/maker/lib";
import FRANCE from "../src/resources/FRANCE.json";
import CHINA from "../src/resources/CHINA.json";
import BRAZIL from "../src/resources/BRAZIL.json";
import ITALY from "../src/resources/ITALY.json";

import SUMMER1 from "./assets/treemap/summer1.webp";
import SUMMER2 from "./assets/treemap/summer2.webp";
import SUMMER3 from "./assets/treemap/summer3.webp";
import SUMMER4 from "./assets/treemap/summer4.webp";

import SPRING1 from "./assets/treemap/spring1.webp";
import SPRING2 from "./assets/treemap/spring2.webp";
import SPRING3 from "./assets/treemap/spring3.webp";

import FALL1 from "./assets/treemap/fall1.webp";
import FALL2 from "./assets/treemap/fall2.webp";
import FALL3 from "./assets/treemap/fall3.webp";

import WINTER1 from "./assets/treemap/winter1.webp";
import WINTER2 from "./assets/treemap/winter2.webp";
import WINTER3 from "./assets/treemap/winter3.webp";

export default function useExamples() {
    const store = useMainStore();
    const isDarkMode = computed(() => store.isDarkMode);
    const colors = computed(() => {
        return {
            bg: isDarkMode.value ? "#2A2A2A" : "#FFFFFF",
            textColor: isDarkMode.value ? "#CCCCCC" : "#1A1A1A",
            gridStroke: isDarkMode.value ? "#5A5A5A" : "#CCCCCC",
            greyStroke: isDarkMode.value ? "#3A3A3A" : "#E1E5E8",
            grey: "#6A6A6A",
            gridStrokeLight: isDarkMode.value ? "#7A7A7A" : "#BBBBBB",
            blue: "#1f77b4",
            green: "#98df8a",
            orange: "#ff7f0e",
            yellow: "#e7ba52",
            red: "#ff3700",
        };
    });

    function makeRandomSet(n, m = 100) {
        const arr = [];
        for (let i = 0; i < n; i += 1) {
            arr.push(Math.random() * m + Math.random() * (m / 10));
        }
        return arr;
    }

    const TABLE = computed(() => {
        return {
            th: {
                backgroundColor: colors.value.bg,
                color: colors.value.textColor,
            },
            td: {
                backgroundColor: colors.value.bg,
                color: colors.value.textColor,
            },
        };
    });

    //-------------- VUE-UI-CIRCLE-PACK --------------//
    const DATASET_CIRCLE_PACK_SIMPLE = shallowRef([
        { name: "A", value: 100 },
        { name: "B", value: 90 },
        { name: "C", value: 80 },
        { name: "D", value: 70 },
        { name: "E", value: 60 },
        { name: "F", value: 50 },
        { name: "G", value: 40 },
        { name: "H", value: 30 },
        { name: "I", value: 20 },
        { name: "J", value: 10 },
        { name: "K", value: 5 },
        { name: "L", value: 2.5 },
    ]);

    const DATASET_CIRCLE_PACK_NESTED = shallowRef([
        {
            name: "A",
            value: 42,
        },
        {
            name: "B",
            value: 100,
            children: [
                {
                    name: "B1",
                    value: 50,
                    color: colors.value.green,
                    children: [
                        {
                            name: "B1A",
                            value: 20,
                            color: colors.value.red,
                            children: [
                                {
                                    name: "B1A1",
                                    value: 10,
                                    color: colors.value.orange,
                                },
                                {
                                    name: "B1A2",
                                    value: 5,
                                    color: colors.value.orange,
                                },
                                {
                                    name: "B1A3",
                                    value: 2.5,
                                    color: colors.value.orange,
                                },
                                {
                                    name: "B1A4",
                                    value: 2.5,
                                    color: colors.value.orange,
                                },
                            ],
                        },
                        { name: "B1B", value: 10 },
                        { name: "B1C", value: 10 },
                        { name: "B1D", value: 5 },
                        { name: "B1E", value: 5 },
                    ],
                },
                { name: "B2", value: 40 },
                { name: "B3", value: 30 },
                { name: "B4", value: 20 },
                { name: "B5", value: 10 },
            ],
        },
        {
            name: "C",
            value: 80,
            children: [
                {
                    name: "C1",
                    value: 30,
                    color: colors.value.yellow,
                    children: [
                        { name: "C1A", value: 10 },
                        { name: "C1B", value: 5 },
                        { name: "C1C", value: 5 },
                        { name: "C1D", value: 5 },
                        { name: "C1E", value: 5 },
                    ],
                },
                { name: "C2", value: 40 },
                { name: "C3", value: 10 },
            ],
        },
    ]);

    const CONFIG_CIRCLE_PACK_BASE = computed(() => ({
        style: {
            chart: {
                backgroundColor: colors.value.bg,
                color: colors.value.textColor,
                circles: {
                    stroke: colors.value.greyStroke,
                    strokeWidth: 0.5,
                },
                parentTooltips: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    link: {
                        stroke: colors.value.textColor,
                    },
                },
                title: {
                    text: "Title",
                    color: colors.value.textColor,
                    textAlign: "left",
                    paddingLeft: 24,
                    subtitle: {
                        text: "Subtitle",
                    },
                },
                tooltip: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    showPercentage: false,
                    borderColor: colors.value.gridStroke,
                    backgroundOpacity: 70,
                },
            },
        },
    }));

    //-------------- VUE-UI-RINGS --------------//
    const DATASET_RINGS_BASIC = shallowRef([
        {
            name: "Series A",
            values: [32],
        },
        {
            name: "Series B",
            values: [16],
        },
        {
            name: "Series C",
            values: [8],
        },
        {
            name: "Series D",
            values: [4],
        },
        {
            name: "Series E",
            values: [2],
        },
    ]);

    const CONFIG_RINGS_BASE = computed(() => ({
        useCssAnimation: true,
        style: {
            chart: {
                backgroundColor: colors.value.bg,
                color: colors.value.textColor,
                layout: {
                    rings: {
                        stroke: colors.value.bg,
                    },
                },
                legend: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                },
                title: {
                    text: "Title",
                    color: colors.value.textColor,
                    textAlign: "left",
                    paddingLeft: 24,
                    subtitle: {
                        text: "Subtitle",
                    },
                },
                tooltip: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    showPercentage: false,
                    borderColor: colors.value.gridStroke,
                    backgroundOpacity: 70,
                },
            },
        },
    }));

    //-------------- VUE-UI-BUMP --------------//

    const DATASET_BUMP_DEFAULT = shallowRef([
        {
            name: "Series A",
            values: [120, 135, 155, 175, 210, 245, 275, 305, 330, 350],
        },
        {
            name: "Series B",
            values: [65, 74, 86, 102, 125, 150, 175, 205, 235, 260],
        },
        {
            name: "Series C",
            values: [90, 92, 94, 96, 98, 100, 102, 104, 106, 108],
        },
        {
            name: "Series D",
            values: [6, 9, 14, 23, 38, 56, 76, 98, 120, 145],
        },
        {
            name: "Series E",
            values: [52, 54.5, 57, 60, 64, 69, 74, 80, 86, 92],
        },
    ]);

    const CONFIG_BUMP_CLASSIC = computed(() => {
        return {
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 6,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    layout: {
                        timeLabels: {
                            color: colors.value.textColor,
                        },
                        lines: {
                            coatingColor: colors.value.bg,
                        },
                        plots: {
                            stroke: colors.value.bg,
                            labels: {
                                fontSize: 16,
                            },
                        },
                        nameLabels: {
                            color: colors.value.textColor,
                            fontSize: 18,
                        },
                    },
                },
            },
        };
    });

    //-------------- VUE-UI-GEO --------------//
    const data_france = [
        {
            name: "Paris",
            coordinates: [2.333333, 48.8666667],
            population: 2175000,
        },
        {
            name: "Marseille",
            coordinates: [5.4, 43.299999],
            population: 873000,
        },
        {
            name: "Lyon",
            coordinates: [4.85, 45.75],
            population: 537000,
        },
        {
            name: "Toulouse",
            coordinates: [1.43333, 43.5999998],
            population: 502000,
        },
        {
            name: "Nice",
            coordinates: [7.25, 43.700001],
            population: 338000,
        },
        {
            name: "Nantes",
            coordinates: [-1.55448, 47.21811],
            population: 325070,
        },
        {
            name: "Montpellier",
            coordinates: [3.862038, 43.62505],
            population: 300000,
        },
        {
            name: "Strasbourg",
            coordinates: [7.75, 48.583328],
            population: 286000,
        },
        {
            name: "Bordeaux",
            coordinates: [-0.580816, 44.836151],
            population: 265328,
        },
        {
            name: "Lille",
            coordinates: [3.066667, 50.633333],
            population: 236000,
        },
    ];

    const DATASET_GEO_FRANCE = computed(() => {
        const max = Math.max(...data_france.map((c) => c.population));

        const baseRadius = 5;
        return data_france.map((c) => ({
            name: c.name,
            coordinates: c.coordinates,
            radius: (c.population / max) * baseRadius,
            description: `Population: ${(c.population / 1000000).toFixed(2)} M`,
            color: "#5f8aee90",
        }));
    });

    const CONFIG_GEO_FRANCE = computed(() => ({
        theme: isDarkMode.value ? "dark" : "",
        map: {
            geoJson: FRANCE,
            fitPadding: 24,
        },
        style: {
            chart: {
                backgroundColor: isDarkMode.value ? colors.value.bg : "#f3f4f6",
                territory: {
                    fill: isDarkMode.value ? "#3A3A3A" : "#f9fafb",
                    hover: {
                        fill: isDarkMode.value ? "#4A4A4A" : "#E1E5E8",
                    },
                },
                points: {
                    labels: {
                        fontSizeRatio: 1,
                    },
                },
                title: {
                    textAlign: "left",
                    text: "France",
                    subtitle: {
                        text: "10 most populated cities",
                    },
                },
            },
        },
    }));

    const data_china = [
        {
            name: "Shanghai",
            coordinates: [121.4737, 31.2304],
            population: 30482100,
        },
        {
            name: "Beijing",
            coordinates: [116.4074, 39.9042],
            population: 22596500,
        },
        {
            name: "Chongqing",
            coordinates: [106.5516, 29.563],
            population: 18171200,
        },
        {
            name: "Guangzhou",
            coordinates: [113.2644, 23.1291],
            population: 14878700,
        },
        {
            name: "Tianjin",
            coordinates: [117.2, 39.1333],
            population: 14704100,
        },
        {
            name: "Shenzhen",
            coordinates: [114.0579, 22.5431],
            population: 13545400,
        },
        {
            name: "Nanjing",
            coordinates: [118.7969, 32.0603],
            population: 10174900,
        },
        {
            name: "Chengdu",
            coordinates: [104.0665, 30.5728],
            population: 9998870,
        },
        {
            name: "Wuhan",
            coordinates: [114.3054, 30.5928],
            population: 8986480,
        },
        {
            name: "Hangzhou",
            coordinates: [120.1551, 30.2741],
            population: 8591040,
        },
    ];

    const DATASET_GEO_CHINA = computed(() => {
        const max = Math.max(...data_china.map((c) => c.population));

        const baseRadius = 10;
        return data_china.map((c) => ({
            name: c.name,
            coordinates: c.coordinates,
            radius: (c.population / max) * baseRadius,
            description: `Population: ${(c.population / 1000000).toFixed(2)} M`,
            color: "#ff370090",
        }));
    });

    const CONFIG_GEO_CHINA = computed(() => ({
        theme: isDarkMode.value ? "dark" : "",
        map: {
            geoJson: CHINA,
            fitPadding: 24,
        },
        style: {
            chart: {
                backgroundColor: isDarkMode.value ? colors.value.bg : "#f3f4f6",
                territory: {
                    fill: isDarkMode.value ? "#3A3A3A" : "#f9fafb",
                    hover: {
                        fill: isDarkMode.value ? "#4A4A4A" : "#E1E5E8",
                    },
                },
                points: {
                    labels: {
                        fontSizeRatio: 2,
                    },
                },
                title: {
                    textAlign: "left",
                    text: "China",
                    subtitle: {
                        text: "10 most populated cities",
                    },
                },
            },
        },
    }));

    const data_brazil = [
        {
            name: "São Paulo",
            coordinates: [-46.6333, -23.5505],
            population: 11904961,
        },
        {
            name: "Rio de Janeiro",
            coordinates: [-43.1729, -22.9068],
            population: 6730729,
        },
        {
            name: "Brasília",
            coordinates: [-47.8825, -15.7942],
            population: 5300108,
        },
        {
            name: "Fortaleza",
            coordinates: [-38.5229, -3.7319],
            population: 2304400,
        },
        {
            name: "Salvador",
            coordinates: [-38.5014, -12.9777],
            population: 2292740,
        },
        {
            name: "Belo Horizonte",
            coordinates: [-43.9352, -19.9208],
            population: 2316200,
        },
        {
            name: "Manaus",
            coordinates: [-60.0212, -3.119],
            population: 2302600,
        },
        {
            name: "Curitiba",
            coordinates: [-49.2643, -25.4284],
            population: 1825000,
        },
        {
            name: "Recife",
            coordinates: [-34.8799, -8.0476],
            population: 1617000,
        },
        {
            name: "Goiânia",
            coordinates: [-49.2643, -16.6869],
            population: 1527367,
        },
    ];

    const DATASET_GEO_BRAZIL = computed(() => {
        const max = Math.max(...data_brazil.map((c) => c.population));

        const baseRadius = 10;
        return data_brazil.map((c) => ({
            name: c.name,
            coordinates: c.coordinates,
            radius: (c.population / max) * baseRadius,
            description: `Population: ${(c.population / 1000000).toFixed(2)} M`,
            color: "#42d39290",
        }));
    });

    const CONFIG_GEO_BRAZIL = computed(() => ({
        theme: isDarkMode.value ? "dark" : "",
        map: {
            geoJson: BRAZIL,
            fitPadding: 24,
        },
        style: {
            chart: {
                backgroundColor: isDarkMode.value ? colors.value.bg : "#f3f4f6",
                territory: {
                    fill: isDarkMode.value ? "#3A3A3A" : "#f9fafb",
                    hover: {
                        fill: isDarkMode.value ? "#4A4A4A" : "#E1E5E8",
                    },
                },
                points: {
                    labels: {
                        fontSizeRatio: 2.5,
                    },
                },
                title: {
                    textAlign: "left",
                    text: "Brazil",
                    subtitle: {
                        text: "10 most populated cities",
                    },
                },
            },
        },
    }));

    const data_italy = [
        {
            name: "Rome",
            coordinates: [12.4964, 41.9028],
            population: 2746984,
        },
        {
            name: "Milan",
            coordinates: [9.1895, 45.4642],
            population: 1366155,
        },
        {
            name: "Naples",
            coordinates: [14.2681, 40.8518],
            population: 908082,
        },
        {
            name: "Turin",
            coordinates: [7.6675, 45.0703],
            population: 856745,
        },
        {
            name: "Palermo",
            coordinates: [13.3615, 38.1157],
            population: 625956,
        },
        {
            name: "Genoa",
            coordinates: [8.9463, 44.4056],
            population: 563947,
        },
        {
            name: "Bologna",
            coordinates: [11.3426, 44.4949],
            population: 390734,
        },
        {
            name: "Florence",
            coordinates: [11.2558, 43.7696],
            population: 362353,
        },
        {
            name: "Bari",
            coordinates: [16.8719, 41.1171],
            population: 315473,
        },
        {
            name: "Catania",
            coordinates: [15.0873, 37.5022],
            population: 297517,
        },
    ];

    const DATASET_GEO_ITALY = computed(() => {
        const max = Math.max(...data_italy.map((c) => c.population));

        const baseRadius = 3;
        return data_italy.map((c) => ({
            name: c.name,
            coordinates: c.coordinates,
            radius: (c.population / max) * baseRadius,
            description: `Population: ${(c.population / 1000000).toFixed(2)} M`,
            color: "#1f77b490",
        }));
    });

    const CONFIG_GEO_ITALY = computed(() => ({
        theme: isDarkMode.value ? "dark" : "",
        map: {
            geoJson: ITALY,
            fitPadding: 24,
        },
        style: {
            chart: {
                backgroundColor: isDarkMode.value ? colors.value.bg : "#f3f4f6",
                territory: {
                    fill: isDarkMode.value ? "#3A3A3A" : "#f9fafb",
                    hover: {
                        fill: isDarkMode.value ? "#4A4A4A" : "#E1E5E8",
                    },
                },
                points: {
                    labels: {
                        fontSizeRatio: 1,
                    },
                },
                title: {
                    textAlign: "left",
                    text: "Italy",
                    subtitle: {
                        text: "10 most populated cities",
                    },
                },
            },
        },
    }));

    //-------------- VUE-UI-DAG --------------//
    const DATASET_DAG_BASIC = shallowRef({
        nodes: [
            { id: "A", label: "A" },
            { id: "B", label: "B" },
            { id: "C", label: "C" },
            { id: "D", label: "D" },
        ],
        edges: [
            { from: "A", to: "B" },
            { from: "B", to: "A" },
            { from: "B", to: "A" },
            { from: "C", to: "A" },
            { from: "B", to: "D" },
            { from: "C", to: "D" },
            { from: "D", to: "A" },
        ],
    });

    const DATASET_DAG_SPECIAL = shallowRef({
        nodes: [
            { id: "A", label: "A" },
            { id: "B", label: "B" },
            {
                id: "C",
                label: "C",
                backgroundColor: "#FF0000",
                color: "#FFFFFF",
            },
            { id: "D", label: "D" },
        ],
        edges: [
            { from: "A", to: "B" },
            { from: "B", to: "A" },
            { from: "B", to: "A" },
            { from: "C", to: "A", color: "#FF0000" },
            { from: "B", to: "D" },
            { from: "C", to: "D", color: "#FF0000" },
            { from: "D", to: "A" },
        ],
    });

    const DATASET_DAG_ANIMATED = shallowRef({
        nodes: [
            { id: "A", label: "A", backgroundColor: "#5f8aee" },
            { id: "B", label: "B", backgroundColor: "#5f8aee" },
            {
                id: "C",
                label: "C",
                backgroundColor: "#FF0000",
                color: "#FFFFFF",
            },
            { id: "D", label: "D" },
        ],
        edges: [
            { from: "A", to: "B", color: "#5f8aee", animated: true },
            { from: "B", to: "A", color: "#5f8aee", animated: true },
            { from: "B", to: "A" },
            { from: "C", to: "A", color: "#FF0000", animated: true },
            { from: "B", to: "D" },
            { from: "C", to: "D", color: "#FF0000", animated: true },
            { from: "D", to: "A" },
        ],
    });

    const DATASET_DAG_CUSTOM = shallowRef({
        nodes: [
            { id: "A", label: "Computer", icon: "computer", color: "#ff3700" },
            { id: "B", label: "Home", icon: "home", color: "#1d915d" },
            { id: "C", label: "Person", icon: "person", color: "#ff8c00" },
            { id: "D", label: "Network", icon: "network", color: "#5f8aee" },
        ],
        edges: [
            { from: "A", to: "B" },
            { from: "B", to: "A" },
            { from: "B", to: "A" },
            { from: "C", to: "A" },
            { from: "B", to: "D" },
            { from: "C", to: "D" },
            { from: "D", to: "A" },
        ],
    });

    const CONFIG_DAG_BASIC = computed(() => ({
        theme: isDarkMode.value ? "dark" : "",
        style: {
            chart: {
                nodes: {
                    tooltip: { showOnClick: true },
                },
                midpoints: {
                    show: true,
                },
                zoom: {
                    active: false,
                },
                title: {
                    text: "Title",
                    color: colors.value.textColor,
                    textAlign: "left",
                    paddingLeft: 24,
                    subtitle: {
                        text: "Subtitle",
                    },
                },
            },
        },
    }));

    const CONFIG_DAG_CUSTOM = computed(() => ({
        theme: isDarkMode.value ? "dark" : "",
        style: {
            chart: {
                layout: {
                    nodeWidth: 24,
                    nodeHeight: 24,
                    rankSeparation: 32.6,
                },
                nodes: {
                    tooltip: { showOnClick: true },
                },
                midpoints: {
                    show: true,
                    radius: 2.5,
                },
                edges: {
                    strokeWidth: 0.6,
                },
                zoom: {
                    active: false,
                },
                title: {
                    text: "Title",
                    color: colors.value.textColor,
                    textAlign: "left",
                    paddingLeft: 24,
                    subtitle: {
                        text: "Subtitle",
                    },
                },
            },
        },
    }));

    //-------------- VUE-UI-RIDGELINE --------------//
    const ridgelineTicker = useExampleTicker();

    const YOINK = ref([
        {
            name: "Moscow",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [-7, -6, 0, 8, 15, 18, 20, 18, 13, 7, 1, -4],
                },
            ],
        },
        {
            name: "Chicago",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [-4, -2, 3, 10, 16, 22, 24, 23, 19, 12, 5, -1],
                },
            ],
        },
        {
            name: "Toronto",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [-3, -2, 2, 9, 15, 20, 22, 21, 17, 10, 4, -1],
                },
            ],
        },
        {
            name: "Berlin",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [0, 2, 6, 12, 16, 19, 21, 21, 17, 12, 7, 3],
                },
            ],
        },
        {
            name: "Beijing",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [-3, 0, 6, 14, 20, 24, 26, 25, 20, 13, 5, -1],
                },
            ],
        },
        {
            name: "London",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [5, 6, 8, 11, 15, 18, 20, 20, 17, 13, 9, 6],
                },
            ],
        },
        {
            name: "Paris",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [5, 6, 9, 12, 16, 19, 21, 21, 18, 13, 8, 5],
                },
            ],
        },
        {
            name: "San Francisco",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [11, 12, 13, 13, 14, 15, 15, 16, 17, 16, 14, 12],
                },
            ],
        },
        {
            name: "New York",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [0, 2, 7, 13, 18, 24, 27, 26, 22, 15, 9, 3],
                },
            ],
        },
        {
            name: "Milan",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [3, 5, 9, 14, 18, 22, 24, 24, 20, 15, 8, 4],
                },
            ],
        },
        {
            name: "Madrid",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [6, 8, 11, 13, 17, 22, 26, 25, 21, 15, 10, 7],
                },
            ],
        },
        {
            name: "Rome",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [8, 9, 11, 14, 18, 22, 25, 25, 22, 17, 12, 9],
                },
            ],
        },
        {
            name: "Seoul",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [-2, 0, 5, 12, 17, 21, 25, 26, 21, 15, 7, 1],
                },
            ],
        },
        {
            name: "Tokyo",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [5, 6, 9, 15, 19, 22, 26, 27, 24, 18, 13, 8],
                },
            ],
        },
        {
            name: "Los Angeles",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [14, 15, 15, 17, 18, 20, 22, 22, 22, 19, 16, 13],
                },
            ],
        },
        {
            name: "Istanbul",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [6, 6, 8, 12, 16, 21, 23, 23, 20, 16, 12, 8],
                },
            ],
        },
        {
            name: "Mexico City",
            datapoints: [
                {
                    name: "Average sismic activity",
                    values: [13, 14, 15, 16, 16, 16, 15, 15, 15, 14, 13, 13],
                },
            ],
        },
    ]);

    const DATASET_RIDGELINE_LIVE_DATA = computed(() => {
        function anim() {
            const seed = Math.random();

            YOINK.value.forEach((ds) => {
                ds.datapoints[0].values.shift();
                ds.datapoints[0].values.push(20 + Math.random() * seed * 50);
            });
        }

        ridgelineTicker.start(anim);

        return YOINK.value;
    });

    const DATASET_RIDGELINE = shallowRef([
        {
            name: "Moscow",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [-7, -6, 0, 8, 15, 18, 20, 18, 13, 7, 1, -4],
                },
            ],
        },
        {
            name: "Chicago",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [-4, -2, 3, 10, 16, 22, 24, 23, 19, 12, 5, -1],
                },
            ],
        },
        {
            name: "Toronto",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [-3, -2, 2, 9, 15, 20, 22, 21, 17, 10, 4, -1],
                },
            ],
        },
        {
            name: "Berlin",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [0, 2, 6, 12, 16, 19, 21, 21, 17, 12, 7, 3],
                },
            ],
        },
        {
            name: "Beijing",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [-3, 0, 6, 14, 20, 24, 26, 25, 20, 13, 5, -1],
                },
            ],
        },
        {
            name: "London",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [5, 6, 8, 11, 15, 18, 20, 20, 17, 13, 9, 6],
                },
            ],
        },
        {
            name: "Paris",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [5, 6, 9, 12, 16, 19, 21, 21, 18, 13, 8, 5],
                },
            ],
        },
        {
            name: "San Francisco",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [11, 12, 13, 13, 14, 15, 15, 16, 17, 16, 14, 12],
                },
            ],
        },
        {
            name: "New York",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [0, 2, 7, 13, 18, 24, 27, 26, 22, 15, 9, 3],
                },
            ],
        },
        {
            name: "Milan",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [3, 5, 9, 14, 18, 22, 24, 24, 20, 15, 8, 4],
                },
            ],
        },
        {
            name: "Madrid",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [6, 8, 11, 13, 17, 22, 26, 25, 21, 15, 10, 7],
                },
            ],
        },
        {
            name: "Rome",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [8, 9, 11, 14, 18, 22, 25, 25, 22, 17, 12, 9],
                },
            ],
        },
        {
            name: "Seoul",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [-2, 0, 5, 12, 17, 21, 25, 26, 21, 15, 7, 1],
                },
            ],
        },
        {
            name: "Tokyo",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [5, 6, 9, 15, 19, 22, 26, 27, 24, 18, 13, 8],
                },
            ],
        },
        {
            name: "Los Angeles",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [14, 15, 15, 17, 18, 20, 22, 22, 22, 19, 16, 13],
                },
            ],
        },
        {
            name: "Istanbul",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [6, 6, 8, 12, 16, 21, 23, 23, 20, 16, 12, 8],
                },
            ],
        },
        {
            name: "Mexico City",
            datapoints: [
                {
                    name: "Average Temperature (°C)",
                    values: [13, 14, 15, 16, 16, 16, 15, 15, 15, 14, 13, 13],
                },
            ],
        },
    ]);

    const DATASET_RIDGELINE_MULTIPLE = shallowRef([
        {
            name: "Moscow (cold: 1985, hot: 2020)",
            datapoints: [
                {
                    name: "hottest",
                    values: [-5, -3, 3, 11, 17, 20, 22, 21, 15, 9, 3, -2],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [-9, -8, -3, 5, 13, 16, 18, 17, 11, 4, -2, -7],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Chicago (cold: 1979, hot: 2012)",
            datapoints: [
                {
                    name: "hottest",
                    values: [0, 3, 7, 14, 19, 25, 27, 27, 22, 16, 8, 2],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [-7, -5, 0, 8, 14, 19, 21, 20, 15, 8, 2, -4],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Toronto (cold: 1993, hot: 2016)",
            datapoints: [
                {
                    name: "hottest",
                    values: [0, 2, 7, 13, 19, 24, 26, 25, 20, 13, 7, 1],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [-7, -5, -1, 7, 13, 18, 19, 18, 14, 7, 1, -4],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Berlin (cold: 1962, hot: 2919)",
            datapoints: [
                {
                    name: "hottest",
                    values: [3, 5, 9, 15, 19, 23, 25, 25, 21, 15, 8, 5],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [-2, 0, 4, 10, 14, 16, 17, 16, 13, 7, 3, 0],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Beijing (cold: 1984, hot: 2021)",
            datapoints: [
                {
                    name: "hottest",
                    values: [0, 4, 10, 18, 23, 28, 30, 29, 25, 16, 8, 2],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [-7, -4, 2, 11, 17, 21, 23, 22, 17, 9, 2, -4],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "London (cold: 1963, hot: 2014)",
            datapoints: [
                {
                    name: "hottest",
                    values: [8, 9, 12, 15, 19, 22, 24, 24, 21, 17, 13, 9],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [2, 3, 5, 8, 12, 15, 16, 16, 13, 8, 5, 3],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Paris (cold: 1956, hot: 2019)",
            datapoints: [
                {
                    name: "hottest",
                    values: [8, 9, 13, 17, 21, 25, 27, 27, 24, 19, 14, 9],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [2, 3, 5, 9, 13, 16, 17, 17, 14, 9, 5, 2],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "San Francisco (cold: 1972, hot: 2015)",
            datapoints: [
                {
                    name: "hottest",
                    values: [13, 14, 15, 15, 16, 17, 18, 19, 19, 18, 16, 14],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [10, 11, 12, 12, 13, 14, 14, 15, 16, 15, 13, 11],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "New York (cold: 1978, hot: 2010)",
            datapoints: [
                {
                    name: "hottest",
                    values: [4, 6, 12, 17, 23, 28, 30, 30, 25, 18, 13, 7],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [-4, -2, 3, 9, 14, 20, 23, 22, 17, 10, 3, -2],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Milan (cold: 1981, hot: 2017)",
            datapoints: [
                {
                    name: "hottest",
                    values: [6, 8, 12, 18, 22, 26, 28, 28, 25, 19, 12, 7],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [1, 3, 7, 12, 16, 20, 21, 21, 17, 11, 5, 2],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Madrid (cold: 1985, hot: 2022)",
            datapoints: [
                {
                    name: "hottest",
                    values: [10, 12, 16, 19, 24, 30, 34, 33, 28, 22, 16, 12],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [3, 5, 8, 10, 14, 19, 22, 22, 18, 13, 7, 4],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Rome (cold: 1971, hot: 2020)",
            datapoints: [
                {
                    name: "hottest",
                    values: [11, 12, 15, 19, 23, 27, 30, 30, 27, 22, 17, 13],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [5, 6, 8, 11, 15, 18, 20, 20, 17, 13, 9, 6],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Seoul (cold: 1980, hot: 2021)",
            datapoints: [
                {
                    name: "hottest",
                    values: [2, 4, 10, 16, 22, 27, 31, 32, 27, 20, 13, 7],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [-5, -2, 2, 8, 13, 17, 20, 21, 16, 9, 3, -1],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Tokyo (cold: 1966, hot: 2018)",
            datapoints: [
                {
                    name: "hottest",
                    values: [8, 9, 13, 19, 23, 27, 31, 32, 29, 24, 18, 13],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [2, 3, 6, 12, 16, 19, 23, 23, 20, 14, 9, 4],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Los Angeles (cold: 1975, hot: 2016)",
            datapoints: [
                {
                    name: "hottest",
                    values: [16, 17, 17, 19, 20, 22, 25, 26, 25, 22, 19, 16],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [12, 13, 13, 14, 15, 16, 18, 18, 18, 16, 14, 12],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Istanbul (cold: 1983, hot: 2020)",
            datapoints: [
                {
                    name: "hottest",
                    values: [9, 10, 13, 17, 22, 27, 29, 29, 26, 20, 15, 11],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [3, 4, 6, 9, 13, 17, 19, 19, 16, 11, 7, 4],
                    color: "#5f8aee",
                },
            ],
        },
        {
            name: "Mexico City (cold: 1974, hot: 2019)",
            datapoints: [
                {
                    name: "hottest",
                    values: [15, 16, 17, 18, 18, 18, 18, 18, 18, 17, 16, 15],
                    color: "#ff3700",
                },
                {
                    name: "coldest",
                    values: [10, 11, 12, 13, 13, 13, 13, 13, 13, 12, 11, 10],
                    color: "#5f8aee",
                },
            ],
        },
    ]);

    //-------------- VUE-UI-WORLD --------------//
    const DATASET_WORLD = shallowRef({
        AFG: { value: 12.8 },
        ALB: { value: 13.5 },
        DZA: { value: 22.2 },
        AGO: { value: 22.4 },
        ARG: { value: 14.8 },
        ARM: { value: 7.2 },
        AUS: { value: 21.8 },
        AUT: { value: 8.5 },
        AZE: { value: 12.4 },
        BHS: { value: 24.9 },
        BHR: { value: 27.5 },
        BGD: { value: 25.9 },
        BRB: { value: 26.5 },
        BLR: { value: 7.0 },
        BEL: { value: 10.5 },
        BLZ: { value: 25.9 },
        BEN: { value: 27.8 },
        BTN: { value: 12.0 },
        BOL: { value: 20.1 },
        BIH: { value: 10.9 },
        BWA: { value: 21.5 },
        BRA: { value: 24.9 },
        BRN: { value: 26.8 },
        BGR: { value: 10.8 },
        BFA: { value: 28.3 },
        BDI: { value: 19.9 },
        KHM: { value: 27.5 },
        CMR: { value: 24.6 },
        CAN: { value: -5.35 },
        CPV: { value: 24.0 },
        CAF: { value: 25.6 },
        TCD: { value: 26.9 },
        CHL: { value: 8.5 },
        CHN: { value: 6.9 },
        COL: { value: 24.2 },
        COM: { value: 25.4 },
        COG: { value: 24.5 },
        COD: { value: 24.8 },
        CRI: { value: 24.8 },
        HRV: { value: 11.6 },
        CUB: { value: 25.2 },
        CYP: { value: 19.6 },
        CZE: { value: 8.0 },
        DNK: { value: 7.7 },
        DJI: { value: 29.8 },
        DMA: { value: 26.0 },
        DOM: { value: 25.5 },
        TLS: { value: 26.9 },
        ECU: { value: 21.8 },
        EGY: { value: 22.0 },
        SLV: { value: 24.8 },
        GNQ: { value: 25.0 },
        ERI: { value: 26.0 },
        EST: { value: 5.2 },
        SWZ: { value: 20.0 },
        ETH: { value: 22.0 },
        FJI: { value: 26.0 },
        FIN: { value: 2.0 },
        FRA: { value: 11.5 },
        GAB: { value: 25.0 },
        GMB: { value: 27.5 },
        GEO: { value: 7.5 },
        DEU: { value: 8.5 },
        GHA: { value: 26.8 },
        GRC: { value: 16.5 },
        GRD: { value: 26.5 },
        GTM: { value: 22.0 },
        GIN: { value: 26.0 },
        GNB: { value: 26.5 },
        GUY: { value: 26.8 },
        HTI: { value: 25.5 },
        HND: { value: 23.5 },
        HUN: { value: 10.5 },
        ISL: { value: 1.75 },
        IND: { value: 24.0 },
        IDN: { value: 25.5 },
        IRN: { value: 17.0 },
        IRQ: { value: 22.0 },
        IRL: { value: 9.5 },
        ISR: { value: 20.0 },
        ITA: { value: 13.5 },
        JAM: { value: 25.5 },
        JPN: { value: 11.5 },
        JOR: { value: 18.0 },
        KAZ: { value: 5.0 },
        KEN: { value: 24.0 },
        KIR: { value: 28.0 },
        PRK: { value: 8.0 },
        KOR: { value: 12.5 },
        KWT: { value: 27.5 },
        KGZ: { value: 5.0 },
        LAO: { value: 25.0 },
        LVA: { value: 6.0 },
        LBN: { value: 15.0 },
        LSO: { value: 12.0 },
        LBR: { value: 26.5 },
        LBY: { value: 22.0 },
        LIE: { value: 8.0 },
        LTU: { value: 6.5 },
        LUX: { value: 9.0 },
        MDG: { value: 22.0 },
        MWI: { value: 22.5 },
        MYS: { value: 26.5 },
        MDV: { value: 28.0 },
        MLI: { value: 28.3 },
        MLT: { value: 18.8 },
        MHL: { value: 27.5 },
        MRT: { value: 26.0 },
        MUS: { value: 23.0 },
        MEX: { value: 21.0 },
        FSM: { value: 27.0 },
        MDA: { value: 9.0 },
        MCO: { value: 16.0 },
        MNG: { value: -0.5 },
        MNE: { value: 11.5 },
        MAR: { value: 17.5 },
        MOZ: { value: 23.5 },
        MMR: { value: 25.5 },
        NAM: { value: 20.0 },
        NRU: { value: 28.0 },
        NPL: { value: 12.0 },
        NLD: { value: 9.5 },
        NZL: { value: 10.5 },
        NIC: { value: 25.5 },
        NER: { value: 28.3 },
        NGA: { value: 26.0 },
        MKD: { value: 11.0 },
        NOR: { value: 1.5 },
        OMN: { value: 27.0 },
        PAK: { value: 20.0 },
        PLW: { value: 27.5 },
        PAN: { value: 25.5 },
        PNG: { value: 25.5 },
        PRY: { value: 23.5 },
        PER: { value: 19.5 },
        PHL: { value: 26.5 },
        POL: { value: 7.5 },
        PRT: { value: 15.5 },
        QAT: { value: 28.0 },
        ROU: { value: 9.5 },
        RUS: { value: -5.1 },
        RWA: { value: 19.0 },
        KNA: { value: 26.5 },
        LCA: { value: 26.5 },
        VCT: { value: 26.5 },
        WSM: { value: 26.5 },
        SMR: { value: 13.5 },
        STP: { value: 26.5 },
        SAU: { value: 24.5 },
        SEN: { value: 27.5 },
        SRB: { value: 11.0 },
        SYC: { value: 27.0 },
        SLE: { value: 26.5 },
        SGP: { value: 27.0 },
        SVK: { value: 8.5 },
        SVN: { value: 9.0 },
        SLB: { value: 26.5 },
        ZAF: { value: 17.5 },
        SSD: { value: 27.5 },
        ESP: { value: 15.5 },
        LKA: { value: 26.0 },
        SDN: { value: 27.5 },
        SUR: { value: 27.0 },
        SWE: { value: 2.0 },
        CHE: { value: 6.0 },
        SYR: { value: 18.0 },
        TWN: { value: 21.7 },
        TJK: { value: 7.0 },
        TZA: { value: 22.5 },
        THA: { value: 26.3 },
        TGO: { value: 27.2 },
        TON: { value: 24.8 },
        TTO: { value: 26.5 },
        TUN: { value: 18.7 },
        TUR: { value: 13.2 },
        TKM: { value: 15.8 },
        TUV: { value: 28.0 },
        UGA: { value: 22.8 },
        UKR: { value: 7.7 },
        ARE: { value: 27.7 },
        GBR: { value: 9.3 },
        USA: { value: 8.6 },
        URY: { value: 16.7 },
        UZB: { value: 13.2 },
        VUT: { value: 24.0 },
        VAT: { value: 15.0 },
        VEN: { value: 26.8 },
        VNM: { value: 24.7 },
        YEM: { value: 23.5 },
        ZMB: { value: 21.7 },
        ZWE: { value: 21.1 },
        CIV: { value: 26.5 },
        SOM: { value: 27.5 },
        XKX: { value: 10.7 },
    });

    //-------------- VUE-UI-XY --------------//

    const LINESET = ref([
        -89, -55, -34, -21, -13, -8, -5, -3, -2, -1, 0, 1, 2, 3, 5, 8, 13, 21,
        34, 55, 89,
    ]);

    const BARSET = ref([
        21, 13, 29, 51, 12, 19, 16, 32, 64, 16, 21, 19, 45, 32, 12, -17, 34, 12,
        2, 19, 40,
    ]);

    const LINESET_FIXED_0 = ref([
        20, -20, 20, -20, 20, -20, 20, -20, 20, -20, 20, -20, 20, -20, 20, -20,
        20, -20, 20, -20,
    ]);
    const LINESET_FIXED_1 = ref([
        -60, 58, -56, 54, -52, 50, -48, 46, -44, 42, -40, 38, -36, 34, -32, 30,
        -28, 26, -24, 22,
    ]);
    const BINARYSET = ref([
        1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 1,
    ]);
    const BINARYSET2 = ref([
        0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0,
    ]);
    const KRACHSET = ref([
        65, 68, 72, 88, 93, 94, 92, 97, 98, 100, 99, 106, 119, 140, 12, 9, 7, 5,
        12, 18, 29,
    ]);
    const LIVESET = ref([
        65, 68, 72, 88, 93, 94, 92, 97, 98, 100, 99, 95, 80, 82, 12, 9, 7, 5,
        12, 18, 29,
    ]);

    const CHANGESET = ref([
        12, 10, 9, 11, 7, 4, 10, 11, 8, 9, 7, 19, 27, 25, 32, 29, 37, 48, 52,
        51, 60,
    ]);

    const BG_SET = ref([
        12, 25, 16, 24, 28, 44, 32, 19, 65, 67, 55, 34, 32, 67, 89,
    ]);

    const LINESET_MONTHS = ref([
        120, 130, 80, 90, 78, 100, 110, 120, 115, 100, 80, 105,
    ]);

    const DATASET_XY_CONTINUOUS = shallowRef([
        {
            name: "Serie 1",
            type: "line",
            series: [
                { x: 0, y: 14 },
                { x: 0.2, y: 18 },
                { x: 0.5, y: 24 },
                { x: 0.9, y: 20 },
                { x: 1.4, y: 32 },
                { x: 2, y: 40 },
                { x: 2.8, y: 36 },
                { x: 3.9, y: 52 },
                { x: 5.3, y: 64 },
                { x: 7, y: 58 },
                { x: 9, y: 78 },
                { x: 11.5, y: 88 },
                { x: 14.5, y: 82 },
                { x: 18, y: 96 },
                { x: 22, y: 90 },
                { x: 35, y: 104 },
            ],
            dataLabels: false,
        },
        {
            name: "Serie 2",
            type: "plot",
            series: [
                { x: 0, y: 96 },
                { x: 0.35, y: 92 },
                { x: 1.1, y: 88 },
                { x: 1.9, y: 82 },
                { x: 3.7, y: 76 },
                { x: 4.4, y: 70 },
                { x: 6.8, y: 66 },
                { x: 7.5, y: 60 },
                { x: 10.2, y: 54 },
                { x: 12.8, y: 50 },
                { x: 13.6, y: 44 },
                { x: 17.9, y: 38 },
                { x: 19.1, y: 34 },
                { x: 24.7, y: 28 },
                { x: 26.2, y: 22 },
                { x: 31, y: 16 },
            ],
            dataLabels: false,
        },
    ]);

    const DATASET_XY_ESTIMATES = shallowRef([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            series: LINESET_MONTHS.value,
            dashIndices: [4, 5, 11],
        },
    ]);

    const DATASET_XY_ESTIMATES_SMOOTH = shallowRef([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            smooth: true,
            series: LINESET_MONTHS.value,
            dashIndices: [4, 5, 11],
        },
    ]);

    const DATASET_XY_BASIC_LINE = ref([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            series: LINESET,
        },
    ]);

    const DATASET_XY_SINUSOID2 = shallowRef([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            series: [0, 1, 0, 2, 1, 3, 2, 5, 3, 8, 5, 13, 8, 21],
        },
    ]);

    const DATASET_XY_SINUSOID2_AREA = shallowRef([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            series: [0, 1, 0, 2, 1, 3, 2, 5, 3, 8, 5, 13, 8, 21],
            useArea: true,
        },
    ]);

    const DATASET_XY_SINUSOID2_SMOOTH = shallowRef([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            series: [0, 1, 0, 2, 1, 3, 2, 5, 3, 8, 5, 13, 8, 21],
            smooth: true,
        },
    ]);

    const DATASET_XY_SINUSOID2_SMOOTH_AREA = shallowRef([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            series: [0, 1, 0, 2, 1, 3, 2, 5, 3, 8, 5, 13, 8, 21],
            smooth: true,
            useArea: true,
        },
    ]);

    const DATASET_XY_INTERLINE = shallowRef([
        {
            name: "Performance",
            type: "line",
            series: [
                0, 2.5, 5, 8, 12, 17, 20.5, 22, 20.5, 17, 12, 8, 5, 2.5, 0,
            ],
        },
        {
            name: "Target",
            type: "line",
            series: [10, 8, 10, 12, 10, 8, 10, 12, 10, 8, 10, 12, 10, 8, 10],
        },
    ]);
    const DATASET_XY_INTERLINE_SMOOTH = shallowRef([
        {
            name: "Performance",
            type: "line",
            series: [
                0, 2.5, 5, 8, 12, 17, 20.5, 22, 20.5, 17, 12, 8, 5, 2.5, 0,
            ],
            smooth: true,
        },
        {
            name: "Target",
            type: "line",
            series: [10, 8, 10, 12, 10, 8, 10, 12, 10, 8, 10, 12, 10, 8, 10],
            smooth: true,
        },
    ]);

    const DATASET_XY_INTERLINE_STEPPER = shallowRef([
        {
            name: "Performance",
            type: "line",
            series: [
                0, 2.5, 5, 8, 12, 17, 20.5, 22, 20.5, 17, 12, 8, 5, 2.5, 0,
            ],
            useStepper: true,
        },
        {
            name: "Target",
            type: "line",
            series: [10, 8, 10, 12, 10, 8, 10, 12, 10, 8, 10, 12, 10, 8, 10],
            useStepper: true,
        },
    ]);

    const DATASET_XY_WITH_NULL = shallowRef([
        {
            name: "Serie 1",
            type: "line",
            smooth: true,
            series: [
                null,
                64,
                29,
                55,
                44,
                null,
                null,
                25,
                null,
                null,
                77,
                65,
                null,
                89,
            ],
        },
        {
            name: "Serie 2",
            type: "line",
            series: [
                53,
                24,
                19,
                35,
                null,
                null,
                64,
                null,
                null,
                47,
                25,
                35,
                null,
                24,
            ],
        },
    ]);

    const DATASET_XY_BACKGROUND = ref([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: false,
            series: BG_SET,
            color: "white",
            useArea: true,
        },
    ]);

    const xyTicker = useExampleTicker();

    const DATASET_XY_LIVE_DATA = computed(() => {
        const ds = LIVESET.value;
        const ds2 = JSON.parse(JSON.stringify(CHANGESET.value));

        function anim() {
            ds.shift();
            ds2.shift();
            ds.push(Math.random() * 100);
            ds2.push(Math.random() * 60);
        }

        xyTicker.start(anim);

        return [
            {
                name: "Channel 1",
                type: "line",
                smooth: true,
                series: ds,
                scaleMin: 0,
                scaleMax: 100,
                scaleSteps: 3,
                dataLabels: false,
            },
            {
                name: "Channel 2",
                type: "bar",
                series: ds2,
                color: colors.value.orange,
                scaleMin: 0,
                scaleMax: 60,
                scaleSteps: 5,
                dataLabels: false,
            },
        ];
    });

    const DATASET_XY_DUAL = shallowRef([
        {
            name: "Serie 1",
            type: "bar",
            dataLabels: true,
            series: [
                3200, 2450, 3442, 3229, 4274, 1292, 1912, 2915, 3925, 4100,
                3300, 4250,
            ],
            prefix: "$",
            scaleMin: 0,
            scaleMax: 5000,
        },
        {
            name: "Serie 2",
            type: "line",
            dataLabels: true,
            series: [65, 75, 82, 67, 55, 89, 86, 80, 75, 72, 78, 92],
            suffix: "%",
            scaleMin: 0,
            scaleMax: 100,
        },
    ]);

    const DATASET_XY_CHANGE = ref([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            series: CHANGESET,
        },
    ]);

    const DATASET_XY_COMMENTS = ref([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            series: KRACHSET,
            comments: [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "WOW!",
                "OMG!",
            ],
        },
    ]);

    const TRENDSET = ref([12, 25, 31, 19, 17, 34, 55, 12, 29, 29, 29, 20]);

    function makeTrendComments(ds) {
        return ds.map((d, i) => {
            if (i > 0) {
                return {
                    trend:
                        d === ds[i - 1] ? "eq" : d > ds[i - 1] ? "up" : "down",
                    evolution: (d / ds[i - 1] - 1) * 100,
                };
            }
            return {
                trend: "",
                evolution: null,
            };
        });
    }

    const DATASET_XY_COMMENTS_TRENDS = shallowRef([
        {
            name: "Series 1",
            type: "line",
            dataLabels: true,
            series: TRENDSET.value,
            comments: makeTrendComments(TRENDSET.value),
            color: "#8A8A8A",
            smooth: true,
        },
    ]);

    const DATASET_XY_LINE_FIXED = ref([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: false,
            smooth: true,
            series: LINESET_FIXED_0,
        },
        {
            name: "Serie 2",
            type: "line",
            dataLabels: false,
            smooth: true,
            series: LINESET_FIXED_1,
        },
    ]);

    const DATASET_XY_BASIC_BAR = ref([
        {
            name: "Serie 1",
            type: "bar",
            dataLabels: true,
            series: LINESET,
        },
    ]);

    const DATASET_XY_BASIC_COMBINED = ref([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: true,
            series: LINESET,
        },
        {
            name: "Serie 2",
            type: "bar",
            dataLabels: true,
            series: BARSET,
        },
    ]);

    const DATASET_XY_BASIC_COMBINED_STACK = ref([
        {
            name: "Serie 1",
            type: "line",
            dataLabels: false,
            series: LINESET,
            scaleSteps: 5,
        },
        {
            name: "Serie 2",
            type: "bar",
            dataLabels: false,
            series: BARSET,
            scaleSteps: 4,
        },
        {
            name: "Serie 3",
            type: "line",
            dataLabels: false,
            series: BINARYSET,
            stackRatio: 0.1,
            scaleSteps: 2,
        },
        {
            name: "Serie 2",
            type: "line",
            dataLabels: false,
            series: BINARYSET2,
            stackRatio: 0.1,
            scaleSteps: 2,
        },
    ]);

    const DATASET_XY_BASIC_MULTIBAR = shallowRef([
        {
            name: "Serie 1",
            type: "bar",
            dataLabels: true,
            series: makeRandomSet(8, 100),
        },
        {
            name: "Serie 2",
            type: "bar",
            dataLabels: true,
            series: makeRandomSet(8, 100),
        },
        {
            name: "Serie 3",
            type: "bar",
            dataLabels: true,
            series: makeRandomSet(8, 100),
        },
    ]);

    const DATASET_XY_SINUSOID = shallowRef([
        {
            name: "Serie 1",
            type: "line",
            smooth: true,
            dataLabels: false,
            series: [0, -80, 0, 80, 0, -80, 0, 80, 0, -80, 0],
        },
    ]);

    function makeDs(n, m, label = "") {
        let arr = [];
        for (let i = 0; i < n; i += 1) {
            if (label) {
                arr.push(`${label} ${i}`);
            } else {
                arr.push(Math.random() * m);
            }
        }
        return arr;
    }

    // function generateDayTimestamps(n) {
    //     const result = [];
    //     const start = new Date();
    //     start.setHours(0, 0, 0, 0);

    //     for (let i = 0; i < n; i += 1) {
    //         result.push(new Date(start.getTime() + i * 24 * 60 * 60 * 1000).getTime());
    //     }

    //     return result;
    // }

    const DATASET_XY_LTTB = shallowRef([
        {
            name: "Serie",
            type: "line",
            smooth: false,
            series: makeDs(10000, 100),
            useTag: "end",
            dataLabels: false,
        },
    ]);

    const DATASET_XY_GROUPS = shallowRef([
        {
            name: "Pizza satisfaction",
            type: "bar",
            smooth: true,
            series: makeDs(21, 100),
            dataLabels: false,
            scaleLabel: "Satisfaction",
            scaleMin: 0,
            scaleMax: 100,
            suffix: "%",
            color: "#8A8A8A",
        },
        {
            name: "Donut satisfaction",
            type: "bar",
            smooth: true,
            series: makeDs(21, 100),
            dataLabels: false,
            scaleLabel: "Satisfaction",
            scaleMin: 0,
            scaleMax: 100,
            suffix: "%",
            color: "#5A5A5A",
        },
        {
            name: "Donut sales",
            type: "line",
            smooth: true,
            series: makeDs(21, 1000),
            dataLabels: false,
            scaleLabel: "Revenue",
            scaleMin: 0,
            scaleMax: 2000,
        },
        {
            name: "Pizza sales",
            type: "line",
            smooth: true,
            series: makeDs(21, 2000),
            dataLabels: false,
            scaleLabel: "Revenue",
            scaleMin: 0,
            scaleMax: 2000,
        },
    ]);

    const DATASET_XY_SHAPES = shallowRef([
        {
            name: "Stars",
            type: "line",
            smooth: "true",
            dataLabels: false,
            shape: "star",
            series: [100, 110, 100, 90, 100, 110, 100, 90, 100],
        },
        {
            name: "Triangles",
            type: "line",
            smooth: "true",
            dataLabels: false,
            shape: "triangle",
            series: [80, 90, 80, 70, 80, 90, 80, 70, 80],
        },
        {
            name: "Squares",
            type: "line",
            smooth: "true",
            dataLabels: false,
            shape: "square",
            series: [60, 70, 60, 50, 60, 70, 60, 50, 60],
        },
        {
            name: "Pentagons",
            type: "line",
            smooth: "true",
            dataLabels: false,
            shape: "pentagon",
            series: [40, 50, 40, 30, 40, 50, 40, 30, 40],
        },
        {
            name: "Hexagons",
            type: "line",
            smooth: "true",
            dataLabels: false,
            shape: "hexagon",
            series: [20, 30, 20, 10, 20, 30, 20, 10, 20],
        },
    ]);

    const DATASET_XY_CUMULATIVE_AVERAGE = computed(() => {
        const makeS = () => {
            let arr = [];
            for (let i = 0; i < 500; i += 1) {
                arr.push(Math.random() * 10 + Math.random() * (i / 250));
            }
            return arr;
        };

        const series = makeS();
        const avg = getCumulativeAverage({ values: series });

        return [
            {
                name: "Hourly revenue",
                type: "bar",
                dataLabels: false,
                series,
            },
            {
                name: "Cumulmative average",
                type: "line",
                dataLabels: false,
                series: avg,
                color: isDarkMode.value ? undefined : "#d62728",
            },
        ];
    });

    const BASE_XY_CONFIG = computed(() => {
        return {
            table: TABLE.value,
            chart: {
                backgroundColor: colors.value.bg,
                color: colors.value.textColor,
                title: {
                    text: "Title",
                    color: colors.value.textColor,
                    textAlign: "left",
                    paddingLeft: 24,
                    subtitle: {
                        text: "Subtitle",
                    },
                },
                padding: {
                    top: 18,
                    bottom: 0,
                    right: 36,
                },
                legend: {
                    color: colors.value.textColor,
                    position: "top",
                },
                tooltip: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    showPercentage: false,
                    borderColor: colors.value.gridStroke,
                    backgroundOpacity: 70,
                },
                highlighter: {
                    color: isDarkMode.value ? "#FFFFFF" : "#1A1A1A",
                    opacity: 5,
                },
                highlightArea: {
                    show: true,
                    from: 0,
                    to: 20,
                    color: isDarkMode.value ? "#FFFFFF" : "#1A1A1A",
                    opacity: 3,
                    caption: {
                        text: "",
                    },
                },
                grid: {
                    stroke: colors.value.gridStroke,
                    frame: {
                        show: true,
                        stroke: colors.value.gridStroke,
                    },
                    labels: {
                        fontSize: 16,
                        color: colors.value.textColor,
                        axis: {
                            yLabel: "yAxis",
                            fontSize: 20,
                            xLabel: "xAxis",
                            xLabelOffsetY: 48,
                        },
                        xAxis: {
                            showBaseline: true,
                        },
                        xAxisLabels: {
                            color: colors.value.textColor,
                            values: [
                                1735689600000, 1738368000000, 1740787200000,
                                1743465600000, 1746057600000, 1748736000000,
                                1751328000000, 1754006400000, 1756684800000,
                                1759276800000, 1761955200000, 1764547200000,
                                1767225600000, 1769904000000, 1772323200000,
                                1775001600000, 1777593600000, 1780272000000,
                                1782864000000, 1785542400000, 1788220800000,
                            ],
                            datetimeFormatter: {
                                enable: true,
                            },
                        },
                    },
                },
                labels: {
                    fontSize: 20,
                },
                userOptions: {
                    buttons: {
                        analyze: true,
                    },
                },
                zoom: {
                    autoFit: true,
                    minimap: {
                        show: true,
                        lineColor: "#1F77B4",
                        indicatorColor: colors.value.textColor,
                        selectedColor: isDarkMode.value ? "#6A6A6A" : "#CCCCCC",
                        frameColor: colors.value.gridStroke,
                    },
                },
            },
            plot: {
                radius: 5,
                labels: {
                    show: true,
                    color: colors.value.textColor,
                    offsetY: -12,
                    rounding: 1,
                },
            },
            line: {
                radius: 5,
                useGradient: false,
                labels: {
                    show: true,
                    color: colors.value.textColor,
                    offsetY: -12,
                    rounding: 1,
                },
            },
            bar: {
                labels: {
                    show: true,
                    color: colors.value.textColor,
                    offsetY: -6,
                    rounding: 1,
                },
            },
        };
    });

    //-------------- VUE-UI-DONUT------------- //

    const curvedMarkers = ref(false); // exported

    const CONFIG_DONUT_BASE = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                        showPercentage: true,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    layout: {
                        curvedMarkers: curvedMarkers.value,
                        donut: {
                            strokeWidth: 64,
                        },
                        labels: {
                            dataLabels: {
                                hideUnderValue: 0,
                            },
                            percentage: {
                                color: colors.value.textColor,
                            },
                            name: {
                                color: colors.value.textColor,
                            },
                            hollow: {
                                average: {
                                    color: "#6A6A6A",
                                    value: {
                                        color: colors.value.textColor,
                                    },
                                },
                                total: {
                                    color: "#6A6A6A",
                                    offsetY: -6,
                                    value: {
                                        color: colors.value.textColor,
                                        offsetY: -6,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        };
    });

    const DATASET_DONUT_BASIC = computed(() => {
        return [
            {
                name: "Series 1",
                values: [100],
            },
            {
                name: "Series 2",
                values: [50],
            },
            {
                name: "Series 3",
                values: [25],
            },
            {
                name: "Series 4",
                values: [12.5],
            },
            {
                name: "Series 5",
                values: [10],
            },
            {
                name: "Series 5",
                values: [6],
            },
            {
                name: "Series 7",
                values: [3],
            },
        ];
    });

    const DATASET_DONUT_COMMENT = computed(() => {
        return [
            {
                name: "Series 1",
                values: [100],
                comment: "This is a comment for Series 1",
            },
            {
                name: "Series 2",
                values: [50],
                comment: "This is a comment for Series 2",
            },
            {
                name: "Series 3",
                values: [25],
                comment: "This is a comment for Series 3",
            },
            {
                name: "Series 4",
                values: [12.5],
            },
            {
                name: "Series 6",
                values: [10],
            },
            {
                name: "Series 5",
                values: [6],
            },
            {
                name: "Series 7",
                values: [3],
            },
        ];
    });

    const DATASET_DONUT_POLAR = computed(() => {
        return [
            {
                name: "Series 1",
                values: [100],
            },
            {
                name: "Series 2",
                values: [90],
            },
            {
                name: "Series 3",
                values: [80],
            },
            {
                name: "Series 4",
                values: [70],
            },
            {
                name: "Series 5",
                values: [60],
            },
            {
                name: "Series 6",
                values: [50],
            },
            {
                name: "Series 7",
                values: [40],
            },
            {
                name: "Series 8",
                values: [30],
            },
            {
                name: "Series 9",
                values: [20],
            },
            {
                name: "Series 10",
                values: [10],
            },
        ];
    });

    //-------------- VUE-UI-SPARKLINE ------------- //
    const CONFIG_SPARKLINE_BASE = computed(() => {
        return {
            style: {
                backgroundColor: colors.value.bg,
                chartWidth: 350,
                area: {
                    show: false,
                },
                dataLabel: {
                    fontSize: 64,
                    color: colors.value.textColor,
                },
                line: {
                    color: "#1F77B4",
                },
                title: {
                    color: "#6A6A6A",
                    text: "Title",
                },
            },
        };
    });

    const DATASET_SPARKLINE = shallowRef([
        { period: "T1", value: 55 },
        { period: "T0", value: 89 },
        { period: "T3", value: 21 },
        { period: "T2", value: 34 },
        { period: "T4", value: 13 },
        { period: "T6", value: 5 },
        { period: "T5", value: 8 },
        { period: "T9", value: 11 },
        { period: "T7", value: 31 },
        { period: "T8", value: 12 },
        { period: "T11", value: 11 },
        { period: "T10", value: 7 },
        { period: "T17", value: 21 },
        { period: "T12", value: 6 },
        { period: "T13", value: 9 },
        { period: "T18", value: 34 },
        { period: "T20", value: 89 },
        { period: "T14", value: 5 },
        { period: "T16", value: 13 },
        { period: "T15", value: 8 },
        { period: "T19", value: 55 },
    ]);

    const DATASET_SPARKLINE_WITH_NULLS = shallowRef([
        { period: "T1", value: 55 },
        { period: "T0", value: 89 },
        { period: "T3", value: 21 },
        { period: "T2", value: 34 },
        { period: "T4", value: null },
        { period: "T6", value: null },
        { period: "T5", value: null },
        { period: "T9", value: 36 },
        { period: "T7", value: null },
        { period: "T8", value: 24 },
        { period: "T11", value: 21 },
        { period: "T10", value: null },
        { period: "T17", value: 21 },
        { period: "T12", value: 6 },
        { period: "T13", value: 9 },
        { period: "T18", value: 34 },
        { period: "T20", value: 89 },
        { period: "T14", value: 5 },
        { period: "T16", value: 13 },
        { period: "T15", value: 8 },
        { period: "T19", value: 55 },
    ]);

    //-------------- VUE-UI-STACKLINE --------------//
    const CONFIG_STACKLINE_BASE = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    padding: {
                        right: 36,
                    },
                    zoom: {
                        autoFit: true,
                        minimap: {
                            show: true,
                            indicatorColor: colors.value.textColor,
                        },
                    },
                    grid: {
                        x: {
                            axisColor: colors.value.gridStroke,
                            axisName: {
                                text: "xAxis",
                                color: colors.value.textColor,
                            },
                            timeLabels: {
                                color: colors.value.textColor,
                                values: [
                                    "T0",
                                    "T1",
                                    "T2",
                                    "T3",
                                    "T4",
                                    "T5",
                                    "T6",
                                    "T7",
                                    "T8",
                                    "T9",
                                ],
                            },
                        },
                        y: {
                            axisColor: colors.value.gridStroke,
                            axisName: {
                                text: "yAxis",
                                color: colors.value.textColor,
                            },
                            axisLabels: {
                                color: colors.value.textColor,
                            },
                        },
                    },
                    highlighter: {
                        color: isDarkMode.value ? "#FFFFFF" : "#1A1A1A",
                        opacity: 5,
                    },
                    legend: {
                        position: "top",
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                    lines: {
                        totalValues: {
                            color: colors.value.textColor,
                        },
                        dataLabels: {
                            color: colors.value.textColor,
                        },
                    },
                },
            },
        };
    });

    const DATASET_STACKLINE_BASIC = shallowRef([
        {
            name: "Serie 1",
            series: [19, 20.07, 30, 40, 50, 60, 12, 20, 25, 19],
            shape: "square",
        },
        {
            name: "Serie 2",
            series: [13, 8, 9, 13, 25, 27, 17, 12, 25, 13],
            shape: "pentagon",
        },
        {
            name: "Serie 3",
            series: [13, 10, 9, 13, 25, 19, 6, 18, 20, 32],
            shape: "triangle",
        },
        {
            name: "Serie 4",
            series: [25, 23, 9, 13, 25, 31, 19, 13, 12, 14],
            shape: "star",
        },
    ]);

    const DATASET_STACKLINE_500 = shallowRef(
        Array.from({ length: 5 }, (_, seriesIndex) => ({
            name: `Series ${seriesIndex + 1}`,
            series: Array.from({ length: 500 }, (_, index) =>
                Number(
                    (
                        40 +
                        seriesIndex * 12 +
                        18 * Math.sin(index / 18 + seriesIndex) +
                        8 * Math.cos(index / 7 + seriesIndex * 2) +
                        index / 20
                    ).toFixed(2),
                ),
            ),
        })),
    );

    const DATASET_STACKLINE_MIXED = shallowRef([
        {
            name: "Serie A",
            series: [13, 8, 9, 13, 25, 27],
            color: "#98df8a",
            shape: "star",
        },
        {
            name: "Serie B",
            series: [13, 10, 9, 13, 25, 19],
            color: "#2ca02c",
            shape: "star",
        },
        {
            name: "Serie C",
            series: [-19, -20.07, -30, -40, -50, -60],
            shape: "triangle",
            color: "#ff7f0e",
        },
        {
            name: "Serie D",
            series: [-25, -23, -9, -13, -25, -31],
            shape: "triangle",
            color: "#d62728",
        },
    ]);

    //-------------- VUE-UI-STACKBAR --------------//
    const CONFIG_STACKBAR_BASE = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    padding: {
                        right: 36,
                    },
                    zoom: {
                        autoFit: true,
                        minimap: {
                            show: true,
                        },
                    },
                    grid: {
                        x: {
                            axisColor: colors.value.gridStroke,
                            axisName: {
                                text: "xAxis",
                                color: colors.value.textColor,
                            },
                            timeLabels: {
                                color: colors.value.textColor,
                                values: [
                                    "T0",
                                    "T1",
                                    "T2",
                                    "T3",
                                    "T4",
                                    "T5",
                                    "T6",
                                    "T7",
                                    "T8",
                                    "T9",
                                ],
                            },
                        },
                        y: {
                            axisColor: colors.value.gridStroke,
                            axisName: {
                                text: "yAxis",
                                color: colors.value.textColor,
                            },
                            axisLabels: {
                                color: colors.value.textColor,
                            },
                        },
                    },
                    highlighter: {
                        color: isDarkMode.value ? "#FFFFFF" : "#1A1A1A",
                        opacity: 5,
                    },
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                    bars: {
                        totalValues: {
                            color: colors.value.textColor,
                        },
                    },
                },
            },
        };
    });

    const CONFIG_WATERFALL_VARIANT = computed(() => ({
        bars: {
            gapRatio: 0.5,
            borderRadius: 0,
            strokeWidth: 1,
            stroke: colors.value.bg,
            gradient: { show: true, intensity: 20 },
        },
        colors: {
            useSeriesColor: true,
            positive: "#36A783",
            negative: "#E76F51",
            total: "#4C7899",
            subtotal: "#8192B0",
            neutral: "#A3A3A3",
        },
        connectors: {
            show: true,
            stroke: "#8B8B8B",
            strokeWidth: 1,
            strokeDasharray: "3 3",
            adaptToRadius: false,
            inset: 0,
        },
        categoryLabels: {
            show: true,
            fontSize: 14,
            color: colors.value.textColor,
            bold: false,
            rotation: 0,
            offsetY: 0,
        },
        segmentLabels: {
            show: true,
            fontSize: 14,
            bold: false,
            color: colors.value.textColor,
            adaptColorToBackground: true,
            minHeight: 14,
            minWidth: 26,
            showZero: false,
            prefix: "",
            suffix: "",
            rounding: 0,
            formatter: null,
        },
        stepLabels: {
            show: true,
            fontSize: 14,
            color: colors.value.textColor,
            bold: false,
            prefix: "",
            suffix: "",
            rounding: 0,
            offset: 0,
            showPlusSign: false,
            showZero: true,
            useBalanceForTotals: true,
            formatter: null,
        },
        tooltip: {
            showBalance: true,
            showChange: true,
            showStart: false,
            balanceTranslation: "Balance",
            changeTranslation: "Change",
            startTranslation: "Previous balance",
            totalTranslation: "Total",
            subtotalTranslation: "Subtotal",
            rounding: 0,
        },
        table: {
            showKind: true,
            showBalance: true,
            kindTranslation: "Type",
            balanceTranslation: "Balance",
            changeTranslation: "Change",
        },
    }));

    const DATASET_STACKBAR_BASIC = shallowRef([
        {
            name: "Serie 1",
            series: [19, 20.07, 30, 40, 50, 60, 12, 20, 25, 19],
        },
        {
            name: "Serie 2",
            series: [13, 8, 9, 13, 25, 27, 17, 12, 25, 13],
        },
        {
            name: "Serie 3",
            series: [13, 10, 9, 13, 25, 19, 6, 18, 20, 32],
        },
        {
            name: "Serie 4",
            series: [25, 23, 9, 13, 25, 31, 19, 13, 12, 14],
        },
    ]);
    const DATASET_STACKBAR_MIXED = shallowRef([
        {
            name: "Serie 1",
            series: [-19, -20.07, -30, -40, -50, -60],
        },
        {
            name: "Serie 2",
            series: [13, 8, 9, 13, 25, 27],
        },
        {
            name: "Serie 3",
            series: [13, 10, 9, 13, 25, 19],
        },
        {
            name: "Serie 4",
            series: [-25, -23, -9, -13, -25, -31],
        },
    ]);

    const DATASET_STACKBAR_WATERFALL_SIMPLE_INCREASE = shallowRef([
        {
            name: "Simple increase",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    type: "total",
                    series: [{ name: "Revenue", value: 120 }],
                },
                {
                    name: "Sales",
                    type: "change",
                    series: [{ name: "Revenue", value: 35 }],
                },
                {
                    name: "Growth",
                    type: "change",
                    series: [{ name: "Revenue", value: 20 }],
                },
                {
                    name: "Closing",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_WATERFALL_SIMPLE_DECREASE = shallowRef([
        {
            name: "Simple decrease",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    type: "total",
                    series: [{ name: "Revenue", value: 240 }],
                },
                {
                    name: "Taxes",
                    type: "change",
                    series: [{ name: "Revenue", value: -60 }],
                },
                {
                    name: "Costs",
                    type: "change",
                    series: [{ name: "Revenue", value: -95 }],
                },
                {
                    name: "Closing",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_WATERFALL_STACKED_POSITIVE = shallowRef([
        {
            name: "Stacked positive changes",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    type: "total",
                    series: [
                        { name: "Product A", value: 80 },
                        { name: "Product B", value: 60 },
                        { name: "Product C", value: 40 },
                    ],
                },
                {
                    name: "New customers",
                    type: "change",
                    series: [
                        { name: "Product A", value: 30 },
                        { name: "Product B", value: 25 },
                        { name: "Product C", value: 20 },
                    ],
                },
                {
                    name: "Upselling",
                    type: "change",
                    series: [
                        { name: "Product A", value: 15 },
                        { name: "Product B", value: 15 },
                        { name: "Product C", value: 10 },
                    ],
                },
                {
                    name: "Total",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_WATERFALL_STACKED_NEGATIVE = shallowRef([
        {
            name: "Stacked negative changes",
            type: "waterfall",
            series: [
                {
                    name: "Revenue",
                    type: "total",
                    series: [
                        { name: "Product A", value: 200 },
                        { name: "Product B", value: 150 },
                        { name: "Product C", value: 150 },
                    ],
                },
                {
                    name: "Refunds",
                    type: "change",
                    series: [
                        { name: "Product A", value: -35 },
                        { name: "Product B", value: -20 },
                        { name: "Product C", value: -15 },
                    ],
                },
                {
                    name: "Operating costs",
                    type: "change",
                    series: [
                        { name: "Product A", value: -90 },
                        { name: "Product B", value: -60 },
                        { name: "Product C", value: -30 },
                    ],
                },
                {
                    name: "Net revenue",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_WATERFALL_MIXED_SINGLE_STEP = shallowRef([
        {
            name: "Mixed positive and negative segments",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    type: "total",
                    series: [{ name: "A", value: 120 }],
                },
                {
                    name: "Adjustments",
                    type: "change",
                    series: [
                        { name: "A", value: -80 },
                        { name: "B", value: 40 },
                    ],
                },
                {
                    name: "Corrections",
                    type: "change",
                    series: [
                        { name: "A", value: 20 },
                        { name: "B", value: -10 },
                        { name: "C", value: 5 },
                    ],
                },
                {
                    name: "Final",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_ZERO_CHANGE_VISIBLE_SEGMENTS = shallowRef([
        {
            name: "Zero net change",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    type: "total",
                    series: [{ name: "A", value: 200 }],
                },
                {
                    name: "Compensating changes",
                    type: "change",
                    series: [
                        { name: "A", value: -70 },
                        { name: "B", value: 45 },
                        { name: "C", value: 25 },
                    ],
                },
                {
                    name: "Final",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_AUTO_SUBTOTALS_AND_TOTALS = shallowRef([
        {
            name: "Automatic totals and subtotals",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    type: "total",
                    series: [
                        { name: "A", value: 150 },
                        { name: "B", value: 100 },
                    ],
                },
                {
                    name: "Income",
                    type: "change",
                    series: [{ name: "A", value: 40 }],
                },
                {
                    name: "Intermediate subtotal",
                    type: "subtotal",
                },
                {
                    name: "Expenses",
                    type: "change",
                    series: [{ name: "A", value: -55 }],
                },
                {
                    name: "Final total",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_EXPLICIT_RESET = shallowRef([
        {
            name: "Absolute reset",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    type: "total",
                    series: [{ name: "A", value: 120 }],
                },
                {
                    name: "Growth",
                    type: "change",
                    series: [{ name: "A", value: 60 }],
                },
                {
                    name: "Revised total",
                    type: "total",
                    series: [
                        { name: "A", value: 100 },
                        { name: "B", value: 50 },
                    ],
                },
                {
                    name: "New business",
                    type: "change",
                    series: [{ name: "B", value: 25 }],
                },
                {
                    name: "Final",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_SUBTOTAL_BREAKDOWN = shallowRef([
        {
            name: "Subtotal with breakdown",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    type: "total",
                    series: [
                        { name: "A", value: 120 },
                        { name: "B", value: 80 },
                    ],
                },
                {
                    name: "Growth",
                    type: "change",
                    series: [
                        { name: "A", value: 50 },
                        { name: "B", value: 25 },
                    ],
                },
                {
                    name: "Adjusted subtotal",
                    type: "subtotal",
                    series: [
                        { name: "A", value: 150 },
                        { name: "B", value: 100 },
                    ],
                },
                {
                    name: "Expenses",
                    type: "change",
                    series: [{ name: "A", value: -40 }],
                },
                {
                    name: "Final",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_NEGATIVE_START_BALANCE = shallowRef([
        {
            name: "Negative starting balance",
            type: "waterfall",
            startValue: -100,
            series: [
                {
                    name: "Opening loss",
                    type: "total",
                },
                {
                    name: "Recovery",
                    type: "change",
                    series: [{ name: "A", value: 40 }],
                },
                {
                    name: "Unexpected costs",
                    type: "change",
                    series: [{ name: "A", value: -80 }],
                },
                {
                    name: "Investment",
                    type: "change",
                    series: [{ name: "A", value: 170 }],
                },
                {
                    name: "Closing",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_CROSSING_ZERO = shallowRef([
        {
            name: "Crossing zero",
            type: "waterfall",
            startValue: 40,
            series: [
                {
                    name: "Opening",
                    type: "total",
                },
                {
                    name: "Loss",
                    type: "change",
                    series: [{ name: "A", value: -100 }],
                },
                {
                    name: "Recovery",
                    type: "change",
                    series: [{ name: "A", value: 120 }],
                },
                {
                    name: "Final",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_NEGATIVE_TOTAL_BREAKDOWN = shallowRef([
        {
            name: "Negative absolute total",
            type: "waterfall",
            series: [
                {
                    name: "Initial debt",
                    type: "total",
                    series: [
                        { name: "Debt A", value: -60 },
                        { name: "Debt B", value: -40 },
                    ],
                },
                {
                    name: "Repayment",
                    type: "change",
                    series: [
                        { name: "Debt A", value: 20 },
                        { name: "Debt B", value: 10 },
                    ],
                },
                {
                    name: "Remaining debt",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_WATERFALL_MIXED_INSIDE_ABSOLUTE_TOTAL = shallowRef([
        {
            name: "Diverging absolute total",
            type: "waterfall",
            series: [
                {
                    name: "Gross position",
                    type: "total",
                    series: [
                        { name: "Assets", value: 200 },
                        { name: "Liabilities", value: -60 },
                        { name: "Adjustments", value: 40 },
                    ],
                },
                {
                    name: "Depreciation",
                    type: "change",
                    series: [{ name: "Assets", value: -50 }],
                },
                {
                    name: "Net position",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_WATERFALL_SPARSE_AND_ZERO_SEGMENTS = shallowRef([
        {
            name: "Sparse segment distribution",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    type: "total",
                    series: [
                        { name: "A", value: 100 },
                        { name: "B", value: 50 },
                    ],
                },
                {
                    name: "New segment",
                    type: "change",
                    series: [{ name: "C", value: 35 }],
                },
                {
                    name: "Losses",
                    type: "change",
                    series: [{ name: "A", value: -40 }],
                },
                {
                    name: "No changes",
                    type: "change",
                    series: [
                        { name: "A", value: 0 },
                        { name: "B", value: 0 },
                        { name: "C", value: 0 },
                    ],
                },
                {
                    name: "Closing",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_WATERFALL_CUSTOM = shallowRef([
        {
            name: "Custom labels and colors",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    label: "Opening balance",
                    type: "total",
                    series: [
                        {
                            key: "north",
                            name: "North",
                            label: "Northern region",
                            value: 60,
                            color: "#FF8000",
                        },
                        {
                            key: "south",
                            name: "South",
                            label: "Southern region",
                            value: 40,
                            color: "#327F9C",
                        },
                    ],
                },
                {
                    name: "Sales",
                    label: "New sales",
                    type: "change",
                    series: [
                        { key: "north", name: "North", value: 10 },
                        { key: "south", name: "South", value: 15 },
                    ],
                },
                {
                    name: "Adjustments",
                    type: "change",

                    series: [
                        {
                            key: "north",
                            name: "North",
                            value: -20,
                            color: "#E76F51",
                        },
                        {
                            key: "south",
                            name: "South",
                            value: 5,
                            color: "#36A783",
                        },
                    ],
                },
                {
                    name: "Final",
                    label: "Final balance",
                    type: "total",
                },
            ],
        },
    ]);

    const DATASET_STACKBAR_WATERFALL_OMITTED_STEP_TYPES = shallowRef([
        {
            name: "Inferred step types",
            type: "waterfall",
            series: [
                {
                    name: "Opening",
                    series: [{ name: "A", value: 100 }],
                },
                {
                    name: "Sales",
                    series: [{ name: "A", value: 25, color: "#36A783" }],
                },
                {
                    name: "Refunds",
                    series: [{ name: "A", value: -10, color: "#E76F51" }],
                },
                {
                    name: "Closing",
                    type: "total",
                },
            ],
        },
    ]);

    //-------------- VUE-UI-NESTED-DONUTS --------------//
    const CONFIG_NESTED_DONUTS_BASE = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    layout: {
                        labels: {
                            dataLabels: {
                                color: colors.value.textColor,
                            },
                        },
                    },
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                },
            },
        };
    });

    const DATASET_NESTED_DONUTS_BASIC = shallowRef([
        {
            name: "Group 1",
            series: [
                {
                    name: "Serie 1",
                    values: [50],
                },
                {
                    name: "Serie 2",
                    values: [30],
                },
                {
                    name: "Serie 3",
                    values: [20],
                },
            ],
        },
        {
            name: "Group 2",
            series: [
                {
                    name: "Serie 1",
                    values: [40],
                },
                {
                    name: "Serie 2",
                    values: [40],
                },
                {
                    name: "Serie 3",
                    values: [30],
                },
            ],
        },
    ]);

    const DATASET_NESTED_DONUTS_QUAD = shallowRef([
        {
            name: "Group 1",
            series: [
                {
                    name: "Serie 1",
                    values: [50],
                },
                {
                    name: "Serie 2",
                    values: [30],
                },
                {
                    name: "Serie 3",
                    values: [20],
                },
            ],
        },
        {
            name: "Group 2",
            series: [
                {
                    name: "Serie 1",
                    values: [40],
                },
                {
                    name: "Serie 2",
                    values: [40],
                },
                {
                    name: "Serie 3",
                    values: [30],
                },
            ],
        },
        {
            name: "Group 3",
            series: [
                {
                    name: "Serie 1",
                    values: [12],
                },
                {
                    name: "Serie 2",
                    values: [27],
                },
                {
                    name: "Serie 3",
                    values: [100],
                },
            ],
        },
        {
            name: "Group 4",
            series: [
                {
                    name: "Serie 1",
                    values: [55],
                },
                {
                    name: "Serie 2",
                    values: [55],
                },
                {
                    name: "Serie 3",
                    values: [55],
                },
            ],
        },
    ]);

    const DATASET_NESTED_DONUTS_BREADKDOWN = shallowRef([
        {
            name: "Group 2",
            series: [
                {
                    name: "Breadkdown 1.1",
                    values: [30],
                    color: "#1f77b4",
                },
                {
                    name: "Breadkdown 1.2",
                    values: [15],
                    color: "#1f77b4",
                },
                {
                    name: "Breadkdown 1.3",
                    values: [5],
                    color: "#1f77b4",
                },
                {
                    name: "Breadkdown 2.1",
                    values: [12],
                    color: "#aec7e8",
                },
                {
                    name: "Breadkdown 2.2",
                    values: [10],
                    color: "#aec7e8",
                },
                {
                    name: "Breadkdown 2.3",
                    values: [8],
                    color: "#aec7e8",
                },
                {
                    name: "Breadkdown 3.1",
                    values: [8],
                    color: "#ff7f0e",
                },
                {
                    name: "Breadkdown 3.2",
                    values: [7],
                    color: "#ff7f0e",
                },
                {
                    name: "Breadkdown 3.3",
                    values: [5],
                    color: "#ff7f0e",
                },
            ],
        },
        {
            name: "Group 1",
            series: [
                {
                    name: "Serie 1",
                    values: [50],
                    color: "#1f77b4",
                },
                {
                    name: "Serie 2",
                    values: [30],
                    color: "#aec7e8",
                },
                {
                    name: "Serie 3",
                    values: [20],
                    color: "#ff7f0e",
                },
            ],
        },
    ]);

    //-------------- VUE-UI-NESTED-DONUTS --------------//
    const CONFIG_WAFFLE_BASE = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    layout: {
                        rect: {
                            selection: {
                                wrap: {
                                    stroke: isDarkMode.value
                                        ? "#CCCCCC"
                                        : "#1A1A1A",
                                },
                            },
                        },
                    },
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                },
            },
        };
    });

    //-------------- VUE-UI-VERTICAL-BAR --------------//
    const CONFIG_VERTICAL_BAR_BASIC = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    layout: {
                        bars: {
                            dataLabels: {
                                color: colors.value.textColor,
                            },
                            nameLabels: {
                                color: colors.value.textColor,
                            },
                            parentLabels: {
                                color: colors.value.textColor,
                            },
                        },
                        highlighter: {
                            color: isDarkMode.value ? "#FFFFFF" : "#1A1A1A",
                            opacity: 5,
                        },
                        separators: {
                            show: true,
                            color: colors.value.gridStroke,
                            strokeWidth: 1,
                        },
                    },
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                },
            },
        };
    });

    const DATASET_HORIZONTAL_BAR_LONG = shallowRef([
        {
            name: "This name is really long\nand spans on two lines",
            value: 100,
        },
        {
            name: "Series B",
            value: 80,
        },
        {
            name: "Series C",
            value: 60,
        },
        {
            name: "Series D",
            value: 40,
        },
        {
            name: "Series E",
            value: 20,
        },
        {
            name: "Series F",
            value: 10,
        },
    ]);

    const DATASET_VERTICAL_BAR_BASE = shallowRef([
        {
            name: "Parent 1",
            children: [
                {
                    name: "Parent 1 Child 1",
                    value: 80,
                },
                {
                    name: "Parent 1 Child 2",
                    value: 20,
                },
            ],
        },
        {
            name: "Parent 2",
            value: 345,
        },
        {
            name: "Parent 3",
            value: 210,
        },
        {
            name: "Parent 4",
            value: 188,
        },
        {
            name: "Parent 5",
            children: [
                {
                    name: "Parent 5 Child 1",
                    value: 60,
                },
                {
                    name: "Parent 5 Child 2",
                    value: 20,
                },
                {
                    name: "Parent 5 Child 3",
                    value: 40,
                },
            ],
        },
    ]);

    const DATASET_VERTICAL_BAR_MIXED = shallowRef([
        {
            name: "Parent 1",
            children: [
                {
                    name: "Parent 1 Child 1",
                    value: 80,
                },
                {
                    name: "Parent 1 Child 2",
                    value: 20,
                },
            ],
        },
        {
            name: "Parent 2",
            children: [
                {
                    name: "Parent 2 Child 1",
                    value: -92,
                },
                {
                    name: "Parent 2 Child 2",
                    value: -65,
                },
                {
                    name: "Parent 2 Child 3",
                    value: -36,
                },
            ],
        },
        {
            name: "Parent 3",
            value: 112,
        },
        {
            name: "Parent 4",
            children: [
                {
                    name: "Parent 4 Child 1",
                    value: 60,
                },
                {
                    name: "Parent 4 Child 2",
                    value: 20,
                },
            ],
        },
    ]);

    //-------------- VUE-UI-HEATMAP --------------//
    const CONFIG_HEATMAP_BASIC = computed(() => {
        return {
            table: TABLE.value,
            style: {
                backgroundColor: colors.value.bg,
                color: colors.value.textColor,
                layout: {
                    cells: {
                        rowTotal: {
                            value: {
                                show: true,
                            },
                            color: {
                                show: true,
                            },
                        },
                        columnTotal: {
                            value: {
                                show: true,
                                rotation: 0,
                                offsetX: 0,
                                offsetY: 0,
                            },
                            color: {
                                show: true,
                            },
                        },
                        colors: {
                            hot: isDarkMode.value ? "#5f8aee" : "#1d7318",
                            cold: isDarkMode.value ? "#3A3A3A" : "#FFFFFF",
                        },
                        selected: {
                            color: colors.value.textColor,
                            border: 1.5,
                        },
                    },
                    dataLabels: {
                        xAxis: {
                            values: makeHeatmapLabels(24),
                            color: colors.value.textColor,
                        },
                        yAxis: {
                            color: colors.value.textColor,
                        },
                    },
                },
                legend: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    fontSize: 8,
                },
                tooltip: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    borderColor: colors.value.gridStroke,
                    backgroundOpacity: 70,
                },
                title: {
                    text: "Title",
                    color: colors.value.textColor,
                    textAlign: "left",
                    paddingLeft: 24,
                    subtitle: {
                        text: "Subtitle",
                    },
                },
            },
        };
    });

    function makeHeatmapDs(n, m) {
        const arr = [];
        for (let i = 0; i < n; i += 1) {
            arr.push(Math.round(Math.random() * m));
        }
        return arr;
    }

    function makeHeatmapLabels(n) {
        const arr = [];
        for (let i = 0; i < n; i += 1) {
            arr.push(`W${i}`);
        }
        return arr;
    }

    const DATASET_HEATMAP_BASE = shallowRef([
        { name: "SUN", values: makeHeatmapDs(24, 10) },
        { name: "MON", values: makeHeatmapDs(24, 110) },
        { name: "TUE", values: makeHeatmapDs(24, 100) },
        { name: "WED", values: makeHeatmapDs(24, 110) },
        { name: "THU", values: makeHeatmapDs(24, 110) },
        { name: "FRI", values: makeHeatmapDs(24, 90) },
        { name: "SAT", values: makeHeatmapDs(24, 30) },
    ]);

    //-------------- VUE-UI-GAUGE --------------//
    const CONFIG_GAUGE_BASE = computed(() => {
        return {
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    layout: {
                        markers: {
                            color: colors.value.textColor,
                        },
                        pointer: {
                            stroke: colors.value.bg,
                            circle: {
                                color: isDarkMode.value ? "#6A6A6A" : "#FFFFFF",
                            },
                        },
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                },
            },
        };
    });

    const DATASET_GAUGE_BASIC = shallowRef({
        value: 7,
        series: [
            { from: 0, to: 4, color: "#c96747", name: "Critical" },
            { from: 4, to: 6, color: "#c7c34c", name: "Nominal" },
            { from: 6, to: 10, color: "#54b840", name: "Excellent" },
        ],
    });

    const DATASET_GAUGE_MIXED = shallowRef({
        value: -20,
        series: [
            { from: -100, to: 0, color: "#c96747", name: "Critical" },
            { from: 0, to: 100, color: "#54b840", name: "Nominal" },
        ],
    });

    const DATASET_GAUGE_SINGLE_TEXT = shallowRef({
        value: 66,
        series: [
            { from: 0, to: 50, color: "#c96747", name: "CRITICAL" },
            { from: 50, to: 100, color: "#54b840", name: " NOMINAL" },
        ],
    });

    const DATASET_GAUGE_EMOJIS = shallowRef({
        value: 3.5,
        series: [
            { from: 0, to: 1, color: "#c95247", name: "😧" },
            { from: 1, to: 2, color: "#c97047", name: "🙁" },
            { from: 2, to: 3, color: "#c5c947", name: "😐" },
            { from: 3, to: 4, color: "#86c947", name: "🙂" },
            { from: 4, to: 5, color: "#54b840", name: "😀" },
        ],
    });

    //-------------- VUE-UI-ONION --------------//
    const CONFIG_ONION_BASIC = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    layout: {
                        gutter: {
                            color: isDarkMode.value ? "#3A3A3A" : "#E1E5E8",
                        },
                        labels: {
                            color: colors.value.textColor,
                        },
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                },
            },
        };
    });

    const DATASET_ONION_BASE = shallowRef([
        {
            name: "Serie 1",
            percentage: 21,
            value: 1200,
        },
        {
            name: "Serie 2",
            percentage: 34,
            value: 1000,
        },
        {
            name: "Serie 3",
            percentage: 55,
            value: 500,
        },
        {
            name: "Serie 4",
            percentage: 79,
            value: 1280,
        },
    ]);

    //-------------- VUE-UI-WORD-CLOUD --------------//
    const CONFIG_WORD_WLOUD_BASIC = computed(() => {
        return {
            strictPixelPadding: true,
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    words: {
                        proximity: 0,
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                    controls: {
                        position: "bottom",
                        show: true,
                        backgroundColor: colors.value.bg,
                        buttonColor: colors.value.bg,
                        color: colors.value.textColor,
                        fontSize: 14,
                        border: `1px solid ${colors.value.gridStroke}`,
                        padding: "0.5rem",
                        borderRadius: "0.25rem",
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    zoom: {
                        show: false,
                    },
                },
            },
        };
    });

    function makeColors({ colorStart, iterations, force }) {
        let color = colorStart;
        const arr = [colorStart];
        for (let i = 0; i < iterations; i += 1) {
            color = shiftHue(color, force);
            arr.push(color);
        }
        return arr;
    }

    const DATASET_WORDCLOUD_CHINESE = computed(() => {
        return [
            { name: "编程", value: 255 },
            { name: "代码", value: 55 },
            { name: "算法", value: 18 },
            { name: "调试", value: 15 },
            { name: "变量", value: 22 },
            { name: "函数", value: 13 },
            { name: "对象", value: 26 },
            { name: "类", value: 16 },
            { name: "继承", value: 10 },
            { name: "多态", value: 11 },
            { name: "接口", value: 23 },
            { name: "数组", value: 25 },
            { name: "链表", value: 12 },
            { name: "栈", value: 14 },
            { name: "队列", value: 20 },
            { name: "哈希", value: 19 },
            { name: "递归", value: 16 },
            { name: "循环", value: 13 },
            { name: "条件", value: 28 },
            { name: "异常", value: 12 },
            { name: "编译", value: 29 },
            { name: "解释", value: 14 },
            { name: "框架", value: 24 },
            { name: "模块", value: 21 },
            { name: "库", value: 27 },
            { name: "包", value: 18 },
            { name: "主函数", value: 20 },
            { name: "流程", value: 11 },
            { name: "事件", value: 17 },
            { name: "回调", value: 13 },
            { name: "异步", value: 95 },
            { name: "同步", value: 22 },
            { name: "线程", value: 16 },
            { name: "进程", value: 12 },
            { name: "内存", value: 23 },
            { name: "指针", value: 29 },
            { name: "引用", value: 18 },
            { name: "堆", value: 20 },
            { name: "API", value: 93 },
            { name: "表", value: 15 },
            { name: "字段", value: 25 },
            { name: "查询", value: 21 },
            { name: "排序", value: 13 },
            { name: "过滤", value: 12 },
            { name: "映射", value: 15 },
            { name: "合并", value: 14 },
            { name: "API", value: 12 },
            { name: "请求", value: 26 },
            { name: "响应", value: 17 },
            { name: "服务器", value: 44 },
            { name: "前端", value: 12 },
            { name: "后端", value: 38 },
            { name: "路由", value: 19 },
            { name: "依赖注入", value: 14 },
            { name: "状态管理", value: 28 },
            { name: "编译流程", value: 17 },
            { name: "构建系统", value: 22 },
            { name: "语法树", value: 13 },
            { name: "词法分析", value: 11 },
            { name: "语法解析", value: 16 },
            { name: "虚拟机", value: 27 },
            { name: "垃圾回收", value: 29 },
            { name: "事件循环", value: 21 },
            { name: "并发", value: 32 },
            { name: "并行", value: 20 },
            { name: "数据结构", value: 23 },
            { name: "二叉树", value: 14 },
            { name: "图遍历", value: 12 },
            { name: "加密", value: 18 },
            { name: "编码", value: 10 },
            { name: "解码", value: 11 },
            { name: "类型系统", value: 26 },
            { name: "静态类型", value: 15 },
            { name: "动态类型", value: 16 },
            { name: "不可变数据", value: 19 },
            { name: "可变数据", value: 17 },
            { name: "信号处理", value: 12 },
            { name: "线程池", value: 24 },
            { name: "调度器", value: 20 },
            { name: "执行上下文", value: 18 },
            { name: "指令集", value: 22 },
            { name: "编译优化", value: 25 },
            { name: "运行时环境", value: 28 },
            { name: "内存分配", value: 29 },
            { name: "栈帧", value: 13 },
            { name: "符号解析", value: 14 },
            { name: "协议定义", value: 17 },
            { name: "数据序列化", value: 21 },
            { name: "反序列化", value: 20 },
            { name: "验证", value: 12 },
            { name: "授权", value: 19 },
            { name: "认证", value: 22 },
            { name: "传输层", value: 24 },
            { name: "应用层", value: 23 },
            { name: "配置文件", value: 15 },
            { name: "依赖图", value: 18 },
            { name: "包注册表", value: 16 },
            { name: "模块解析", value: 20 },
        ].sort((a, b) => b.value - a.value);
    });

    const DATASET_WORDCLOUD_ENGLISH = computed(() => {
        return [
            { name: "Programming", value: 95 },
            { name: "Code", value: 55 },
            { name: "Algorithm", value: 18 },
            { name: "Debugging", value: 15 },
            { name: "Variable", value: 22 },
            { name: "Function", value: 13 },
            { name: "Object", value: 26 },
            { name: "Class", value: 16 },
            { name: "Inheritance", value: 10 },
            { name: "Polymorphism", value: 11 },
            { name: "Interface", value: 23 },
            { name: "Array", value: 25 },
            { name: "Linked List", value: 12 },
            { name: "Stack", value: 14 },
            { name: "Queue", value: 20 },
            { name: "Hash", value: 19 },
            { name: "Recursion", value: 16 },
            { name: "Loop", value: 13 },
            { name: "Condition", value: 28 },
            { name: "Exception", value: 12 },
            { name: "Compile", value: 29 },
            { name: "Interpret", value: 14 },
            { name: "Framework", value: 24 },
            { name: "Module", value: 21 },
            { name: "Library", value: 27 },
            { name: "Package", value: 18 },
            { name: "Main Function", value: 20 },
            { name: "Process Flow", value: 11 },
            { name: "Event", value: 17 },
            { name: "Callback", value: 13 },
            { name: "Asynchronous", value: 95 },
            { name: "Synchronous", value: 22 },
            { name: "Thread", value: 16 },
            { name: "Process", value: 12 },
            { name: "Memory", value: 23 },
            { name: "Pointer", value: 29 },
            { name: "Reference", value: 18 },
            { name: "Heap", value: 20 },
            { name: "Table", value: 15 },
            { name: "Field", value: 25 },
            { name: "Query", value: 21 },
            { name: "Sorting", value: 13 },
            { name: "Filter", value: 12 },
            { name: "Mapping", value: 15 },
            { name: "Merge", value: 14 },
            { name: "Server", value: 44 },
            { name: "Frontend", value: 12 },
            { name: "Backend", value: 38 },
            { name: "Routing", value: 19 },
            { name: "Injection", value: 14 },
            { name: "State", value: 28 },
            { name: "Pipeline", value: 17 },
            { name: "Build System", value: 22 },
            { name: "Syntax Tree", value: 13 },
            { name: "Tokenization", value: 11 },
            { name: "Parsing", value: 16 },
            { name: "Virtual", value: 27 },
            { name: "Garbage", value: 29 },
            { name: "Event Loop", value: 21 },
            { name: "Concurrency", value: 32 },
            { name: "Parallelism", value: 20 },
            { name: "Binary Tree", value: 14 },
            { name: "Graph", value: 12 },
            { name: "Cryptography", value: 18 },
            { name: "Encoding", value: 10 },
            { name: "Decoding", value: 11 },
            { name: "Type System", value: 26 },
            { name: "Static Typing", value: 15 },
            { name: "Dynamic Typing", value: 16 },
            { name: "Immutable Data", value: 19 },
            { name: "Mutable Data", value: 17 },
            { name: "Signal Handling", value: 12 },
            { name: "Thread Pool", value: 24 },
            { name: "Scheduler", value: 20 },
            { name: "Execution", value: 18 },
            { name: "Instruction Set", value: 22 },
            { name: "Compiler", value: 25 },
            { name: "Runtime Environment", value: 28 },
            { name: "Memory", value: 29 },
            { name: "Symbol", value: 14 },
            { name: "Protocol", value: 17 },
            { name: "Serialization", value: 21 },
            { name: "Deserialization", value: 20 },
            { name: "Validation", value: 12 },
            { name: "Authorization", value: 19 },
            { name: "Authentication", value: 22 },
            { name: "Transport", value: 24 },
            { name: "Application", value: 23 },
            { name: "File", value: 15 },
            { name: "Dependency Graph", value: 18 },
            { name: "Package", value: 16 },
            { name: "Module", value: 20 },
        ]
            .sort((a, b) => b.value - a.value)
            .map((el) => ({
                ...el,
                name: el.name.toUpperCase(),
            }));
    });

    const DATASET_WORDCLOUD_ARABIC = computed(() => {
        return [
            { name: "برمجة", value: 95 },
            { name: "كود", value: 55 },
            { name: "خوارزمية", value: 18 },
            { name: "تصحيح", value: 15 },
            { name: "متغير", value: 22 },
            { name: "دالة", value: 13 },
            { name: "كائن", value: 26 },
            { name: "فئة", value: 16 },
            { name: "وراثة", value: 10 },
            { name: "تعدد الأشكال", value: 11 },
            { name: "واجهة", value: 23 },
            { name: "مصفوفة", value: 25 },
            { name: "قائمة مرتبطة", value: 12 },
            { name: "مكدس", value: 14 },
            { name: "طابور", value: 20 },
            { name: "تجزئة", value: 19 },
            { name: "استدعاء ذاتي", value: 16 },
            { name: "حلقة", value: 13 },
            { name: "شرط", value: 28 },
            { name: "استثناء", value: 12 },
            { name: "ترجمة", value: 29 },
            { name: "تفسير", value: 14 },
            { name: "إطار عمل", value: 24 },
            { name: "وحدة", value: 21 },
            { name: "مكتبة", value: 27 },
            { name: "حزمة", value: 18 },
            { name: "الدالة الرئيسية", value: 20 },
            { name: "تدفق العملية", value: 11 },
            { name: "حدث", value: 17 },
            { name: "نداء العودة", value: 13 },
            { name: "غير متزامن", value: 95 },
            { name: "متزامن", value: 22 },
            { name: "خيط", value: 16 },
            { name: "عملية", value: 12 },
            { name: "ذاكرة", value: 23 },
            { name: "مؤشر", value: 29 },
            { name: "مرجع", value: 18 },
            { name: "كومة", value: 20 },
            { name: "واجهة برمجة التطبيقات", value: 93 },
            { name: "جدول", value: 15 },
            { name: "حقل", value: 25 },
            { name: "استعلام", value: 21 },
            { name: "ترتيب", value: 13 },
            { name: "تصفية", value: 12 },
            { name: "تعيين", value: 15 },
            { name: "دمج", value: 14 },
            { name: "API", value: 12 },
            { name: "طلب", value: 26 },
            { name: "استجابة", value: 17 },
            { name: "خادم", value: 44 },
            { name: "الواجهة الأمامية", value: 12 },
            { name: "خلفية", value: 38 },
            { name: "مسار", value: 19 },
            { name: "حقن依赖", value: 14 },
            { name: "إدارة حالة", value: 28 },
            { name: "خط تجميع", value: 17 },
            { name: "نظام بناء", value: 22 },
            { name: "شجرة بنية", value: 13 },
            { name: "تحليل لغوي", value: 11 },
            { name: "محرك افتراضي", value: 27 },
            { name: "جمع نفايات", value: 29 },
            { name: "حلقة أحداث", value: 21 },
            { name: "تزامن", value: 32 },
            { name: "توازي", value: 20 },
            { name: "هيكل بيانات", value: 23 },
            { name: "شجرة ثنائية", value: 14 },
            { name: "اجتياز رسم", value: 12 },
            { name: "تشفير", value: 18 },
            { name: "ترميز", value: 10 },
            { name: "فك ترميز", value: 11 },
            { name: "نظام نوع", value: 26 },
            { name: "نوع ثابت", value: 15 },
            { name: "نوع ديناميكي", value: 16 },
            { name: "بيانات ثابتة", value: 19 },
            { name: "بيانات متغيرة", value: 17 },
            { name: "معالجة إشارة", value: 12 },
            { name: "مجموعة خيوط", value: 24 },
            { name: "مجدول", value: 20 },
            { name: "سياق تنفيذ", value: 18 },
            { name: "مجموعة تعليمات", value: 22 },
            { name: "تحسين مترجم", value: 25 },
            { name: "بيئة تشغيل", value: 28 },
            { name: "تخصيص ذاكرة", value: 29 },
            { name: "إطار مكدس", value: 13 },
            { name: "حل رموز", value: 14 },
            { name: "تعريف بروتوكول", value: 17 },
            { name: "تسلسل بيانات", value: 21 },
            { name: "فك تسلسل", value: 20 },
            { name: "تحقق", value: 12 },
            { name: "تفويض", value: 19 },
            { name: "مصادقة", value: 22 },
            { name: "طبقة نقل", value: 24 },
            { name: "طبقة تطبيق", value: 23 },
            { name: "ملف إعداد", value: 15 },
            { name: "مخطط اعتماد", value: 18 },
            { name: "سجل حزم", value: 16 },
            { name: "حل وحدة", value: 20 },
        ].sort((a, b) => b.value - a.value);
    });

    const DATASET_WORDCLOUD_HINDI = computed(() => {
        return [
            { name: "प्रोग्रामिंग", value: 95 },
            { name: "कोड", value: 55 },
            { name: "एल्गोरिदम", value: 18 },
            { name: "डीबग", value: 15 },
            { name: "वेरिएबल", value: 22 },
            { name: "फ़ंक्शन", value: 13 },
            { name: "ऑब्जेक्ट", value: 26 },
            { name: "क्लास", value: 16 },
            { name: "इनहेरिटेंस", value: 10 },
            { name: "पॉलीमॉर्फिज़्म", value: 11 },
            { name: "इंटरफ़ेस", value: 23 },
            { name: "ऐरे", value: 25 },
            { name: "लिंक्ड लिस्ट", value: 12 },
            { name: "स्टैक", value: 14 },
            { name: "क्यू", value: 20 },
            { name: "हैश", value: 19 },
            { name: "रिकर्सन", value: 16 },
            { name: "लूप", value: 13 },
            { name: "कंडीशन", value: 28 },
            { name: "एक्सेप्शन", value: 12 },
            { name: "कंपाइल", value: 29 },
            { name: "इंटरप्रेट", value: 14 },
            { name: "फ्रेमवर्क", value: 24 },
            { name: "मॉड्यूल", value: 21 },
            { name: "लाइब्रेरी", value: 27 },
            { name: "पैकेज", value: 18 },
            { name: "मुख्य फ़ंक्शन", value: 20 },
            { name: "प्रोसेस फ्लो", value: 11 },
            { name: "इवेंट", value: 17 },
            { name: "कॉलबैक", value: 13 },
            { name: "असिंक", value: 95 },
            { name: "सिंक", value: 22 },
            { name: "थ्रेड", value: 16 },
            { name: "प्रोसेस", value: 12 },
            { name: "मेमोरी", value: 23 },
            { name: "पॉइंटर", value: 29 },
            { name: "रेफरेंस", value: 18 },
            { name: "हीप", value: 20 },
            { name: "एपीआई", value: 93 },
            { name: "टेबल", value: 15 },
            { name: "फ़ील्ड", value: 25 },
            { name: "क्वेरी", value: 21 },
            { name: "सॉर्टिंग", value: 13 },
            { name: "फिल्टर", value: 12 },
            { name: "मैपिंग", value: 15 },
            { name: "मरज", value: 14 },
            { name: "एपीआई", value: 12 },
            { name: "रिक्वेस्ट", value: 26 },
            { name: "रिस्पॉन्स", value: 17 },
            { name: "सर्वर", value: 44 },
            { name: "फ्रंटएंड", value: 12 },
            { name: "बैकएंड", value: 38 },
            { name: "रूटिंग", value: 19 },
            { name: "डिपेंडेंसी इंजेक्शन", value: 14 },
            { name: "स्टेट मैनेजमेंट", value: 28 },
            { name: "कम्पाइल पाइपलाइन", value: 17 },
            { name: "बिल्ड सिस्टम", value: 22 },
            { name: "सिंटैक्स ट्री", value: 13 },
            { name: "टोकनाइज़ेशन", value: 11 },
            { name: "पार्सिंग", value: 16 },
            { name: "वर्चुअल मशीन", value: 27 },
            { name: "गार्बेज कलेक्शन", value: 29 },
            { name: "इवेंट लूप", value: 21 },
            { name: "कंकरेन्सी", value: 32 },
            { name: "पैरललिज़्म", value: 20 },
            { name: "डेटा स्ट्रक्चर", value: 23 },
            { name: "बाइनरी ट्री", value: 14 },
            { name: "ग्राफ ट्रैवर्सल", value: 12 },
            { name: "क्रिप्टोग्राफी", value: 18 },
            { name: "एनकोडिंग", value: 10 },
            { name: "डीकोडिंग", value: 11 },
            { name: "टाइप सिस्टम", value: 26 },
            { name: "स्टैटिक टाइप", value: 15 },
            { name: "डायनामिक टाइप", value: 16 },
            { name: "इम्यूटेबल डेटा", value: 19 },
            { name: "म्यूटेबल डेटा", value: 17 },
            { name: "सिग्नल हैंडलिंग", value: 12 },
            { name: "थ्रेड पूल", value: 24 },
            { name: "शेड्यूलर", value: 20 },
            { name: "एग्जीक्यूशन कॉन्टेक्स्ट", value: 18 },
            { name: "इंस्ट्रक्शन सेट", value: 22 },
            { name: "कम्पाइल ऑप्टिमाइज़ेशन", value: 25 },
            { name: "रनटाइम एनवायरनमेंट", value: 28 },
            { name: "मेमोरी एलोकेशन", value: 29 },
            { name: "स्टैक फ्रेम", value: 13 },
            { name: "सिंबल रेजोल्यूशन", value: 14 },
            { name: "प्रोटोकॉल डेफिनिशन", value: 17 },
            { name: "डेटा सीरियलाइज़ेशन", value: 21 },
            { name: "डीसीरियलाइज़ेशन", value: 20 },
            { name: "वैलिडेशन", value: 12 },
            { name: "ऑथराइजेशन", value: 19 },
            { name: "ऑथेन्टिकेशन", value: 22 },
            { name: "ट्रांसपोर्ट लेयर", value: 24 },
            { name: "एप्लिकेशन लेयर", value: 23 },
            { name: "कन्फ़िग फ़ाइल", value: 15 },
            { name: "डिपेंडेंसी ग्राफ", value: 18 },
            { name: "पैकेज रजिस्ट्री", value: 16 },
            { name: "मॉड्यूल रेजोल्यूशन", value: 20 },
        ].sort((a, b) => b.value - a.value);
    });

    //-------------- VUE-UI-SCATTER --------------//
    const CONFIG_SCATTER_BASIC = computed(() => {
        return {
            table: TABLE.value,
            style: {
                backgroundColor: colors.value.bg,
                color: colors.value.textColor,
                layout: {
                    padding: {
                        right: 12,
                    },
                    axis: {
                        stroke: colors.value.gridStroke,
                    },
                    dataLabels: {
                        xAxis: {
                            color: colors.value.textColor,
                        },
                        yAxis: {
                            color: colors.value.textColor,
                        },
                    },
                    plots: {
                        radius: 4,
                        stroke: colors.value.bg,
                        selectors: {
                            stroke: colors.value.gridStroke,
                            labels: {
                                color: colors.value.textColor,
                            },
                            markers: {
                                fill: colors.value.gridStroke,
                            },
                        },
                        significance: {
                            deviationThreshold: 30,
                        },
                    },
                },
                legend: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                },
                title: {
                    text: "Title",
                    color: colors.value.textColor,
                    textAlign: "left",
                    paddingLeft: 24,
                    subtitle: {
                        text: "Subtitle",
                    },
                },
                tooltip: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    borderColor: colors.value.gridStroke,
                    backgroundOpacity: 70,
                },
            },
        };
    });

    function makeScatterSet({ min, max, n, clusterName, weight = false }) {
        const arr = [];
        for (let i = 0; i < n; i += 1) {
            arr.push({
                y:
                    (Math.random() > 0.4 ? max / 2 : max / 10) +
                    Math.random() * (max - min) +
                    min,
                x:
                    (Math.random() > 0.4 ? max / 2 : max / 10) +
                    Math.random() * (max - min) +
                    min,
                name: `plot_${i}_${clusterName}`,
                weight: weight ? Math.random() * 20 : undefined,
            });
        }
        return arr;
    }

    function makeScatterBigData() {
        const arr = [];
        for (let i = -50000; i < 50000; i += 1) {
            arr.push({
                x: Math.random() * (Math.random() > 0.5 ? i / 4 : -i / 4),
                y: Math.random() * (Math.random() > 0.5 ? i / 4 : -i / 4),
                name: `datapoint_${i}`,
            });
        }
        return arr;
    }

    const DATASET_SCATTER_SMALL = shallowRef([
        {
            name: "Series A",
            values: [
                {
                    x: 10,
                    y: 10,
                    name: "Series A",
                },
            ],
        },
        {
            name: "Series B",
            values: [
                {
                    x: 55,
                    y: 29,
                    name: "Series B",
                },
            ],
        },
        {
            name: "Series C",
            values: [
                {
                    x: 37,
                    y: 62,
                    name: "Series C",
                },
            ],
        },
        {
            name: "Series D",
            values: [
                {
                    x: 87,
                    y: 22,
                    name: "Series D",
                },
            ],
        },
        {
            name: "Series E",
            values: [
                {
                    x: 76,
                    y: 72,
                    name: "Series E",
                },
            ],
        },
    ]);

    const DATASET_SCATTER_BASIC = shallowRef([
        {
            name: "Serie",
            values: makeScatterSet({
                min: 0,
                max: 100,
                n: 100,
                clusterName: "Serie",
            }),
        },
    ]);

    const DATASET_SCATTER_LARGE = shallowRef([
        {
            name: "Big data",
            values: makeScatterBigData(),
        },
    ]);

    const DATASET_SCATTER_BUBBLE = shallowRef([
        {
            name: "Serie",
            values: makeScatterSet({
                min: 0,
                max: 100,
                n: 100,
                clusterName: "Serie",
                weight: true,
            }),
        },
    ]);

    const DATASET_SCATTER_MULTIPLE = shallowRef([
        {
            name: "Serie1",
            color: "#1f77b4",
            values: makeScatterSet({
                min: 0,
                max: 100,
                n: 100,
                clusterName: "Serie1",
            }),
        },
        {
            name: "Serie2",
            color: "#ff7f0e",
            values: makeScatterSet({
                min: -200,
                max: 100,
                n: 100,
                clusterName: "Serie2",
            }),
        },
    ]);

    const DATASET_SCATTER_SHAPES = shallowRef([
        {
            name: "Serie1",
            color: "#1f77b4",
            shape: "star",
            values: makeScatterSet({
                min: 0,
                max: 100,
                n: 100,
                clusterName: "Serie1",
            }),
        },
        {
            name: "Serie2",
            color: "#ff7f0e",
            shape: "square",
            values: makeScatterSet({
                min: -200,
                max: 100,
                n: 100,
                clusterName: "Serie2",
            }),
        },
    ]);

    //-------------- VUE-UI-WHEEL --------------//
    const CONFIG_WHEEL_BASIC = computed(() => {
        return {
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    layout: {
                        innerCircle: {
                            stroke: colors.value.gridStroke,
                        },
                        wheel: {
                            tiltAngle3d: 60,
                            ticks: {
                                inactiveColor: colors.value.gridStroke,
                            },
                        },
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                },
            },
        };
    });

    const CONFIG_WHEEL_SQUARED_TICKS_3D = computed(() => {
        return {
            layout: "3d",
            style: {
                fontFamily: "inherit",
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    animation: {
                        use: true,
                        speed: 0.5,
                        acceleration: 1,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    layout: {
                        wheel: {
                            radiusRatio: 0.9,
                            tiltAngle3d: 60,
                            ticks: {
                                rounded: true,
                                inactiveColor: colors.value.gridStroke,
                                activeColor: "#1f77b4",
                                sizeRatio: 0.85,
                                gradient: {
                                    show: false,
                                    shiftHueIntensity: 12,
                                },
                                quantity: 50,
                                strokeWidth: 0,
                                stroke: "#FFFFFF",
                                type: "arc",
                                spacingRatio3d: 0.8,
                                shadeColorRatio3d: 0.15,
                            },
                        },
                        innerCircle: {
                            show: true,
                            stroke: colors.value.gridStroke,
                            strokeWidth: 1,
                            radiusRatio: 0.9,
                        },
                        percentage: {
                            show: true,
                            fontSize: 100,
                            rounding: 0,
                            bold: true,
                            offsetX: 12,
                            offsetY: -16,
                            stroke: colors.value.bg,
                            strokeWidth: 12,
                        },
                    },
                },
            },
        };
    });

    const DATASET_WHEEL_BASIC = shallowRef({
        percentage: 80,
    });

    //-------------- VUE-UI-SPARKHISTOGRAM --------------//
    const CONFIG_SPARKHISTOGRAM_BASIC = computed(() => {
        return {
            style: {
                backgroundColor: colors.value.bg,
                bars: {
                    colors: {
                        positive: colors.value.blue,
                    },
                },
                labels: {
                    timeLabel: {
                        color: colors.value.grey,
                    },
                    value: {
                        color: colors.value.textColor,
                    },
                    valueLabel: {
                        color: colors.value.textColor,
                    },
                },
                selector: {
                    stroke: colors.value.blue,
                },
                title: {
                    textAlign: "left",
                    text: "Rainfall in mm",
                    color: colors.value.textColor,
                    fontSize: 24,
                    bold: true,
                    margin: "0 0 6px 0",
                    subtitle: {
                        color: "#A1A1A1",
                        text: "",
                        fontSize: 12,
                        bold: false,
                    },
                },
            },
        };
    });

    const DATASET_SPARKHISTOGRAM_BASE = shallowRef([
        {
            value: 1.2,
            valueLabel: "20%",
            timeLabel: "09:00",
            intensity: 0.2,
        },
        {
            value: 1.3,
            valueLabel: "50%",
            timeLabel: "10:00",
            intensity: 0.5,
        },
        {
            value: 1.1,
            valueLabel: "60%",
            timeLabel: "11:00",
            intensity: 0.6,
        },
        {
            value: 0.8,
            valueLabel: "70%",
            timeLabel: "12:00",
            intensity: 0.7,
        },
        {
            value: 2,
            valueLabel: "100%",
            timeLabel: "13:00",
            intensity: 1,
        },
        {
            value: 2.1,
            valueLabel: "100%",
            timeLabel: "14:00",
            intensity: 1,
        },
        {
            value: 2.3,
            valueLabel: "80%",
            timeLabel: "15:00",
            intensity: 0.8,
        },
        {
            value: 2.1,
            valueLabel: "70%",
            timeLabel: "16:00",
            intensity: 0.7,
        },
        {
            value: 0.9,
            valueLabel: "60%",
            timeLabel: "17:00",
            intensity: 0.6,
        },
        {
            value: 0.7,
            valueLabel: "50%",
            timeLabel: "18:00",
            intensity: 0.5,
        },
        {
            value: 0.3,
            valueLabel: "30%",
            timeLabel: "19:00",
            intensity: 0.3,
        },
        {
            value: 0.2,
            valueLabel: "20%",
            timeLabel: "20:00",
            intensity: 0.2,
        },
    ]);

    //-------------- VUE-UI-QUADRANT --------------//
    const CONFIG_QUADRANT_BASIC = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    layout: {
                        areas: {
                            show: false,
                        },
                        grid: {
                            stroke: colors.value.gridStroke,
                            graduations: {
                                stroke: colors.value.gridStroke,
                                color: colors.value.gridStroke,
                            },
                            xAxis: {
                                name: "Market reach",
                                min: -100,
                                max: 100,
                                auto: false,
                            },
                            yAxis: {
                                name: "Innovation index",
                                min: -100,
                                max: 100,
                                auto: false,
                            },
                        },
                        labels: {
                            axisLabels: {
                                color: {
                                    positive: colors.value.textColor,
                                    negative: colors.value.textColor,
                                },
                            },
                            plotLabels: {
                                color: colors.value.textColor,
                                offsetY: 16,
                            },
                            quadrantLabels: {
                                bl: {
                                    text: "Niche players",
                                    color: colors.value.red,
                                },
                                br: {
                                    text: "Challengers",
                                    color: colors.value.blue,
                                },
                                tl: {
                                    text: "Innovators",
                                    color: colors.value.yellow,
                                },
                                tr: {
                                    text: "Market leaders",
                                    color: colors.value.green,
                                },
                            },
                        },
                        plots: {
                            outlineColor: colors.value.bg,
                        },
                    },
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    title: {
                        text: "Business Landscape Quadrant",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 0,
                        subtitle: {
                            text: "Market Reach vs. Innovation",
                        },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                },
            },
        };
    });

    const DATASET_QUADRANT_TECH = shallowRef([
        {
            name: "China",
            shape: "circle",
            color: "#EE1C25",
            series: [
                { name: "Tencent", x: 7, y: 6 },
                { name: "Alibaba", x: 6, y: 2 },
                { name: "ByteDance", x: 2, y: 7 },
                { name: "Huawei", x: -6, y: 6 },
                { name: "Baidu", x: -5, y: 2 },
                { name: "Xiaomi", x: -6, y: -3 },
            ],
        },
        {
            name: "USA",
            shape: "circle",
            color: "#005288",
            series: [
                { name: "Apple", x: 6, y: 4 },
                { name: "Microsoft", x: 5, y: 6 },
                { name: "Google", x: -2, y: 5 },
                { name: "NVIDIA", x: 4, y: -1 },
                { name: "Amazon", x: -3, y: -2 },
                { name: "Meta", x: -1, y: 2 },
            ],
        },
    ]);

    const DATASET_QUADRANT_BASE = shallowRef([
        {
            name: "Startups",
            shape: "circle",
            series: [
                { name: "BrightTech", x: 77, y: 86 },
                { name: "NanoApps", x: 87, y: 72 },
                { name: "QuickShift", x: 14, y: 22 },
                { name: "UrbanNest", x: 12, y: 18 },
                { name: "CloudVibe", x: 27, y: 25 },
                { name: "GreenByte", x: -5, y: 15 },
                { name: "IdeaForge", x: 16, y: 5 },
                { name: "BluePeak", x: 8, y: -6 },
                { name: "Sparkle", x: -15, y: -14 },
                { name: "MiniMint", x: 5, y: 11 },
            ],
        },
        {
            name: "Enterprises",
            shape: "square",
            color: "#ff7f0e",
            series: [
                { name: "OmniCorp", x: 22, y: 75 },
                { name: "GigaWorks", x: 72, y: -27 },
                { name: "DataDrive", x: -44, y: 65 },
                { name: "PrimeSoft", x: 36, y: -19 },
                { name: "EcoSphere", x: -67, y: -76 },
                { name: "NextGen", x: -35, y: 30 },
                { name: "CoreVision", x: 51, y: -38 },
                { name: "AstraSys", x: -55, y: 57 },
                { name: "PeakLogic", x: 40, y: 21 },
                { name: "Solidus", x: -24, y: -31 },
            ],
        },
    ]);

    //-------------- VUE-UI-RADAR --------------//
    const CONFIG_RADAR_BASIC = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    layout: {
                        dataPolygon: {
                            transparent: true,
                        },
                        grid: {
                            stroke: colors.value.gridStroke,
                        },
                        labels: {
                            dataLabels: {
                                color: colors.value.textColor,
                            },
                        },
                        outerPolygon: {
                            stroke: colors.value.gridStrokeLight,
                        },
                    },
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                },
            },
        };
    });

    const DATASET_RADAR_BASE = shallowRef({
        categories: [{ name: "Single category" }],
        series: [
            {
                name: "KPI 1",
                values: [80],
                target: 100,
            },
            {
                name: "KPI 2",
                values: [600],
                target: 2000,
            },
            {
                name: "KPI 3",
                values: [10320],
                target: 15000,
            },
            {
                name: "KPI 4",
                values: [1.8],
                target: 2,
            },
            {
                name: "KPI 5",
                values: [120000],
                target: 500000,
            },
            {
                name: "KPI 6",
                values: [3700],
                target: 3700,
            },
        ],
    });

    const DATASET_RADAR_MULTIPLE = shallowRef({
        categories: [
            { name: "Category 1" },
            { name: "Category 2" },
            { name: "Category 3" },
        ],
        series: [
            {
                name: "KPI 1",
                values: [80, 60, 70],
                target: 100,
            },
            {
                name: "KPI 2",
                values: [600, 320, 1000],
                target: 2000,
            },
            {
                name: "KPI 3",
                values: [10320, 8500, 12400],
                target: 15000,
            },
            {
                name: "KPI 4",
                values: [1.8, 1.9, 1.2],
                target: 2,
            },
            {
                name: "KPI 5",
                values: [120000, 300000, 450000],
                target: 500000,
            },
            {
                name: "KPI 6",
                values: [3700, 2900, 1300],
                target: 3700,
            },
        ],
    });

    //-------------- VUE-UI-STRIP-PLOT --------------//
    const CONFIG_STRIP_PLOT_BASE = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    grid: {
                        stroke: colors.value.gridStroke,
                        horizontalGrid: {
                            stroke: colors.value.gridStroke,
                        },
                        verticalGrid: {
                            stroke: colors.value.gridStroke,
                        },
                    },
                    labels: {
                        axis: {
                            color: colors.value.textColor,
                            xLabel: "Continents",
                            yLabel: "Population in Millions",
                        },
                        bestPlotLabel: {
                            color: colors.value.textColor,
                        },
                        xAxisLabels: {
                            color: colors.value.textColor,
                        },
                        yAxisLabels: {
                            color: colors.value.textColor,
                        },
                    },
                    plots: {
                        stroke: colors.value.bg,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 24,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                },
            },
        };
    });

    const DATASET_STRIP_PLOT_BASIC = shallowRef([
        {
            name: "Asia",
            plots: [
                { name: "Shanghai", value: 24.9 },
                { name: "Beijing", value: 21.9 },
                { name: "Delhi", value: 16.8 },
                { name: "Guangzhou", value: 16.1 },
                { name: "Istanbul", value: 15.6 },
                { name: "Chengdu", value: 15.4 },
                { name: "Mumbai", value: 15.4 },
                { name: "Karachi", value: 14.9 },
                { name: "Shenzen", value: 14.7 },
                { name: "Tokyo", value: 14 },
            ],
        },
        {
            name: "Africa",
            plots: [
                { name: "Kinshasa", value: 17.1 },
                { name: "Lagos", value: 14.9 },
                { name: "Cairo", value: 9.3 },
                { name: "Johannesburg", value: 5.6 },
                { name: "Giza", value: 5.6 },
                { name: "Khartoum", value: 5.3 },
                { name: "Abidjan", value: 5 },
                { name: "Alexandria", value: 4.9 },
                { name: "Dar es Salaam", value: 4.7 },
                { name: "Nairobi", value: 4.4 },
            ],
        },
        {
            name: "Europe",
            plots: [
                { name: "Moscow", value: 13 },
                { name: "London", value: 9 },
                { name: "Saint Petersburg", value: 5.4 },
                { name: "Berlin", value: 3.8 },
                { name: "Madrid", value: 3.3 },
                { name: "Kyiv", value: 3 },
                { name: "Rome", value: 2.7 },
                { name: "Paris", value: 2.1 },
                { name: "Minsk", value: 2 },
                { name: "Vienna", value: 1.9 },
            ],
        },
        {
            name: "America",
            plots: [
                { name: "Sao Paulo", value: 12.2 },
                { name: "Lima", value: 9.7 },
                { name: "Mexico City", value: 9.2 },
                { name: "New York", value: 8.4 },
                { name: "Bogota", value: 8 },
                { name: "Rio de Janeiro", value: 6.7 },
                { name: "Santiago", value: 6.2 },
                { name: "Los Angeles", value: 4 },
                { name: "Buenos Aires", value: 3 },
                { name: "Brasilia", value: 2.9 },
            ],
        },
        {
            name: "Australia & Oceania",
            plots: [
                { name: "Sydney", value: 5.4 },
                { name: "Melbourne", value: 5.1 },
                { name: "Brisbane", value: 2.6 },
                { name: "Perth", value: 2.1 },
                { name: "Auckland", value: 1.7 },
                { name: "Adelaide", value: 1.4 },
                { name: "Honolulu", value: 1 },
                { name: "Gold Coast", value: 0.7 },
                { name: "Newcastle-Maitland", value: 0.5 },
                { name: "Canberra", value: 0.46 },
            ],
        },
    ]);

    //-------------- VUE-UI-BULLET --------------//
    const CONFIG_BULLET_BASE = computed(() => {
        return {
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    legend: {
                        color: colors.value.textColor,
                    },
                    segments: {
                        dataLabels: {
                            color: colors.value.textColor,
                        },
                    },
                    valueBar: {
                        stroke: colors.value.bg,
                        label: {
                            color: colors.value.textColor,
                        },
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                },
            },
        };
    });

    const DATASET_BULLET_BASIC = shallowRef({
        value: 80,
        target: 75,
        segments: [
            {
                name: "Low",
                from: 0,
                to: 50,
            },
            {
                name: "Medium",
                from: 50,
                to: 70,
            },
            {
                name: "High",
                from: 70,
                to: 100,
            },
        ],
    });

    const DATASET_BULLET_BACKGROUND = computed(() => {
        return {
            value: 80,
            target: 75,
            segments: [
                {
                    name: "Low",
                    from: 0,
                    to: 50,
                    color: isDarkMode.value ? "#FFFFFF40" : "#1A1A1A10",
                },
                {
                    name: "Medium",
                    from: 50,
                    to: 70,
                    color: isDarkMode.value ? "#FFFFFF60" : "#1A1A1A20",
                },
                {
                    name: "High",
                    from: 70,
                    to: 100,
                    color: isDarkMode.value ? "#FFFFFF80" : "#1A1A1A40",
                },
            ],
        };
    });

    const DATASET_BULLET_COLORS = shallowRef({
        value: 80,
        target: 75,
        segments: [
            {
                name: "Low",
                from: 0,
                to: 50,
                color: "#cf5932",
            },
            {
                name: "Medium",
                from: 50,
                to: 70,
                color: "#cc9433",
            },
            {
                name: "High",
                from: 70,
                to: 100,
                color: "#52cc33",
            },
        ],
    });

    const DATASET_BULLET_MIXED = shallowRef({
        value: 42,
        target: 30,
        segments: [
            {
                name: "Cold",
                from: -100,
                to: 0,
                color: "#5f8aee",
            },
            {
                name: "Temperate",
                from: 0,
                to: 40,
                color: "#52cc33",
            },
            {
                name: "Hot",
                from: 40,
                to: 100,
                color: "#cf5932",
            },
        ],
    });

    //-------------- VUE-UI-FUNNEL --------------//
    const DATASET_FUNNEL_BASIC = shallowRef([
        {
            name: "Lead",
            value: 8249,
        },
        {
            name: "Opportunity",
            value: 6322,
        },
        {
            name: "Qualified",
            value: 4562,
        },
        {
            name: "Sold",
            value: 3021,
        },
        {
            name: "Retained",
            value: 1412,
        },
    ]);

    const DATASET_FUNNEL_COLORS = shallowRef([
        {
            name: "Lead",
            value: 8249,
            color: "#d6616b50",
        },
        {
            name: "Opportunity",
            value: 6322,
            color: "#2ca02c50",
        },
        {
            name: "Qualified",
            value: 4562,
            color: "#17becf50",
        },
        {
            name: "Sold",
            value: 3021,
            color: "#ff7f0e50",
        },
        {
            name: "Retained",
            value: 1412,
            color: "#e7ba5250",
        },
    ]);

    const CONFIG_FUNNEL_BASIC = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    circles: {
                        stroke: colors.value.bg,
                    },
                    circleLinks: {
                        color: colors.value.greyStroke,
                    },
                    area: {
                        color: colors.value.greyStroke,
                    },
                    bars: {
                        stroke: colors.value.bg,
                        dataLabels: {
                            name: {
                                color: colors.value.textColor,
                            },
                            value: {
                                color: isDarkMode.value
                                    ? colors.value.gridStrokeLight
                                    : "#AAAAAA",
                            },
                        },
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 36,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                },
            },
        };
    });

    //-------------- VUE-UI-TREEMAP --------------//
    const DATASET_TREEMAP_BASIC = shallowRef([
        {
            name: "Parent 1",
            value: 100,
            children: [
                {
                    name: "P1 C1",
                    value: 70,
                    url: SUMMER1,
                },
                {
                    name: "P1 C2",
                    value: 20,
                    url: SUMMER2,
                },
                {
                    name: "P1 C3",
                    value: 10,
                    url: SUMMER3,
                },
            ],
        },
        {
            name: "Parent 2",
            value: 110,
            children: [
                {
                    name: "P2 C1",
                    value: 80,
                    url: SPRING1,
                },
                {
                    name: "P2 C2",
                    value: 20,
                    url: SPRING2,
                },
                {
                    name: "P2 C3",
                    value: 10,
                    url: SPRING3,
                },
            ],
        },
        {
            name: "Parent 3",
            value: 75,
            children: [
                {
                    name: "P3 C1",
                    value: 20,
                    url: SUMMER4,
                },
                {
                    name: "P3 C2",
                    value: 10,
                    url: FALL1,
                },
                {
                    name: "P3 C3",
                    value: 10,
                    url: FALL2,
                },
                {
                    name: "P3 C4",
                    value: 5,
                    url: FALL3,
                },
                {
                    name: "P3 C5",
                    value: 5,
                    url: WINTER1,
                },
                {
                    name: "P3 C6",
                    value: 10,
                    url: WINTER2,
                },
                {
                    name: "P3 C7",
                    value: 5,
                    url: WINTER3,
                },
                {
                    name: "P3 C8",
                    value: 10,
                    children: [
                        {
                            name: "P3 C8 CC1",
                            value: 5,
                            url: SUMMER1,
                        },
                        {
                            name: "P3 C8 CC2",
                            value: 5,
                            url: SUMMER2,
                        },
                    ],
                },
            ],
        },
        {
            name: "Parent 4",
            value: 30,
            children: [
                {
                    name: "P4 C1",
                    value: 10,
                    url: WINTER1,
                },
                {
                    name: "P4 C2",
                    value: 15,
                    url: WINTER2,
                },
                {
                    name: "P4 C3",
                    value: 5,
                    url: WINTER3,
                },
            ],
        },
        {
            name: "Parent 5",
            value: 30,
            children: [
                {
                    name: "P5 C1",
                    value: 10,
                    url: FALL1,
                },
                {
                    name: "P5 C2",
                    value: 15,
                    url: FALL2,
                },
                {
                    name: "P5 C3",
                    value: 5,
                    url: FALL3,
                },
            ],
        },
    ]);

    const DATASET_TREEMAP_PICS = computed(() => [
        {
            name: "Summer",
            value: 120,
            color: "#FFC107",
            children: [
                {
                    name: "P1 C1",
                    value: 70,
                    url: SUMMER1,
                    color: "#FFC107",
                },
                {
                    name: "P1 C2",
                    value: 30,
                    url: SUMMER2,
                    color: "#FFC107",
                },
                {
                    name: "P1 C3",
                    value: 20,
                    url: SUMMER3,
                    color: "#FFC107",
                },
            ],
        },
        {
            name: "Spring",
            value: 110,
            color: "#2ca02c",
            children: [
                {
                    name: "P2 C1",
                    value: 80,
                    url: SPRING1,
                    color: "#2ca02c",
                },
                {
                    name: "P2 C2",
                    value: 20,
                    url: SPRING2,
                    color: "#2ca02c",
                },
                {
                    name: "P2 C3",
                    value: 10,
                    url: SPRING3,
                    color: "#2ca02c",
                },
            ],
        },
        {
            name: "Fall",
            value: 75,
            color: "#ff7f0e",
            children: [
                {
                    name: "P3 C2",
                    value: 10,
                    url: FALL1,
                    color: "#ff7f0e",
                },
                {
                    name: "P3 C3",
                    value: 10,
                    url: FALL2,
                    color: "#ff7f0e",
                },
                {
                    name: "P3 C4",
                    value: 5,
                    url: FALL3,
                    color: "#ff7f0e",
                },
            ],
        },
        {
            name: "Winter",
            value: 30,
            color: "#CCCCCC",
            children: [
                {
                    name: "P4 C1",
                    value: 10,
                    url: WINTER1,
                    color: "#CCCCCC",
                },
                {
                    name: "P4 C2",
                    value: 15,
                    url: WINTER2,
                    color: "#CCCCCC",
                },
                {
                    name: "P4 C3",
                    value: 5,
                    url: WINTER3,
                    color: "#CCCCCC",
                },
            ],
        },
    ]);

    const CONFIG_TREEMAP_BASIC = computed(() => {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    layout: {
                        rects: {
                            stroke: colors.value.bg,
                            selected: {
                                stroke: colors.value.bg,
                            },
                            group: {
                                stroke: isDarkMode.value
                                    ? "#8A8A8A"
                                    : "#A1A1A1",
                            },
                        },
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 12,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                },
            },
        };
    });

    //-------------- VUE-UI-SUNBURST --------------//
    const DATASET_SUNBURST_BASIC = shallowRef([
        {
            name: "Housing",
            children: [
                { name: "Rent", value: 1200 },
                {
                    name: "Utilities",
                    children: [
                        { name: "Electricity", value: 110 },
                        { name: "Heating", value: 140 },
                        { name: "Water", value: 60 },
                        { name: "Internet", value: 40 },
                    ],
                },
                { name: "Insurance", value: 90 },
            ],
        },
        {
            name: "Food",
            children: [
                { name: "Groceries", value: 520 },
                {
                    name: "Eating out",
                    children: [
                        { name: "Lunches", value: 130 },
                        { name: "Dinners", value: 110 },
                    ],
                },
            ],
        },
        {
            name: "Transport",
            children: [
                { name: "Train", value: 180 },
                {
                    name: "Car",
                    children: [
                        { name: "Fuel", value: 120 },
                        { name: "Parking", value: 70 },
                    ],
                },
            ],
        },
        {
            name: "Leisure",
            children: [
                { name: "Travel", value: 210 },
                { name: "Sports", value: 80 },
                { name: "Culture", value: 60 },
            ],
        },
        { name: "Savings", value: 400 },
    ]);

    // Revenue by region, country, channel and product line
    const DATASET_SUNBURST_DEEP = shallowRef([
        {
            name: "Europe",
            children: [
                {
                    name: "France",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Fashion",
                                    children: [
                                        {
                                            name: "Shoes",
                                            children: [
                                                { name: "Sneakers", value: 38 },
                                                { name: "Boots", value: 21 },
                                                { name: "Sandals", value: 12 },
                                            ],
                                        },
                                        {
                                            name: "Clothing",
                                            children: [
                                                { name: "Jackets", value: 29 },
                                                { name: "Shirts", value: 24 },
                                                { name: "Jeans", value: 19 },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    name: "Home",
                                    children: [
                                        { name: "Kitchen", value: 27 },
                                        { name: "Lighting", value: 14 },
                                        { name: "Bedding", value: 18 },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Paris", value: 46 },
                                { name: "Lyon", value: 23 },
                                { name: "Lille", value: 15 },
                            ],
                        },
                    ],
                },
                {
                    name: "Germany",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Electronics",
                                    children: [
                                        {
                                            name: "Audio",
                                            children: [
                                                {
                                                    name: "Headphones",
                                                    value: 34,
                                                },
                                                { name: "Speakers", value: 22 },
                                            ],
                                        },
                                        {
                                            name: "Computers",
                                            children: [
                                                { name: "Laptops", value: 52 },
                                                { name: "Tablets", value: 26 },
                                                { name: "Monitors", value: 17 },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    name: "Home",
                                    children: [
                                        { name: "Kitchen", value: 24 },
                                        { name: "Garden", value: 19 },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Berlin", value: 37 },
                                { name: "Munich", value: 31 },
                                { name: "Hamburg", value: 18 },
                            ],
                        },
                    ],
                },
                {
                    name: "Spain",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Fashion",
                                    children: [
                                        { name: "Shoes", value: 22 },
                                        { name: "Clothing", value: 27 },
                                    ],
                                },
                                {
                                    name: "Sports",
                                    children: [
                                        { name: "Football", value: 16 },
                                        { name: "Cycling", value: 13 },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Madrid", value: 28 },
                                { name: "Valencia", value: 14 },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            name: "Americas",
            children: [
                {
                    name: "United States",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Electronics",
                                    children: [
                                        {
                                            name: "Phones",
                                            children: [
                                                { name: "Handsets", value: 61 },
                                                { name: "Cases", value: 18 },
                                                { name: "Chargers", value: 14 },
                                            ],
                                        },
                                        {
                                            name: "Gaming",
                                            children: [
                                                { name: "Consoles", value: 43 },
                                                { name: "Games", value: 29 },
                                                {
                                                    name: "Controllers",
                                                    value: 13,
                                                },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    name: "Fashion",
                                    children: [
                                        { name: "Shoes", value: 36 },
                                        { name: "Clothing", value: 41 },
                                    ],
                                },
                                {
                                    name: "Books",
                                    children: [
                                        { name: "Fiction", value: 17 },
                                        { name: "Comics", value: 12 },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "New York", value: 58 },
                                { name: "Chicago", value: 34 },
                                { name: "Austin", value: 21 },
                            ],
                        },
                    ],
                },
                {
                    name: "Canada",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Sports",
                                    children: [
                                        {
                                            name: "Hockey",
                                            children: [
                                                { name: "Sticks", value: 13 },
                                                { name: "Skates", value: 19 },
                                            ],
                                        },
                                        {
                                            name: "Hiking",
                                            children: [
                                                { name: "Tents", value: 12 },
                                                {
                                                    name: "Backpacks",
                                                    value: 16,
                                                },
                                            ],
                                        },
                                    ],
                                },
                                { name: "Home", value: 21 },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Toronto", value: 32 },
                                { name: "Montreal", value: 25 },
                            ],
                        },
                    ],
                },
                {
                    name: "Brazil",
                    children: [
                        {
                            name: "Online",
                            children: [
                                { name: "Fashion", value: 26 },
                                { name: "Beauty", value: 19 },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "São Paulo", value: 30 },
                                { name: "Rio", value: 17 },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            name: "Asia",
            children: [
                {
                    name: "China",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Electronics",
                                    children: [
                                        {
                                            name: "Phones",
                                            children: [
                                                { name: "Handsets", value: 68 },
                                                { name: "Earbuds", value: 27 },
                                                { name: "Chargers", value: 16 },
                                            ],
                                        },
                                        {
                                            name: "Smart home",
                                            children: [
                                                {
                                                    name: "Robot vacuums",
                                                    value: 31,
                                                },
                                                {
                                                    name: "Air purifiers",
                                                    value: 22,
                                                },
                                                { name: "Cameras", value: 15 },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    name: "Fashion",
                                    children: [
                                        {
                                            name: "Shoes",
                                            children: [
                                                { name: "Sneakers", value: 34 },
                                                { name: "Boots", value: 14 },
                                            ],
                                        },
                                        {
                                            name: "Clothing",
                                            children: [
                                                { name: "Jackets", value: 28 },
                                                { name: "Dresses", value: 25 },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    name: "Beauty",
                                    children: [
                                        { name: "Skincare", value: 32 },
                                        { name: "Makeup", value: 21 },
                                    ],
                                },
                                {
                                    name: "Food",
                                    children: [
                                        { name: "Tea", value: 24 },
                                        { name: "Snacks", value: 19 },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Shanghai", value: 54 },
                                { name: "Beijing", value: 47 },
                                { name: "Shenzhen", value: 35 },
                                { name: "Chengdu", value: 26 },
                            ],
                        },
                    ],
                },
                {
                    name: "Japan",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Electronics",
                                    children: [
                                        {
                                            name: "Cameras",
                                            children: [
                                                { name: "Lenses", value: 24 },
                                                { name: "Bodies", value: 31 },
                                            ],
                                        },
                                        {
                                            name: "Gaming",
                                            children: [
                                                { name: "Consoles", value: 33 },
                                                { name: "Games", value: 22 },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    name: "Books",
                                    children: [
                                        { name: "Manga", value: 28 },
                                        { name: "Novels", value: 11 },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Tokyo", value: 49 },
                                { name: "Osaka", value: 27 },
                            ],
                        },
                    ],
                },
                {
                    name: "South Korea",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Beauty",
                                    children: [
                                        {
                                            name: "Skincare",
                                            children: [
                                                { name: "Creams", value: 23 },
                                                { name: "Masks", value: 17 },
                                            ],
                                        },
                                        { name: "Makeup", value: 18 },
                                    ],
                                },
                                { name: "Fashion", value: 25 },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Seoul", value: 36 },
                                { name: "Busan", value: 15 },
                            ],
                        },
                    ],
                },
                {
                    name: "India",
                    children: [
                        {
                            name: "Online",
                            children: [
                                { name: "Phones", value: 29 },
                                { name: "Clothing", value: 23 },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Mumbai", value: 26 },
                                { name: "Delhi", value: 22 },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            name: "Africa",
            children: [
                {
                    name: "Nigeria",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Electronics",
                                    children: [
                                        {
                                            name: "Phones",
                                            children: [
                                                { name: "Handsets", value: 36 },
                                                { name: "Chargers", value: 13 },
                                            ],
                                        },
                                        {
                                            name: "Solar",
                                            children: [
                                                { name: "Panels", value: 21 },
                                                {
                                                    name: "Batteries",
                                                    value: 16,
                                                },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    name: "Fashion",
                                    children: [
                                        { name: "Clothing", value: 24 },
                                        { name: "Shoes", value: 15 },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Lagos", value: 38 },
                                { name: "Abuja", value: 19 },
                            ],
                        },
                    ],
                },
                {
                    name: "South Africa",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Sports",
                                    children: [
                                        { name: "Rugby", value: 17 },
                                        { name: "Running", value: 14 },
                                    ],
                                },
                                {
                                    name: "Home",
                                    children: [
                                        { name: "Kitchen", value: 18 },
                                        { name: "Garden", value: 12 },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Johannesburg", value: 31 },
                                { name: "Cape Town", value: 27 },
                            ],
                        },
                    ],
                },
                {
                    name: "Egypt",
                    children: [
                        {
                            name: "Online",
                            children: [
                                { name: "Fashion", value: 20 },
                                { name: "Beauty", value: 16 },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Cairo", value: 29 },
                                { name: "Alexandria", value: 15 },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            name: "Oceania",
            children: [
                {
                    name: "Australia",
                    children: [
                        {
                            name: "Online",
                            children: [
                                {
                                    name: "Sports",
                                    children: [
                                        {
                                            name: "Surfing",
                                            children: [
                                                { name: "Boards", value: 18 },
                                                { name: "Wetsuits", value: 14 },
                                            ],
                                        },
                                        { name: "Running", value: 12 },
                                    ],
                                },
                                { name: "Home", value: 16 },
                            ],
                        },
                        {
                            name: "Stores",
                            children: [
                                { name: "Sydney", value: 29 },
                                { name: "Perth", value: 13 },
                            ],
                        },
                    ],
                },
                {
                    name: "New Zealand",
                    children: [
                        { name: "Online", value: 14 },
                        { name: "Stores", value: 11 },
                    ],
                },
            ],
        },
    ]);

    const DATASET_SUNBURST_COLORS = shallowRef([
        {
            name: "Renewable",
            color: "#2E7D32",
            children: [
                { name: "Hydro", value: 34, color: "#1976D2" },
                { name: "Wind", value: 28, color: "#4DB6AC" },
                {
                    name: "Solar",
                    color: "#FBC02D",
                    children: [
                        { name: "Rooftop", value: 9 },
                        { name: "Farms", value: 13 },
                    ],
                },
            ],
        },
        {
            name: "Fossil",
            color: "#6D4C41",
            children: [
                { name: "Gas", value: 26 },
                { name: "Coal", value: 12 },
                { name: "Oil", value: 6 },
            ],
        },
        { name: "Nuclear", value: 30, color: "#8E24AA" },
    ]);

    function createSunburstConfig(layout = {}, subtitle = "Subtitle") {
        return {
            table: TABLE.value,
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    layout: {
                        ...layout,
                        arcs: {
                            stroke: colors.value.bg,
                            selected: { stroke: colors.value.bg },
                            ...layout.arcs,
                        },
                        center: {
                            name: { color: colors.value.textColor },
                            value: { color: colors.value.textColor },
                            ...layout.center,
                        },
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 12,
                        subtitle: { text: subtitle },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                },
            },
        };
    }

    //-------------- VUE-UI-HISTORY-MAP --------------//
    const DATASET_HISTORY_PLOT_BASIC = shallowRef([
        {
            name: "2024",
            values: [
                { x: 355, y: 2.3, label: "January" },
                { x: 112, y: 1.2, label: "February" },
                { x: 313, y: 0.4, label: "March" },
                { x: 555, y: 1.2, label: "April" },
            ],
        },
        {
            name: "2025",
            values: [
                { x: 1000, y: 2, label: "January" },
                { x: 655, y: 4, label: "February" },
                { x: 350, y: 3, label: "March" },
                { x: 815, y: 2.5, label: "April" },
            ],
        },
    ]);

    const DATASET_HISTORY_PLOT_TEMPERATURE = shallowRef([
        {
            name: "2024",
            values: [
                { x: 355, y: 2.3, label: "January" },
                { x: 112, y: 1.2, label: "February" },
                { x: 313, y: 0.4, label: "March" },
                { x: 555, y: 1.2, label: "April" },
            ],
            temperatureColors: ["#00FF00", "#FF0000"],
            temperatureAngle: 0,
            usePlotTemperatureColors: true,
            temperatureIndependant: false,
        },
        {
            name: "2025",
            values: [
                { x: 1000, y: 2, label: "January" },
                { x: 655, y: 4, label: "February" },
                { x: 350, y: 3, label: "March" },
                { x: 815, y: 2.5, label: "April" },
            ],
            temperatureColors: ["#00FF00", "#FF0000"],
            temperatureAngle: 0,
            usePlotTemperatureColors: true,
            temperatureIndependant: false,
        },
    ]);

    const DATASET_HISTORY_PLOT_SMOOTH = shallowRef([
        {
            name: "2024",
            values: [
                { x: 355, y: 2.3, label: "January" },
                { x: 112, y: 1.2, label: "February" },
                { x: 313, y: 0.4, label: "March" },
                { x: 555, y: 1.2, label: "April" },
            ],
            smooth: true,
        },
        {
            name: "2025",
            values: [
                { x: 1000, y: 2, label: "January" },
                { x: 655, y: 4, label: "February" },
                { x: 350, y: 3, label: "March" },
                { x: 815, y: 2.5, label: "April" },
            ],
            smooth: true,
        },
    ]);

    const CONFIG_HISTORY_PLOT_BASIC = computed(() => {
        return {
            table: {
                ...TABLE.value,
            },
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                    title: {
                        text: "Title",
                        color: colors.value.textColor,
                        textAlign: "left",
                        paddingLeft: 36,
                        subtitle: {
                            text: "Subtitle",
                        },
                    },
                    grid: {
                        xAxis: {
                            stroke: colors.value.gridStroke,
                        },
                        yAxis: {
                            stroke: colors.value.gridStroke,
                        },
                        horizontalLines: {
                            stroke: colors.value.greyStroke,
                        },
                        verticalLines: {
                            stroke: colors.value.greyStroke,
                        },
                    },
                    axes: {
                        x: {
                            labels: {
                                color: colors.value.textColor,
                                prefix: "$",
                            },
                            name: {
                                text: "Average revenue",
                                color: colors.value.textColor,
                            },
                        },
                        y: {
                            labels: {
                                color: colors.value.textColor,
                            },
                            name: {
                                text: "Average satisfaction",
                                color: colors.value.textColor,
                            },
                        },
                    },
                    plots: {
                        stroke: colors.value.bg,
                        labels: {
                            color: colors.value.textColor,
                        },
                    },
                },
            },
        };
    });

    const CONFIG_WORLD_BASIC = computed(() => {
        return {
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    territory: {
                        stroke: isDarkMode.value ? "#666666" : "#FFFFFF",
                        colors: {
                            min: "#b8c8fc",
                            max: "#b54f0b",
                        },
                        emptyColor: isDarkMode.value ? "#4A4A4A" : "#E0E0E0",
                    },
                    dataLabels: {
                        suffix: "°C",
                    },
                    title: {
                        text: "Average yearly temperatures °C",
                        color: colors.value.textColor,
                        subtitle: {
                            text: "(Approximation)",
                            color: colors.value.grey,
                        },
                    },
                    tooltip: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        borderColor: colors.value.gridStroke,
                        backgroundOpacity: 70,
                    },
                },
            },
        };
    });

    const CONFIG_RIDGELINE_BASIC = computed(() => {
        return {
            theme: "",
            customPalette: [],
            responsive: false,
            useCssAnimation: true,
            table: {
                show: false,
                responsiveBreakpoint: 400,
                th: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    outline: "none",
                },
                td: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    outline: "none",
                    roundingValue: 0,
                },
                columnNames: {
                    series: "Series",
                },
            },
            style: {
                fontFamily: "inherit",
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    padding: {
                        top: 12,
                        right: 0,
                        bottom: 0,
                        left: 12,
                    },
                    title: {
                        text: "Average temperatures",
                        color: colors.value.textColor,
                        fontSize: 20,
                        bold: true,
                        textAlign: "center",
                        paddingLeft: 0,
                        paddingRight: 0,
                        subtitle: {
                            color: "#A1A1A1",
                            text: "In °C",
                            fontSize: 16,
                            bold: false,
                        },
                    },
                    legend: {
                        show: true,
                        bold: false,
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        fontSize: 14,
                    },
                    dialog: {
                        show: true,
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                        header: {
                            backgroundColor: colors.value.bg,
                            color: colors.value.textColor,
                        },
                        xyChart: {
                            showTable: false,
                            line: {
                                radius: 4,
                                useGradient: true,
                                strokeWidth: 2,
                                cutNullValues: false,
                                dot: {
                                    hideAboveMaxSerieLength: 62,
                                    useSerieColor: true,
                                    fill: "#FFFFFF",
                                    strokeWidth: 0.5,
                                },
                                labels: {
                                    show: true,
                                    offsetY: -12,
                                    rounding: 0,
                                    color: colors.value.textColor,
                                },
                                area: {
                                    useGradient: true,
                                    opacity: 30,
                                },
                            },
                            table: {
                                rounding: 0,
                                responsiveBreakpoint: 400,
                                sparkline: true,
                                showSum: true,
                                th: {
                                    backgroundColor: colors.value.bg,
                                    color: colors.value.textColor,
                                    outline: "none",
                                },
                                td: {
                                    backgroundColor: colors.value.bg,
                                    color: colors.value.textColor,
                                    outline: "none",
                                },
                                columnNames: {
                                    period: "Period",
                                    total: "Total",
                                },
                            },
                            chart: {
                                backgroundColor: colors.value.bg,
                                color: colors.value.textColor,
                                highlighter: {
                                    color: colors.value.textColor,
                                    opacity: 10,
                                    useLine: false,
                                    lineDasharray: 2,
                                    lineWidth: 1,
                                },
                                legend: {
                                    color: colors.value.textColor,
                                },
                                tooltip: {
                                    backgroundColor: colors.value.bg,
                                    color: colors.value.textColor,
                                    show: true,
                                    showValue: true,
                                    showPercentage: false,
                                    roundingValue: 0,
                                    roundingPercentage: 0,
                                    customFormat: null,
                                    borderRadius: 4,
                                    borderColor: "#3A3A3A",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    backgroundOpacity: 70,
                                    position: "center",
                                    offsetY: 24,
                                    showTimeLabel: true,
                                },
                                zoom: {
                                    show: true,
                                    color: "#6A6A6A",
                                    highlightColor: "#4A4A4A",
                                    minimap: {
                                        show: true,
                                        smooth: true,
                                        lineColor: "#1F77B4",
                                        selectedColorOpacity: 0.2,
                                        selectedColor: "#8A8A8A",
                                        selectionRadius: 2,
                                        indicatorColor: "#CCCCCC",
                                        verticalHandles: false,
                                    },
                                },
                                grid: {
                                    stroke: colors.value.gridStroke,
                                    showVerticalLines: false,
                                    showHorizontalLines: false,
                                    position: "middle",
                                    frame: {
                                        show: false,
                                        stroke: "#E1E5E8",
                                        strokeWidth: 2,
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeDasharray: 0,
                                    },
                                    labels: {
                                        show: true,
                                        color: colors.value.textColor,
                                        fontSize: 20,
                                        zeroLine: {
                                            show: true,
                                        },
                                        xAxisLabels: {
                                            color: colors.value.textColor,
                                            show: true,
                                            showOnlyFirstAndLast: false,
                                            values: [
                                                "JAN",
                                                "FEB",
                                                "MAR",
                                                "APR",
                                                "MAY",
                                                "JUN",
                                                "JUL",
                                                "AUG",
                                                "SEP",
                                                "OCT",
                                                "NOV",
                                                "DEC",
                                            ],
                                            fontSize: 18,
                                            yOffset: 0,
                                            rotation: 0,
                                            showOnlyAtModulo: false,
                                            modulo: 12,
                                        },
                                    },
                                },
                            },
                        },
                    },
                    areas: {
                        height: 60,
                        rowHeight: 30,
                        strokeWidth: 1,
                        useCommonColor: true,
                        useGradient: true,
                        stroke: {
                            useSerieColor: false,
                            color: "transparent",
                        },
                        smooth: true,
                        opacity: 0.9,
                        maxPoint: {
                            show: true,
                            adaptStrokeToBackground: false,
                            stroke: "#9A9A9A",
                            strokeWidth: 1,
                            strokeDasharray: 4,
                        },
                    },
                    selector: {
                        show: true,
                        stroke: "#6A6A6A",
                        strokeWidth: 1,
                        strokeDasharray: 2,
                        labels: {
                            fontSize: 12,
                            formatter: null,
                            rounding: 0,
                            color: colors.value.textColor,
                        },
                        dot: {
                            radius: 4,
                            useDatapointColor: true,
                            fill: colors.value.textColor,
                            stroke: colors.value.bg,
                            strokeWidth: 1,
                        },
                    },
                    zeroLine: {
                        show: true,
                        strokeWidth: 1,
                        strokeDasharray: 0,
                        useSerieColor: false,
                        stroke: colors.value.greyStroke,
                    },
                    xAxis: {
                        labels: {
                            prefix: "",
                            suffix: "",
                            rotation: 0,
                            values: [
                                "JAN",
                                "FEB",
                                "MAR",
                                "APR",
                                "MAY",
                                "JUN",
                                "JUL",
                                "AUG",
                                "SEP",
                                "OCT",
                                "NOV",
                                "DEC",
                            ],
                            color: colors.value.textColor,
                            fontSize: 14,
                            bold: false,
                            showOnlyAtModulo: true,
                            modulo: 6,
                            showOnlyFirstAndLast: false,
                            offsetY: 0,
                        },
                    },
                    yAxis: {
                        labels: {
                            fontSize: 12,
                            bold: false,
                            color: colors.value.textColor,
                            offsetX: 0,
                        },
                    },
                },
            },
        };
    });

    // CHORD

    const DATASET_CHORD_BASIC = shallowRef({
        matrix: [
            //        DEU  JPN  GBR  FRA  IND  CHN
            /* DEU */ [0, 90, 100, 120, 60, 140],
            /* JPN */ [110, 0, 70, 80, 40, 160],
            /* GBR */ [80, 70, 0, 70, 30, 90],
            /* FRA */ [120, 50, 70, 0, 40, 100],
            /* IND */ [60, 40, 30, 40, 0, 70],
            /* CHN */ [150, 200, 100, 120, 80, 0],
        ],
        labels: [
            "Germany",
            "Japan",
            "United Kingdom",
            "France",
            "India",
            "China",
        ],
        colors: [
            "#FFCE00", // Germany (gold)
            "#f7a1ec", // Japan (red disc)
            "#5c23cf", // United Kingdom (navy blue)
            "#3477eb", // France (blue)
            "#FF9933", // India (saffron)
            "#eb4034", // China (red)
        ],
    });

    const CONFIG_CHORD_BASE = computed(() => {
        return {
            table: {
                th: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                },
                td: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                },
            },
            style: {
                chart: {
                    backgroundColor: colors.value.bg,
                    color: colors.value.textColor,
                    legend: {
                        backgroundColor: colors.value.bg,
                        color: colors.value.textColor,
                    },
                    arcs: {
                        stroke: colors.value.bg,
                        labels: {
                            color: colors.value.textColor,
                        },
                    },
                    ribbons: {
                        stroke: colors.value.bg,
                        labels: {
                            color: colors.value.textColor,
                            connector: {
                                stroke: colors.value.textColor,
                            },
                            marker: {
                                stroke: colors.value.bg,
                            },
                        },
                    },
                    title: {
                        text: "Export Flows Among Leading Economies",
                        color: colors.value.textColor,
                        subtitle: {
                            text: "Bilateral export values (in billions USD)",
                        },
                    },
                },
            },
        };
    });

    // Flat-map presets shared by the feature examples below.
    function worldFeatureConfig(title, chart = {}, options = {}) {
        return mergeConfigs({
            defaultConfig: CONFIG_WORLD_BASIC.value,
            userConfig: {
                projection: "robinson",
                style: {
                    chart: {
                        title: {
                            text: title,
                            subtitle: { text: "Illustrative data" },
                        },
                        dataLabels: { suffix: "", rounding: 1 },
                        ...chart,
                    },
                },
                ...options,
            },
        });
    }

    const WORLD_FEATURE_DATA = {
        USA: { value: 1000 },
        CAN: { value: 450 },
        BRA: { value: 120 },
        FRA: { value: 80 },
        DEU: { value: 60 },
        ESP: { value: 40 },
        ITA: { value: 25 },
        IND: { value: 15 },
        CHN: { value: 8 },
        JPN: { value: 4 },
        AUS: { value: 2 },
        ZAF: { value: 1 },
    };

    const examples = computed(() => {
        return [
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-basic",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(
                        isDarkMode.value,
                        store.lang,
                    ),
                    userConfig: {},
                }),
                description: {
                    en: "Interactive network",
                    fr: "Réseau interactif",
                    pt: "Rede interativa",
                    de: "Interaktives Netzwerk",
                    zh: "交互式网络",
                    ja: "インタラクティブなネットワーク",
                    es: "Red interactiva",
                    ko: "대화형 네트워크",
                    ar: "شبكة تفاعلية",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-directed",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(
                        isDarkMode.value,
                        store.lang,
                    ),
                    userConfig: {
                        style: {
                            chart: {
                                links: {
                                    arrows: { show: false, showOnHover: true },
                                    pulses: { show: true },
                                },
                            },
                        },
                    },
                }),
                description: {
                    en: "Directed links and pulses",
                    fr: "Liens orientés et impulsions",
                    pt: "Ligações direcionadas e pulsos",
                    de: "Gerichtete Verbindungen und Impulse",
                    zh: "有向连接和脉冲",
                    ja: "有向リンクとパルス",
                    es: "Enlaces dirigidos y pulsos",
                    ko: "방향성 링크와 펄스",
                    ar: "روابط موجهة ونبضات",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-hover-arrows",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(
                        isDarkMode.value,
                        store.lang,
                    ),
                    userConfig: {
                        style: {
                            chart: {
                                links: {
                                    arrows: { show: false, showOnHover: true },
                                },
                            },
                        },
                    },
                }),
                description: {
                    en: "Arrows on node hover",
                    fr: "Flèches au survol des nœuds",
                    pt: "Setas ao passar o cursor sobre os nós",
                    de: "Pfeile beim Überfahren von Knoten",
                    zh: "悬停节点时显示箭头",
                    ja: "ノードのホバー時に矢印を表示",
                    es: "Flechas al pasar el cursor sobre los nodos",
                    ko: "노드에 마우스를 올리면 화살표 표시",
                    ar: "أسهم عند تمرير المؤشر فوق العقد",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-uniform",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(
                        isDarkMode.value,
                        store.lang,
                    ),
                    userConfig: {
                        style: {
                            chart: {
                                nodes: {
                                    sizeByValue: false,
                                    sizeByDegree: false,
                                },
                                links: { widthByValue: false },
                            },
                        },
                    },
                }),
                description: {
                    en: "Uniform node sizes and link widths",
                    fr: "Taille des nœuds et épaisseur des liens uniformes",
                    pt: "Tamanhos de nós e larguras de ligações uniformes",
                    de: "Einheitliche Knotengrößen und Verbindungsbreiten",
                    zh: "统一的节点大小和连接宽度",
                    ja: "均一なノードサイズとリンク幅",
                    es: "Tamaños de nodos y anchos de enlaces uniformes",
                    ko: "균일한 노드 크기와 링크 너비",
                    ar: "أحجام عقد وعروض روابط موحدة",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-static",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(
                        isDarkMode.value,
                        store.lang,
                    ),
                    userConfig: {
                        interaction: { drag: { enabled: false } },
                        animation: { enabled: false },
                    },
                }),
                description: {
                    en: "Layout without dragging",
                    fr: "Disposition sans déplacement des nœuds",
                    pt: "Layout sem arrastar",
                    de: "Layout ohne Ziehen",
                    zh: "禁用拖动的布局",
                    ja: "ドラッグなしのレイアウト",
                    es: "Diseño sin arrastrar",
                    ko: "드래그 없는 레이아웃",
                    ar: "تخطيط دون سحب",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-compact",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(
                        isDarkMode.value,
                        store.lang,
                    ),
                    userConfig: {
                        layout: {
                            chargeStrength: -18,
                            linkDistance: 28,
                            linkStrength: 0.24,
                            centerStrength: 0.08,
                            collisionPadding: 1,
                            iterations: 600,
                        },
                    },
                }),
                description: {
                    en: "Compact layout",
                    fr: "Disposition compacte",
                    pt: "Layout compacto",
                    de: "Kompaktes Layout",
                    zh: "紧凑布局",
                    ja: "コンパクトなレイアウト",
                    es: "Diseño compacto",
                    ko: "조밀한 레이아웃",
                    ar: "تخطيط متقارب",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-spacious",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(
                        isDarkMode.value,
                        store.lang,
                    ),
                    userConfig: {
                        layout: {
                            chargeStrength: -200,
                            linkDistance: 120,
                            linkStrength: 0.06,
                            centerStrength: 0.008,
                            collisionPadding: 8,
                            iterations: 600,
                        },
                    },
                }),
                description: {
                    en: "Spacious layout",
                    fr: "Disposition espacée",
                    pt: "Layout espaçado",
                    de: "Weitläufiges Layout",
                    zh: "宽松布局",
                    ja: "ゆったりしたレイアウト",
                    es: "Diseño espaciado",
                    ko: "넓은 레이아웃",
                    ar: "تخطيط متباعد",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-clustered",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(
                        isDarkMode.value,
                        store.lang,
                    ),
                    userConfig: {
                        layout: {
                            chargeStrength: -60,
                            linkDistance: 60,
                            linkStrength: 0.12,
                            centerStrength: 0.025,
                            clusterStrength: 0.2,
                            collisionPadding: 3,
                            iterations: 600,
                        },
                    },
                }),
                description: {
                    en: "Layout clustered by group",
                    fr: "Disposition regroupée par groupe",
                    pt: "Layout agrupado por grupo",
                    de: "Layout nach Gruppen",
                    zh: "按组聚类布局",
                    ja: "グループ別のクラスターレイアウト",
                    es: "Diseño agrupado por grupo",
                    ko: "그룹별 군집 레이아웃",
                    ar: "تخطيط مجمع حسب المجموعة",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-node-glow",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(true, store.lang),
                    userConfig: {
                        style: {
                            chart: {
                                nodes: {
                                    glow: { show: true, blur: 9, opacity: 0.8 },
                                },
                            },
                        },
                    },
                }),
                description: {
                    en: "Node glow",
                    fr: "Lueur des nœuds",
                    pt: "Brilho dos nós",
                    de: "Leuchtende Knoten",
                    zh: "节点辉光",
                    ja: "ノードのグロー",
                    es: "Resplandor de nodos",
                    ko: "노드 발광",
                    ar: "توهج العقد",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-link-glow",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(true, store.lang),
                    userConfig: {
                        style: {
                            chart: {
                                links: { glow: true, opacity: 0.8, width: 2 },
                            },
                        },
                    },
                }),
                description: {
                    en: "Link glow",
                    fr: "Lueur des liens",
                    pt: "Brilho das ligações",
                    de: "Leuchtende Verbindungen",
                    zh: "连接辉光",
                    ja: "リンクのグロー",
                    es: "Resplandor de enlaces",
                    ko: "링크 발광",
                    ar: "توهج الروابط",
                },
            },
            {
                component: "VueUiGraph",
                icon: "chartGraph",
                link: "vue-ui-graph",
                id: "graph-glow-pulses",
                dataset: graphDataset,
                config: mergeConfigs({
                    defaultConfig: createGraphConfig(true, store.lang),
                    userConfig: {
                        style: {
                            chart: {
                                nodes: {
                                    glow: { show: true, blur: 8, opacity: 0.7 },
                                },
                                links: {
                                    glow: true,
                                    opacity: 0.7,
                                    width: 1.5,
                                    pulses: {
                                        show: true,
                                        colorBySource: true,
                                        radius: 3,
                                        duration: 2400,
                                    },
                                },
                            },
                        },
                    },
                }),
                description: {
                    en: "Node and link glow with animated pulses",
                    fr: "Lueur des nœuds et liens avec impulsions animées",
                    pt: "Brilho dos nós e ligações com pulsos animados",
                    de: "Leuchtende Knoten und Verbindungen mit animierten Impulsen",
                    zh: "节点和连接辉光与动画脉冲",
                    ja: "ノードとリンクのグローとアニメーションパルス",
                    es: "Resplandor de nodos y enlaces con pulsos animados",
                    ko: "노드와 링크 발광 및 애니메이션 펄스",
                    ar: "توهج العقد والروابط مع نبضات متحركة",
                },
            },
            // GEO FRANCE
            {
                dataset: DATASET_GEO_FRANCE.value,
                config: CONFIG_GEO_FRANCE.value,
                component: "VueUiGeo",
                icon: "chartGeo",
                link: "vue-ui-geo",
                id: "geo-france",
                dataDisclaimer:
                    "Data might not be exact or up to date, and is for the sake of example only.",
                outsideLink:
                    "https://mapscaping.com/geojson-every-country-in-the-world/",
                description: {
                    en: "Plotting a dataset on a geoJson map of France",
                    fr: "Représentation d’un jeu de données sur une carte GeoJSON de la France",
                    pt: "Representação de um conjunto de dados em um mapa GeoJSON da França",
                    de: "Darstellung eines Datensatzes auf einer GeoJSON-Karte von Frankreich",
                    zh: "在法国的 GeoJSON 地图上绘制数据集",
                    ja: "フランスの GeoJSON マップ上にデータセットをプロットする",
                    es: "Representación de un conjunto de datos en un mapa GeoJSON de Francia",
                    ko: "프랑스 GeoJSON 지도에 데이터 세트를 표시",
                    ar: "تمثيل مجموعة بيانات على خريطة GeoJSON لفرنسا",
                },
            },
            // GEO CHINA
            {
                dataset: DATASET_GEO_CHINA.value,
                config: CONFIG_GEO_CHINA.value,
                component: "VueUiGeo",
                icon: "chartGeo",
                link: "vue-ui-geo",
                id: "geo-china",
                dataDisclaimer:
                    "Data might not be exact or up to date, and is for the sake of example only.",
                outsideLink:
                    "https://github.com/longwosion/geojson-map-china/blob/master/china.json",
                description: {
                    en: "Plotting a dataset on a geoJson map of China",
                    fr: "Représentation d’un jeu de données sur une carte GeoJSON de la Chine",
                    pt: "Representação de um conjunto de dados em um mapa GeoJSON da China",
                    de: "Darstellung eines Datensatzes auf einer GeoJSON-Karte von China",
                    zh: "在中国的 GeoJSON 地图上绘制数据集",
                    ja: "中国の GeoJSON マップ上にデータセットをプロットする",
                    es: "Representación de un conjunto de datos en un mapa GeoJSON de China",
                    ko: "중국 GeoJSON 지도에 데이터 세트를 표시",
                    ar: "تمثيل مجموعة بيانات على خريطة GeoJSON للصين",
                },
            },
            // GEO BRAZIL
            {
                dataset: DATASET_GEO_BRAZIL.value,
                config: CONFIG_GEO_BRAZIL.value,
                component: "VueUiGeo",
                icon: "chartGeo",
                link: "vue-ui-geo",
                id: "geo-brazil",
                dataDisclaimer:
                    "Data might not be exact or up to date, and is for the sake of example only.",
                outsideLink: "https://exploratory.io/map",
                description: {
                    en: "Plotting a dataset on a geoJson map of Brazil",
                    fr: "Représentation d’un jeu de données sur une carte GeoJSON du Brésil",
                    pt: "Representação de um conjunto de dados em um mapa GeoJSON do Brasil",
                    de: "Darstellung eines Datensatzes auf einer GeoJSON-Karte von Brasilien",
                    zh: "在巴西的 GeoJSON 地图上绘制数据集",
                    ja: "ブラジルの GeoJSON マップ上にデータセットをプロットする",
                    es: "Representación de un conjunto de datos en un mapa GeoJSON de Brasil",
                    ko: "브라질 GeoJSON 지도에 데이터 세트를 표시",
                    ar: "تمثيل مجموعة بيانات على خريطة GeoJSON للبرازيل",
                },
            },
            // GEO ITALY
            {
                dataset: DATASET_GEO_ITALY.value,
                config: CONFIG_GEO_ITALY.value,
                component: "VueUiGeo",
                icon: "chartGeo",
                link: "vue-ui-geo",
                id: "geo-brazil",
                dataDisclaimer:
                    "Data might not be exact or up to date, and is for the sake of example only.",
                outsideLink: "https://simplemaps.com/gis/country/it",
                description: {
                    en: "Plotting a dataset on a geoJson map of Italy",
                    fr: "Représentation d’un jeu de données sur une carte GeoJSON d'Italie",
                    pt: "Representação de um conjunto de dados em um mapa GeoJSON da Itália",
                    de: "Darstellung eines Datensatzes auf einer GeoJSON-Karte von Italien",
                    zh: "在意大利的 GeoJSON 地图上绘制数据集",
                    ja: "イタリアの GeoJSON マップ上にデータセットをプロットする",
                    es: "Representación de un conjunto de datos en un mapa GeoJSON de Italia",
                    ko: "이탈리아 GeoJSON 지도에 데이터 세트를 표시",
                    ar: "تمثيل مجموعة بيانات على خريطة GeoJSON لإيطاليا",
                },
            },
            // GEO FRANCE WITH CUSTOM SVG ELEMENTS
            {
                dataset: DATASET_GEO_FRANCE.value,
                config: CONFIG_GEO_FRANCE.value,
                component: "VueUiGeo",
                icon: "chartGeo",
                link: "vue-ui-geo",
                id: "geo-france-with-custom-features",
                customGeo: true,
                dataDisclaimer:
                    "Data might not be exact or up to date, and is for the sake of example only.",
                outsideLink:
                    "https://mapscaping.com/geojson-every-country-in-the-world/",
                tags: ["#svg"],
                slot: `<template #svg="{ svg }">
                <!--
                    function makeMapLinks({ data }) {
                        const { projectedPoints } = data;
                        if (!projectedPoints) return '';

                        const centerPoint = projectedPoints.find(p => p.name === 'Paris');
                        const otherPoints = [...projectedPoints].filter(p => p.name !== 'Paris');

                        return otherPoints.map(p => {
                            return {
                                x1: centerPoint.x,
                                x2: p.x,
                                y1: centerPoint.y,
                                y2: p.y
                            }
                        });
                    }
                -->
                <line 
                    v-for="link in makeMapLinks(svg)"
                    :x1="link.x1"
                    :y1="link.y1"
                    :x2="link.x2"
                    :y2="link.y2"
                    stroke="red"
                    stroke-width="0.1"
                />
            </template>`,
                description: {
                    en: "Leveraging the #svg slot to add svg elements",
                    fr: "Exploiter le slot #svg pour ajouter des éléments SVG",
                    pt: "Aproveitar o slot #svg para adicionar elementos SVG",
                    de: "Nutzung des #svg-Slots zum Hinzufügen von SVG-Elementen",
                    zh: "利用 #svg 插槽添加 SVG 元素",
                    ja: "#svg スロットを活用して SVG 要素を追加する",
                    es: "Aprovechar el slot #svg para añadir elementos SVG",
                    ko: "#svg 슬롯을 활용하여 SVG 요소를 추가하기",
                    ar: "الاستفادة من فتحة #svg لإضافة عناصر SVG",
                },
            },
            // CHORD CLASSIC
            {
                dataset: DATASET_CHORD_BASIC.value,
                config: CONFIG_CHORD_BASE.value,
                component: "VueUiChord",
                icon: "chartChord",
                link: "vue-ui-chord",
                id: "chord-classic",
                description: {
                    en: "Basic rendering",
                    fr: "Rendu de base",
                    pt: "Renderização básica",
                    de: "Grundlegende Darstellung",
                    zh: "基本渲染",
                    ja: "基本的なレンダリング",
                    es: "Representación básica",
                    ko: "기본 렌더링",
                    ar: "عرض أساسي",
                },
            },
            // CHORD SPACED
            {
                dataset: DATASET_CHORD_BASIC.value,
                config: {
                    ...CONFIG_CHORD_BASE.value,
                    style: {
                        ...CONFIG_CHORD_BASE.value.style,
                        chart: {
                            ...CONFIG_CHORD_BASE.value.style.chart,
                            arcs: {
                                ...CONFIG_CHORD_BASE.value.style.chart.arcs,
                                padAngle: 48,
                            },
                        },
                    },
                },
                component: "VueUiChord",
                icon: "chartChord",
                link: "vue-ui-chord",
                id: "chord-spaced",
                description: {
                    en: "Spaced",
                    fr: "Espacé",
                    pt: "Espaçado",
                    de: "Abstand",
                    zh: "间距",
                    ja: "間隔",
                    es: "Espaciado",
                    ko: "간격",
                    ar: "متباعد",
                },
            },
            // CHORD DONUT LIKE
            {
                dataset: DATASET_CHORD_BASIC.value,
                config: {
                    ...CONFIG_CHORD_BASE.value,
                    style: {
                        ...CONFIG_CHORD_BASE.value.style,
                        chart: {
                            ...CONFIG_CHORD_BASE.value.style.chart,
                            arcs: {
                                ...CONFIG_CHORD_BASE.value.style.chart.arcs,
                                padAngle: 0,
                                innerRadiusRatio: 0.7,
                            },
                        },
                    },
                },
                component: "VueUiChord",
                icon: "chartChord",
                link: "vue-ui-chord",
                id: "chord-donut",
                description: {
                    en: "Donut-like",
                    fr: "En forme de beignet",
                    pt: "Em forma de rosquinha",
                    de: "Donut-ähnlich",
                    zh: "甜甜圈状",
                    ja: "ドーナツ状",
                    es: "En forma de dona",
                    ko: "도넛 모양",
                    ar: "على شكل دونات",
                },
            },
            // CHORD PATTERNS
            {
                dataset: DATASET_CHORD_BASIC.value,
                config: CONFIG_CHORD_BASE.value,
                component: "VueUiChord",
                id: "chord-patterns",
                icon: "chartChord",
                link: "vue-ui-chord",
                tags: ["#pattern"],
                slot: `<template #pattern="{ seriesIndex, patternId }">
                <!-- Will be applied on all datasets -->
                <!-- Condition specific patterns to the seriesIndex if necessary -->
                <VueUiPattern
                    name="grid"
                    :id="patternId"
                    stroke="#1f77b460"
                    :scale="1"
                />    
            </template>`,
                multiPattern: true,
                description: {
                    en: "Using a custom pattern",
                    fr: "Utilisation d'un motif personnalisé",
                    pt: "Usando um padrão personalizado",
                    de: "Verwendung eines benutzerdefinierten Musters",
                    zh: "使用自定义图案",
                    ja: "カスタムパターンの使用",
                    es: "Usando un patrón personalizado",
                    ko: "맞춤형 패턴 사용",
                    ar: "استخدام نمط مخصص",
                },
            },
            // CHORD BACKGROUND
            {
                dataset: DATASET_CHORD_BASIC.value,
                config: CONFIG_CHORD_BASE.value,
                component: "VueUiChord",
                icon: "chartChord",
                link: "vue-ui-chord",
                chartBackground: true,
                id: "chord-background",
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // RIDGELINE CLASSIC
            {
                dataset: DATASET_RIDGELINE.value,
                config: CONFIG_RIDGELINE_BASIC.value,
                component: "VueUiRidgeline",
                icon: "chartRidgeline",
                link: "vue-ui-ridgeline",
                id: "ridgeline-classic",
                description: {
                    en: "Basic rendering",
                    fr: "Rendu de base",
                    pt: "Renderização básica",
                    de: "Grundlegende Darstellung",
                    zh: "基本渲染",
                    ja: "基本的なレンダリング",
                    es: "Representación básica",
                    ko: "기본 렌더링",
                    ar: "عرض أساسي",
                },
            },
            // RIDGELINE CATEGORIES
            {
                dataset: DATASET_RIDGELINE_MULTIPLE.value,
                config: CONFIG_RIDGELINE_BASIC.value,
                component: "VueUiRidgeline",
                icon: "chartRidgeline",
                link: "vue-ui-ridgeline",
                id: "ridgeline-categories",
                description: {
                    en: "Multiple series per datapoint",
                    fr: "Séries multiples par point de données",
                    pt: "Múltiplas séries por ponto de dados",
                    de: "Mehrere Reihen pro Datenpunkt",
                    zh: "每个数据点的多组序列",
                    ja: "各データポイントごとの複数系列",
                    es: "Varias series por punto de datos",
                    ko: "데이터 포인트별 다중 시리즈",
                    ar: "سلاسل متعددة لكل نقطة بيانات",
                },
            },
            // RIDGELINE CONDENSED
            {
                dataset: DATASET_RIDGELINE.value,
                config: {
                    ...CONFIG_RIDGELINE_BASIC.value,
                    style: {
                        ...CONFIG_RIDGELINE_BASIC.value.style,
                        chart: {
                            ...CONFIG_RIDGELINE_BASIC.value.style.chart,
                            areas: {
                                ...CONFIG_RIDGELINE_BASIC.value.style.chart
                                    .areas,
                                rowHeight: 15,
                            },
                        },
                    },
                },
                component: "VueUiRidgeline",
                icon: "chartRidgeline",
                link: "vue-ui-ridgeline",
                id: "ridgeline-condensed",
                description: {
                    en: "Condensed rows",
                    fr: "Rangées condensées",
                    pt: "Linhas condensadas",
                    de: "Kompakte Reihen",
                    zh: "紧凑行",
                    ja: "凝縮された行",
                    es: "Filas condensadas",
                    ko: "압축된 행",
                    ar: "صفوف مكثفة",
                },
            },
            // RIDGELINE LIVE
            {
                dataset: DATASET_RIDGELINE_LIVE_DATA.value,
                config: {
                    ...CONFIG_RIDGELINE_BASIC.value,
                    style: {
                        ...CONFIG_RIDGELINE_BASIC.value.style,
                        chart: {
                            ...CONFIG_RIDGELINE_BASIC.value.style.chart,
                            areas: {
                                ...CONFIG_RIDGELINE_BASIC.value.style.chart
                                    .areas,
                                rowHeight: 20,
                                height: 100,
                            },
                            title: {
                                ...CONFIG_RIDGELINE_BASIC.value.style.chart
                                    .title,
                                text: "Sismic acitivity",
                                subtitle: {
                                    ...CONFIG_RIDGELINE_BASIC.value.style.chart
                                        .title.subtitle,
                                    text: "",
                                },
                            },
                        },
                    },
                },
                component: "VueUiRidgeline",
                icon: "chartRidgeline",
                link: "vue-ui-ridgeline",
                id: "ridgeline-live",
                description: {
                    en: "Frequent data update",
                    fr: "Mise à jour fréquente des données",
                    pt: "Atualização frequente de dados",
                    de: "Häufige Datenaktualisierung",
                    zh: "频繁的数据更新",
                    ja: "頻繁なデータ更新",
                    es: "Actualización frecuente de datos",
                    ko: "빈번한 데이터 업데이트",
                    ar: "تحديث متكرر للبيانات",
                },
            },
            // WORLD GLOBE
            {
                dataset: DATASET_WORLD.value,
                config: CONFIG_WORLD_BASIC.value,
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-globe",
                description: {
                    en: "Globe projection",
                    fr: "Projection du globe",
                    pt: "Projeção do globo",
                    de: "Globus-Projektion",
                    zh: "地球投影",
                    ja: "地球儀投影",
                    es: "Proyección del globo",
                    ko: "지구본 투영",
                    ar: "إسقاط الكرة الأرضية",
                },
            },
            // WORLD MERCATOR
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "mercator",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-mercator",
                description: {
                    en: "Mercator projection",
                    fr: "Projection de Mercator",
                    pt: "Projeção de Mercator",
                    de: "Mercator-Projektion",
                    zh: "墨卡托投影",
                    ja: "メルカトル図法",
                    es: "Proyección de Mercator",
                    ko: "메르카토르 도법",
                    ar: "إسقاط مركاتور",
                },
            },
            // WORLD AITOFF
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "aitoff",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-aitoff",
                description: {
                    en: "Aitoff projection",
                    fr: "Projection Aitoff",
                    pt: "Projeção de Aitoff",
                    de: "Aitoff-Projektion",
                    zh: "艾托夫投影",
                    ja: "アイトフ図法",
                    es: "Proyección de Aitoff",
                    ko: "아이토프 도법",
                    ar: "إسقاط أيتوف",
                },
            },
            // WORLD AZIMUTAL EQUIDISTANT
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "azimuthalEquidistant",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-azimutal",
                description: {
                    en: "Azimuthal equidistant projection",
                    fr: "Projection azimutale équidistante",
                    pt: "Projeção azimutal equidistante",
                    de: "Azimutal äquidistante Projektion",
                    zh: "方位等距投影",
                    ja: "方位等距図法",
                    es: "Proyección azimutal equidistante",
                    ko: "방위 등거리 투영법",
                    ar: "إسقاط سمتي متساوي البعد",
                },
            },
            // WORLD BONNE
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "bonne",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-bonne",
                description: {
                    en: "Bonne projection",
                    fr: "Projection de Bonne",
                    pt: "Projeção de Bonne",
                    de: "Bonne-Projektion",
                    zh: "邦纳投影",
                    ja: "ボンヌ図法",
                    es: "Proyección de Bonne",
                    ko: "본 도법",
                    ar: "إسقاط بونيه",
                },
            },
            // WORLD EQUI RECTANGULAR
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "equirectangular",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-equirectangular",
                description: {
                    en: "Equirectangular projection",
                    fr: "Projection équirectangulaire",
                    pt: "Projeção equiretangular",
                    de: "Equirektangulare Projektion",
                    zh: "等矩形投影",
                    ja: "等緯度経線図法",
                    es: "Proyección equirectangular",
                    ko: "등직각 도법",
                    ar: "الإسقاط المستطيل المتساوي",
                },
            },
            // WORLD GALL PETERS
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "gallPeters",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-gallpeters",
                description: {
                    en: "Gall Peters projection",
                    fr: "Projection Gall-Peters",
                    pt: "Projeção Gall-Peters",
                    de: "Gall-Peters-Projektion",
                    zh: "盖尔-彼得斯投影",
                    ja: "ガル＝ピーターズ図法",
                    es: "Proyección Gall-Peters",
                    ko: "갈-피터스 도법",
                    ar: "إسقاط غال-بيترز",
                },
            },
            // WORLD HAMMER
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "hammer",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-hammer",
                description: {
                    en: "Hammer projection",
                    fr: "Projection Hammer",
                    pt: "Projeção Hammer",
                    de: "Hammer-Projektion",
                    zh: "哈默投影",
                    ja: "ハマー図法",
                    es: "Proyección Hammer",
                    ko: "해머 도법",
                    ar: "إسقاط هامَر",
                },
            },
            // WORLD MOLLWEIDE
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "mollweide",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-mollweide",
                description: {
                    en: "Mollweide projection",
                    fr: "Projection Mollweide",
                    pt: "Projeção Mollweide",
                    de: "Mollweide-Projektion",
                    zh: "莫尔魏德投影",
                    ja: "モルワイデ図法",
                    es: "Proyección Mollweide",
                    ko: "몰바이데 도법",
                    ar: "إسقاط مولفايده",
                },
            },
            // WORLD ROBINSON
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "robinson",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-robinson",
                description: {
                    en: "Robinson projection",
                    fr: "Projection Robinson",
                    pt: "Projeção de Robinson",
                    de: "Robinson-Projektion",
                    zh: "罗宾逊投影",
                    ja: "ロビンソン図法",
                    es: "Proyección Robinson",
                    ko: "로빈슨 도법",
                    ar: "إسقاط روبنسون",
                },
            },
            // WORLD SINUSOIDAL
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "sinusoidal",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-sinusioidal",
                description: {
                    en: "Sinusoidal projection",
                    fr: "Projection sinusoïdale",
                    pt: "Projeção sinusoidal",
                    de: "Sinusoidal-Projektion",
                    zh: "正弦曲线投影",
                    ja: "サイノソイダル図法",
                    es: "Proyección sinusoidal",
                    ko: "사인 곡선 도법",
                    ar: "إسقاط جيبي",
                },
            },
            // WORLD VAN DER GRINTEN
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "vanDerGrinten",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-grinten",
                description: {
                    en: "Van Der Grinten projection",
                    fr: "Projection Van Der Grinten",
                    pt: "Projeção Van Der Grinten",
                    de: "Van-der-Grinten-Projektion",
                    zh: "范德格林滕投影",
                    ja: "ヴァン・デル・グリント図法",
                    es: "Proyección Van Der Grinten",
                    ko: "반 데어 그린텐 도법",
                    ar: "إسقاط فان دير غرينتن",
                },
            },
            // WORLD WINKEL TRIPEL
            {
                dataset: DATASET_WORLD.value,
                config: {
                    ...CONFIG_WORLD_BASIC.value,
                    projection: "winkelTripel",
                },
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-winkeltripel",
                description: {
                    en: "Winkel Tripel projection",
                    fr: "Projection Winkel Tripel",
                    pt: "Projeção Winkel Tripel",
                    de: "Winkel-Tripel-Projektion",
                    zh: "温克尔三重投影",
                    ja: "ウィンケル・トリペル図法",
                    es: "Proyección Winkel Tripel",
                    ko: "빈켈 트리펠 도법",
                    ar: "إسقاط وينكل تريبل",
                },
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-scale-linear",
                description: {
                    en: "Linear scale with an explicit domain",
                    fr: "Échelle linéaire avec domaine explicite",
                    pt: "Escala linear com domínio explícito",
                    de: "Lineare Skala mit explizitem Bereich",
                    zh: "具有显式范围的线性刻度",
                    ja: "範囲を指定した線形スケール",
                    es: "Escala lineal con dominio explícito",
                    ko: "명시적 범위의 선형 척도",
                    ar: "مقياس خطي بنطاق محدد",
                },
                dataset: WORLD_FEATURE_DATA,
                config: worldFeatureConfig("Linear scale", {
                    colorScale: {
                        type: "linear",
                        legend: {
                            show: true,
                            position: "bottom",
                            title: "Linear scale",
                            formatter: (value) =>
                                `${value.toLocaleString("en-US")} units`,
                            fontSize: 14,
                            gradient: { height: 16, borderRadius: 4 },
                        },
                        domain: [0, 1000],
                    },
                    territory: { colors: { min: "#2166ac", max: "#b2182b" } },
                }),
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-scale-log",
                description: {
                    en: "Logarithmic scale for large value ranges",
                    fr: "Échelle logarithmique pour de grandes amplitudes",
                    pt: "Escala logarítmica para grandes intervalos",
                    de: "Logarithmische Skala für große Wertebereiche",
                    zh: "适用于大数值范围的对数刻度",
                    ja: "広い値域の対数スケール",
                    es: "Escala logarítmica para grandes rangos",
                    ko: "넓은 값 범위의 로그 척도",
                    ar: "مقياس لوغاريتمي لنطاقات واسعة",
                },
                dataset: WORLD_FEATURE_DATA,
                config: worldFeatureConfig("Log scale", {
                    colorScale: {
                        type: "log",
                        legend: {
                            show: true,
                            position: "bottom",
                            title: "Log scale",
                            fontSize: 14,
                            gradient: { height: 16, borderRadius: 4 },
                        },
                        domain: [1, 1000],
                    },
                    territory: { colors: { min: "#2166ac", max: "#b2182b" } },
                }),
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-scale-quantile",
                description: {
                    en: "Quantile scale with five groups",
                    fr: "Échelle quantile à cinq groupes",
                    pt: "Escala de quantis com cinco grupos",
                    de: "Quantilskala mit fünf Gruppen",
                    zh: "分为五组的分位数刻度",
                    ja: "5グループの分位数スケール",
                    es: "Escala de cuantiles con cinco grupos",
                    ko: "5개 그룹의 분위수 척도",
                    ar: "مقياس كمي بخمس مجموعات",
                },
                dataset: WORLD_FEATURE_DATA,
                config: worldFeatureConfig("Quantile scale", {
                    colorScale: {
                        type: "quantile",
                        legend: {
                            show: true,
                            position: "bottom",
                            title: "Quantile scale",
                            fontSize: 14,
                            gradient: { height: 16, borderRadius: 4 },
                        },
                        quantileSteps: 5,
                        colors: [
                            "#eff3ff",
                            "#bdd7e7",
                            "#6baed6",
                            "#3182bd",
                            "#08519c",
                        ],
                    },
                    territory: { colors: { min: "#2166ac", max: "#b2182b" } },
                }),
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-scale-threshold",
                description: {
                    en: "Threshold scale with custom colors",
                    fr: "Échelle à seuils et couleurs personnalisées",
                    pt: "Escala de limites com cores personalizadas",
                    de: "Schwellenwertskala mit eigenen Farben",
                    zh: "自定义颜色的阈值刻度",
                    ja: "カスタムカラーのしきい値スケール",
                    es: "Escala de umbrales con colores personalizados",
                    ko: "사용자 지정 색상의 임계값 척도",
                    ar: "مقياس عتبات بألوان مخصصة",
                },
                dataset: WORLD_FEATURE_DATA,
                config: worldFeatureConfig("Threshold scale", {
                    colorScale: {
                        type: "threshold",
                        legend: {
                            show: true,
                            position: "bottom",
                            title: "Threshold scale",
                            fontSize: 14,
                            gradient: { height: 16, borderRadius: 4 },
                        },
                        thresholds: [10, 50, 100, 500],
                        colors: [
                            "#ffffcc",
                            "#a1dab4",
                            "#41b6c4",
                            "#2c7fb8",
                            "#253494",
                        ],
                    },
                    territory: { colors: { min: "#2166ac", max: "#b2182b" } },
                }),
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-scale-diverging",
                description: {
                    en: "Diverging scale centered on zero",
                    fr: "Échelle divergente centrée sur zéro",
                    pt: "Escala divergente centrada em zero",
                    de: "Divergierende Skala um null",
                    zh: "以零为中心的发散刻度",
                    ja: "ゼロ中心の発散スケール",
                    es: "Escala divergente centrada en cero",
                    ko: "0을 중심으로 한 발산 척도",
                    ar: "مقياس متباعد حول الصفر",
                },
                dataset: {
                    USA: { value: -90 },
                    CAN: { value: -50 },
                    BRA: { value: -20 },
                    FRA: { value: 0 },
                    DEU: { value: 20 },
                    IND: { value: 50 },
                    CHN: { value: 95 },
                    AUS: { value: 75 },
                },
                config: worldFeatureConfig("Diverging scale", {
                    colorScale: {
                        type: "diverging",
                        legend: {
                            show: true,
                            position: "bottom",
                            title: "Diverging scale",
                            fontSize: 14,
                            gradient: { height: 16, borderRadius: 4 },
                        },
                        domain: [-100, 100],
                        center: 0,
                        middleColor: "#FFFFFF",
                    },
                    territory: { colors: { min: "#2166ac", max: "#b2182b" } },
                }),
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-zoom-region",
                description: {
                    en: "Start focused on Europe, then explore",
                    fr: "Commencer sur l’Europe, puis explorer",
                    pt: "Começar na Europa e explorar",
                    de: "Mit Europa starten und erkunden",
                    zh: "从欧洲开始探索",
                    ja: "ヨーロッパから探索",
                    es: "Empezar en Europa y explorar",
                    ko: "유럽에서 탐색 시작",
                    ar: "ابدأ بأوروبا ثم استكشف",
                },
                dataset: WORLD_FEATURE_DATA,
                config: worldFeatureConfig(
                    "Explore Europe",
                    {
                        zoom: {
                            show: true,
                            minZoom: 1,
                            maxZoom: 12,
                            region: "europe",
                        },
                    },
                    { projection: "mercator" },
                ),
                worldDemo: {
                    events: true,
                    actions: [
                        {
                            label: "Focus France",
                            method: "focusCountry",
                            args: ["FRA"],
                        },
                        { label: "Zoom in", method: "zoomIn" },
                        { label: "Zoom out", method: "zoomOut" },
                        { label: "Reset zoom", method: "resetZoom" },
                        { label: "Reset view", method: "resetView" },
                        { label: "Toggle zoom lock", method: "toggleZoom" },
                    ],
                },
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-zoom-countries",
                description: {
                    en: "Fit a group of countries",
                    fr: "Cadrer un groupe de pays",
                    pt: "Enquadrar um grupo de países",
                    de: "Eine Ländergruppe einpassen",
                    zh: "适应一组国家",
                    ja: "複数の国に合わせる",
                    es: "Encuadrar un grupo de países",
                    ko: "국가 그룹에 맞추기",
                    ar: "ملاءمة مجموعة دول",
                },
                dataset: WORLD_FEATURE_DATA,
                config: worldFeatureConfig(
                    "Compare neighboring countries",
                    {
                        zoom: {
                            show: true,
                            minZoom: 1,
                            maxZoom: 15,
                            countries: ["FRA", "DEU", "ESP", "ITA"],
                        },
                    },
                    { projection: "mercator" },
                ),
                worldDemo: {
                    events: true,
                    actions: [
                        {
                            label: "Fit North America",
                            method: "fitCountries",
                            args: [["USA", "CAN", "MEX"]],
                        },
                        {
                            label: "Fit Europe",
                            method: "fitCountries",
                            args: [["FRA", "DEU", "ESP", "ITA"]],
                        },
                        { label: "Reset view", method: "resetView" },
                    ],
                },
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-selection-single",
                description: {
                    en: "Select one country",
                    fr: "Sélectionner un pays",
                    pt: "Selecionar um país",
                    de: "Ein Land auswählen",
                    zh: "选择一个国家",
                    ja: "国を1つ選択",
                    es: "Seleccionar un país",
                    ko: "국가 하나 선택",
                    ar: "تحديد دولة واحدة",
                },
                dataset: WORLD_FEATURE_DATA,
                config: worldFeatureConfig(
                    "Click countries to select",
                    {},
                    {
                        selection: {
                            enabled: true,
                            multiple: false,
                            color: "#f59e0b",
                        },
                    },
                ),
                selectedCountries: ["FRA"],
                worldDemo: {
                    selection: true,
                    events: true,
                    actions: [
                        { label: "Clear selection", method: "clearSelection" },
                    ],
                },
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-selection-multiple",
                description: {
                    en: "Select multiple countries",
                    fr: "Sélectionner plusieurs pays",
                    pt: "Selecionar vários países",
                    de: "Mehrere Länder auswählen",
                    zh: "选择多个国家",
                    ja: "複数の国を選択",
                    es: "Seleccionar varios países",
                    ko: "여러 국가 선택",
                    ar: "تحديد عدة دول",
                },
                dataset: WORLD_FEATURE_DATA,
                config: worldFeatureConfig(
                    "Click countries to select",
                    {},
                    {
                        selection: {
                            enabled: true,
                            multiple: true,
                            color: "#f59e0b",
                        },
                    },
                ),
                selectedCountries: ["FRA", "DEU"],
                worldDemo: {
                    selection: true,
                    events: true,
                    actions: [
                        { label: "Clear selection", method: "clearSelection" },
                    ],
                },
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-point-markers",
                description: {
                    en: "Point markers and country or point tooltips",
                    fr: "Marqueurs et infobulles des pays ou points",
                    pt: "Marcadores e dicas de países ou pontos",
                    de: "Punktmarkierungen und Länder- oder Punkt-Tooltips",
                    zh: "点标记及国家或点提示",
                    ja: "ポイントマーカーと国・ポイントのツールチップ",
                    es: "Marcadores y tooltips de países o puntos",
                    ko: "포인트 마커와 국가 또는 포인트 툴팁",
                    ar: "علامات ونصائح للدول أو النقاط",
                },
                dataset: WORLD_FEATURE_DATA,
                config: worldFeatureConfig(
                    "Distribution hubs",
                    {
                        points: {
                            show: true,
                            radius: 5,
                            maxRadius: 22,
                            color: "#f59e0b",
                            stroke: "#FFFFFF",
                            strokeWidth: 2,
                            opacity: 0.85,
                        },
                        zoom: { show: true, minZoom: 1, maxZoom: 20 },
                    },
                    { projection: "equirectangular" },
                ),
                points: [
                    {
                        id: "paris",
                        name: "Paris",
                        coordinates: [2.3522, 48.8566],
                        value: 100,
                        color: "#e15759",
                    },
                    {
                        id: "tokyo",
                        name: "Tokyo",
                        coordinates: [139.6917, 35.6895],
                        value: 250,
                    },
                    {
                        id: "nyc",
                        name: "New York",
                        coordinates: [-74.006, 40.7128],
                        value: 180,
                    },
                    {
                        id: "sydney",
                        name: "Sydney",
                        coordinates: [151.2093, -33.8688],
                        radius: 10,
                        color: "#42d392",
                    },
                ],
                worldDemo: { events: true, tooltip: true },
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-country-names",
                description: {
                    en: "Normalize country codes and customize names",
                    fr: "Normaliser les codes et personnaliser les noms",
                    pt: "Normalizar códigos e personalizar nomes",
                    de: "Ländercodes normalisieren und Namen anpassen",
                    zh: "规范国家代码并自定义名称",
                    ja: "国コードの正規化と名前の変更",
                    es: "Normalizar códigos y personalizar nombres",
                    ko: "국가 코드 정규화 및 이름 변경",
                    ar: "توحيد الرموز وتخصيص الأسماء",
                },
                dataset: {
                    fr: { value: 80 },
                    de: { value: 60 },
                    es: { value: 40 },
                    jp: { value: 25 },
                    usa: { value: 100 },
                },
                config: worldFeatureConfig(
                    "Localized country names",
                    {},
                    {
                        normalizeCountryCodes: true,
                        countryNames: {
                            FRA: "France",
                            DEU: "Deutschland",
                            ESP: "España",
                            JPN: "日本",
                        },
                        countryNameFormatter: ({ code, name }) =>
                            `${name} (${code})`,
                    },
                ),
            },
            {
                component: "VueUiWorld",
                icon: "world",
                link: "vue-ui-world",
                id: "world-missing-values",
                description: {
                    en: "Distinguish zero, missing and invalid values",
                    fr: "Distinguer zéro, valeurs manquantes et invalides",
                    pt: "Distinguir zero, valores ausentes e inválidos",
                    de: "Null, fehlende und ungültige Werte unterscheiden",
                    zh: "区分零值、缺失值和无效值",
                    ja: "ゼロ・欠損値・無効な値の区別",
                    es: "Distinguir cero, valores ausentes e inválidos",
                    ko: "0, 누락 및 잘못된 값 구분",
                    ar: "تمييز الصفر والقيم المفقودة وغير الصالحة",
                },
                dataset: {
                    USA: { value: 100 },
                    FRA: { value: 0 },
                    DEU: { value: null },
                    ESP: {},
                    ITA: { value: Number.NaN },
                    JPN: { value: 60 },
                },
                config: worldFeatureConfig("Zero, missing and invalid data", {
                    territory: {
                        emptyColor: "#9ca3af",
                        invalidColor: "#d946ef",
                        colors: { min: "#dbeafe", max: "#1d4ed8" },
                    },
                }),
                worldDemo: { tooltip: true },
            },
            // XY BASIC LINE
            {
                dataset: DATASET_XY_SINUSOID2.value,
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "basic-line",
                link: "vue-ui-xy",
                description: {
                    en: "Basic line chart",
                    fr: "Graphique linéaire de base",
                    pt: "Gráfico de linha básico",
                    de: "Grundlegendes Liniendiagramm",
                    zh: "基本折线图",
                    ja: "基本的な折れ線グラフ",
                    es: "Gráfico de línea básico",
                    ko: "기본 선형 차트",
                    ar: "مخطط خطي أساسي",
                },
            },
            // XY LINE SMOOTH
            {
                dataset: DATASET_XY_SINUSOID2_SMOOTH.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        zoom: {
                            ...BASE_XY_CONFIG.value.chart.zoom,
                            minimap: {
                                ...BASE_XY_CONFIG.value.chart.zoom.minimap,
                                smooth: true,
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "basic-smooth-line",
                link: "vue-ui-xy",
                description: {
                    en: "Basic smooth line chart",
                    fr: "Graphique linéaire lisse de base",
                    pt: "Gráfico de linha suave básico",
                    de: "Grundlegendes glattes Liniendiagramm",
                    zh: "基本平滑折线图",
                    ja: "基本的な滑らかな折れ線グラフ",
                    es: "Gráfico de línea suave básico",
                    ko: "기본 부드러운 선형 차트",
                    ar: "مخطط خطي ناعم أساسي",
                },
            },
            // XY BASIC LINE WITH STEPS
            {
                dataset: DATASET_XY_SINUSOID2.value.map((d) => {
                    return {
                        ...d,
                        useStepper: true,
                    };
                }),
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "basic-line-staircase",
                link: "vue-ui-xy",
                description: {
                    en: "Basic staircase line chart",
                    fr: "Graphique en ligne en escalier de base",
                    pt: "Gráfico de linha em escada básico",
                    de: "Einfaches Treppenliniendiagramm",
                    zh: "基础阶梯折线图",
                    ja: "基本的な階段状折れ線グラフ",
                    es: "Gráfico de líneas escalonado básico",
                    ko: "기본 계단형 선 그래프",
                    ar: "مخطط خطي متدرج أساسي",
                },
            },
            // XY BASIC BAR
            {
                dataset: DATASET_XY_BASIC_BAR.value,
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "basic-bar",
                link: "vue-ui-xy",
                description: {
                    en: "Basic histogram",
                    fr: "Histogramme de base",
                    pt: "Histograma básico",
                    de: "Grundlegendes Histogramm",
                    zh: "基本直方图",
                    ja: "基本的なヒストグラム",
                    es: "Histograma básico",
                    ko: "기본 히스토그램",
                    ar: "مخطط مدرج تكراري أساسي",
                },
            },
            // XY COMBINED
            {
                dataset: DATASET_XY_BASIC_COMBINED.value,
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "basic-combined",
                link: "vue-ui-xy",
                description: {
                    en: "Combined",
                    fr: "Combiné",
                    pt: "Combinado",
                    de: "Kombiniert",
                    zh: "组合图",
                    ja: "組み合わせ",
                    es: "Combinado",
                    ko: "결합된",
                    ar: "مركب",
                },
            },
            // XY WITH NULL VALUES LINKED
            {
                dataset: DATASET_XY_WITH_NULL.value,
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "null-linked",
                link: "vue-ui-xy",
                description: {
                    en: "With incomplete data (null values) linked",
                    fr: "Avec des données incomplètes (valeurs nulles) liées",
                    pt: "Com dados incompletos (valores nulos) vinculados",
                    de: "Mit unvollständigen Daten (Nullwerte) verknüpft",
                    zh: "已链接不完整的数据（空值）",
                    ja: "不完全なデータ（null 値）がリンクされています",
                    es: "Con datos incompletos (valores nulos) vinculados",
                    ko: "불완전한 데이터(널 값)이 연결됨",
                    ar: "مع بيانات غير مكتملة (قيم فارغة) مرتبطة",
                },
            },
            // XY WITH NULL VALUES CUT
            {
                dataset: DATASET_XY_WITH_NULL.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    line: {
                        ...BASE_XY_CONFIG.value.line,
                        cutNullValues: true,
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "null-cut",
                link: "vue-ui-xy",
                description: {
                    en: "With incomplete data (null values) cut",
                    fr: "Avec des données incomplètes (valeurs nulles) coupées",
                    pt: "Com dados incompletos (valores nulos) cortados",
                    de: "Mit ausgeschnittenen unvollständigen Daten (Nullwerte)",
                    zh: "已剪切不完整的数据（空值）",
                    ja: "不完全なデータ（null 値）が切り捨てられています",
                    es: "Con datos incompletos (valores nulos) cortados",
                    ko: "불완전한 데이터(널 값)이 잘라짐",
                    ar: "مع قطع البيانات غير المكتملة (القيم الفارغة)",
                },
            },
            // XY WITH NULL VALUES DASHED
            {
                dataset: DATASET_XY_WITH_NULL.value,
                config: mergeConfigs({
                    defaultConfig: BASE_XY_CONFIG.value,
                    userConfig: {
                        line: {
                            nullDashes: {
                                show: true,
                            },
                        },
                    },
                }),
                component: "VueUiXy",
                icon: "chartLine",
                id: "null-dashed",
                link: "vue-ui-xy",
                description: {
                    en: "With incomplete data (null values) dashed",
                    fr: "Avec des données incomplètes (valeurs nulles) en pointillés",
                    pt: "Com dados incompletos (valores nulos) tracejados",
                    de: "Bei unvollständigen Daten (Nullwerten) gestrichelt",
                    zh: "数据不完整（空值）时使用虚线",
                    ja: "不完全なデータ（null値）の場合は破線",
                    es: "Con datos incompletos (valores nulos) en línea discontinua",
                    ko: "불완전한 데이터(null 값)는 점선으로 표시",
                    ar: "تُعرض البيانات غير المكتملة (القيم الفارغة) بخط متقطع",
                },
            },
            // XY SIGNALING ESTIMATIONS
            {
                dataset: DATASET_XY_ESTIMATES.value,
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-estimations",
                link: "vue-ui-xy",
                description: {
                    en: "Straight line with estimations signaled as dashed segments",
                    fr: "Ligne droite avec estimations indiquées par des segments en pointillés",
                    pt: "Linha reta com estimativas indicadas como segmentos tracejados",
                    de: "Gerade Linie mit Schätzungen, die als gestrichelte Segmente dargestellt sind",
                    zh: "带有虚线段表示预测值的直线",
                    ja: "推定値を破線で示した直線",
                    es: "Línea recta con estimaciones indicadas como segmentos discontinuos",
                    ko: "추정값이 점선 구간으로 표시된 직선",
                    ar: "خط مستقيم مع التقديرات المشار إليها بمقاطع متقطعة",
                },
            },
            // XY SIGNALING ESTIMATIONS SMOOTH
            {
                dataset: DATASET_XY_ESTIMATES_SMOOTH.value,
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-estimations-smooth",
                link: "vue-ui-xy",
                description: {
                    en: "Spline with estimations signaled as dashed segments",
                    fr: "Courbe lissée avec estimations signalées par des segments en pointillés",
                    pt: "Curva suavizada com estimativas sinalizadas por segmentos tracejados",
                    de: "Geglättete Kurve mit Schätzungen, die als gestrichelte Segmente dargestellt sind",
                    zh: "平滑曲线图，预测部分以虚线段表示",
                    ja: "推定値が破線で示されたスプライン曲線",
                    es: "Curva suavizada con estimaciones señaladas como segmentos discontinuos",
                    ko: "추정값이 점선 구간으로 표시된 스플라인 곡선",
                    ar: "منحنى ناعم مع تقديرات مميزة بمقاطع متقطعة",
                },
            },
            // XY STRAIGHT WITH PATH GRADIENT
            {
                dataset: [
                    {
                        name: "Serie 1",
                        type: "line",
                        series: [
                            5, 8, 3, 5, 2, 3, 1, 2, 0, 1, 0, 1, 0, 2, 1, 3, 2,
                            5, 3, 8, 5,
                        ],
                        temperatureColors: [
                            "#ff3700",
                            "#ff8c00",
                            "#42d392",
                            "#5f8aee",
                        ],
                        color: isDarkMode.value ? "#CCCCCC" : "#6A6A6A",
                    },
                ],
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-straight-path-gradient",
                link: "vue-ui-xy",
                description: {
                    en: "Straight segments, with temperature colors",
                    fr: "Segments droits, avec couleurs de température",
                    pt: "Segmentos retos, com cores de temperatura",
                    de: "Gerade Segmente mit Temperaturfarben",
                    zh: "直线段，带有温度颜色",
                    ja: "直線セグメント（温度カラー付き）",
                    es: "Segmentos rectos, con colores de temperatura",
                    ko: "직선 세그먼트, 온도 색상 적용",
                    ar: "مقاطع مستقيمة مع ألوان الحرارة",
                },
            },
            // XY SMOOTH WITH PATH GRADIENT
            {
                dataset: [
                    {
                        name: "Serie 1",
                        type: "line",
                        smooth: true,
                        series: [
                            5, 8, 3, 5, 2, 3, 1, 2, 0, 1, 0, 1, 0, 2, 1, 3, 2,
                            5, 3, 8, 5,
                        ],
                        temperatureColors: [
                            "#ff3700",
                            "#ff8c00",
                            "#42d392",
                            "#5f8aee",
                        ],
                        color: isDarkMode.value ? "#CCCCCC" : "#6A6A6A",
                    },
                ],
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-spline-path-gradient",
                link: "vue-ui-xy",
                description: {
                    en: "Spline, with temperature colors",
                    fr: "Courbe lissée, avec couleurs de température",
                    pt: "Curva suavizada, com cores de temperatura",
                    de: "Spline-Kurve mit Temperaturfarben",
                    zh: "平滑曲线，带有温度颜色",
                    ja: "スプライン曲線（温度カラー付き）",
                    es: "Curva suavizada, con colores de temperatura",
                    ko: "스플라인 곡선, 온도 색상 적용",
                    ar: "منحنى سلس مع ألوان الحرارة",
                },
            },
            // XY MULTIBAR
            {
                dataset: DATASET_XY_BASIC_MULTIBAR.value,
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "basic-multibar",
                link: "vue-ui-xy",
                description: {
                    en: "Multiple bar series",
                    fr: "Séries de barres multiples",
                    pt: "Séries de barras múltiplas",
                    de: "Mehrere Balkenreihen",
                    zh: "多条柱状系列",
                    ja: "複数の棒グラフシリーズ",
                    es: "Series de barras múltiples",
                    ko: "다중 막대 시리즈",
                    ar: "سلاسل شريطية متعددة",
                },
            },
            // XY FIXED SCALE
            {
                dataset: DATASET_XY_LINE_FIXED.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        highlightArea: {
                            show: false,
                        },
                        zoom: {
                            ...BASE_XY_CONFIG.value.chart.zoom,
                            minimap: {
                                ...BASE_XY_CONFIG.value.chart.zoom.minimap,
                                smooth: true,
                            },
                        },
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            position: "start",
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: -100,
                                    scaleMax: 100,
                                },
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "basic-fixed-scale",
                link: "vue-ui-xy",
                description: {
                    en: "Fixed scale, starting point",
                    fr: "Échelle fixe, point de départ",
                    pt: "Escala fixa, ponto de partida",
                    de: "Feste Skala, Ausgangspunkt",
                    zh: "固定比例，起点",
                    ja: "固定スケール、始点",
                    es: "Escala fija, punto de partida",
                    ko: "고정 스케일, 시작점",
                    ar: "مقياس ثابت، نقطة البداية",
                },
            },
            // XY ANNOTATIONS
            {
                dataset: DATASET_XY_BASIC_LINE.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: -100,
                                    scaleMax: 100,
                                },
                            },
                        },
                        annotations: [
                            {
                                show: true,
                                yAxis: {
                                    yTop: 40,
                                    label: {
                                        text: "Good",
                                        fontSize: 18,
                                        offsetX: 2,
                                        offsetY: -4,
                                        backgroundColor: "#42d39290",
                                        color: isDarkMode.value
                                            ? "#CCCCCC"
                                            : "#1A1A1A",
                                        padding: { top: 8 },
                                        border: {
                                            stroke: "#42d392",
                                        },
                                    },
                                    line: {
                                        stroke: "#42d392",
                                        strokeWidth: 2,
                                        strokeDasharray: 5,
                                    },
                                },
                            },
                            {
                                show: true,
                                yAxis: {
                                    yTop: -40,
                                    label: {
                                        text: "Bad",
                                        fontSize: 18,
                                        offsetX: -2,
                                        offsetY: -4,
                                        position: "end",
                                        textAnchor: "end",
                                        backgroundColor: "#ff660090",
                                        color: isDarkMode.value
                                            ? "#CCCCCC"
                                            : "#1A1A1A",
                                        padding: { top: 8 },
                                        border: {
                                            stroke: "#ff6600",
                                        },
                                    },
                                    line: {
                                        stroke: "#ff6600",
                                        strokeWidth: 2,
                                        strokeDasharray: 5,
                                    },
                                },
                            },
                            {
                                show: true,
                                yAxis: {
                                    yTop: 10,
                                    yBottom: -10,
                                    label: {
                                        text: "Neutral",
                                        fontSize: 18,
                                        offsetX: 2,
                                        offsetY: -4,
                                        backgroundColor: "#CCCCCC50",
                                        color: isDarkMode.value
                                            ? "#CCCCCC"
                                            : "#1A1A1A",
                                        padding: { top: 8 },
                                        border: {
                                            stroke: "#CCCCCC",
                                        },
                                    },
                                    line: {
                                        stroke: "#CCCCCC",
                                        strokeWidth: 2,
                                        strokeDasharray: 5,
                                    },
                                    area: {
                                        opacity: isDarkMode.value ? 10 : 30,
                                    },
                                },
                            },
                        ],
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "line-annotations",
                link: "vue-ui-xy",
                description: {
                    en: "With annotations on the Y axis",
                    fr: "Avec des annotations sur l’axe Y",
                    pt: "Com anotações no eixo Y",
                    de: "Mit Anmerkungen auf der Y-Achse",
                    zh: "带有 Y 轴注释",
                    ja: "Y軸に注釈付き",
                    es: "Con anotaciones en el eje Y",
                    ko: "Y축에 주석 포함",
                    ar: "مع تعليقات توضيحية على المحور الصادي",
                },
            },
            // XY HIGHLIGHT AREAS
            {
                dataset: DATASET_XY_CHANGE.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        highlightArea: [
                            {
                                show: true,
                                from: 0,
                                to: 10,
                                color: "#ff6600",
                                opacity: 10,
                                caption: {
                                    text: "Before the change",
                                    color: colors.value.textColor,
                                    fontSize: 16,
                                    offsetY: 24,
                                    width: "auto",
                                    textAlign: "center",
                                    padding: 3,
                                },
                            },
                            {
                                show: true,
                                from: 11,
                                to: 20,
                                color: "#42d392",
                                opacity: 10,
                                caption: {
                                    text: "After the change",
                                    color: colors.value.textColor,
                                    fontSize: 16,
                                    offsetY: 24,
                                    width: "auto",
                                    textAlign: "center",
                                    padding: 3,
                                },
                            },
                        ],
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-highlight-areas",
                link: "vue-ui-xy",
                description: {
                    en: "Multiple highlight areas",
                    fr: "Plusieurs zones en surbrillance",
                    pt: "Múltiplas áreas de destaque",
                    de: "Mehrere Hervorhebungsbereiche",
                    zh: "多个高亮区域",
                    ja: "複数のハイライト領域",
                    es: "Múltiples áreas destacadas",
                    ko: "여러 강조 영역",
                    ar: "مناطق تمييز متعددة",
                },
            },
            // XY STACKED
            {
                dataset: DATASET_XY_BASIC_COMBINED_STACK.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            showHorizontalLines: true,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    useIndividualScale: true,
                                    stacked: true,
                                    gap: 24,
                                },
                            },
                        },
                    },
                    line: {
                        ...BASE_XY_CONFIG.value.line,
                        radius: 2,
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-stacked",
                link: "vue-ui-xy",
                description: {
                    en: "Stacked series",
                    fr: "Séries empilées",
                    pt: "Séries empilhadas",
                    de: "Gestapelte Serien",
                    zh: "堆叠系列",
                    ja: "積み重ねられたシリーズ",
                    es: "Series apiladas",
                    ko: "스택 시리즈",
                    ar: "سلاسل مكدسة",
                },
            },
            // XY LINE WITH COMMENT
            {
                dataset: DATASET_XY_COMMENTS.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        comments: {
                            showInTooltip: true,
                            width: 100,
                            offsetY: -120,
                        },
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: 0,
                                    scaleMax: 200,
                                },
                            },
                        },
                    },
                },
                tags: ["#plot-comment"],
                slot: `<template #plot-comment="{ plot }">
                <div 
                    v-if="plot.value === 140" 
                    class="text-black dark:text-[#CCCCCC] w-full flex flex-col place-items-center text-xl bg-[#FFFFFF] dark:bg-[#4A4A4A] py-2 rounded shadow-md border border-app-green"
                >
                    <VueUiIcon name="smiley" stroke="#42d392" :size="30"/>
                    {{ plot.comment }}
                </div>
                <div 
                    v-else-if="plot.value === 12" 
                    class="text-black dark:text-[#CCCCCC] w-full flex flex-col place-items-center text-xl bg-[#FFFFFF] dark:bg-[#4A4A4A] py-2 rounded shadow-md border border-app-orange"
                >
                    <VueUiIcon name="moodFlat" stroke="#FF6600" :size="30"/>
                    {{ plot.comment }}
                </div>
            </template>`,
                component: "VueUiXy",
                icon: "chartLine",
                id: "line-comment",
                link: "vue-ui-xy",
                description: {
                    en: "With an individual datapoint comment",
                    fr: "Avec un commentaire sur un point de données individuel",
                    pt: "Com um comentário de ponto de dados individual",
                    de: "Mit einem Kommentar zu einem einzelnen Datenpunkt",
                    zh: "带有单个数据点评论",
                    ja: "個別データポイントのコメント付き",
                    es: "Con un comentario de punto de datos individual",
                    ko: "개별 데이터 포인트에 대한 주석 포함",
                    ar: "مع تعليق على نقطة بيانات فردية",
                },
            },

            // XY LINE WITH TREND COMMENT
            {
                dataset: DATASET_XY_COMMENTS_TRENDS.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        comments: {
                            showInTooltip: false,
                            width: 100,
                            offsetY: -80,
                        },
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: 0,
                                    scaleMax: 100,
                                },
                            },
                        },
                    },
                },
                tags: ["#plot-comment"],
                component: "VueUiXy",
                icon: "chartLine",
                id: "line-comment-trend",
                link: "vue-ui-xy",
                slot: `<template #plot-comment="{ plot }">
                <div 
                    v-if="['up', 'eq', 'down'].includes(plot.comment.trend)" 
                    class="text-black dark:text-[#CCCCCC] w-full flex flex-col place-items-center text-xl py-2 -mt-5"
                >
                    <div class="text-sm mb-1">
                        <span class="text-app-green" v-if="plot.comment.trend === 'up'">
                            {{ plot.comment.evolution.toFixed(1) + '%' }}
                        </span>
                        <span class="text-[#FF6600]" v-if="plot.comment.trend === 'down'">
                            {{ plot.comment.evolution.toFixed(1) + '%' }}
                        </span>
                        <span class="text-[#6A6A6A]" v-if="plot.comment.trend === 'eq'">
                            {{ plot.comment.evolution.toFixed(1) + '%' }}
                        </span>
                    </div>

                    <!-- Tabler icons -->
                    <CircleArrowUpRightFilledIcon 
                        v-if="plot.comment.trend === 'up'" 
                        color="#42d392" 
                        style="transform: scale(1.2,1.2)"
                    />
                    <CircleArrowRightFilledIcon 
                        v-if="plot.comment.trend === 'eq'" 
                        color="#6A6A6A" 
                        style="transform: scale(1.2,1.2)"
                    />
                    <CircleArrowDownRightFilledIcon 
                        v-if="plot.comment.trend === 'down'" 
                        color="#FF6600" 
                        style="transform: scale(1.2,1.2)"
                    />
                </div>    
            </template>`,
                description: {
                    en: "With an individual datapoint comment as a trend arrow",
                    fr: "Avec un commentaire de point de données individuel sous forme de flèche de tendance",
                    pt: "Com um comentário de ponto de dados individual como uma seta de tendência",
                    de: "Mit einem einzelnen Datenpunktkommentar als Trendpfeil",
                    zh: "带有单个数据点评论的趋势箭头",
                    ja: "個々のデータポイントに対するトレンド矢印としてのコメント付き",
                    es: "Con un comentario individual de punto de datos como una flecha de tendencia",
                    ko: "개별 데이터 포인트 주석을 추세 화살표로 표시",
                    ar: "مع تعليق على نقطة بيانات فردية كسهم للاتجاه",
                },
            },

            // XY INDIVIDUAL SCALE
            {
                dataset: DATASET_XY_DUAL.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    table: {
                        ...BASE_XY_CONFIG.value.table,
                        showSum: false,
                    },
                    bar: {
                        ...BASE_XY_CONFIG.value.bar,
                        labels: {
                            ...BASE_XY_CONFIG.value.bar.labels,
                            color: "#6A6A6A",
                        },
                    },
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,

                                yAxis: {
                                    useIndividualScale: true,
                                    labelWidth: 64,
                                },
                                xAxisLabels: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .xAxisLabels,
                                    rotation: 0,
                                },
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-dual",
                link: "vue-ui-xy",
                description: {
                    en: "Multiple series with individual scales",
                    fr: "Séries multiples avec des échelles individuelles",
                    pt: "Múltiplas séries com escalas individuais",
                    de: "Mehrere Serien mit individuellen Skalen",
                    zh: "具有单独刻度的多系列",
                    ja: "個別のスケールを持つ複数のシリーズ",
                    es: "Múltiples series con escalas individuales",
                    ko: "개별 스케일이 있는 여러 시리즈",
                    ar: "سلاسل متعددة بمقاييس فردية",
                },
            },
            // XY CUSTOM BACKGROUND
            {
                dataset: DATASET_XY_BACKGROUND.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        highlightArea: {
                            show: false,
                        },
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            position: "start",
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: 0,
                                    scaleMax: 100,
                                },
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-background",
                link: "vue-ui-xy",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // XY CUSTOM BACKGROUND PATTERN
            {
                dataset: DATASET_XY_BACKGROUND.value.map((ds) => {
                    return {
                        ...ds,
                        color: undefined,
                    };
                }),
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        highlightArea: {
                            show: false,
                        },
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            position: "start",
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: 0,
                                    scaleMax: 100,
                                },
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-background-pattern",
                link: "vue-ui-xy",
                chartBackgroundPattern: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background pattern",
                    fr: "Avec un motif d'arrière-plan personnalisé",
                    pt: "Com um padrão de fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrundmuster",
                    zh: "带有自定义背景图案",
                    ja: "カスタム背景パターン付き",
                    es: "Con un patrón de fondo personalizado",
                    ko: "사용자 정의 배경 패턴과 함께",
                    ar: "مع نمط خلفية مخصص",
                },
            },
            // XY PATTERN
            {
                dataset: DATASET_XY_BACKGROUND.value.map((ds) => {
                    return {
                        ...ds,
                        color: undefined,
                    };
                }),
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        highlightArea: {
                            show: false,
                        },
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            position: "start",
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: 0,
                                    scaleMax: 100,
                                },
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-pattern",
                link: "vue-ui-xy",
                tags: ["#pattern"],
                pattern: true,
                slot: `<template #pattern="{ seriesIndex, patternId }">
                <!-- Will be applied on all datasets -->
                <!-- Condition specific patterns to the seriesIndex if necessary -->
                <VueUiPattern
                    name="grid"
                    :id="patternId"
                    stroke="#1f77b460"
                    :scale="1"
                />    
            </template>`,
                description: {
                    en: "Using a custom pattern",
                    fr: "Utilisation d'un motif personnalisé",
                    pt: "Usando um padrão personalizado",
                    de: "Verwendung eines benutzerdefinierten Musters",
                    zh: "使用自定义图案",
                    ja: "カスタムパターンの使用",
                    es: "Usando un patrón personalizado",
                    ko: "맞춤형 패턴 사용",
                    ar: "استخدام نمط مخصص",
                },
            },
            // XY STYLED MARKERS
            {
                dataset: DATASET_XY_SINUSOID.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    line: {
                        ...BASE_XY_CONFIG.value.line,
                        radius: 6,
                        useGradient: false,
                        strokeWidth: 2,
                        dot: {
                            useSerieColor: false,
                            fill: "#fdd663",
                            strokeWidth: 2,
                        },
                    },
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            position: "start",
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: -100,
                                    scaleMax: 100,
                                },
                                xAxisLabels: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .xAxisLabels,
                                    rotation: 0,
                                },
                            },
                        },
                        zoom: {
                            ...BASE_XY_CONFIG.value.chart.zoom,
                            minimap: {
                                ...BASE_XY_CONFIG.value.chart.zoom.minimap,
                                smooth: true,
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "line-styled-markers",
                link: "vue-ui-xy",
                description: {
                    en: "Styled plot markers",
                    fr: "Marqueurs de tracé stylisés",
                    pt: "Marcadores de plotagem estilizados",
                    de: "Gestylte Plot-Markierungen",
                    zh: "样式化的绘图标记",
                    ja: "スタイル付きプロットマーカー",
                    es: "Marcadores de trazado estilizados",
                    ko: "스타일이 적용된 플롯 마커",
                    ar: "علامات المؤامرة ذات نمط",
                },
            },
            // XY GRID
            {
                dataset: DATASET_XY_SINUSOID.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    line: {
                        ...BASE_XY_CONFIG.value.line,
                        radius: 6,
                        useGradient: false,
                        strokeWidth: 2,
                    },
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            position: "start",
                            showVerticalLines: true,
                            showHorizontalLines: true,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: -100,
                                    scaleMax: 100,
                                },
                                xAxisLabels: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .xAxisLabels,
                                    rotation: 0,
                                },
                            },
                        },
                        zoom: {
                            ...BASE_XY_CONFIG.value.chart.zoom,
                            minimap: {
                                ...BASE_XY_CONFIG.value.chart.zoom.minimap,
                                smooth: true,
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "line-grid",
                link: "vue-ui-xy",
                description: {
                    en: "With visible grid",
                    fr: "Avec grille visible",
                    pt: "Com grade visível",
                    de: "Mit sichtbarem Raster",
                    zh: "带可见网格",
                    ja: "可視グリッド付き",
                    es: "Con cuadrícula visible",
                    ko: "보이는 그리드 포함",
                    ar: "مع شبكة مرئية",
                },
            },
            // XY SHAPES
            {
                dataset: DATASET_XY_SHAPES.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    line: {
                        ...BASE_XY_CONFIG.value.line,
                        radius: 8,
                        useGradient: false,
                        strokeWidth: 2,
                        labels: {
                            ...BASE_XY_CONFIG.value.line.labels,
                            offsetY: -20,
                        },
                        dot: {
                            useSerieColor: false,
                            fill: "#FFFFFF",
                            strokeWidth: 2,
                        },
                    },
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: 0,
                                    scaleMax: 120,
                                },
                                xAxisLabels: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .xAxisLabels,
                                    rotation: 0,
                                },
                            },
                        },
                        zoom: {
                            ...BASE_XY_CONFIG.value.chart.zoom,
                            minimap: {
                                ...BASE_XY_CONFIG.value.chart.zoom.minimap,
                                smooth: true,
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "line-shapes",
                link: "vue-ui-xy",
                description: {
                    en: "Datapoint markers with geometric shapes",
                    fr: "Marqueurs de points de données avec des formes géométriques",
                    pt: "Marcadores de pontos de dados com formas geométricas",
                    de: "Datenpunktmarkierungen mit geometrischen Formen",
                    zh: "带有几何形状的数据点标记",
                    ja: "幾何形状のデータポイントマーカー",
                    es: "Marcadores de puntos de datos con formas geométricas",
                    ko: "기하학적 모양의 데이터 포인트 마커",
                    ar: "علامات نقاط البيانات بأشكال هندسية",
                },
            },
            // XY LTTB
            {
                dataset: DATASET_XY_LTTB.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    downsample: { threshold: 500 },
                    line: {
                        ...BASE_XY_CONFIG.value.line,
                        radius: 5,
                        useGradient: false,
                        strokeWidth: 2,
                        labels: {
                            show: false,
                        },
                        dot: {
                            useSerieColor: false,
                            fill: "#ff3700",
                        },
                        tag: {
                            formatter: ({ value, config }) => {
                                const { serieName } = config;
                                return `<div>
                                    <span style="font-size:10px">${serieName}</span>
                                    <span>${value.toFixed(1)}</span>
                                </div>`;
                            },
                        },
                    },
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        tooltip: {
                            show: false,
                        },
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    scaleMin: 0,
                                    scaleMax: 100,
                                },
                                xAxisLabels: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .xAxisLabels,
                                    showOnlyAtModulo: true,
                                    values: makeDs(10000, 100, "T"),
                                    modulo: 49,
                                    rotation: 0,
                                    datetimeFormatter: {
                                        enable: false,
                                    },
                                },
                            },
                        },
                        highlightArea: {
                            show: false,
                        },
                        highlighter: {
                            useLine: true,
                            color: "#ff3700",
                        },
                        timeTag: {
                            show: true,
                            backgroundColor: "#ff3700",
                            color: "#FFFFFF",
                            fontSize: 14,
                            circleMarker: {
                                radius: 0,
                            },
                        },
                        zoom: {
                            ...BASE_XY_CONFIG.value.chart.zoom,
                            minimap: {
                                ...BASE_XY_CONFIG.value.chart.zoom.minimap,
                                smooth: true,
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "line-lttb",
                link: "vue-ui-xy",
                description: {
                    en: "Dataset of 10000 datapoints downsampled to 500 datapoints",
                    fr: "Ensemble de données de 10000 points réduit à 500 points",
                    pt: "Conjunto de dados de 10000 pontos reduzido para 500 pontos",
                    de: "Datensatz mit 10000 Datenpunkten auf 500 Datenpunkte reduziert",
                    zh: "数据集包含10000个数据点，降采样至500个数据点",
                    ja: "10000のデータポイントを500にダウンサンプリングしたデータセット",
                    es: "Conjunto de datos de 10000 puntos reducido a 500 puntos",
                    ko: "10000개의 데이터 포인트를 500개로 다운샘플링한 데이터 세트",
                    ar: "مجموعة بيانات تحتوي على 10000 نقطة بيانات تم تقليلها إلى 500 نقطة بيانات",
                },
            },
            // XY GROUPS
            {
                dataset: DATASET_XY_GROUPS.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                yAxis: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .yAxis,
                                    useIndividualScale: true,
                                    groupColor: colors.value.textColor,
                                    labelWidth: 12,
                                    scaleLabelOffsetX: 0,
                                },
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "line-scale-groups",
                link: "vue-ui-xy",
                description: {
                    en: "Grouped y axis scales",
                    fr: "Échelles de l’axe des ordonnées groupées",
                    pt: "Escalas do eixo y agrupadas",
                    de: "Gruppierte Y-Achsenskalen",
                    zh: "分组的 Y 轴刻度",
                    ja: "グループ化されたY軸スケール",
                    es: "Escalas del eje Y agrupadas",
                    ko: "그룹화된 Y축 스케일",
                    ar: "مقاييس محور Y مجمعة",
                },
            },
            // XY CUMULATIVE AVERAGE
            {
                dataset: DATASET_XY_CUMULATIVE_AVERAGE.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                        highlightArea: {
                            show: false,
                        },
                        grid: {
                            ...BASE_XY_CONFIG.value.chart.grid,
                            labels: {
                                ...BASE_XY_CONFIG.value.chart.grid.labels,
                                xAxisLabels: {
                                    ...BASE_XY_CONFIG.value.chart.grid.labels
                                        .xAxisLabels,
                                    showOnlyAtModulo: true,
                                    values: makeDs(500, 100, "T"),
                                    modulo: 26,
                                    rotation: 0,
                                    datetimeFormatter: {
                                        enable: false,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-cumulative-average",
                link: "vue-ui-xy",
                utilityFunctions: ["getCumulativeAverage"],
                description: {
                    en: "With cumulative average",
                    fr: "Avec la moyenne cumulée",
                    pt: "Com média cumulativa",
                    de: "Mit kumulativem Durchschnitt",
                    zh: "带累积平均值",
                    ja: "累積平均付き",
                    es: "Con promedio acumulativo",
                    ko: "누적 평균 포함",
                    ar: "مع المتوسط التراكمي",
                },
            },
            // XY INTERLINE DEFAULT
            {
                dataset: DATASET_XY_INTERLINE.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                    },
                    line: {
                        ...BASE_XY_CONFIG.value.line,
                        labels: {
                            ...BASE_XY_CONFIG.value.line.labels,
                            rounding: 1,
                        },
                        interLine: {
                            pairs: [["Performance", "Target"]],
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-interline-default",
                link: "vue-ui-xy",
                description: {
                    en: "With interline coloring of line pairs",
                    fr: "Avec la coloration interligne des paires de lignes",
                    pt: "Com coloração entre linhas de pares de linhas",
                    de: "Mit Zwischenlinienfärbung von Linienpaaren",
                    zh: "带有线对之间的着色",
                    ja: "線ペア間のインターライン塗りつぶしあり",
                    es: "Con coloreado entre líneas de pares de líneas",
                    ko: "선 쌍 사이의 인터라인 색상 적용",
                    ar: "مع تلوين بيني لأزواج الخطوط",
                },
            },
            // XY INTERLINE CUSTOM COLORS
            {
                dataset: DATASET_XY_INTERLINE_SMOOTH.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                    },
                    line: {
                        ...BASE_XY_CONFIG.value.line,
                        labels: {
                            ...BASE_XY_CONFIG.value.line.labels,
                            rounding: 1,
                        },
                        interLine: {
                            pairs: [["Performance", "Target"]],
                            colors: [["green", "red"]],
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-interline-custom-colors",
                link: "vue-ui-xy",
                description: {
                    en: "With interline coloring of line pairs with custom colors",
                    fr: "Avec la coloration interligne des paires de lignes avec des couleurs personnalisées",
                    pt: "Com coloração entre linhas de pares de linhas com cores personalizadas",
                    de: "Mit Zwischenlinienfärbung von Linienpaaren mit benutzerdefinierten Farben",
                    zh: "带有自定义颜色的线对之间的着色",
                    ja: "線ペア間のインターライン塗りつぶし（カスタムカラー付き）",
                    es: "Con coloreado entre líneas de pares de líneas con colores personalizados",
                    ko: "사용자 정의 색상으로 선 쌍 사이 인터라인 색상 적용",
                    ar: "مع تلوين بيني لأزواج الخطوط باستخدام ألوان مخصصة",
                },
            },
            // XY INTERLINE STEPPER CUSTOM COLORS
            {
                dataset: DATASET_XY_INTERLINE_STEPPER.value,
                config: {
                    ...BASE_XY_CONFIG.value,
                    chart: {
                        ...BASE_XY_CONFIG.value.chart,
                    },
                    line: {
                        ...BASE_XY_CONFIG.value.line,
                        labels: {
                            ...BASE_XY_CONFIG.value.line.labels,
                            rounding: 1,
                        },
                        interLine: {
                            pairs: [["Performance", "Target"]],
                            colors: [["green", "red"]],
                        },
                    },
                },
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-interline-custom-colors-steps",
                link: "vue-ui-xy",
                description: {
                    en: "With interline coloring of step line pairs with custom colors",
                    fr: "Avec coloration interligne des paires de lignes de pas à l’aide de couleurs personnalisées",
                    pt: "Com coloração entre linhas dos pares de linhas de passos usando cores personalizadas",
                    de: "Mit individueller Zwischenzeilenfärbung für Paare von Schrittlinien",
                    zh: "使用自定义颜色为成对的步进线进行交错着色",
                    ja: "ステップラインのペアをカスタムカラーで交互に色分け",
                    es: "Con coloreado interlineado de los pares de líneas de pasos mediante colores personalizados",
                    ko: "사용자 지정 색상으로 단계선 쌍을 교차 색상 처리",
                    ar: "مع تلوين متداخل لأزواج خطوط الخطوات باستخدام ألوان مخصصة",
                },
            },
            // XY CUSTOM GRADIENT LINE
            {
                dataset: DATASET_XY_SINUSOID2_AREA.value,
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "area-custom-gradient",
                link: "vue-ui-xy",
                tags: ["#area-gradient"],
                customGradient: true,
                slot: `<template #area-gradient="{ series, id }">
                <linearGradient 
                    :id="id" 
                    x1="0" 
                    x2="0" 
                    y1="0" 
                    y2="1"
                >
                    <stop 
                        offset="0%" 
                        :stop-color="series.color"
                    />
                    <stop 
                        offset="100%" 
                        stop-color="#FFFFFF" 
                        stop-opacity="0"
                    />
                </linearGradient>
            </template>`,
                description: {
                    en: "Custom area gradient",
                    fr: "Dégradé de zone personnalisé",
                    pt: "Gradiente de área personalizado",
                    de: "Benutzerdefinierter Flächenverlauf",
                    zh: "自定义区域渐变",
                    ja: "カスタムエリアグラデーション",
                    es: "Degradado de área personalizado",
                    ko: "사용자 지정 영역 그라데이션",
                    ar: "تدرّج مساحي مخصّص",
                },
            },
            // XY CUSTOM GRADIENT LINE SMOOTH
            {
                dataset: DATASET_XY_SINUSOID2_SMOOTH_AREA.value,
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "area-custom-gradient-smooth",
                link: "vue-ui-xy",
                tags: ["#area-gradient"],
                customGradient: true,
                slot: `<template #area-gradient="{ series, id }">
                <linearGradient 
                    :id="id" 
                    x1="0" 
                    x2="0" 
                    y1="0" 
                    y2="1"
                >
                    <stop 
                        offset="0%" 
                        :stop-color="series.color"
                    />
                    <stop 
                        offset="100%" 
                        stop-color="#FFFFFF" 
                        stop-opacity="0"
                    />
                </linearGradient>
            </template>`,
                description: {
                    en: "Custom area gradient with smooth line",
                    fr: "Dégradé de zone personnalisé avec courbe lissée",
                    pt: "Gradiente de área personalizado com linha suave",
                    de: "Benutzerdefinierter Flächenverlauf mit glatter Linie",
                    zh: "带平滑线的自定义区域渐变",
                    ja: "滑らかな線付きカスタムエリアグラデーション",
                    es: "Degradado de área personalizado con línea suave",
                    ko: "부드러운 선이 있는 사용자 지정 영역 그라데이션",
                    ar: "تدرّج مساحي مخصّص مع خط سلس",
                },
            },
            // XY CUSTOM GRADIENT LINE STAIRCASE
            {
                dataset: DATASET_XY_SINUSOID2_SMOOTH_AREA.value.map((d) => {
                    return {
                        ...d,
                        useStepper: true,
                    };
                }),
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "area-custom-gradient-stepper",
                link: "vue-ui-xy",
                tags: ["#area-gradient"],
                customGradient: true,
                slot: `<template #area-gradient="{ series, id }">
                <linearGradient 
                    :id="id" 
                    x1="0" 
                    x2="0" 
                    y1="0" 
                    y2="1"
                >
                    <stop 
                        offset="0%" 
                        :stop-color="series.color"
                    />
                    <stop 
                        offset="100%" 
                        stop-color="#FFFFFF" 
                        stop-opacity="0"
                    />
                </linearGradient>
            </template>`,
                description: {
                    en: "Custom area gradient with staircase line",
                    fr: "Dégradé de zone personnalisé avec ligne en escalier",
                    pt: "Gradiente de área personalizado com linha em escada",
                    de: "Benutzerdefinierter Flächenverlauf mit Treppenlinie",
                    zh: "带阶梯线的自定义区域渐变",
                    ja: "階段状の線を伴うカスタムエリアグラデーション",
                    es: "Gradiente de área personalizado con línea escalonada",
                    ko: "계단형 선이 있는 사용자 정의 영역 그라데이션",
                    ar: "تدرج مساحة مخصص مع خط متدرج",
                },
            },
            // XY CUSTOM GRADIENT BAR
            {
                dataset: DATASET_XY_SINUSOID2_AREA.value.map((d) => {
                    return {
                        ...d,
                        type: "bar",
                        series: [-13, -8, -5, -3, -2, -1, 1, 2, 3, 5, 8, 13],
                    };
                }),
                config: BASE_XY_CONFIG.value,
                component: "VueUiXy",
                icon: "chartLine",
                id: "bar-custom-gradient",
                link: "vue-ui-xy",
                tags: ["#bar-gradient"],
                customGradient: true,
                slot: `<template #bar-gradient="{ series, positiveId, negativeId }">
                <!-- Use one gradient definition for positive and another for negative, to apply inverse gradient directions -->
                <linearGradient 
                    :id="positiveId" 
                    x1="0" 
                    x2="0" 
                    y1="0" 
                    y2="1"
                >
                    <stop 
                        offset="0%" 
                        :stop-color="series.color"
                    />
                    <stop 
                        offset="100%" 
                        stop-color="#FFFFFF" 
                        stop-opacity="0"
                    />
                </linearGradient>
                <linearGradient 
                    :id="negativeId" 
                    x1="0" 
                    x2="0" 
                    y1="0" 
                    y2="1"
                >
                    <stop 
                        offset="0%" 
                        stop-color="#FFFFFF" 
                        stop-opacity="0"
                    />
                    <stop 
                        offset="100%" 
                        :stop-color="series.color"
                    />
                </linearGradient>
            </template>`,
                description: {
                    en: "Custom bar gradient",
                    fr: "Dégradé de barres personnalisé",
                    pt: "Gradiente de barras personalizado",
                    de: "Benutzerdefinierter Balkenverlauf",
                    zh: "自定义柱状图渐变",
                    ja: "カスタムバーグラデーション",
                    es: "Degradado de barras personalizado",
                    ko: "사용자 지정 막대 그라데이션",
                    ar: "تدرّج أعمدة مخصّص",
                },
            },
            // XY CONTINUOUS
            {
                dataset: DATASET_XY_CONTINUOUS.value,
                config: mergeConfigs({
                    defaultConfig: BASE_XY_CONFIG.value,
                    userConfig: {
                        line: {
                            labels: {
                                show: false,
                                rounding: 1,
                            },
                        },
                        plot: {
                            labels: {
                                show: false,
                            },
                        },
                        chart: {
                            highlightArea: { show: false },
                            tooltip: {
                                roundingValue: 3,
                            },
                            grid: {
                                labels: {
                                    yAxis: {
                                        useNiceScale: true,
                                    },
                                    xAxis: {
                                        useNiceScale: true,
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-continuous-x",
                link: "vue-ui-xy",
                description: {
                    en: "Continuous series on x",
                    fr: "Série continue sur x",
                    pt: "Série contínua em x",
                    de: "Kontinuierliche Reihe auf x",
                    zh: "x 上的连续序列",
                    ja: "x 上の連続系列",
                    es: "Serie continua en x",
                    ko: "x축의 연속 시리즈",
                    ar: "سلسلة مستمرة على x",
                },
            },
            // XY CONTINUOUS REVERSED
            {
                dataset: DATASET_XY_CONTINUOUS.value,
                config: mergeConfigs({
                    defaultConfig: BASE_XY_CONFIG.value,
                    userConfig: {
                        line: {
                            labels: {
                                show: false,
                                rounding: 1,
                            },
                        },
                        plot: {
                            labels: {
                                show: false,
                            },
                        },
                        chart: {
                            highlightArea: { show: false },
                            highlighter: {
                                crosshairs: {
                                    show: true,
                                    stroke: colors.value.gridStrokeLight,
                                    dot: {
                                        fill: colors.value.textColor,
                                        stroke: colors.value.bg,
                                    },
                                },
                            },
                            tooltip: { show: false },
                            grid: {
                                labels: {
                                    fontSize: 20,
                                    yAxis: {
                                        reverse: true,
                                        useNiceScale: true,
                                    },
                                    xAxis: {
                                        useNiceScale: true,
                                    },
                                    xAxisLabels: {
                                        fontSize: 20,
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-continuous-x-reversed-y",
                link: "vue-ui-xy",
                description: {
                    en: "Continuous series on x with reversed y-axis with crosshair selection",
                    fr: "Séries continues sur l’axe x avec axe y inversé et sélection par réticule",
                    pt: "Séries contínuas no eixo x com eixo y invertido e seleção por mira",
                    de: "Kontinuierliche Reihen auf der x-Achse mit umgekehrter y-Achse und Fadenkreuzauswahl",
                    zh: "x 轴连续序列，带反向 y 轴和十字准线选择",
                    ja: "x軸上の連続系列、反転したy軸とクロスヘア選択付き",
                    es: "Series continuas en el eje x con eje y invertido y selección con cruz guía",
                    ko: "반전된 y축과 크로스헤어 선택 기능이 있는 x축 연속 시리즈",
                    ar: "سلاسل مستمرة على المحور x مع محور y معكوس وتحديد بواسطة المؤشر المتقاطع",
                },
            },
            // XY LOG SCALE
            {
                dataset: [
                    {
                        name: "Series A",
                        type: "line",
                        series: [
                            0.001, 0.005, 0.01, 0.05, 0.1, 0.5, 1, 5, 10, 50,
                            100, 500, 1000, 5000, 10000, 50000, 100000, 500000,
                        ],
                    },
                ],
                config: mergeConfigs({
                    defaultConfig: BASE_XY_CONFIG.value,
                    userConfig: {
                        line: {
                            labels: {
                                rounding: 3,
                                formatter: ({ value }) =>
                                    new Intl.NumberFormat("en", {
                                        notation: "compact",
                                        maximumFractionDigits: 3,
                                    }).format(value),
                            },
                        },
                        chart: {
                            tooltip: { roundingValue: 3 },
                            zoom: { show: true, minimap: { show: true } },
                            grid: {
                                showHorizontalLines: true,
                                labels: {
                                    yAxis: {
                                        scale: "log",
                                        rounding: 3,
                                        formatter: ({ value }) =>
                                            new Intl.NumberFormat("en", {
                                                notation: "compact",
                                                maximumFractionDigits: 3,
                                            }).format(value),
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-log-scale",
                link: "vue-ui-xy",
                description: {
                    en: "Logarithmic scale for positive values across several orders of magnitude",
                    fr: "Échelle logarithmique pour des valeurs positives sur plusieurs ordres de grandeur",
                    pt: "Escala logarítmica para valores positivos em várias ordens de grandeza",
                    de: "Logarithmische Skala für positive Werte über mehrere Größenordnungen",
                    zh: "跨越多个数量级的正值的对数刻度",
                    ja: "複数の桁にわたる正の値の対数スケール",
                    es: "Escala logarítmica para valores positivos de varios órdenes de magnitud",
                    ko: "여러 자릿수 범위의 양수 값을 위한 로그 스케일",
                    ar: "مقياس لوغاريتمي للقيم الموجبة عبر عدة مراتب حجمية",
                },
            },
            // XY SYMLOG SCALE
            {
                dataset: [
                    {
                        name: "Series A",
                        type: "line",
                        series: [
                            -10000, -3000, -1000, -100, -10, -1, -0.1, -0.01, 0,
                            0.01, 0.1, 1, 10, 100, 1000, 3000, 10000,
                        ],
                    },
                ],
                config: mergeConfigs({
                    defaultConfig: BASE_XY_CONFIG.value,
                    userConfig: {
                        line: {
                            labels: {
                                rounding: 3,
                                formatter: ({ value }) =>
                                    new Intl.NumberFormat("en", {
                                        notation: "compact",
                                        maximumFractionDigits: 3,
                                    }).format(value),
                            },
                        },
                        chart: {
                            tooltip: { roundingValue: 3 },
                            zoom: { show: true, minimap: { show: true } },
                            grid: {
                                showHorizontalLines: true,
                                labels: {
                                    yAxis: {
                                        scale: "symlog",
                                        symlogConstant: 1,
                                        rounding: 3,
                                        formatter: ({ value }) =>
                                            new Intl.NumberFormat("en", {
                                                notation: "compact",
                                                maximumFractionDigits: 3,
                                            }).format(value),
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiXy",
                icon: "chartLine",
                id: "xy-symlog-scale",
                link: "vue-ui-xy",
                description: {
                    en: "Symlog scale for negative, zero and positive values across a wide range",
                    fr: "Échelle symlog pour des valeurs négatives, nulles et positives sur une large plage",
                    pt: "Escala symlog para valores negativos, zero e positivos em uma ampla faixa",
                    de: "Symlog-Skala für negative Werte, null und positive Werte über einen weiten Bereich",
                    zh: "适用于大范围负值、零和正值的对称对数刻度",
                    ja: "広範囲の負の値、ゼロ、正の値に対応するsymlogスケール",
                    es: "Escala symlog para valores negativos, cero y positivos en un amplio rango",
                    ko: "넓은 범위의 음수, 0 및 양수 값을 위한 symlog 스케일",
                    ar: "مقياس symlog للقيم السالبة والصفر والموجبة عبر نطاق واسع",
                },
            },
            // DONUT BASIC
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: CONFIG_DONUT_BASE.value,
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "donut-basic",
                link: "vue-ui-donut",
                toggleCurvedMarkers: true,
                description: {
                    en: "Basic donut chart",
                    fr: "Graphique en anneau de base",
                    pt: "Gráfico de rosca básico",
                    de: "Grundlegendes Donut-Diagramm",
                    zh: "基础甜甜圈图表",
                    ja: "基本的なドーナツチャート",
                    es: "Gráfico de rosquilla básico",
                    ko: "기본 도넛 차트",
                    ar: "مخطط دائري أساسي",
                },
            },
            // DONUT SMALL HIDDEN
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    style: {
                        ...CONFIG_DONUT_BASE.value.style,
                        chart: {
                            ...CONFIG_DONUT_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_DONUT_BASE.value.style.chart.layout,
                                labels: {
                                    ...CONFIG_DONUT_BASE.value.style.chart
                                        .layout.labels,
                                    dataLabels: {
                                        ...CONFIG_DONUT_BASE.value.style.chart
                                            .layout.labels.dataLabels,
                                        hideUnderValue: 8,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "donut-basic-small-hidden",
                link: "vue-ui-donut",
                toggleCurvedMarkers: true,
                description: {
                    en: "Datalabels hidden for small arcs",
                    fr: "Étiquettes de données masquées pour les petits arcs",
                    pt: "Rótulos de dados ocultados para arcos pequenos",
                    de: "Datenbeschriftungen für kleine Bögen ausgeblendet",
                    zh: "小弧段隐藏数据标签",
                    ja: "小さなアークではデータラベルが非表示になります",
                    es: "Etiquetas de datos ocultas para arcos pequeños",
                    ko: "작은 호에서는 데이터 레이블이 숨겨집니다",
                    ar: "إخفاء تسميات البيانات للأقواس الصغيرة",
                },
            },
            // DONUT COMMENTS
            {
                dataset: DATASET_DONUT_COMMENT.value,
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    style: {
                        ...CONFIG_DONUT_BASE.value.style,
                        chart: {
                            ...CONFIG_DONUT_BASE.value.style.chart,
                            comments: {
                                show: true,
                            },
                        },
                    },
                },
                component: "VueUiDonut",
                toggleCurvedMarkers: true,
                icon: "chartDonut",
                id: "donut-comment",
                link: "vue-ui-donut",
                tags: ["#plot-comment"],
                slot: `<template #plot-comment="{ plot }">
                <div
                    :style="{
                        textAlign: plot.textAlign,
                        color: plot.color,
                        fontSize: '10px',
                        padding: '6px'
                    }"
                >
                    {{ plot.comment }}
                </div>
            </template>`,
                description: {
                    en: "With individual comments in the dataset",
                    fr: "Avec des commentaires individuels dans le jeu de données",
                    pt: "Com comentários individuais no conjunto de dados",
                    de: "Mit individuellen Kommentaren im Datensatz",
                    zh: "数据集中包含单独的注释",
                    ja: "データセットに個別のコメント付き",
                    es: "Con comentarios individuales en el conjunto de datos",
                    ko: "데이터 세트에 개별 댓글 포함",
                    ar: "مع تعليقات فردية في مجموعة البيانات",
                },
            },
            // PIE
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    style: {
                        ...CONFIG_DONUT_BASE.value.style,
                        chart: {
                            ...CONFIG_DONUT_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_DONUT_BASE.value.style.chart.layout,
                                donut: {
                                    strokeWidth: 180,
                                },
                                labels: {
                                    ...CONFIG_DONUT_BASE.value.style.chart
                                        .layout.labels,
                                    hollow: {
                                        show: false,
                                        average: {
                                            show: false,
                                        },
                                        total: {
                                            show: false,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "donut-pie",
                link: "vue-ui-donut",
                toggleCurvedMarkers: true,
                description: {
                    en: "Pie chart",
                    fr: "Diagramme circulaire",
                    pt: "Gráfico de pizza",
                    de: "Kreisdiagramm",
                    zh: "饼图",
                    ja: "円グラフ",
                    es: "Gráfico de pastel",
                    ko: "파이 차트",
                    ar: "مخطط دائري",
                },
            },
            // POLAR
            {
                dataset: DATASET_DONUT_POLAR.value,
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    type: "polar",
                },
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "donut-polar",
                link: "vue-ui-donut",
                description: {
                    en: "Polar area chart",
                    fr: "Diagramme en aires polaires",
                    pt: "Gráfico de área polar",
                    de: "Polarer Flächendiagramm",
                    zh: "极区面积图",
                    ja: "ポーラーエリアチャート",
                    es: "Gráfico de área polar",
                    ko: "극 영역 차트",
                    ar: "مخطط المساحة القطبية",
                },
            },
            // PIE NO GRADIENT
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    style: {
                        ...CONFIG_DONUT_BASE.value.style,
                        chart: {
                            ...CONFIG_DONUT_BASE.value.style.chart,
                            useGradient: false,
                            layout: {
                                ...CONFIG_DONUT_BASE.value.style.chart.layout,
                                donut: {
                                    strokeWidth: 180,
                                },
                                labels: {
                                    ...CONFIG_DONUT_BASE.value.style.chart
                                        .layout.labels,
                                    hollow: {
                                        show: false,
                                        average: {
                                            show: false,
                                        },
                                        total: {
                                            show: false,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "pie-no-gradient",
                link: "vue-ui-donut",
                toggleCurvedMarkers: true,
                description: {
                    en: "Pie chart, no gradient",
                    fr: "Graphique en secteurs, sans dégradé",
                    pt: "Gráfico de torta, sem gradiente",
                    de: "Kreisdiagramm, ohne Verlauf",
                    zh: "饼图，无渐变",
                    ja: "円グラフ、グラデーションなし",
                    es: "Gráfico de pastel, sin degradado",
                    ko: "파이 차트, 그라디언트 없음",
                    ar: "مخطط دائري، بدون تدرج",
                },
            },
            // DONUT THIN NO GRADIENT
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    style: {
                        ...CONFIG_DONUT_BASE.value.style,
                        chart: {
                            ...CONFIG_DONUT_BASE.value.style.chart,
                            useGradient: false,
                            layout: {
                                ...CONFIG_DONUT_BASE.value.style.chart.layout,
                                donut: {
                                    strokeWidth: 24,
                                },
                                labels: {
                                    ...CONFIG_DONUT_BASE.value.style.chart
                                        .layout.labels,
                                    hollow: {
                                        show: false,
                                        average: {
                                            show: false,
                                        },
                                        total: {
                                            show: true,
                                            text: "",
                                            value: {
                                                color: colors.value.textColor,
                                                offsetY: 4,
                                                fontSize: 64,
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "donut-thin",
                link: "vue-ui-donut",
                toggleCurvedMarkers: true,
                description: {
                    en: "Donut with lower fat",
                    fr: "Donut avec moins de gras",
                    pt: "Rosquinha com menos gordura",
                    de: "Donut mit weniger Fett",
                    zh: "低脂甜甜圈",
                    ja: "低脂肪のドーナツ",
                    es: "Donut con menos grasa",
                    ko: "지방이 적은 도넛",
                    ar: "دونات منخفضة الدهون",
                },
            },
            // DONUT SHADOW
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    style: {
                        ...CONFIG_DONUT_BASE.value.style,
                        chart: {
                            ...CONFIG_DONUT_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_DONUT_BASE.value.style.chart.layout,
                                donut: {
                                    ...CONFIG_DONUT_BASE.value.style.chart
                                        .layout.donut,
                                    useShadow: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "donut-shadow",
                link: "vue-ui-donut",
                toggleCurvedMarkers: true,
                description: {
                    en: "With shadow",
                    fr: "Avec ombre",
                    pt: "Com sombra",
                    de: "Mit Schatten",
                    zh: "带阴影",
                    ja: "影付き",
                    es: "Con sombra",
                    ko: "그림자 포함",
                    ar: "مع ظل",
                },
            },
            // PIE SHADOW
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    style: {
                        ...CONFIG_DONUT_BASE.value.style,
                        chart: {
                            ...CONFIG_DONUT_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_DONUT_BASE.value.style.chart.layout,
                                donut: {
                                    ...CONFIG_DONUT_BASE.value.style.chart
                                        .layout.donut,
                                    useShadow: true,
                                    strokeWidth: 180,
                                },
                                labels: {
                                    ...CONFIG_DONUT_BASE.value.style.chart
                                        .layout.labels,
                                    hollow: {
                                        show: false,
                                        average: {
                                            show: false,
                                        },
                                        total: {
                                            show: false,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "pie-shadow",
                link: "vue-ui-donut",
                toggleCurvedMarkers: true,
                description: {
                    en: "Pie chart with shadow",
                    fr: "Graphique en secteurs avec ombre",
                    pt: "Gráfico de torta com sombra",
                    de: "Kreisdiagramm mit Schatten",
                    zh: "带阴影的饼图",
                    ja: "影付きの円グラフ",
                    es: "Gráfico de pastel con sombra",
                    ko: "그림자가 있는 파이 차트",
                    ar: "مخطط دائري مع ظل",
                },
            },
            // DONUT BACKGROUND
            {
                dataset: DATASET_DONUT_BASIC.value.map((ds, i) => {
                    return {
                        ...ds,
                        color: shiftHue(
                            "#1f77b4",
                            -((i * DATASET_DONUT_BASIC.value.length) / 200),
                        ),
                    };
                }),
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    style: {
                        ...CONFIG_DONUT_BASE.value.style,
                        chart: {
                            ...CONFIG_DONUT_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_DONUT_BASE.value.style.chart.layout,
                                donut: {
                                    ...CONFIG_DONUT_BASE.value.style.chart
                                        .layout.donut,
                                    useShadow: false,
                                },
                                labels: {
                                    ...CONFIG_DONUT_BASE.value.style.chart
                                        .layout.labels,
                                    name: {
                                        ...CONFIG_DONUT_BASE.value.style.chart
                                            .layout.labels.name,
                                        color: isDarkMode.value
                                            ? "#CCCCCC"
                                            : "#1A1A1A",
                                    },
                                    hollow: {
                                        average: {
                                            show: false,
                                        },
                                        total: {
                                            color: colors.value.textColor,
                                            fontSize: 0,
                                            value: {
                                                color: colors.value.textColor,
                                                fontSize: 64,
                                                offsetY: 24,
                                            },
                                        },
                                        // show: false,
                                        // average: { show: false },
                                        // total: { show: false },
                                    },
                                },
                            },
                        },
                    },
                },
                chartBackground: true,
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "donut-bg",
                toggleCurvedMarkers: true,
                link: "vue-ui-donut",
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // DONUT PATTERN
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: CONFIG_DONUT_BASE.value,
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "donut-pattern",
                link: "vue-ui-donut",
                multiPattern: true,
                toggleCurvedMarkers: true,
                tags: ["#pattern"],
                slot: `<template #pattern="{ seriesIndex, patternId }">
                <!-- Will be applied on all datasets -->
                <!-- Condition specific patterns to the seriesIndex if necessary -->
                <VueUiPattern
                    name="grid"
                    :id="patternId"
                    stroke="#1f77b460"
                    :scale="1"
                />    
            </template>`,
                description: {
                    en: "Using a custom pattern",
                    fr: "Utilisation d'un motif personnalisé",
                    pt: "Usando um padrão personalizado",
                    de: "Verwendung eines benutzerdefinierten Musters",
                    zh: "使用自定义图案",
                    ja: "カスタムパターンの使用",
                    es: "Usando un patrón personalizado",
                    ko: "맞춤형 패턴 사용",
                    ar: "استخدام نمط مخصص",
                },
            },
            // POLAR PATTERN
            {
                dataset: DATASET_DONUT_POLAR.value,
                config: {
                    ...CONFIG_DONUT_BASE.value,
                    type: "polar",
                },
                component: "VueUiDonut",
                icon: "chartDonut",
                id: "donut-polar-pattern",
                multiPattern: true,
                tags: ["#pattern"],
                link: "vue-ui-donut",
                slot: `<template #pattern="{ seriesIndex, patternId }">
                <!-- Will be applied on all datasets -->
                <!-- Condition specific patterns to the seriesIndex if necessary -->
                <VueUiPattern
                    name="grid"
                    :id="patternId"
                    stroke="#1f77b460"
                    :scale="1"
                />    
            </template>`,
                description: {
                    en: "Polar area chart - Using a custom pattern",
                    fr: "Diagramme en aires polaires - Utilisation d'un motif personnalisé",
                    pt: "Gráfico de área polar - Usando um padrão personalizado",
                    de: "Polarer Flächendiagramm - Verwendung eines benutzerdefinierten Musters",
                    zh: "极区面积图 使用自定义图案",
                    ja: "ポーラーエリアチャート カスタムパターンの使用",
                    es: "Gráfico de área polar - Usando un patrón personalizado",
                    ko: "극 영역 차트 - 맞춤형 패턴 사용",
                    ar: "استخدام نمط مخصص - مخطط المساحة القطبية",
                },
            },
            // SPARKLINE BASIX
            {
                dataset: DATASET_SPARKLINE.value,
                config: CONFIG_SPARKLINE_BASE.value,
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-basic",
                link: "vue-ui-sparkline",
                description: {
                    en: "Basic sparkline chart",
                    fr: "Graphique sparkline de base",
                    pt: "Gráfico sparkline básico",
                    de: "Grundlegendes Sparkline-Diagramm",
                    zh: "基本迷你图",
                    ja: "基本スパークラインチャート",
                    es: "Gráfico sparkline básico",
                    ko: "기본 스파크라인 차트",
                    ar: "مخطط الشرارة الأساسي",
                },
            },
            // SPARKLINE WITH PULSE
            {
                dataset: DATASET_SPARKLINE.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_SPARKLINE_BASE.value,
                    userConfig: {
                        style: {
                            line: {
                                pulse: {
                                    show: true,
                                    color: "#aec7e8",
                                    radius: 2,
                                },
                            },
                        },
                    },
                }),
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-with-pulse",
                link: "vue-ui-sparkline",
                description: {
                    en: "We have a pulse",
                    fr: "Nous avons un pouls",
                    pt: "Temos um pulso",
                    de: "Wir haben einen Puls",
                    zh: "我们有脉搏",
                    ja: "脈がある",
                    es: "Tenemos pulso",
                    ko: "맥박이 있습니다",
                    ar: "لدينا نبض",
                },
            },
            // SPARKLINE AREA
            {
                dataset: DATASET_SPARKLINE.value,
                config: {
                    ...CONFIG_SPARKLINE_BASE.value,
                    style: {
                        ...CONFIG_SPARKLINE_BASE.value.style,
                        area: {
                            show: true,
                            color: "#1F77B4",
                        },
                    },
                },
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-area",
                link: "vue-ui-sparkline",
                description: {
                    en: "Sparkline area chart",
                    fr: "Graphique sparkline avec aire",
                    pt: "Gráfico de área sparkline",
                    de: "Sparkline-Flächendiagramm",
                    zh: "迷你面积图",
                    ja: "スパークライン面積チャート",
                    es: "Gráfico de área sparkline",
                    ko: "스파크라인 영역 차트",
                    ar: "مخطط منطقة الشرارة",
                },
            },
            // SPARKLINE SMOOTH
            {
                dataset: DATASET_SPARKLINE.value,
                config: {
                    ...CONFIG_SPARKLINE_BASE.value,
                    style: {
                        ...CONFIG_SPARKLINE_BASE.value.style,
                        line: {
                            ...CONFIG_SPARKLINE_BASE.value.style.line,
                            smooth: true,
                        },
                    },
                },
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-smooth",
                link: "vue-ui-sparkline",
                description: {
                    en: "Smooth line",
                    fr: "Ligne lissée",
                    pt: "Linha suave",
                    de: "Geglättete Linie",
                    zh: "平滑线",
                    ja: "滑らかな線",
                    es: "Línea suave",
                    ko: "부드러운 선",
                    ar: "خط سلس",
                },
            },
            // SPARKLINE AREA SMOOTH
            {
                dataset: DATASET_SPARKLINE.value,
                config: {
                    ...CONFIG_SPARKLINE_BASE.value,
                    style: {
                        ...CONFIG_SPARKLINE_BASE.value.style,
                        line: {
                            ...CONFIG_SPARKLINE_BASE.value.style.line,
                            smooth: true,
                        },
                        area: {
                            show: true,
                            color: "#1F77B4",
                        },
                    },
                },
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-smooth-area",
                link: "vue-ui-sparkline",
                description: {
                    en: "Smooth line with area",
                    fr: "Ligne lissée avec aire",
                    pt: "Linha suave com área",
                    de: "Geglättete Linie mit Fläche",
                    zh: "带区域的平滑线",
                    ja: "面積を含む滑らかな線",
                    es: "Línea suave con área",
                    ko: "영역이 포함된 부드러운 선",
                    ar: "خط سلس مع منطقة",
                },
            },
            // SPARKLINE WITH DASHINDICES
            {
                dataset: DATASET_SPARKLINE.value,
                config: {
                    ...CONFIG_SPARKLINE_BASE.value,
                    style: {
                        ...CONFIG_SPARKLINE_BASE.value.style,
                        line: {
                            ...CONFIG_SPARKLINE_BASE.value.style.line,
                            dashIndices: [10, 11, 20],
                            dashArray: 6,
                            smooth: true,
                        },
                        area: {
                            show: false,
                            color: "#1F77B4",
                        },
                    },
                },
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-dashed-segments",
                link: "vue-ui-sparkline",
                description: {
                    en: "Spline with dashed segments",
                    fr: "Spline avec segments en pointillés",
                    pt: "Spline com segmentos tracejados",
                    de: "Spline mit gestrichelten Segmenten",
                    zh: "带虚线段的样条曲线",
                    ja: "破線セグメントを含むスプライン曲線",
                    es: "Spline con segmentos discontinuos",
                    ko: "점선 구간이 있는 스플라인 곡선",
                    ar: "منحنى سبلاين مع مقاطع متقطعة",
                },
            },
            // SPARKLINE STRAIGHT CUT NULL VALUES
            {
                dataset: DATASET_SPARKLINE_WITH_NULLS.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_SPARKLINE_BASE.value,
                    userConfig: {
                        style: {
                            line: {
                                cutNullValues: true,
                            },
                        },
                    },
                }),
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-cut-nulls",
                link: "vue-ui-sparkline",
                description: {
                    en: "Line with cut null values",
                    fr: "Ligne avec valeurs nulles coupées",
                    pt: "Linha com valores nulos cortados",
                    de: "Linie mit ausgeschnittenen Nullwerten",
                    zh: "截断空值的折线",
                    ja: "null値を切断した線",
                    es: "Línea con valores nulos cortados",
                    ko: "null 값이 잘린 선",
                    ar: "خط مع قيم فارغة مقطوعة",
                },
            },
            // SPARKLINE STRIAGHT AREA CUT NULL VALUES
            {
                dataset: DATASET_SPARKLINE_WITH_NULLS.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_SPARKLINE_BASE.value,
                    userConfig: {
                        style: {
                            line: {
                                cutNullValues: true,
                            },
                            area: {
                                show: true,
                                color: "#1F77B4",
                            },
                        },
                    },
                }),
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-cut-nulls-area",
                link: "vue-ui-sparkline",
                description: {
                    en: "Line with area with cut null values",
                    fr: "Ligne avec aire et valeurs nulles coupées",
                    pt: "Linha com área e valores nulos cortados",
                    de: "Linie mit Fläche und ausgeschnittenen Nullwerten",
                    zh: "带面积且截断空值的折线",
                    ja: "null値を切断したエリア付き線",
                    es: "Línea con área y valores nulos cortados",
                    ko: "null 값이 잘린 영역 포함 선",
                    ar: "خط مع مساحة وقيم فارغة مقطوعة",
                },
            },
            // SPARKLINE SPLINE CUT NULL VALUES
            {
                dataset: DATASET_SPARKLINE_WITH_NULLS.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_SPARKLINE_BASE.value,
                    userConfig: {
                        style: {
                            line: {
                                cutNullValues: true,
                                smooth: true,
                            },
                        },
                    },
                }),
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-cut-nulls-spline",
                link: "vue-ui-sparkline",
                description: {
                    en: "Spline with cut null values",
                    fr: "Courbe avec valeurs nulles coupées",
                    pt: "Curva spline com valores nulos cortados",
                    de: "Splinekurve mit ausgeschnittenen Nullwerten",
                    zh: "截断空值的样条曲线",
                    ja: "null値を切断したスプライン曲線",
                    es: "Curva spline con valores nulos cortados",
                    ko: "null 값이 잘린 스플라인 곡선",
                    ar: "منحنى سبلاين مع قيم فارغة مقطوعة",
                },
            },
            // SPARKLINE SPLINE AREA CUT NULL VALUES
            {
                dataset: DATASET_SPARKLINE_WITH_NULLS.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_SPARKLINE_BASE.value,
                    userConfig: {
                        style: {
                            line: {
                                cutNullValues: true,
                                smooth: true,
                            },
                            area: {
                                show: true,
                                color: "#1F77B4",
                            },
                        },
                    },
                }),
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-cut-nulls-spline-area",
                link: "vue-ui-sparkline",
                description: {
                    en: "Spline with area with cut null values",
                    fr: "Courbe avec aire et valeurs nulles coupées",
                    pt: "Curva spline com área e valores nulos cortados",
                    de: "Splinekurve mit Fläche und ausgeschnittenen Nullwerten",
                    zh: "带面积且截断空值的样条曲线",
                    ja: "null値を切断したエリア付きスプライン曲線",
                    es: "Curva spline con área y valores nulos cortados",
                    ko: "null 값이 잘린 영역 포함 스플라인 곡선",
                    ar: "منحنى سبلاين مع مساحة وقيم فارغة مقطوعة",
                },
            },
            // SPARKLINE TERMPERATURE COLORS
            {
                dataset: DATASET_SPARKLINE.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_SPARKLINE_BASE.value,
                    userConfig: {
                        temperatureColors: {
                            show: true,
                            colors: [
                                "#ff3700",
                                "#ff8c00",
                                "#42d392",
                                "#5f8aee",
                            ],
                        },
                        style: {
                            area: {
                                show: true,
                                color: isDarkMode.value ? "#5A5A5A" : "#CCCCCC",
                            },
                            line: {
                                color: isDarkMode.value ? "#5A5A5A" : "#CCCCCC",
                                smooth: true,
                            },
                            verticalIndicator: {
                                color: isDarkMode.value ? "#5A5A5A" : "#CCCCCC",
                            },
                        },
                    },
                }),
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-temperature-colors",
                link: "vue-ui-sparkline",
                description: {
                    en: "With temperature gradient colors",
                    fr: "Avec des couleurs en dégradé de température",
                    pt: "Com cores em gradiente de temperatura",
                    de: "Mit Temperaturverlaufsfarben",
                    zh: "带有温度渐变颜色",
                    ja: "温度グラデーションカラー付き",
                    es: "Con colores en degradado de temperatura",
                    ko: "온도 그라데이션 색상 포함",
                    ar: "بألوان متدرجة لدرجة الحرارة",
                },
            },
            // SPARKLINE GRADIENT
            {
                dataset: DATASET_SPARKLINE.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_SPARKLINE_BASE.value,
                    userConfig: {
                        gradientPath: {
                            show: true,
                        },
                        style: {
                            line: {
                                color: isDarkMode.value ? "#5A5A5A" : "#CCCCCC",
                            },
                            verticalIndicator: {
                                color: isDarkMode.value ? "#5A5A5A" : "#CCCCCC",
                            },
                        },
                    },
                }),
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-gradient-path",
                link: "vue-ui-sparkline",
                description: {
                    en: "With a gradient path (experimental)",
                    fr: "Avec un tracé en dégradé (expérimental)",
                    pt: "Com um traçado em gradiente (experimental)",
                    de: "Mit einem Verlaufspfad (experimentell)",
                    zh: "带有渐变路径（实验性）",
                    ja: "グラデーション付きのパス（実験的）",
                    es: "Con un trazado en degradado (experimental)",
                    ko: "그라데이션 경로 포함 (실험적)",
                    ar: "بمسار متدرج (تجريبي)",
                },
            },
            // SPARKLINE BAR
            {
                dataset: DATASET_SPARKLINE.value,
                config: {
                    ...CONFIG_SPARKLINE_BASE.value,
                    type: "bar",
                    style: {
                        ...CONFIG_SPARKLINE_BASE.value.style,
                        bar: {
                            color: "#1F77B4",
                        },
                    },
                },
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-bar",
                link: "vue-ui-sparkline",
                description: {
                    en: "Basic sparkline bars",
                    fr: "Barres sparkline de base",
                    pt: "Barras sparkline básicas",
                    de: "Grundlegende Sparkline-Balken",
                    zh: "基本迷你柱状图",
                    ja: "基本スパークラインバー",
                    es: "Barras sparkline básicas",
                    ko: "기본 스파크라인 막대",
                    ar: "أعمدة الشرارة الأساسية",
                },
            },
            // SPARKLINE BAR ROUNDED
            {
                dataset: DATASET_SPARKLINE.value,
                config: {
                    ...CONFIG_SPARKLINE_BASE.value,
                    type: "bar",
                    style: {
                        ...CONFIG_SPARKLINE_BASE.value.style,
                        bar: {
                            color: "#1F77B4",
                            borderRadius: 10,
                        },
                    },
                },
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-bar-radius",
                link: "vue-ui-sparkline",
                description: {
                    en: "Rounded bars",
                    fr: "Barres arrondies",
                    pt: "Barras arredondadas",
                    de: "Abgerundete Balken",
                    zh: "圆角柱状图",
                    ja: "丸みを帯びたバー",
                    es: "Barras redondeadas",
                    ko: "둥근 막대",
                    ar: "أعمدة مستديرة",
                },
            },
            // SPARKLINE BACKGROUND
            {
                dataset: DATASET_SPARKLINE.value,
                config: {
                    ...CONFIG_SPARKLINE_BASE.value,
                    style: {
                        ...CONFIG_SPARKLINE_BASE.value.style,
                        line: {
                            ...CONFIG_SPARKLINE_BASE.value.style.line,
                            color: isDarkMode.value ? "white" : "black",
                        },
                    },
                },
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-background",
                chartBackground: true,
                link: "vue-ui-sparkline",
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // SPARKLINE TOOLTIP
            {
                dataset: DATASET_SPARKLINE.value,
                config: {
                    ...CONFIG_SPARKLINE_BASE.value,
                    style: {
                        ...CONFIG_SPARKLINE_BASE.value.style,
                        line: {
                            ...CONFIG_SPARKLINE_BASE.value.style.line,
                        },
                        area: {
                            show: true,
                        },
                        tooltip: {
                            show: true,
                            backgroundOpacity: 20,
                            color: isDarkMode.value ? "#CCCCCC" : "#1A1A1A",
                        },
                        title: { show: false },
                        dataLabel: { show: false },
                    },
                },
                component: "VueUiSparkline",
                icon: "chartSparkline",
                id: "sparkline-tooltip",
                link: "vue-ui-sparkline",
                description: {
                    en: "With a tooltip",
                    fr: "Avec une info-bulle",
                    pt: "Com uma dica de ferramenta",
                    de: "Mit einem Tooltip",
                    zh: "带有工具提示",
                    ja: "ツールチップ付き",
                    es: "Con un tooltip",
                    ko: "툴팁 포함",
                    ar: "مع تلميح الأدوات",
                },
            },
            // STACKLINE BASIC
            {
                dataset: DATASET_STACKLINE_BASIC.value,
                config: CONFIG_STACKLINE_BASE.value,
                component: "VueUiStackline",
                icon: "chartStackline",
                id: "stack-line-basic",
                link: "vue-ui-stackline",
                description: {
                    en: "Basic stacked line chart",
                    fr: "Graphique en lignes empilées de base",
                    pt: "Gráfico de linhas empilhadas básico",
                    de: "Einfaches gestapeltes Liniendiagramm",
                    zh: "基础堆叠折线图",
                    ja: "基本的な積み上げ折れ線グラフ",
                    es: "Gráfico de líneas apiladas básico",
                    ko: "기본 누적 선형 차트",
                    ar: "مخطط خطي مكدس أساسي",
                },
            },
            // STACKLINE 500 DATAPOINTS PER SERIES
            {
                dataset: DATASET_STACKLINE_500.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKLINE_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                timeTag: { show: true },
                                title: {
                                    text: "Title",
                                    subtitle: {
                                        text: "Subtitle",
                                    },
                                },
                                grid: {
                                    x: {
                                        timeLabels: {
                                            values: Array.from(
                                                { length: 500 },
                                                (_, index) => `T${index + 1}`,
                                            ),
                                        },
                                    },
                                },
                                lines: {
                                    smooth: true,
                                    useArea: true,
                                },
                            },
                        },
                    },
                }),
                component: "VueUiStackline",
                icon: "chartStackline",
                id: "stack-line-500-datapoints",
                link: "vue-ui-stackline",
                description: {
                    en: "5 series with 500 datapoints each",
                    fr: "5 séries de 500 points chacune",
                    pt: "5 séries com 500 pontos cada",
                    de: "5 Serien mit jeweils 500 Datenpunkten",
                    zh: "5 个系列，每个系列 500 个数据点",
                    ja: "各500データポイントの5系列",
                    es: "5 series con 500 puntos cada una",
                    ko: "각각 500개 데이터 포인트를 포함한 5개 시리즈",
                    ar: "5 سلاسل، كل منها تحتوي على 500 نقطة بيانات",
                },
            },
            // STACKLINE DISTRIBUTED
            {
                dataset: DATASET_STACKLINE_BASIC.value,
                config: {
                    ...CONFIG_STACKLINE_BASE.value,
                    style: {
                        ...CONFIG_STACKLINE_BASE.value.style,
                        chart: {
                            ...CONFIG_STACKLINE_BASE.value.style.chart,
                            lines: {
                                ...CONFIG_STACKLINE_BASE.value.style.chart
                                    .lines,
                                distributed: true,
                            },
                        },
                    },
                },
                component: "VueUiStackline",
                icon: "chartStackline",
                id: "stack-line-distributed",
                link: "vue-ui-stackline",
                description: {
                    en: "Distributed stacked line chart",
                    fr: "Graphique en lignes empilées distribuées",
                    pt: "Gráfico de linhas empilhadas distribuídas",
                    de: "Verteiltes gestapeltes Liniendiagramm",
                    zh: "分布式堆叠折线图",
                    ja: "分布型積み上げ折れ線グラフ",
                    es: "Gráfico de líneas apiladas distribuidas",
                    ko: "분포형 누적 선형 차트",
                    ar: "مخطط خطي مكدس موزع",
                },
            },
            // STACKLINE SMOOTH WITH GRID
            {
                dataset: DATASET_STACKLINE_BASIC.value,
                config: {
                    ...CONFIG_STACKLINE_BASE.value,
                    style: {
                        ...CONFIG_STACKLINE_BASE.value.style,
                        chart: {
                            ...CONFIG_STACKLINE_BASE.value.style.chart,
                            lines: {
                                ...CONFIG_STACKLINE_BASE.value.style.chart
                                    .lines,
                                smooth: true,
                            },
                            grid: {
                                ...CONFIG_STACKLINE_BASE.value.style.chart.grid,
                                x: {
                                    ...CONFIG_STACKLINE_BASE.value.style.chart
                                        .grid.x,
                                    linesColor: isDarkMode.value
                                        ? "#4A4A4A"
                                        : "#E1E5E8",
                                    showHorizontalLines: true,
                                },
                                y: {
                                    ...CONFIG_STACKLINE_BASE.value.style.chart
                                        .grid.y,
                                    linesColor: isDarkMode.value
                                        ? "#4A4A4A"
                                        : "#E1E5E8",
                                    showVerticalLines: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiStackline",
                icon: "chartStackline",
                id: "stack-line-smooth-grid",
                link: "vue-ui-stackline",
                description: {
                    en: "Smooth lines with grid",
                    fr: "Lignes lissées avec grille",
                    pt: "Linhas suaves com grade",
                    de: "Geglättete Linien mit Gitter",
                    zh: "带网格的平滑折线",
                    ja: "グリッド付きのスムーズな折れ線",
                    es: "Líneas suaves con cuadrícula",
                    ko: "그리드가 있는 부드러운 선형 차트",
                    ar: "خطوط سلسة مع شبكة",
                },
            },
            // STACKLINE SMOOTH DISTRIBUTED WITH GRID
            {
                dataset: DATASET_STACKLINE_BASIC.value,
                config: {
                    ...CONFIG_STACKLINE_BASE.value,
                    style: {
                        ...CONFIG_STACKLINE_BASE.value.style,
                        chart: {
                            ...CONFIG_STACKLINE_BASE.value.style.chart,
                            lines: {
                                ...CONFIG_STACKLINE_BASE.value.style.chart
                                    .lines,
                                distributed: true,
                                smooth: true,
                            },
                            grid: {
                                ...CONFIG_STACKLINE_BASE.value.style.chart.grid,
                                x: {
                                    ...CONFIG_STACKLINE_BASE.value.style.chart
                                        .grid.x,
                                    linesColor: isDarkMode.value
                                        ? "#4A4A4A"
                                        : "#E1E5E8",
                                    showHorizontalLines: true,
                                },
                                y: {
                                    ...CONFIG_STACKLINE_BASE.value.style.chart
                                        .grid.y,
                                    linesColor: isDarkMode.value
                                        ? "#4A4A4A"
                                        : "#E1E5E8",
                                    showVerticalLines: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiStackline",
                icon: "chartStackline",
                id: "stack-line-smooth-grid-distributed",
                link: "vue-ui-stackline",
                description: {
                    en: "Smooth distributed lines with grid",
                    fr: "Lignes lissées distribuées avec grille",
                    pt: "Linhas suaves distribuídas com grade",
                    de: "Geglättete verteilte Linien mit Gitter",
                    zh: "带网格的平滑分布折线",
                    ja: "グリッド付きのスムーズな分布型折れ線",
                    es: "Líneas suaves distribuidas con cuadrícula",
                    ko: "그리드가 있는 부드러운 분포형 선형 차트",
                    ar: "خطوط سلسة موزعة مع شبكة",
                },
            },
            // STACKLINE MIXED
            {
                dataset: DATASET_STACKLINE_MIXED.value,
                config: {
                    ...CONFIG_STACKLINE_BASE.value,
                    style: {
                        ...CONFIG_STACKLINE_BASE.value.style,
                        chart: {
                            ...CONFIG_STACKLINE_BASE.value.style.chart,
                            lines: {
                                ...CONFIG_STACKLINE_BASE.value.style.chart
                                    .lines,
                                smooth: true,
                            },
                        },
                    },
                },
                component: "VueUiStackline",
                icon: "chartStackline",
                id: "stack-line-mixed",
                link: "vue-ui-stackline",
                description: {
                    en: "Positive and negative values",
                    fr: "Valeurs positives et négatives",
                    pt: "Valores positivos e negativos",
                    de: "Positive und negative Werte",
                    zh: "正值和负值",
                    ja: "正の値と負の値",
                    es: "Valores positivos y negativos",
                    ko: "양수와 음수",
                    ar: "قيم موجبة وسالبة",
                },
            },
            // STACKLINE MIXED
            {
                dataset: DATASET_STACKLINE_MIXED.value,
                config: {
                    ...CONFIG_STACKLINE_BASE.value,
                    style: {
                        ...CONFIG_STACKLINE_BASE.value.style,
                        chart: {
                            ...CONFIG_STACKLINE_BASE.value.style.chart,
                            lines: {
                                ...CONFIG_STACKLINE_BASE.value.style.chart
                                    .lines,
                                smooth: true,
                                distributed: true,
                            },
                        },
                    },
                },
                component: "VueUiStackline",
                icon: "chartStackline",
                id: "stack-line-mixed-distributed",
                link: "vue-ui-stackline",
                description: {
                    en: "Positive and negative values, distributed",
                    fr: "Valeurs positives et négatives, distribuées",
                    pt: "Valores positivos e negativos, distribuídos",
                    de: "Positive und negative Werte, verteilt",
                    zh: "正值和负值，分布显示",
                    ja: "正と負の値の分布表示",
                    es: "Valores positivos y negativos, distribuidos",
                    ko: "양수와 음수 값, 분포형",
                    ar: "قيم موجبة وسالبة، موزعة",
                },
            },
            // STACKBAR BASIC
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: CONFIG_STACKBAR_BASE.value,
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-basic",
                link: "vue-ui-stackbar",
                description: {
                    en: "Basic stacked bar chart",
                    fr: "Graphique à barres empilées de base",
                    pt: "Gráfico de barras empilhadas básico",
                    de: "Grundlegendes gestapeltes Balkendiagramm",
                    zh: "基本堆叠柱状图",
                    ja: "基本的な積み上げ棒グラフ",
                    es: "Gráfico de barras apiladas básico",
                    ko: "기본 스택형 막대 차트",
                    ar: "مخطط الأعمدة المتراكمة الأساسي",
                },
            },
            // STACKBAR HORIZONTAL
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: {
                    ...CONFIG_STACKBAR_BASE.value,
                    orientation: "horizontal",
                },
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-horizontal",
                link: "vue-ui-stackbar",
                description: {
                    en: "Horizontal layout",
                    fr: "Disposition horizontale",
                    pt: "Layout horizontal",
                    de: "Horizontale Anordnung",
                    zh: "水平布局",
                    ja: "水平レイアウト",
                    es: "Distribución horizontal",
                    ko: "수평 레이아웃",
                    ar: "تخطيط أفقي",
                },
            },
            // STACKBAR DISTRIBUTED
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: {
                    ...CONFIG_STACKBAR_BASE.value,
                    style: {
                        ...CONFIG_STACKBAR_BASE.value.style,
                        chart: {
                            ...CONFIG_STACKBAR_BASE.value.style.chart,
                            bars: {
                                ...CONFIG_STACKBAR_BASE.value.style.chart.bars,
                                distributed: true,
                            },
                        },
                    },
                },
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-basic-distributed",
                link: "vue-ui-stackbar",
                description: {
                    en: "Distributed vertical stack bar",
                    fr: "Barre empilée verticale distribuée",
                    pt: "Barra empilhada vertical distribuída",
                    de: "Verteilte vertikale Stapelleiste",
                    zh: "分布式垂直堆叠柱状图",
                    ja: "分散型垂直スタックバー",
                    es: "Barra apilada vertical distribuida",
                    ko: "분산형 수직 스택 막대",
                    ar: "شريط مكدس رأسي موزع",
                },
            },
            // STACKBAR HORIZONTAL DISTRIBUTED
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: {
                    ...CONFIG_STACKBAR_BASE.value,
                    orientation: "horizontal",
                    style: {
                        ...CONFIG_STACKBAR_BASE.value.style,
                        chart: {
                            ...CONFIG_STACKBAR_BASE.value.style.chart,
                            bars: {
                                ...CONFIG_STACKBAR_BASE.value.style.chart.bars,
                                distributed: true,
                            },
                        },
                    },
                },
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-horizontal-distributed",
                link: "vue-ui-stackbar",
                description: {
                    en: "Distributed horizontal stack bar",
                    fr: "Barre empilée horizontale distribuée",
                    pt: "Barra empilhada horizontal distribuída",
                    de: "Verteilte horizontale Stapelleiste",
                    zh: "分布式水平堆叠柱状图",
                    ja: "分散型水平スタックバー",
                    es: "Barra apilada horizontal distribuida",
                    ko: "분산형 수평 스택 막대",
                    ar: "شريط مكدس أفقي موزع",
                },
            },
            // STACKBAR PERSPECTIVE
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                bars: {
                                    perspective: {
                                        show: true,
                                        direction: "right",
                                        depth: 18,
                                        floor: {
                                            show: true,
                                            color: "#2D353C",
                                            opacity: 0.15,
                                        },
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-perspective",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stacked bars with perspective and a floor",
                    fr: "Barres empilées en perspective avec un sol",
                    pt: "Barras empilhadas em perspectiva com piso",
                    de: "Gestapelte Balken mit Perspektive und Boden",
                    zh: "带底面的透视堆叠柱状图",
                    ja: "床面付きの遠近法の積み上げ棒グラフ",
                    es: "Barras apiladas con perspectiva y suelo",
                    ko: "바닥이 있는 원근 누적 막대 차트",
                    ar: "أعمدة مكدسة بمنظور وأرضية",
                },
            },
            // STACKBAR ROUNDED CORNERS VERTICAL
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                bars: {
                                    borderRadius: 12,
                                },
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-rounded-corners-vertical",
                link: "vue-ui-stackbar",
                description: {
                    en: "Vertical stacked bar with rounded corners",
                    fr: "Barre empilée verticale avec coins arrondis",
                    pt: "Barra empilhada vertical com cantos arredondados",
                    de: "Vertikaler gestapelter Balken mit abgerundeten Ecken",
                    zh: "带圆角的垂直堆叠条形图",
                    ja: "角丸の縦型積み上げ棒グラフ",
                    es: "Barra apilada vertical con esquinas redondeadas",
                    ko: "모서리가 둥근 세로 누적 막대 그래프",
                    ar: "شريط عمودي مكدس بزوايا مستديرة",
                },
            },
            // STACKBAR ROUNDED CORNERS HORIZONTAL
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        orientation: "horizontal",
                        style: {
                            chart: {
                                bars: {
                                    borderRadius: 12,
                                },
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-rounded-corners-horizontal",
                link: "vue-ui-stackbar",
                description: {
                    en: "Horizontal stacked bar with rounded corners",
                    fr: "Barre empilée horizontale avec coins arrondis",
                    pt: "Barra empilhada horizontal com cantos arredondados",
                    de: "Horizontaler gestapelter Balken mit abgerundeten Ecken",
                    zh: "带圆角的水平堆叠条形图",
                    ja: "角丸の横型積み上げ棒グラフ",
                    es: "Barra apilada horizontal con esquinas redondeadas",
                    ko: "모서리가 둥근 가로 누적 막대 그래프",
                    ar: "شريط أفقي مكدس بزوايا مستديرة",
                },
            },
            // STACKBAR MIXED
            {
                dataset: DATASET_STACKBAR_MIXED.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                grid: {
                                    x: {
                                        linesColor: isDarkMode.value
                                            ? "#6A6A6A"
                                            : "#E1E5E8",
                                        showHorizontalLines: true,
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-mixed",
                link: "vue-ui-stackbar",
                description: {
                    en: "Positive and negative values",
                    fr: "Valeurs positives et négatives",
                    pt: "Valores positivos e negativos",
                    de: "Positive und negative Werte",
                    zh: "正值和负值",
                    ja: "正の値と負の値",
                    es: "Valores positivos y negativos",
                    ko: "양수와 음수",
                    ar: "قيم موجبة وسالبة",
                },
            },
            // STACKBAR NO GAP
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: {
                    ...CONFIG_STACKBAR_BASE.value,
                    style: {
                        ...CONFIG_STACKBAR_BASE.value.style,
                        chart: {
                            ...CONFIG_STACKBAR_BASE.value.style.chart,
                            bars: {
                                ...CONFIG_STACKBAR_BASE.value.style.chart.bars,
                                gapRatio: 0,
                            },
                        },
                    },
                },
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-basic-no-gap",
                link: "vue-ui-stackbar",
                description: {
                    en: "Without gaps",
                    fr: "Sans espaces",
                    pt: "Sem lacunas",
                    de: "Ohne Lücken",
                    zh: "没有间隙",
                    ja: "隙間なし",
                    es: "Sin espacios",
                    ko: "간격 없이",
                    ar: "بدون فجوات",
                },
            },
            // STACKBAR BACKGROUND
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: CONFIG_STACKBAR_BASE.value,
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-background",
                link: "vue-ui-stackbar",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // STACKBAR PATTERN
            {
                dataset: DATASET_STACKBAR_BASIC.value,
                config: {
                    ...CONFIG_STACKBAR_BASE.value,
                    style: {
                        ...CONFIG_STACKBAR_BASE.value.style,
                        chart: {
                            ...CONFIG_STACKBAR_BASE.value.style.chart,
                            bars: {
                                ...CONFIG_STACKBAR_BASE.value.style.chart.bars,
                                dataLabels: {
                                    ...CONFIG_STACKBAR_BASE.value.style.chart
                                        .bars.dataLabels,
                                    show: false,
                                },
                            },
                        },
                    },
                },
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-pattern",
                link: "vue-ui-stackbar",
                tags: ["#pattern"],
                pattern: true,
                slot: `<template #pattern="{ seriesIndex, patternId }">
                <!-- Will be applied on all datasets -->
                <!-- Condition specific patterns to the seriesIndex if necessary -->
                <VueUiPattern
                    name="grid"
                    :id="patternId"
                    stroke="#1f77b460"
                    :scale="1"
                />    
            </template>`,
                description: {
                    en: "Using a custom pattern",
                    fr: "Utilisation d'un motif personnalisé",
                    pt: "Usando um padrão personalizado",
                    de: "Verwendung eines benutzerdefinierten Musters",
                    zh: "使用自定义图案",
                    ja: "カスタムパターンの使用",
                    es: "Usando un patrón personalizado",
                    ko: "맞춤형 패턴 사용",
                    ar: "استخدام نمط مخصص",
                },
            },
            // STACKBAR WATERFALL SIMPLE INCREASE
            {
                dataset: DATASET_STACKBAR_WATERFALL_SIMPLE_INCREASE.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: mergeConfigs({
                                    defaultConfig:
                                        CONFIG_WATERFALL_VARIANT.value,
                                    userConfig: {
                                        colors: {
                                            useSeriesColor: false,
                                        },
                                    },
                                }),
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-simple-increase",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, simple increase. One segment per step, only positive changes.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL SIMPLE DECREASE
            {
                dataset: DATASET_STACKBAR_WATERFALL_SIMPLE_DECREASE.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: mergeConfigs({
                                    defaultConfig:
                                        CONFIG_WATERFALL_VARIANT.value,
                                    userConfig: {
                                        colors: {
                                            useSeriesColor: false,
                                        },
                                    },
                                }),
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-simple-decrease",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, simple decrease. One segment per step, only negative changes.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL STACKED POSITIVE
            {
                dataset: DATASET_STACKBAR_WATERFALL_STACKED_POSITIVE.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-stacked-positive",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, several segments stacked in the same positive direction.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL STACKED NEGATIVE
            {
                dataset: DATASET_STACKBAR_WATERFALL_STACKED_NEGATIVE.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-stacked-negative",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, several segments stacked in the same negative direction.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL MIXED SIGNS IN A SINGLE STEP
            {
                dataset: DATASET_STACKBAR_WATERFALL_MIXED_SINGLE_STEP.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-mixed-signs-single-step",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, mixed signs in a single step: positives above the incoming balance, negatives below it.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL ZERO CHANGE VISIBLE SEGMENTS
            {
                dataset: DATASET_STACKBAR_ZERO_CHANGE_VISIBLE_SEGMENTS.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-zero-change-visible-seg",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, zero net change with visible segments.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL AUTO SUBTOTALS AND TOTALS
            {
                dataset: DATASET_STACKBAR_AUTO_SUBTOTALS_AND_TOTALS.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-auto-totals",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, where both types work explicitely supplied segments.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL EXPLICIT RESET
            {
                dataset: DATASET_STACKBAR_EXPLICIT_RESET.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-explicit-reset",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, explicit balance reset. Notice how the revised total replaces 180 with 150.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL ADJUSTED SUBTOTAL WITH BREAKDOWN
            {
                dataset: DATASET_STACKBAR_SUBTOTAL_BREAKDOWN.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-subtotal-breakdown",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall. A subtotal with a provided series resets the balance.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL NEGATIVE START BALANCE
            {
                dataset: DATASET_STACKBAR_NEGATIVE_START_BALANCE.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: mergeConfigs({
                                    defaultConfig:
                                        CONFIG_WATERFALL_VARIANT.value,
                                    userConfig: {
                                        colors: {
                                            useSeriesColor: false,
                                        },
                                    },
                                }),
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-neg-start",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall. Starts below zero and eventually becomes positive.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL CROSSING ZERO BOTH DIRECTIONS
            {
                dataset: DATASET_STACKBAR_CROSSING_ZERO.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: mergeConfigs({
                                    defaultConfig:
                                        CONFIG_WATERFALL_VARIANT.value,
                                    userConfig: {
                                        colors: {
                                            useSeriesColor: false,
                                        },
                                    },
                                }),
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-crossing-zero",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, crosing zero in both directions",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL NEGATIVE TOTAL BREAKDOWN
            {
                dataset: DATASET_STACKBAR_NEGATIVE_TOTAL_BREAKDOWN.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-negatove-breakdown",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, negative total with breakdown",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL MIXED SIGNS INSIDE ABSOLUTE TOTAL
            {
                dataset:
                    DATASET_STACKBAR_WATERFALL_MIXED_INSIDE_ABSOLUTE_TOTAL.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-mixed-total",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, positive and negative segments diverge from zero.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL SPARSE AND ZERO SEGMENTS
            {
                dataset:
                    DATASET_STACKBAR_WATERFALL_SPARSE_AND_ZERO_SEGMENTS.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-sparse-and-zero",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, different segment groups appear at different steps.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL CUSTOM
            {
                dataset: DATASET_STACKBAR_WATERFALL_CUSTOM.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-custom",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, per-segment and per-step customization",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // STACKBAR WATERFALL OMITTED STEP TYPES
            {
                dataset: DATASET_STACKBAR_WATERFALL_OMITTED_STEP_TYPES.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STACKBAR_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                waterfall: CONFIG_WATERFALL_VARIANT.value,
                            },
                        },
                    },
                }),
                component: "VueUiStackbar",
                icon: "chartStackbar",
                id: "stack-bar-waterfall-omitted-steps",
                link: "vue-ui-stackbar",
                description: {
                    en: "Stackbar waterfall, omitted step types: first step defaults to total, following steps default to change.",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // NESTED DONUTS BASIC
            {
                dataset: DATASET_NESTED_DONUTS_BASIC.value,
                config: {
                    ...CONFIG_NESTED_DONUTS_BASE.value,
                    style: {
                        ...CONFIG_NESTED_DONUTS_BASE.value.style,
                        chart: {
                            ...CONFIG_NESTED_DONUTS_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_NESTED_DONUTS_BASE.value.style.chart
                                    .layout,
                                labels: {
                                    ...CONFIG_NESTED_DONUTS_BASE.value.style
                                        .chart.layout.labels,
                                    dataLabels: {
                                        ...CONFIG_NESTED_DONUTS_BASE.value.style
                                            .chart.layout.labels.dataLabels,
                                        donutNameOffsetY: -6,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiNestedDonuts",
                icon: "chartNestedDonuts",
                id: "nested-donuts-basic",
                link: "vue-ui-nested-donuts",
                description: {
                    en: "Basic nested donuts chart",
                    fr: "Graphique de beignets imbriqués de base",
                    pt: "Gráfico de rosquinhas aninhadas básico",
                    de: "Grundlegendes verschachteltes Donut-Diagramm",
                    zh: "基本嵌套圆环图",
                    ja: "基本的なネストドーナツチャート",
                    es: "Gráfico de donas anidadas básico",
                    ko: "기본 중첩 도넛 차트",
                    ar: "مخطط الكعكات المتداخلة الأساسي",
                },
            },
            // NESTED PIES
            {
                dataset: DATASET_NESTED_DONUTS_BASIC.value,
                config: {
                    ...CONFIG_NESTED_DONUTS_BASE.value,
                    style: {
                        ...CONFIG_NESTED_DONUTS_BASE.value.style,
                        chart: {
                            ...CONFIG_NESTED_DONUTS_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_NESTED_DONUTS_BASE.value.style.chart
                                    .layout,
                                donut: {
                                    spacingRatio: 1,
                                },
                                labels: {
                                    ...CONFIG_NESTED_DONUTS_BASE.value.style
                                        .chart.layout.labels,
                                    dataLabels: {
                                        ...CONFIG_NESTED_DONUTS_BASE.value.style
                                            .chart.layout.labels.dataLabels,
                                        donutNameOffsetY: -6,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiNestedDonuts",
                icon: "chartNestedDonuts",
                id: "nested-pies",
                link: "vue-ui-nested-donuts",
                description: {
                    en: "Nested pies chart",
                    fr: "Graphique de secteurs imbriqués",
                    pt: "Gráfico de tortas aninhadas",
                    de: "Verschachteltes Kreisdiagramm",
                    zh: "嵌套饼图",
                    ja: "ネストされた円グラフ",
                    es: "Gráfico de tartas anidadas",
                    ko: "중첩 파이 차트",
                    ar: "مخطط الفطائر المتداخلة",
                },
            },
            // NESTED DONUTS QUAD
            {
                dataset: DATASET_NESTED_DONUTS_QUAD.value,
                config: {
                    ...CONFIG_NESTED_DONUTS_BASE.value,
                    style: {
                        ...CONFIG_NESTED_DONUTS_BASE.value.style,
                        chart: {
                            ...CONFIG_NESTED_DONUTS_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_NESTED_DONUTS_BASE.value.style.chart
                                    .layout,
                                labels: {
                                    ...CONFIG_NESTED_DONUTS_BASE.value.style
                                        .chart.layout.labels,
                                    dataLabels: {
                                        ...CONFIG_NESTED_DONUTS_BASE.value.style
                                            .chart.layout.labels.dataLabels,
                                        offsetX: -10,
                                        offsetY: -10,
                                        donutNameOffsetY: -3,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiNestedDonuts",
                icon: "chartNestedDonuts",
                id: "nested-donuts-quad",
                link: "vue-ui-nested-donuts",
                description: {
                    en: "With more series",
                    fr: "Avec plus de séries",
                    pt: "Com mais séries",
                    de: "Mit mehr Serien",
                    zh: "含更多系列",
                    ja: "より多くのシリーズで",
                    es: "Con más series",
                    ko: "더 많은 시리즈 포함",
                    ar: "مع المزيد من السلاسل",
                },
            },
            // NESTED PIES QUAD
            {
                dataset: DATASET_NESTED_DONUTS_QUAD.value,
                config: {
                    ...CONFIG_NESTED_DONUTS_BASE.value,
                    style: {
                        ...CONFIG_NESTED_DONUTS_BASE.value.style,
                        chart: {
                            ...CONFIG_NESTED_DONUTS_BASE.value.style.chart,
                            useGradient: false,
                            layout: {
                                ...CONFIG_NESTED_DONUTS_BASE.value.style.chart
                                    .layout,
                                donut: {
                                    spacingRatio: 1,
                                },
                                labels: {
                                    ...CONFIG_NESTED_DONUTS_BASE.value.style
                                        .chart.layout.labels,
                                    dataLabels: {
                                        ...CONFIG_NESTED_DONUTS_BASE.value.style
                                            .chart.layout.labels.dataLabels,
                                        offsetX: -20,
                                        offsetY: -20,
                                        donutNameOffsetY: 10,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiNestedDonuts",
                icon: "chartNestedDonuts",
                id: "nested-pies-quad-no-gradient",
                link: "vue-ui-nested-donuts",
                description: {
                    en: "With more series, pies, no gradient",
                    fr: "Avec plus de séries, secteurs, sans dégradé",
                    pt: "Com mais séries, tortas, sem gradiente",
                    de: "Mit mehr Serien, Kreise, ohne Verlauf",
                    zh: "含更多系列、饼图、无渐变",
                    ja: "より多くのシリーズ、円グラフ、グラデーションなし",
                    es: "Con más series, tartas, sin degradado",
                    ko: "더 많은 시리즈, 파이, 그라디언트 없음",
                    ar: "مع المزيد من السلاسل والفطائر، بدون تدرج",
                },
            },
            // NESTED DONUTS BREAKDOWN
            {
                dataset: DATASET_NESTED_DONUTS_BREADKDOWN.value,
                config: {
                    ...CONFIG_NESTED_DONUTS_BASE.value,
                    style: {
                        ...CONFIG_NESTED_DONUTS_BASE.value.style,
                        chart: {
                            ...CONFIG_NESTED_DONUTS_BASE.value.style.chart,
                            tooltip: {
                                ...CONFIG_NESTED_DONUTS_BASE.value.style.chart
                                    .tooltip,
                                showAllItemsAtIndex: false,
                            },
                            layout: {
                                ...CONFIG_NESTED_DONUTS_BASE.value.style.chart
                                    .layout,
                                labels: {
                                    ...CONFIG_NESTED_DONUTS_BASE.value.style
                                        .chart.layout.labels,
                                    dataLabels: {
                                        ...CONFIG_NESTED_DONUTS_BASE.value.style
                                            .chart.layout.labels.dataLabels,
                                        donutNameOffsetY: -6,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiNestedDonuts",
                icon: "chartNestedDonuts",
                id: "nested-donuts-breakdown",
                link: "vue-ui-nested-donuts",
                description: {
                    en: "Breakdown on the external ring",
                    fr: "Répartition sur l'anneau extérieur",
                    pt: "Detalhamento no anel externo",
                    de: "Aufschlüsselung auf dem äußeren Ring",
                    zh: "在外环上的分解",
                    ja: "外側リングの内訳",
                    es: "Desglose en el anillo externo",
                    ko: "외부 링의 분해",
                    ar: "تفصيل على الحلقة الخارجية",
                },
            },
            // NESTED DONUTS BACKGROUND
            {
                dataset: DATASET_NESTED_DONUTS_BASIC.value,
                config: {
                    ...CONFIG_NESTED_DONUTS_BASE.value,
                    style: {
                        ...CONFIG_NESTED_DONUTS_BASE.value.style,
                        chart: {
                            ...CONFIG_NESTED_DONUTS_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_NESTED_DONUTS_BASE.value.style.chart
                                    .layout,
                                labels: {
                                    ...CONFIG_NESTED_DONUTS_BASE.value.style
                                        .chart.layout.labels,
                                    dataLabels: {
                                        ...CONFIG_NESTED_DONUTS_BASE.value.style
                                            .chart.layout.labels.dataLabels,
                                        donutNameOffsetY: -6,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiNestedDonuts",
                icon: "chartNestedDonuts",
                id: "nested-donuts-background",
                link: "vue-ui-nested-donuts",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // WAFFLE BASIC
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: CONFIG_WAFFLE_BASE.value,
                component: "VueUiWaffle",
                icon: "chartWaffle",
                id: "waffle-basic",
                link: "vue-ui-waffle",
                description: {
                    en: "Basic waffle chart",
                    fr: "Graphique en gaufre de base",
                    pt: "Gráfico de waffle básico",
                    de: "Grundlegendes Waffeldiagramm",
                    zh: "基本华夫图",
                    ja: "基本ワッフルチャート",
                    es: "Gráfico de waffle básico",
                    ko: "기본 와플 차트",
                    ar: "مخطط الوافل الأساسي",
                },
            },
            // WAFFLE VERTICAL
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_WAFFLE_BASE.value,
                    style: {
                        ...CONFIG_WAFFLE_BASE.value.style,
                        chart: {
                            ...CONFIG_WAFFLE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_WAFFLE_BASE.value.style.chart.layout,
                                grid: {
                                    ...CONFIG_WAFFLE_BASE.value.style.chart
                                        .layout.grid,
                                    vertical: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiWaffle",
                icon: "chartWaffle",
                id: "waffle-vertical",
                link: "vue-ui-waffle",
                description: {
                    en: "Vertical layout",
                    fr: "Disposition verticale",
                    pt: "Layout vertical",
                    de: "Vertikales Layout",
                    zh: "垂直布局",
                    ja: "縦向きレイアウト",
                    es: "Distribución vertical",
                    ko: "세로 레이아웃",
                    ar: "تخطيط عمودي",
                },
            },
            // WAFFLE ROUNDED CELLS
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_WAFFLE_BASE.value,
                    style: {
                        ...CONFIG_WAFFLE_BASE.value.style,
                        chart: {
                            ...CONFIG_WAFFLE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_WAFFLE_BASE.value.style.chart.layout,
                                grid: {
                                    ...CONFIG_WAFFLE_BASE.value.style.chart
                                        .layout.grid,
                                    size: 10,
                                    spaceBetween: 10,
                                },
                                rect: {
                                    ...CONFIG_WAFFLE_BASE.value.style.chart
                                        .layout.rect,
                                    useGradient: true,
                                    rounding: 24,
                                },
                            },
                        },
                    },
                },
                component: "VueUiWaffle",
                icon: "chartWaffle",
                id: "waffle-rounded",
                link: "vue-ui-waffle",
                description: {
                    en: "Rounded cells",
                    fr: "Cellules arrondies",
                    pt: "Células arredondadas",
                    de: "Abgerundete Zellen",
                    zh: "圆角单元格",
                    ja: "丸みのあるセル",
                    es: "Celdas redondeadas",
                    ko: "둥근 셀",
                    ar: "خلايا مستديرة",
                },
            },
            // WAFFLE LABELS
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_WAFFLE_BASE.value,
                    style: {
                        ...CONFIG_WAFFLE_BASE.value.style,
                        chart: {
                            ...CONFIG_WAFFLE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_WAFFLE_BASE.value.style.chart.layout,
                                labels: {
                                    captions: {
                                        show: true,
                                        showSerieName: true,
                                        fontSize: 16,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiWaffle",
                icon: "chartWaffle",
                id: "waffle-labels",
                link: "vue-ui-waffle",
                description: {
                    en: "With labels",
                    fr: "Avec étiquettes",
                    pt: "Com etiquetas",
                    de: "Mit Beschriftungen",
                    zh: "带标签",
                    ja: "ラベル付き",
                    es: "Con etiquetas",
                    ko: "레이블 포함",
                    ar: "مع تسميات",
                },
            },
            // WAFFLE MERGED
            {
                dataset: DATASET_DONUT_BASIC.value,
                config: {
                    ...CONFIG_WAFFLE_BASE.value,
                    style: {
                        ...CONFIG_WAFFLE_BASE.value.style,
                        chart: {
                            ...CONFIG_WAFFLE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_WAFFLE_BASE.value.style.chart.layout,
                                rect: {
                                    merged: true,
                                },
                                labels: {
                                    captions: {
                                        show: true,
                                        showSerieName: true,
                                        fontSize: 16,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiWaffle",
                icon: "chartWaffle",
                id: "waffle-merged",
                link: "vue-ui-waffle",
                description: {
                    en: "With merged cells",
                    fr: "Avec des cellules fusionnées",
                    pt: "Com células mescladas",
                    de: "Mit zusammengeführten Zellen",
                    zh: "使用合并单元格",
                    ja: "セルを結合",
                    es: "Con celdas combinadas",
                    ko: "병합된 셀 사용",
                    ar: "مع خلايا مدمجة",
                },
            },
            // VERTICAL BAR BASIC
            {
                dataset: DATASET_VERTICAL_BAR_BASE.value,
                config: CONFIG_VERTICAL_BAR_BASIC.value,
                component: "VueUiHorizontalBar",
                icon: "chartVerticalBar",
                id: "horizontal-bar-basic",
                link: "vue-ui-horizontal-bar",
                description: {
                    en: "Sorted horizontal histogram",
                    fr: "Histogramme horizontal trié",
                    pt: "Histograma horizontal ordenado",
                    de: "Sortiertes horizontales Histogramm",
                    zh: "已排序的水平直方图",
                    ja: "ソートされた水平ヒストグラム",
                    es: "Histograma horizontal ordenado",
                    ko: "정렬된 가로 히스토그램",
                    ar: "مدرج تكراري أفقي مُرتَّب",
                },
            },
            // VERTICAL BAR MIXED
            {
                dataset: DATASET_VERTICAL_BAR_MIXED.value,
                config: CONFIG_VERTICAL_BAR_BASIC.value,
                component: "VueUiHorizontalBar",
                icon: "chartVerticalBar",
                id: "horizontal-bar-mixed",
                link: "vue-ui-horizontal-bar",
                description: {
                    en: "Positive and negative values",
                    fr: "Valeurs positives et négatives",
                    pt: "Valores positivos e negativos",
                    de: "Positive und negative Werte",
                    zh: "正值和负值",
                    ja: "正の値と負の値",
                    es: "Valores positivos y negativos",
                    ko: "양수와 음수 값",
                    ar: "قيم موجبة وسالبة",
                },
            },
            // VERTICAL BAR NO GAP NO GRADIENT
            {
                dataset: DATASET_VERTICAL_BAR_BASE.value,
                config: {
                    ...CONFIG_VERTICAL_BAR_BASIC.value,
                    style: {
                        ...CONFIG_VERTICAL_BAR_BASIC.value.style,
                        chart: {
                            ...CONFIG_VERTICAL_BAR_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_VERTICAL_BAR_BASIC.value.style.chart
                                    .layout,
                                bars: {
                                    ...CONFIG_VERTICAL_BAR_BASIC.value.style
                                        .chart.layout.bars,
                                    useGradient: false,
                                    gap: 0,
                                    borderRadius: 0,
                                },
                            },
                        },
                    },
                },
                component: "VueUiHorizontalBar",
                icon: "chartVerticalBar",
                id: "horizontal-bar-no-gap-no-gradient",
                link: "vue-ui-horizontal-bar",
                description: {
                    en: "No gap, no gradient",
                    fr: "Pas d’interstice, pas de dégradé",
                    pt: "Sem espaço, sem gradiente",
                    de: "Kein Abstand, kein Verlauf",
                    zh: "无间隙，无渐变",
                    ja: "隙間なし、グラデーションなし",
                    es: "Sin espacio, sin degradado",
                    ko: "간격 없음, 그라데이션 없음",
                    ar: "بدون فجوة، بدون تدرج",
                },
            },
            // VERTICAL BAR NO GAP NO GRADIENT SORTED ASC
            {
                dataset: DATASET_VERTICAL_BAR_BASE.value,
                config: {
                    ...CONFIG_VERTICAL_BAR_BASIC.value,
                    style: {
                        ...CONFIG_VERTICAL_BAR_BASIC.value.style,
                        chart: {
                            ...CONFIG_VERTICAL_BAR_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_VERTICAL_BAR_BASIC.value.style.chart
                                    .layout,
                                bars: {
                                    ...CONFIG_VERTICAL_BAR_BASIC.value.style
                                        .chart.layout.bars,
                                    borderRadius: 3,
                                    height: 20,
                                    sort: "asc",
                                },
                            },
                        },
                    },
                },
                component: "VueUiHorizontalBar",
                icon: "chartVerticalBar",
                id: "horizontal-bar-no-gap-no-gradient-inverse-sort",
                link: "vue-ui-horizontal-bar",
                description: {
                    en: "Thinner bars, inverse sort",
                    fr: "Barres plus fines, tri inversé",
                    pt: "Barras mais finas, ordenação inversa",
                    de: "Dünnere Balken, umgekehrte Sortierung",
                    zh: "更细的条形，逆序排列",
                    ja: "細いバー、逆順ソート",
                    es: "Barras más delgadas, orden inverso",
                    ko: "더 얇은 막대, 역순 정렬",
                    ar: "أعمدة أرق، ترتيب عكسي",
                },
            },
            // VERTICAL BAR WITH GUTTERS
            {
                dataset: DATASET_HORIZONTAL_BAR_LONG.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_VERTICAL_BAR_BASIC.value,
                    userConfig: {
                        style: {
                            chart: {
                                layout: {
                                    bars: {
                                        rowColor: isDarkMode.value
                                            ? "#3A3A3A"
                                            : "#E1E5E8",
                                    },
                                    separators: { show: false },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiHorizontalBar",
                icon: "chartVerticalBar",
                id: "horizontal-bar-with-gutters",
                link: "vue-ui-horizontal-bar",
                description: {
                    en: "With visible gutters to temper white space when long names are present.",
                    fr: "Avec des gouttières visibles pour atténuer les espaces vides lorsque des noms longs sont présents.",
                    pt: "Com espaçamentos visíveis para equilibrar o espaço em branco quando há nomes longos.",
                    de: "Mit sichtbaren Zwischenräumen, um den Weißraum auszugleichen, wenn lange Namen vorhanden sind.",
                    zh: "当存在较长名称时，通过可见的间距来平衡空白空间。",
                    ja: "長い名前がある場合に余白を調整するための可視ガター付き。",
                    es: "Con separaciones visibles para equilibrar el espacio en blanco cuando hay nombres largos.",
                    ko: "긴 이름이 있을 때 여백을 완화하기 위해 보이는 간격을 사용합니다.",
                    ar: "مع فواصل مرئية لتقليل الفراغات عندما تكون الأسماء طويلة.",
                },
            },
            // HORIZONTAL BAR MINIMALIST
            {
                dataset: DATASET_HORIZONTAL_BAR_LONG.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_VERTICAL_BAR_BASIC.value,
                    userConfig: {
                        style: {
                            chart: {
                                layout: {
                                    bars: {
                                        useStroke: true,
                                        fillOpacity: 0,
                                        useGradient: false,
                                        underlayerColor: isDarkMode.value
                                            ? "#2A2A2A"
                                            : "#FFFFFF",
                                    },
                                    separators: { show: false },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiHorizontalBar",
                icon: "chartVerticalBar",
                id: "horizontal-bar-minimalist",
                link: "vue-ui-horizontal-bar",
                description: {
                    en: "Borders only",
                    fr: "Juste avec les bordures",
                    pt: "Apenas bordas",
                    de: "Nur Rahmen",
                    zh: "仅边框",
                    ja: "枠線のみ",
                    es: "Solo bordes",
                    ko: "테두리만",
                    ar: "الحدود فقط",
                },
            },
            // VERTICAL BAR BACKGROUND
            {
                dataset: DATASET_VERTICAL_BAR_BASE.value,
                config: CONFIG_VERTICAL_BAR_BASIC.value,
                component: "VueUiHorizontalBar",
                icon: "chartVerticalBar",
                id: "horizontal-bar-background",
                link: "vue-ui-horizontal-bar",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // VERTICAL BAR PATTERN
            {
                dataset: DATASET_VERTICAL_BAR_BASE.value,
                config: CONFIG_VERTICAL_BAR_BASIC.value,
                component: "VueUiHorizontalBar",
                icon: "chartVerticalBar",
                id: "horizontal-bar-pattern",
                link: "vue-ui-horizontal-bar",
                tags: ["#pattern"],
                slot: `<template #pattern="{ seriesIndex, patternId }">
                <!-- Will be applied on all datasets -->
                <!-- Condition specific patterns to the seriesIndex if necessary -->
                <VueUiPattern
                    name="grid"
                    :id="patternId"
                    stroke="#1f77b460"
                    :scale="1"
                />    
            </template>`,
                multiPattern: true,
                description: {
                    en: "Using a custom pattern",
                    fr: "Utilisation d'un motif personnalisé",
                    pt: "Usando um padrão personalizado",
                    de: "Verwendung eines benutzerdefinierten Musters",
                    zh: "使用自定义图案",
                    ja: "カスタムパターンの使用",
                    es: "Usando un patrón personalizado",
                    ko: "맞춤형 패턴 사용",
                    ar: "استخدام نمط مخصص",
                },
            },
            // HEATMAP BASIC
            {
                dataset: DATASET_HEATMAP_BASE.value,
                config: CONFIG_HEATMAP_BASIC.value,
                component: "VueUiHeatmap",
                icon: "chartHeatmap",
                id: "heatmap-basic",
                link: "vue-ui-heatmap",
                description: {
                    en: "Basic heatmap chart",
                    fr: "Graphique de carte thermique de base",
                    pt: "Gráfico de mapa de calor básico",
                    de: "Grundlegendes Heatmap-Diagramm",
                    zh: "基本热图图表",
                    ja: "基本的なヒートマップチャート",
                    es: "Gráfico de mapa de calor básico",
                    ko: "기본 히트맵 차트",
                    ar: "مخطط خريطة حرارية أساسي",
                },
            },
            // HEATMAP NO GAP
            {
                dataset: DATASET_HEATMAP_BASE.value,
                config: {
                    ...CONFIG_HEATMAP_BASIC.value,
                    style: {
                        ...CONFIG_HEATMAP_BASIC.value.style,
                        layout: {
                            ...CONFIG_HEATMAP_BASIC.value.style.layout,
                            cells: {
                                ...CONFIG_HEATMAP_BASIC.value.style.layout
                                    .cells,
                                spacing: 0,
                                columnTotal: {
                                    ...CONFIG_HEATMAP_BASIC.value.style.layout
                                        .cells.columnTotal,
                                    value: {
                                        ...CONFIG_HEATMAP_BASIC.value.style
                                            .layout.cells.columnTotal.value,
                                        offsetY: 20,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiHeatmap",
                icon: "chartHeatmap",
                id: "heatmap-no-gap",
                link: "vue-ui-heatmap",
                description: {
                    en: "No gap",
                    fr: "Sans interstice",
                    pt: "Sem intervalo",
                    de: "Ohne Lücke",
                    zh: "无间隙",
                    ja: "隙間なし",
                    es: "Sin espacio",
                    ko: "간격 없음",
                    ar: "بدون فجوة",
                },
            },
            // HEATMAP BASIC
            {
                dataset: DATASET_HEATMAP_BASE.value,
                config: {
                    ...CONFIG_HEATMAP_BASIC.value,
                    style: {
                        ...CONFIG_HEATMAP_BASIC.value.style,
                        layout: {
                            ...CONFIG_HEATMAP_BASIC.value.style.layout,
                            crosshairs: {
                                show: true,
                                stroke: isDarkMode.value
                                    ? "#CCCCCC"
                                    : "#1A1A1A",
                                strokeWidth: 2,
                                strokeDasharray: 4,
                            },
                        },
                    },
                },
                component: "VueUiHeatmap",
                icon: "chartHeatmap",
                id: "heatmap-crosshairs",
                link: "vue-ui-heatmap",
                description: {
                    en: "With crosshairs",
                    fr: "Avec lignes de repérage",
                    pt: "Com linhas de referência",
                    de: "Mit Fadenkreuzlinien",
                    zh: "带有十字参考线",
                    ja: "クロスヘア付き",
                    es: "Con líneas de referencia",
                    ko: "십자 기준선 포함",
                    ar: "مع خطوط إرشادية",
                },
            },
            // GAUGE BASIC
            {
                dataset: DATASET_GAUGE_BASIC.value,
                config: CONFIG_GAUGE_BASE.value,
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-basic",
                link: "vue-ui-gauge",
                description: {
                    en: "Basic gauge chart",
                    fr: "Graphique de jauge de base",
                    pt: "Gráfico de medidor básico",
                    de: "Grundlegendes Messdiagramm",
                    zh: "基础仪表图",
                    ja: "基本ゲージチャート",
                    es: "Gráfico de medidor básico",
                    ko: "기본 게이지 차트",
                    ar: "مخطط عداد أساسي",
                },
            },
            // GAUGE MIXED
            {
                dataset: DATASET_GAUGE_MIXED.value,
                config: CONFIG_GAUGE_BASE.value,
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-mixed-scale",
                link: "vue-ui-gauge",
                description: {
                    en: "Gauge chart with mixed scale",
                    fr: "Graphique de jauge avec échelle mixte",
                    pt: "Gráfico de medidor com escala mista",
                    de: "Messdiagramm mit gemischter Skala",
                    zh: "带混合刻度的仪表图",
                    ja: "混合スケールのゲージチャート",
                    es: "Gráfico de medidor con escala mixta",
                    ko: "혼합 스케일 게이지 차트",
                    ar: "مخطط عداد بمقياس مختلط",
                },
            },
            // GAUGE ROUNDED POINTER
            {
                dataset: DATASET_GAUGE_BASIC.value,
                config: {
                    ...CONFIG_GAUGE_BASE.value,
                    style: {
                        ...CONFIG_GAUGE_BASE.value.style,
                        chart: {
                            ...CONFIG_GAUGE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_GAUGE_BASE.value.style.chart.layout,
                                pointer: {
                                    ...CONFIG_GAUGE_BASE.value.style.chart
                                        .layout.pointer,
                                    type: "rounded",
                                },
                            },
                        },
                    },
                },
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-pointer-rounded",
                link: "vue-ui-gauge",
                description: {
                    en: "With rounded pointer",
                    fr: "Avec pointeur arrondi",
                    pt: "Com ponteiro arredondado",
                    de: "Mit abgerundetem Zeiger",
                    zh: "带圆形指针",
                    ja: "丸みを帯びたポインタ付き",
                    es: "Con puntero redondeado",
                    ko: "둥근 포인터 포함",
                    ar: "بمؤشر دائري",
                },
            },
            // GAUGE LARGER
            {
                dataset: DATASET_GAUGE_BASIC.value,
                config: {
                    ...CONFIG_GAUGE_BASE.value,
                    style: {
                        ...CONFIG_GAUGE_BASE.value.style,
                        chart: {
                            ...CONFIG_GAUGE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_GAUGE_BASE.value.style.chart.layout,
                                track: {
                                    size: 5,
                                },
                                pointer: {
                                    ...CONFIG_GAUGE_BASE.value.style.chart
                                        .layout.pointer,
                                    useRatingColor: false,
                                    color: isDarkMode.value
                                        ? colors.value.bg
                                        : "#3A3A3A",
                                },
                            },
                        },
                    },
                },
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-larger",
                link: "vue-ui-gauge",
                description: {
                    en: "Wider",
                    fr: "Plus large",
                    pt: "Mais largo",
                    de: "Breiter",
                    zh: "更宽",
                    ja: "より広い",
                    es: "Más ancho",
                    ko: "더 넓은",
                    ar: "أوسع",
                },
            },
            // GAUGE SINGLE WITH HUGE LABEL
            // {
            //     dataset: DATASET_GAUGE_SINGLE.value,
            //     config: {
            //         ...CONFIG_GAUGE_BASE.value,
            //         style: {
            //             ...CONFIG_GAUGE_BASE.value.style,
            //             chart: {
            //                 ...CONFIG_GAUGE_BASE.value.style.chart,
            //                 layout: {
            //                     ...CONFIG_GAUGE_BASE.value.style.chart.layout,
            //                     radiusRatio: 0.8,
            //                     segmentNames: {
            //                         fontSize: 44
            //                     }
            //                 }
            //             }
            //         }
            //     },
            //     component: 'VueUiGauge',
            //     icon: 'chartGauge',
            //     id: 'gaueg-single',
            //     link: 'vue-ui-gauge',
            //     description: {
            //         en: "Single segment with huge name label",
            //         fr: "Segment unique avec une étiquette de nom énorme",
            //         pt: "Segmento único com um rótulo de nome enorme",
            //         de: "Einzelnes Segment mit riesigem Namenslabel",
            //         zh: "带有巨大名称标签的单个段",
            //         ja: "巨大な名前ラベルを持つ単一セグメント",
            //         es: "Segmento único con una etiqueta de nombre enorme",
            //         ko: "큰 이름 레이블이 있는 단일 세그먼트",
            //         ar: "قطاع واحد يحمل تسمية اسم كبيرة"
            //     }
            // },
            // GAUGE SINGLE WITH TEXT ONLY
            {
                dataset: DATASET_GAUGE_SINGLE_TEXT.value,
                config: {
                    ...CONFIG_GAUGE_BASE.value,
                    style: {
                        ...CONFIG_GAUGE_BASE.value.style,
                        chart: {
                            ...CONFIG_GAUGE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_GAUGE_BASE.value.style.chart.layout,
                                radiusRatio: 0.8,
                                track: {
                                    size: 0,
                                },
                                markers: {
                                    ...CONFIG_GAUGE_BASE.value.style.chart
                                        .layout.markers,
                                    offsetY: 40,
                                },
                                segmentNames: {
                                    fontSize: 55,
                                },
                                pointer: {
                                    ...CONFIG_GAUGE_BASE.value.style.chart
                                        .layout.pointer,
                                    size: 1.1,
                                },
                                segmentSeparators: {
                                    show: true,
                                    stroke: colors.value.gridStrokeLight,
                                    offsetOut: 36,
                                    offsetIn: 150,
                                },
                            },
                        },
                    },
                },
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-text-only",
                link: "vue-ui-gauge",
                description: {
                    en: "Text only",
                    fr: "Texte uniquement",
                    pt: "Somente texto",
                    de: "Nur Text",
                    zh: "仅文本",
                    ja: "テキストのみ",
                    es: "Solo texto",
                    ko: "텍스트만",
                    ar: "نص فقط",
                },
            },
            // GAUGE SINGLE WITH EMOJIS
            {
                dataset: DATASET_GAUGE_EMOJIS.value,
                config: {
                    ...CONFIG_GAUGE_BASE.value,
                    style: {
                        ...CONFIG_GAUGE_BASE.value.style,
                        chart: {
                            ...CONFIG_GAUGE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_GAUGE_BASE.value.style.chart.layout,
                                radiusRatio: 0.8,
                                track: {
                                    size: 0,
                                },
                                markers: {
                                    ...CONFIG_GAUGE_BASE.value.style.chart
                                        .layout.markers,
                                    offsetY: 40,
                                },
                                segmentNames: {
                                    fontSize: 55,
                                },
                                pointer: {
                                    ...CONFIG_GAUGE_BASE.value.style.chart
                                        .layout.pointer,
                                    size: 1.1,
                                },
                                segmentSeparators: {
                                    show: true,
                                    stroke: colors.value.gridStrokeLight,
                                    offsetOut: 36,
                                    offsetIn: 150,
                                },
                            },
                        },
                    },
                },
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-emojis",
                link: "vue-ui-gauge",
                description: {
                    en: "Emojis only",
                    fr: "Emojis uniquement",
                    pt: "Apenas emojis",
                    de: "Nur Emojis",
                    zh: "仅表情符号",
                    ja: "絵文字のみ",
                    es: "Solo emojis",
                    ko: "이모지만",
                    ar: "إيموجيات فقط",
                },
            },
            // GAUGE WITH SEPARATORS
            {
                dataset: {
                    ...DATASET_GAUGE_BASIC.value,
                    series: DATASET_GAUGE_BASIC.value.series.map((s) => {
                        return {
                            ...s,
                            name: s.name.toUpperCase(),
                        };
                    }),
                },
                config: {
                    ...CONFIG_GAUGE_BASE.value,
                    style: {
                        ...CONFIG_GAUGE_BASE.value.style,
                        chart: {
                            ...CONFIG_GAUGE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_GAUGE_BASE.value.style.chart.layout,
                                radiusRatio: 0.8,
                                segmentNames: {
                                    fontSize: 20,
                                },
                                segmentSeparators: {
                                    show: true,
                                    stroke: colors.value.gridStrokeLight,
                                    offsetOut: 36,
                                },
                                markers: {
                                    ...CONFIG_GAUGE_BASE.value.style.chart
                                        .layout.markers,
                                    offsetY: 36,
                                },
                            },
                        },
                    },
                },
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-separators",
                link: "vue-ui-gauge",
                description: {
                    en: "With segment separators",
                    fr: "Avec séparateurs de segments",
                    pt: "Com separadores de segmentos",
                    de: "Mit Segmenttrennzeichen",
                    zh: "带段分隔符",
                    ja: "セグメントセパレーター付き",
                    es: "Con separadores de segmentos",
                    ko: "세그먼트 구분선 포함",
                    ar: "مع فواصل المقاطع",
                },
            },
            // MORE GAUGE WITH SEPARATORS
            {
                dataset: {
                    ...DATASET_GAUGE_MIXED.value,
                    series: DATASET_GAUGE_MIXED.value.series.map((s) => {
                        return {
                            ...s,
                            name: s.name.toUpperCase(),
                        };
                    }),
                },
                config: {
                    ...CONFIG_GAUGE_BASE.value,
                    style: {
                        ...CONFIG_GAUGE_BASE.value.style,
                        chart: {
                            ...CONFIG_GAUGE_BASE.value.style.chart,
                            layout: {
                                ...CONFIG_GAUGE_BASE.value.style.chart.layout,
                                radiusRatio: 0.8,
                                segmentNames: {
                                    fontSize: 50,
                                },
                                segmentSeparators: {
                                    show: true,
                                    stroke: colors.value.gridStrokeLight,
                                    offsetOut: 36,
                                },
                                markers: {
                                    ...CONFIG_GAUGE_BASE.value.style.chart
                                        .layout.markers,
                                    offsetY: 36,
                                },
                                track: {
                                    size: 4,
                                },
                                pointer: {
                                    ...CONFIG_GAUGE_BASE.value.style.chart
                                        .layout.pointer,
                                    useRatingColor: false,
                                    color: isDarkMode.value
                                        ? colors.value.bg
                                        : "#3A3A3A",
                                },
                            },
                        },
                    },
                },
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-separators-2",
                link: "vue-ui-gauge",
                description: {
                    en: "With huge labels and separators",
                    fr: "Avec de grandes étiquettes et des séparateurs",
                    pt: "Com rótulos enormes e separadores",
                    de: "Mit großen Beschriftungen und Trennlinien",
                    zh: "带有大标签和分隔符",
                    ja: "巨大なラベルとセパレーター付き",
                    es: "Con etiquetas grandes y separadores",
                    ko: "큰 레이블과 구분선 포함",
                    ar: "بعلامات كبيرة وفواصل",
                },
            },
            // GAUGE SINGLE WITH HUGE LABEL AND INDICATOR ARC
            // {
            //     dataset: {
            //         ...DATASET_GAUGE_SINGLE.value,
            //         series: [{
            //             ...DATASET_GAUGE_SINGLE.value.series[0],
            //         }]
            //     },
            //     config: {
            //         ...CONFIG_GAUGE_BASE.value,
            //         style: {
            //             ...CONFIG_GAUGE_BASE.value.style,
            //             chart: {
            //                 ...CONFIG_GAUGE_BASE.value.style.chart,
            //                 layout: {
            //                     ...CONFIG_GAUGE_BASE.value.style.chart.layout,
            //                     radiusRatio: 0.8,
            //                     track: {
            //                         size: 0.1,
            //                         useGradient: false
            //                     },
            //                     segmentNames: {
            //                         fontSize: 44
            //                     },
            //                     pointer: {
            //                         show: false
            //                     },
            //                     indicatorArc: {
            //                         show: true,
            //                         radius: 1610,
            //                         fill: lightenHexColor({ hexColor: colors.value.blue, force: 0.2 })
            //                     }
            //                 }
            //             }
            //         }
            //     },
            //     component: 'VueUiGauge',
            //     icon: 'chartGauge',
            //     id: 'gauge-indicator-arc',
            //     link: 'vue-ui-gauge',
            //     description: {
            //         en: "With only a label and arc indicator",
            //         fr: "Avec seulement une étiquette et un indicateur en arc",
            //         pt: "Com apenas um rótulo e um indicador de arco",
            //         de: "Nur mit einem Label und einem Bogenindikator",
            //         zh: "仅带标签和弧形指示器",
            //         ja: "ラベルとアークインジケーターのみ",
            //         es: "Con solo una etiqueta y un indicador de arco",
            //         ko: "레이블과 아크 표시기만 포함",
            //         ar: "بمؤشر قوسي ووسم فقط"
            //     }
            // },
            // GAUGE BACKGROUND
            {
                dataset: DATASET_GAUGE_BASIC.value,
                config: CONFIG_GAUGE_BASE.value,
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-background",
                link: "vue-ui-gauge",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // GAUGE PATTERN
            {
                dataset: DATASET_GAUGE_BASIC.value,
                config: CONFIG_GAUGE_BASE.value,
                component: "VueUiGauge",
                icon: "chartGauge",
                id: "gauge-pattern",
                tags: ["#pattern"],
                slot: `<template #pattern="{ seriesIndex, patternId }">
                <!-- Will be applied on all datasets -->
                <!-- Condition specific patterns to the seriesIndex if necessary -->
                <VueUiPattern
                    name="grid"
                    :id="patternId"
                    stroke="#1f77b460"
                    :scale="1"
                />    
            </template>`,
                link: "vue-ui-gauge",
                multiPattern: true,
                description: {
                    en: "Using a custom pattern",
                    fr: "Utilisation d'un motif personnalisé",
                    pt: "Usando um padrão personalizado",
                    de: "Verwendung eines benutzerdefinierten Musters",
                    zh: "使用自定义图案",
                    ja: "カスタムパターンの使用",
                    es: "Usando un patrón personalizado",
                    ko: "맞춤형 패턴 사용",
                    ar: "استخدام نمط مخصص",
                },
            },
            // ONION BASIC
            {
                dataset: DATASET_ONION_BASE.value,
                config: CONFIG_ONION_BASIC.value,
                component: "VueUiOnion",
                icon: "chartOnion",
                id: "onion-basic",
                link: "vue-ui-onion",
                description: {
                    en: "Basic radial bar chart",
                    fr: "Diagramme à barres radial de base",
                    pt: "Gráfico de barras radial básico",
                    de: "Grundlegendes Radialbalkendiagramm",
                    zh: "基本径向条形图",
                    ja: "基本的な放射状バー チャート",
                    es: "Gráfico de barras radial básico",
                    ko: "기본 방사형 막대 차트",
                    ar: "مخطط شريطي شعاعي أساسي",
                },
            },
            // ONION NO SPACING NO GRADIENT
            {
                dataset: DATASET_ONION_BASE.value,
                config: {
                    ...CONFIG_ONION_BASIC.value,
                    style: {
                        ...CONFIG_ONION_BASIC.value.style,
                        chart: {
                            ...CONFIG_ONION_BASIC.value.style.chart,
                            useGradient: false,
                            layout: {
                                ...CONFIG_ONION_BASIC.value.style.chart.layout,
                                gutter: {
                                    ...CONFIG_ONION_BASIC.value.style.chart
                                        .layout.gutter,
                                    width: 0.85,
                                },
                                track: {
                                    width: 0.85,
                                },
                            },
                        },
                    },
                },
                component: "VueUiOnion",
                icon: "chartOnion",
                id: "onion-no-spacing-no-gradient",
                link: "vue-ui-onion",
                description: {
                    en: "No spacing, no gradient",
                    fr: "Pas d'espacement, pas de dégradé",
                    pt: "Sem espaçamento, sem gradiente",
                    de: "Kein Abstand, kein Farbverlauf",
                    zh: "无间距，无渐变",
                    ja: "間隔なし、グラデーションなし",
                    es: "Sin espaciado, sin degradado",
                    ko: "간격 없음, 그라데이션 없음",
                    ar: "بدون مسافات، بدون تدرج",
                },
            },
            // ONION THINNER TRACKS
            {
                dataset: DATASET_ONION_BASE.value,
                config: {
                    ...CONFIG_ONION_BASIC.value,
                    style: {
                        ...CONFIG_ONION_BASIC.value.style,
                        chart: {
                            ...CONFIG_ONION_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_ONION_BASIC.value.style.chart.layout,
                                gutter: {
                                    ...CONFIG_ONION_BASIC.value.style.chart
                                        .layout.gutter,
                                    width: 0.9,
                                },
                                track: {
                                    width: 0.2,
                                },
                            },
                        },
                    },
                },
                component: "VueUiOnion",
                icon: "chartOnion",
                id: "onion-thinner-tracks",
                link: "vue-ui-onion",
                description: {
                    en: "With thinner tracks",
                    fr: "Avec des pistes plus fines",
                    pt: "Com trilhas mais finas",
                    de: "Mit dünneren Spuren",
                    zh: "带有更细的轨道",
                    ja: "より細いトラック付き",
                    es: "Con pistas más delgadas",
                    ko: "더 얇은 트랙으로",
                    ar: "مع مسارات أرق",
                },
            },
            // ONION BACKGROUND
            {
                dataset: DATASET_ONION_BASE.value,
                config: {
                    ...CONFIG_ONION_BASIC.value,
                    style: {
                        ...CONFIG_ONION_BASIC.value.style,
                        chart: {
                            ...CONFIG_ONION_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_ONION_BASIC.value.style.chart.layout,
                                gutter: {
                                    ...CONFIG_ONION_BASIC.value.style.chart
                                        .layout.gutter,
                                    color: isDarkMode.value
                                        ? "#FFFFFF40"
                                        : "#FFFFFF60",
                                },
                            },
                        },
                    },
                },
                component: "VueUiOnion",
                icon: "chartOnion",
                id: "onion-background",
                link: "vue-ui-onion",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            {
                dataset: DATASET_WORDCLOUD_ENGLISH.value,
                config: {
                    ...CONFIG_WORD_WLOUD_BASIC.value,
                    style: {
                        ...CONFIG_WORD_WLOUD_BASIC.value.style,
                        chart: {
                            ...CONFIG_WORD_WLOUD_BASIC.value.style.chart,
                            words: {
                                ...CONFIG_WORD_WLOUD_BASIC.value.style.chart
                                    .words,
                                angles: [0],
                                randomizeAngles: false,
                                randomness: 0.2,
                                seed: 42,
                            },
                        },
                    },
                },
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-angles-horizontal",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Horizontal words: angles [0]",
                    fr: "Mots horizontaux : angles [0]",
                    pt: "Palavras horizontais: angles [0]",
                    de: "Horizontale Wörter: angles [0]",
                    zh: "水平词语：angles [0]",
                    ja: "横書き：angles [0]",
                    es: "Palabras horizontales: angles [0]",
                    ko: "가로 단어: angles [0]",
                    ar: "كلمات أفقية: angles [0]",
                },
            },
            {
                dataset: DATASET_WORDCLOUD_ENGLISH.value,
                config: {
                    ...CONFIG_WORD_WLOUD_BASIC.value,
                    style: {
                        ...CONFIG_WORD_WLOUD_BASIC.value.style,
                        chart: {
                            ...CONFIG_WORD_WLOUD_BASIC.value.style.chart,
                            words: {
                                ...CONFIG_WORD_WLOUD_BASIC.value.style.chart
                                    .words,
                                angles: [0, -90],
                                randomizeAngles: false,
                                randomness: 0.2,
                                seed: 42,
                            },
                        },
                    },
                },
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-angles-orthogonal",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Alternating horizontal and vertical words: angles [0, -90]",
                    fr: "Alternance de mots horizontaux et verticaux : angles [0, -90]",
                    pt: "Palavras horizontais e verticais alternadas: angles [0, -90]",
                    de: "Abwechselnd horizontale und vertikale Wörter: angles [0, -90]",
                    zh: "交替水平和垂直词语：angles [0, -90]",
                    ja: "横書きと縦書きを交互に配置：angles [0, -90]",
                    es: "Palabras horizontales y verticales alternadas: angles [0, -90]",
                    ko: "가로 및 세로 단어 교대: angles [0, -90]",
                    ar: "كلمات أفقية ورأسية بالتناوب: angles [0, -90]",
                },
            },
            {
                dataset: DATASET_WORDCLOUD_ENGLISH.value,
                config: {
                    ...CONFIG_WORD_WLOUD_BASIC.value,
                    style: {
                        ...CONFIG_WORD_WLOUD_BASIC.value.style,
                        chart: {
                            ...CONFIG_WORD_WLOUD_BASIC.value.style.chart,
                            words: {
                                ...CONFIG_WORD_WLOUD_BASIC.value.style.chart
                                    .words,
                                angles: [-45, 0, 45],
                                randomizeAngles: true,
                                randomness: 0.2,
                                seed: 42,
                            },
                        },
                    },
                },
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-angles-random-diagonal",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Seeded random diagonal words: angles [-45, 0, 45], seed 42",
                    fr: "Mots diagonaux aléatoires reproductibles : angles [-45, 0, 45], seed 42",
                    pt: "Palavras diagonais aleatórias reproduzíveis: angles [-45, 0, 45], seed 42",
                    de: "Reproduzierbar zufällige diagonale Wörter: angles [-45, 0, 45], seed 42",
                    zh: "可复现的随机斜向词语：angles [-45, 0, 45]，seed 42",
                    ja: "再現可能なランダム斜め配置：angles [-45, 0, 45]、seed 42",
                    es: "Palabras diagonales aleatorias reproducibles: angles [-45, 0, 45], seed 42",
                    ko: "재현 가능한 무작위 대각선 단어: angles [-45, 0, 45], seed 42",
                    ar: "كلمات قطرية عشوائية قابلة للتكرار: angles [-45, 0, 45], seed 42",
                },
            },
            {
                dataset: DATASET_WORDCLOUD_ENGLISH.value,
                config: {
                    ...CONFIG_WORD_WLOUD_BASIC.value,
                    style: {
                        ...CONFIG_WORD_WLOUD_BASIC.value.style,
                        fontFamily: "JetBrainsMono, monospace",
                        chart: {
                            ...CONFIG_WORD_WLOUD_BASIC.value.style.chart,
                            words: {
                                ...CONFIG_WORD_WLOUD_BASIC.value.style.chart
                                    .words,
                                angles: [0, -90],
                                seed: 42,
                            },
                        },
                    },
                },
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-monospace",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Word cloud with the JetBrains Mono font",
                    fr: "Nuage de mots avec la police JetBrains Mono",
                    pt: "Nuvem de palavras com a fonte JetBrains Mono",
                    de: "Wortwolke mit der Schriftart JetBrains Mono",
                    zh: "使用 JetBrains Mono 字体的词云",
                    ja: "JetBrains Mono フォントのワードクラウド",
                    es: "Nube de palabras con la fuente JetBrains Mono",
                    ko: "JetBrains Mono 글꼴을 사용한 단어 구름",
                    ar: "سحابة كلمات بخط JetBrains Mono",
                },
            },
            // WORD CLOUD CHINESE
            {
                dataset: DATASET_WORDCLOUD_CHINESE.value,
                config: {
                    ...CONFIG_WORD_WLOUD_BASIC.value,
                    style: {
                        ...CONFIG_WORD_WLOUD_BASIC.value.style,
                        chart: {
                            ...CONFIG_WORD_WLOUD_BASIC.value.style.chart,
                            height: 300,
                            width: 300,
                        },
                    },
                },
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-chinese",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Word cloud based on a Chinese text",
                    fr: "Nuage de mots basé sur un texte chinois",
                    pt: "Nuvem de palavras baseada em um texto chinês",
                    de: "Wortwolke basierend auf einem chinesischen Text",
                    zh: "基于中文文本的词云",
                    ja: "中国語のテキストに基づいたワードクラウド",
                    es: "Nube de palabras basada en un texto chino",
                    ko: "중국어 텍스트를 기반으로 한 워드 클라우드",
                    ar: "سحابة كلمات مستندة إلى نص صيني",
                },
            },
            // WORD CLOUD ENGLISH
            {
                dataset: DATASET_WORDCLOUD_ENGLISH.value,
                config: CONFIG_WORD_WLOUD_BASIC.value,
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-english",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Word cloud based on an English text",
                    fr: "Nuage de mots basé sur un texte en anglais",
                    pt: "Nuvem de palavras baseada em um texto em inglês",
                    de: "Wortwolke basierend auf einem englischen Text",
                    zh: "基于英文文本的词云",
                    ja: "英語のテキストに基づくワードクラウド",
                    es: "Nube de palabras basada en un texto en inglés",
                    ko: "영어 텍스트를 기반으로 한 단어 구름",
                    ar: "سحابة كلمات مستندة إلى نص إنجليزي",
                },
            },
            // WORD CLOUD ARABIC
            {
                dataset: DATASET_WORDCLOUD_ARABIC.value,
                config: CONFIG_WORD_WLOUD_BASIC.value,
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-arabic",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Word cloud based on an Arabic text",
                    fr: "Nuage de mots basé sur un texte en arabe",
                    pt: "Nuvem de palavras baseada em um texto em árabe",
                    de: "Wortwolke basierend auf einem arabischen Text",
                    zh: "基于阿拉伯文本的词云",
                    ja: "アラビア語のテキストに基づくワードクラウド",
                    es: "Nube de palabras basada en un texto en árabe",
                    ko: "아랍어 텍스트를 기반으로 한 단어 구름",
                    ar: "سحابة كلمات مستندة إلى نص عربي",
                },
            },
            // WORD CLOUD HINDI
            {
                dataset: DATASET_WORDCLOUD_HINDI.value,
                config: CONFIG_WORD_WLOUD_BASIC.value,
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-hindi",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Word cloud based on a text in Hindi",
                    fr: "Nuage de mots basé sur un texte en hindi",
                    pt: "Nuvem de palavras baseada em um texto em hindi",
                    de: "Wortwolke basierend auf einem Text in Hindi",
                    zh: "基于印地语文本的词云",
                    ja: "ヒンディー語のテキストに基づくワードクラウド",
                    es: "Nube de palabras basada en un texto en hindi",
                    ko: "힌디어 텍스트를 기반으로 한 워드 클라우드",
                    ar: "سحابة الكلمات بناءً على نص باللغة الهندية",
                },
            },
            // WORD CLOUD CUSTOM PALETTE
            {
                dataset: DATASET_WORDCLOUD_CHINESE.value,
                config: {
                    ...CONFIG_WORD_WLOUD_BASIC.value,
                    customPalette: makeColors({
                        colorStart: "#5f8aee",
                        iterations: 200,
                        force: 0.0006,
                    }),
                    style: {
                        ...CONFIG_WORD_WLOUD_BASIC.value.style,
                        chart: {
                            ...CONFIG_WORD_WLOUD_BASIC.value.style.chart,
                            height: 300,
                            width: 300,
                        },
                    },
                },
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-chinese-custom-palette",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Custom palette with progressive hue shift",
                    fr: "Palette personnalisée avec un dégradé progressif de teinte",
                    pt: "Paleta personalizada com mudança progressiva de matiz",
                    de: "Benutzerdefinierte Palette mit progressivem Farbtonwechsel",
                    zh: "具有渐进色调变化的自定义调色板",
                    ja: "進行的な色相シフトを伴うカスタムパレット",
                    es: "Paleta personalizada con cambio progresivo de tono",
                    ko: "점진적인 색조 변화를 포함한 사용자 정의 팔레트",
                    ar: "لوحة ألوان مخصصة مع انتقال تدريجي في درجات اللون",
                },
            },
            // WORD CLOUD ENGLISH WITH HIGHLIGHTED WORDS
            {
                dataset: DATASET_WORDCLOUD_ENGLISH.value.map((w) => ({
                    ...w,
                    name: w.name.toLowerCase(),
                    color: [
                        "server",
                        "backend",
                        "protocol",
                        "authentication",
                        "authorization",
                    ].includes(w.name.toLowerCase())
                        ? "#FF6600"
                        : "#666666",
                })),
                config: mergeConfigs({
                    defaultConfig: CONFIG_WORD_WLOUD_BASIC.value,
                    userConfig: {},
                }),
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-english-highlights",
                link: "vue-ui-word-cloud",
                description: {
                    en: "Word cloud with custom individual colors",
                    fr: "Nuage de mots avec des couleurs individuelles personnalisées",
                    pt: "Nuvem de palavras com cores individuais personalizadas",
                    de: "Wortwolke mit benutzerdefinierten individuellen Farben",
                    zh: "带有自定义单独颜色的词云",
                    ja: "カスタムの個別色を使用したワードクラウド",
                    es: "Nube de palabras con colores individuales personalizados",
                    ko: "사용자 지정 개별 색상이 적용된 단어 구름",
                    ar: "سحابة كلمات بألوان فردية مخصصة",
                },
            },
            // WORD CLOUD CUSTOM PALETTE BACKGROUND
            {
                dataset: DATASET_WORDCLOUD_CHINESE.value,
                config: {
                    ...CONFIG_WORD_WLOUD_BASIC.value,
                    customPalette: makeColors({
                        colorStart: "#FFFFFF",
                        iterations: 200,
                        force: 0.0006,
                    }),
                    style: {
                        ...CONFIG_WORD_WLOUD_BASIC.value.style,
                        chart: {
                            ...CONFIG_WORD_WLOUD_BASIC.value.style.chart,
                            height: 300,
                            width: 300,
                        },
                    },
                },
                component: "VueUiWordCloud",
                icon: "chartWordCloud",
                id: "word-cloud-chinese-custom-palette-background",
                link: "vue-ui-word-cloud",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // SCATTER BASIC
            {
                dataset: DATASET_SCATTER_BASIC.value,
                config: CONFIG_SCATTER_BASIC.value,
                component: "VueUiScatter",
                icon: "chartScatter",
                id: "scatter-basic",
                link: "vue-ui-scatter",
                description: {
                    en: "Basic scatter plot chart",
                    fr: "Graphique de dispersion de base",
                    pt: "Gráfico de dispersão básico",
                    de: "Einfaches Streudiagramm",
                    zh: "基础散点图",
                    ja: "基本的な散布図",
                    es: "Gráfico de dispersión básico",
                    ko: "기본 산점도 차트",
                    ar: "مخطط مبعثر أساسي",
                },
            },
            // SCATTER BUBBLE
            {
                dataset: DATASET_SCATTER_BUBBLE.value,
                config: CONFIG_SCATTER_BASIC.value,
                component: "VueUiScatter",
                icon: "chartScatter",
                id: "scatter-bubble",
                link: "vue-ui-scatter",
                description: {
                    en: "Bubble chart",
                    fr: "Graphique à bulles",
                    pt: "Gráfico de bolhas",
                    de: "Blasendiagramm",
                    zh: "气泡图",
                    ja: "バブルチャート",
                    es: "Gráfico de burbujas",
                    ko: "버블 차트",
                    ar: "مخطط الفقاعات",
                },
            },
            // SCATTER GIFT WRAP
            {
                dataset: DATASET_SCATTER_BASIC.value,
                config: {
                    ...CONFIG_SCATTER_BASIC.value,
                    style: {
                        ...CONFIG_SCATTER_BASIC.value.style,
                        layout: {
                            ...CONFIG_SCATTER_BASIC.value.style.layout,
                            plots: {
                                ...CONFIG_SCATTER_BASIC.value.style.layout
                                    .plots,
                                giftWrap: {
                                    show: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiScatter",
                icon: "chartScatter",
                id: "scatter-gift-wrap",
                link: "vue-ui-scatter",
                description: {
                    en: "With gift wrap algorithm",
                    fr: "Avec l'algorithme de cerclage",
                    pt: "Com algoritmo de embrulho de presente",
                    de: "Mit Geschenkverpackungsalgorithmus",
                    zh: "使用礼品包装算法",
                    ja: "ギフトラップアルゴリズムを使用",
                    es: "Con algoritmo de envoltura de regalo",
                    ko: "선물 포장 알고리즘 사용",
                    ar: "مع خوارزمية تغليف الهدايا",
                },
            },
            // SCATTER MARGINAL BARS
            {
                dataset: DATASET_SCATTER_BASIC.value,
                config: {
                    ...CONFIG_SCATTER_BASIC.value,
                    style: {
                        ...CONFIG_SCATTER_BASIC.value.style,
                        layout: {
                            ...CONFIG_SCATTER_BASIC.value.style.layout,
                            padding: {
                                top: 0,
                            },
                            marginalBars: {
                                show: true,
                                fill: isDarkMode.value ? "#FFFFFF" : "#1A1A1A",
                                showLines: true,
                                highlighter: {
                                    color: isDarkMode.value
                                        ? "#FFFFFF"
                                        : "#1A1A1A",
                                    stroke: isDarkMode.value
                                        ? "#6A6A6A"
                                        : "#1A1A1A",
                                    highlightBothAxes: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiScatter",
                icon: "chartScatter",
                id: "scatter-marginal-bars",
                link: "vue-ui-scatter",
                description: {
                    en: "With marginal bars",
                    fr: "Avec des barres marginales",
                    pt: "Com barras marginais",
                    de: "Mit Randbalken",
                    zh: "带有边缘条",
                    ja: "マージナルバー付き",
                    es: "Con barras marginales",
                    ko: "여백 막대 포함",
                    ar: "مع أشرطة هامشية",
                },
            },
            // SCATTER MULTIPLE SERIES WITH MIXED VALUES
            {
                dataset: DATASET_SCATTER_MULTIPLE.value,
                config: {
                    ...CONFIG_SCATTER_BASIC.value,
                    style: {
                        ...CONFIG_SCATTER_BASIC.value.style,
                        layout: {
                            ...CONFIG_SCATTER_BASIC.value.style.layout,
                            padding: {
                                top: 0,
                            },
                            marginalBars: {
                                show: true,
                                fill: isDarkMode.value ? "#FFFFFF" : "#1A1A1A",
                                showLines: true,
                                highlighter: {
                                    color: isDarkMode.value
                                        ? "#FFFFFF"
                                        : "#1A1A1A",
                                    stroke: isDarkMode.value
                                        ? "#6A6A6A"
                                        : "#1A1A1A",
                                    highlightBothAxes: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiScatter",
                icon: "chartScatter",
                id: "scatter-multiple-mixed",
                link: "vue-ui-scatter",
                description: {
                    en: "Multiple series, with mixed values",
                    fr: "Séries multiples, avec des valeurs mixtes",
                    pt: "Séries múltiplas, com valores mistos",
                    de: "Mehrere Reihen, mit gemischten Werten",
                    zh: "多个系列，包含混合值",
                    ja: "複数のシリーズ、混合値あり",
                    es: "Múltiples series, con valores mixtos",
                    ko: "여러 시리즈, 혼합된 값 포함",
                    ar: "سلاسل متعددة، بقيم مختلطة",
                },
            },
            // SCATTER MULTIPLE
            {
                dataset: DATASET_SCATTER_MULTIPLE.value,
                config: {
                    ...CONFIG_SCATTER_BASIC.value,
                    style: {
                        ...CONFIG_SCATTER_BASIC.value.style,
                        layout: {
                            ...CONFIG_SCATTER_BASIC.value.style.layout,
                            plots: {
                                ...CONFIG_SCATTER_BASIC.value.style.layout
                                    .plots,
                                giftWrap: {
                                    show: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiScatter",
                icon: "chartScatter",
                id: "scatter-multiple",
                link: "vue-ui-scatter",
                description: {
                    en: "Multiple series, with mixed values and gift wrap algorithm",
                    fr: "Séries multiples, avec des valeurs mixtes et un algorithme de cerclage",
                    pt: "Séries múltiplas, com valores mistos e algoritmo de envoltório",
                    de: "Mehrere Reihen, mit gemischten Werten und Geschenkverpackungsalgorithmus",
                    zh: "多个系列，包含混合值和凸包算法",
                    ja: "複数のシリーズ、混合値とギフトラップアルゴリズムあり",
                    es: "Múltiples series, con valores mixtos y algoritmo de envoltura de regalo",
                    ko: "여러 시리즈, 혼합된 값 및 기프트 랩 알고리즘 포함",
                    ar: "سلاسل متعددة، بقيم مختلطة وخوارزمية التغليف",
                },
            },
            // SCATTER WITH SHAPES
            {
                dataset: DATASET_SCATTER_SHAPES.value,
                config: CONFIG_SCATTER_BASIC.value,
                component: "VueUiScatter",
                icon: "chartScatter",
                id: "scatter-shapes",
                link: "vue-ui-scatter",
                description: {
                    en: "Datapoint markers with geometric shapes",
                    fr: "Marqueurs de points de données avec des formes géométriques",
                    pt: "Marcadores de pontos de dados com formas geométricas",
                    de: "Datenpunktmarkierungen mit geometrischen Formen",
                    zh: "带有几何形状的数据点标记",
                    ja: "幾何形状のデータポイントマーカー",
                    es: "Marcadores de puntos de datos con formas geométricas",
                    ko: "기하학적 모양의 데이터 포인트 마커",
                    ar: "علامات نقاط البيانات بأشكال هندسية",
                },
            },
            // SCATTER BIG DATA
            {
                dataset: DATASET_SCATTER_LARGE.value,
                config: {
                    ...CONFIG_SCATTER_BASIC.value,
                    usePerformanceMode: true,
                    style: {
                        ...CONFIG_SCATTER_BASIC.value.style,
                        layout: {
                            ...CONFIG_SCATTER_BASIC.value.style.layout,
                            correlation: { show: false },
                            plots: {
                                ...CONFIG_SCATTER_BASIC.value.style.layout
                                    .plots,
                                radius: 0.5,
                                selectors: {
                                    ...CONFIG_SCATTER_BASIC.value.style.layout
                                        .plots.selectors,
                                    stroke: isDarkMode.value
                                        ? "#CCCCCC"
                                        : "#3A3A3A",
                                },
                            },
                        },
                    },
                },
                component: "VueUiScatter",
                icon: "chartScatter",
                id: "scatter-large",
                link: "vue-ui-scatter",
                description: {
                    en: "100000 datapoints using performance mode",
                    fr: "100000 points de données en mode performance",
                    pt: "100000 pontos de dados usando o modo de desempenho",
                    de: "100000 Datenpunkte im Leistungsmodus",
                    zh: "使用性能模式的 100000 个数据点",
                    ja: "パフォーマンスモードを使用した 100000 データポイント",
                    es: "100000 puntos de datos usando el modo de rendimiento",
                    ko: "성능 모드를 사용한 100000 데이터 포인트",
                    ar: "100000 نقطة بيانات باستخدام وضع الأداء",
                },
            },
            // SCATTER WITH SCALES
            {
                dataset: DATASET_SCATTER_SMALL.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_SCATTER_BASIC.value,
                    userConfig: {
                        style: {
                            layout: {
                                padding: {
                                    bottom: 32,
                                    left: 32,
                                },
                                dataLabels: {
                                    reverseAxisLabels: true,
                                    xAxis: {
                                        show: true,
                                        name: "X-AXIS",
                                        showValue: false,
                                        scales: {
                                            show: true,
                                            labels: {
                                                color: colors.value.textColor,
                                            },
                                            verticalLines: {
                                                show: true,
                                                stroke: isDarkMode.value
                                                    ? "#3A3A3A"
                                                    : "#E1E5E8",
                                            },
                                        },
                                    },
                                    yAxis: {
                                        show: true,
                                        name: "Y-AXIS",
                                        showValue: false,
                                        scales: {
                                            show: true,
                                            labels: {
                                                color: colors.value.textColor,
                                            },
                                            horizontalLines: {
                                                show: true,
                                                stroke: isDarkMode.value
                                                    ? "#3A3A3A"
                                                    : "#E1E5E8",
                                            },
                                        },
                                    },
                                },
                                plots: {
                                    radius: 3,
                                    hoverRadiusRatio: 1.5,
                                    opacity: 1,
                                    opacityNotSelected: 0.2,
                                    name: {
                                        show: true,
                                        color: colors.value.textColor,
                                        offsetY: 4,
                                    },
                                    significance: {
                                        show: false,
                                        useDistanceOpacity: false,
                                    },
                                },
                                correlation: { show: false },
                            },
                            tooltip: { show: false },
                            legend: {
                                position: "top",
                            },
                        },
                    },
                }),
                component: "VueUiScatter",
                icon: "chartScatter",
                id: "scatter-scales",
                link: "vue-ui-scatter",
                description: {
                    en: "Scatter small dataset with scales and visible datapoint names",
                    fr: "Nuage de points avec petit jeu de données, axes gradués et noms des points visibles",
                    pt: "Gráfico de dispersão com pequeno conjunto de dados, escalas e nomes dos pontos visíveis",
                    de: "Streudiagramm mit kleinem Datensatz, Skalen und sichtbaren Datenpunktnamen",
                    zh: "带有小数据集、刻度和可见数据点名称的散点图",
                    ja: "小規模データセット、スケール付きでデータポイント名が表示される散布図",
                    es: "Gráfico de dispersión con conjunto de datos pequeño, escalas y nombres de puntos visibles",
                    ko: "소규모 데이터셋, 축 눈금 및 데이터 포인트 이름이 표시된 산점도",
                    ar: "مخطط مبعثر يحتوي على مجموعة بيانات صغيرة مع مقاييس وأسماء نقاط بيانات مرئية",
                },
            },
            // WHEEL BASIC
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: CONFIG_WHEEL_BASIC.value,
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-basic",
                link: "vue-ui-wheel",
                description: {
                    en: "Wheel gauge chart basic",
                    fr: "Jauge en forme de roue basique",
                    pt: "Gráfico de medidor de roda básico",
                    de: "Grundlegendes Radmessgerät-Diagramm",
                    zh: "基本轮式仪表图",
                    ja: "基本ホイールゲージチャート",
                    es: "Gráfico de medidor de rueda básico",
                    ko: "기본 휠 게이지 차트",
                    ar: "مخطط عداد عجلة أساسي",
                },
            },
            // WHEEL LESS GRADIENT SQUARED TICKS
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: {
                    ...CONFIG_WHEEL_BASIC.value,
                    style: {
                        ...CONFIG_WHEEL_BASIC.value.style,
                        chart: {
                            ...CONFIG_WHEEL_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_WHEEL_BASIC.value.style.chart.layout,
                                innerCircle: {
                                    show: false,
                                },
                                percentage: {
                                    fontSize: 90,
                                },
                                wheel: {
                                    ...CONFIG_WHEEL_BASIC.value.style.chart
                                        .layout.wheel,
                                    ticks: {
                                        ...CONFIG_WHEEL_BASIC.value.style.chart
                                            .layout.wheel.ticks,
                                        rounded: false,
                                        gradient: {
                                            show: false,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-less-gradient-squared",
                link: "vue-ui-wheel",
                description: {
                    en: "Less gradient, rectangular ticks",
                    fr: "Moins de dégradé, graduations rectangulaires",
                    pt: "Menos gradiente, marcações retangulares",
                    de: "Weniger Verlauf, rechteckige Markierungen",
                    zh: "减少渐变，矩形刻度",
                    ja: "勾配を少なくし、長方形の目盛り",
                    es: "Menos gradiente, marcas rectangulares",
                    ko: "더 적은 그라데이션, 직사각형 눈금",
                    ar: "تدرج أقل، علامات مستطيلة",
                },
            },
            // WHEEL SMALL TICKS
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: {
                    ...CONFIG_WHEEL_BASIC.value,
                    style: {
                        ...CONFIG_WHEEL_BASIC.value.style,
                        chart: {
                            ...CONFIG_WHEEL_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_WHEEL_BASIC.value.style.chart.layout,
                                wheel: {
                                    ...CONFIG_WHEEL_BASIC.value.style.chart
                                        .layout.wheel,
                                    ticks: {
                                        ...CONFIG_WHEEL_BASIC.value.style.chart
                                            .layout.wheel.ticks,
                                        sizeRatio: 1,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-small-ticks",
                link: "vue-ui-wheel",
                description: {
                    en: "Smaller tick size",
                    fr: "Taille de graduation réduite",
                    pt: "Tamanho de marca menor",
                    de: "Kleinere Tick-Größe",
                    zh: "较小的刻度尺寸",
                    ja: "より小さい目盛サイズ",
                    es: "Tamaño de marca más pequeño",
                    ko: "작은 눈금 크기",
                    ar: "حجم تدريج أصغر",
                },
            },
            // WHEEL BIG TICKS
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: {
                    ...CONFIG_WHEEL_BASIC.value,
                    style: {
                        ...CONFIG_WHEEL_BASIC.value.style,
                        chart: {
                            ...CONFIG_WHEEL_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_WHEEL_BASIC.value.style.chart.layout,
                                percentage: {
                                    show: false,
                                },
                                innerCircle: {
                                    show: false,
                                },
                                wheel: {
                                    ...CONFIG_WHEEL_BASIC.value.style.chart
                                        .layout.wheel,
                                    ticks: {
                                        ...CONFIG_WHEEL_BASIC.value.style.chart
                                            .layout.wheel.ticks,
                                        sizeRatio: 0,
                                        gradient: {
                                            shiftHueIntensity: -5,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-big-ticks",
                link: "vue-ui-wheel",
                description: {
                    en: "Bigger tick size",
                    fr: "",
                    pt: "",
                    de: "",
                    zh: "",
                    ja: "",
                    es: "",
                    ko: "",
                    ar: "",
                },
            },
            // WHEEL 3D BASIC
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: {
                    ...CONFIG_WHEEL_BASIC.value,
                    layout: "3d",
                },
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-basic-3d",
                link: "vue-ui-wheel",
                description: {
                    en: "Wheel gauge chart basic 3D",
                    fr: "Jauge en forme de roue basique 3D",
                    pt: "Gráfico de medidor de roda básico 3D",
                    de: "Grundlegendes Radmessgerät-Diagramm 3D",
                    zh: "3D 基本轮式仪表图",
                    ja: "3D 基本ホイールゲージチャート",
                    es: "Gráfico de medidor de rueda básico 3D",
                    ko: "3D 기본 휠 게이지 차트",
                    ar: "3Dمخطط عداد عجلة أساسي",
                },
            },
            // WHEEL LESS GRADIENT SQUARED TICKS 3D
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: CONFIG_WHEEL_SQUARED_TICKS_3D.value,
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-less-gradient-squared",
                link: "vue-ui-wheel",
                description: {
                    en: "Less gradient, rectangular ticks 3D",
                    fr: "Moins de dégradé, graduations rectangulaires 3D",
                    pt: "Menos gradiente, marcações retangulares 3D",
                    de: "Weniger Verlauf, rechteckige Markierungen 3D",
                    zh: "3D 减少渐变，矩形刻度",
                    ja: "3D 勾配を少なくし、長方形の目盛り",
                    es: "Menos gradiente, marcas rectangulares 3D",
                    ko: "3D 더 적은 그라데이션, 직사각형 눈금",
                    ar: "3Dتدرج أقل، علامات مستطيلة",
                },
            },
            // WHEEL 3D BASIC WITH DEPTS
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: {
                    ...CONFIG_WHEEL_BASIC.value,
                    layout: "3d",
                    style: {
                        ...CONFIG_WHEEL_BASIC.value.style,
                        chart: {
                            ...CONFIG_WHEEL_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_WHEEL_BASIC.value.style.chart.layout,
                                wheel: {
                                    ...CONFIG_WHEEL_BASIC.value.style.chart
                                        .layout.wheel,
                                    ticks: {
                                        ...CONFIG_WHEEL_BASIC.value.style.chart
                                            .layout.wheel.ticks,
                                        depth3d: 40,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-basic-3d-depth",
                link: "vue-ui-wheel",
                description: {
                    en: "Wheel gauge chart basic 3D with depth",
                    fr: "Jauge circulaire 3D simple avec profondeur",
                    pt: "Gráfico de medidor circular 3D simples com profundidade",
                    de: "Einfaches 3D-Kreis-Gauge-Diagramm mit Tiefenwirkung",
                    zh: "基础 3D 环形仪表图（带深度）",
                    ja: "奥行きのある基本的な3Dリングゲージチャート",
                    es: "Gráfico de indicador circular 3D básico con profundidad",
                    ko: "깊이 효과가 있는 기본 3D 원형 게이지 차트",
                    ar: "مخطط مقياس دائري ثلاثي الأبعاد بسيط مع عمق",
                },
            },
            // WHEEL LESS GRADIENT SQUARED TICKS 3D WITH DEPTH
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: {
                    ...CONFIG_WHEEL_SQUARED_TICKS_3D.value,
                    style: {
                        ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style,
                        chart: {
                            ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style.chart,
                            layout: {
                                ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style
                                    .chart.layout,
                                wheel: {
                                    ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style
                                        .chart.layout.wheel,
                                    ticks: {
                                        ...CONFIG_WHEEL_SQUARED_TICKS_3D.value
                                            .style.chart.layout.wheel.ticks,
                                        depth3d: 40,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-less-gradient-squared-depth",
                link: "vue-ui-wheel",
                description: {
                    en: "Less gradient, rectangular ticks 3D with depth",
                    fr: "Moins de dégradé, graduations rectangulaires 3D avec profondeur",
                    pt: "Menos gradiente, marcas retangulares 3D com profundidade",
                    de: "Weniger Verlauf, rechteckige Markierungen in 3D mit Tiefe",
                    zh: "更少渐变，带深度的 3D 矩形刻度",
                    ja: "グラデーション控えめ、奥行きのある3Dの矩形目盛",
                    es: "Menos degradado, marcas rectangulares 3D con profundidad",
                    ko: "그라디언트를 줄인, 깊이감 있는 3D 직사각형 눈금",
                    ar: "تدرّج لوني أقل، علامات مستطيلة ثلاثية الأبعاد بعمق",
                },
            },
            // WHEEL SQUARED TICKS 3D DONUT SHAPED GRADIENT
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: {
                    ...CONFIG_WHEEL_SQUARED_TICKS_3D.value,
                    style: {
                        ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style,
                        chart: {
                            ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style.chart,
                            layout: {
                                ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style
                                    .chart.layout,
                                percentage: {
                                    ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style
                                        .chart.layout.percentage,
                                    fontSize: 48,
                                    offsetY: -6,
                                },
                                wheel: {
                                    ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style
                                        .chart.layout.wheel,
                                    ticks: {
                                        ...CONFIG_WHEEL_SQUARED_TICKS_3D.value
                                            .style.chart.layout.wheel.ticks,
                                        spacingRatio3d: 1,
                                        sizeRatio: 0.7,
                                        depth3d: 20,
                                        gradient: {
                                            show: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-less-gradient-donut-gradient",
                link: "vue-ui-wheel",
                description: {
                    en: "Donut shaped with gradient",
                    fr: "En forme de beignet avec dégradé",
                    pt: "Em forma de donut com gradiente",
                    de: "Donutförmig mit Farbverlauf",
                    zh: "带有渐变的甜甜圈形状",
                    ja: "グラデーション付きのドーナツ形状",
                    es: "Con forma de rosquilla con degradado",
                    ko: "그라데이션이 있는 도넛 모양",
                    ar: "بشكل دونات مع تدرج لوني",
                },
            },
            // WHEEL SQUARED TICKS 3D DONUT SHAPED PLAIN
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: {
                    ...CONFIG_WHEEL_SQUARED_TICKS_3D.value,
                    style: {
                        ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style,
                        chart: {
                            ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style.chart,
                            layout: {
                                ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style
                                    .chart.layout,
                                percentage: {
                                    ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style
                                        .chart.layout.percentage,
                                    fontSize: 48,
                                    offsetY: -20,
                                    strokeWidth: 3,
                                },
                                wheel: {
                                    ...CONFIG_WHEEL_SQUARED_TICKS_3D.value.style
                                        .chart.layout.wheel,
                                    ticks: {
                                        ...CONFIG_WHEEL_SQUARED_TICKS_3D.value
                                            .style.chart.layout.wheel.ticks,
                                        spacingRatio3d: 1,
                                        sizeRatio: 0,
                                        depth3d: 20,
                                        gradient: {
                                            show: false,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-less-gradient-pie-plain",
                link: "vue-ui-wheel",
                description: {
                    en: "Pie shaped with plain color",
                    fr: "En forme de tarte avec couleur unie",
                    pt: "Em forma de torta com cor lisa",
                    de: "Kuchenförmig mit einfarbiger Füllung",
                    zh: "纯色饼状图形",
                    ja: "単色のパイ形状",
                    es: "Con forma de pastel de color liso",
                    ko: "단색 파이 모양",
                    ar: "بشكل فطيرة بلون موحد",
                },
            },
            // WHEEL BACKGROUND
            {
                dataset: DATASET_WHEEL_BASIC.value,
                config: CONFIG_WHEEL_BASIC.value,
                component: "VueUiWheel",
                icon: "chartWheel",
                id: "wheel-background",
                link: "vue-ui-wheel",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // SPARKHISTOGRAM BASIC
            {
                dataset: DATASET_SPARKHISTOGRAM_BASE.value,
                config: CONFIG_SPARKHISTOGRAM_BASIC.value,
                component: "VueUiSparkHistogram",
                icon: "chartSparkHistogram",
                id: "sparkhistogram-basic",
                link: "vue-ui-sparkhistogram",
                description: {
                    en: "Basic spark histogram chart",
                    fr: "Histogramme compact de base",
                    pt: "Histograma compacto básico",
                    de: "Grundlegendes kompaktes Histogrammdiagramm",
                    zh: "基础紧凑型直方图",
                    ja: "基本コンパクトヒストグラムチャート",
                    es: "Histograma compacto básico",
                    ko: "기본 소형 히스토그램 차트",
                    ar: "مخطط المدرج التكراري المضغوط الأساسي",
                },
            },
            // SPARKHISTOGRAM SHAPE STAR
            {
                dataset: DATASET_SPARKHISTOGRAM_BASE.value,
                config: {
                    ...CONFIG_SPARKHISTOGRAM_BASIC.value,
                    style: {
                        ...CONFIG_SPARKHISTOGRAM_BASIC.value.style,
                        bars: {
                            ...CONFIG_SPARKHISTOGRAM_BASIC.value.style.bars,
                            shape: "star",
                            colors: {
                                positive: colors.value.yellow,
                            },
                        },
                        selector: {
                            stroke: colors.value.yellow,
                        },
                    },
                },
                component: "VueUiSparkHistogram",
                icon: "chartSparkHistogram",
                id: "sparkhistogram-star",
                link: "vue-ui-sparkhistogram",
                description: {
                    en: "With stars",
                    fr: "Avec des étoiles",
                    pt: "Com estrelas",
                    de: "Mit Sternen",
                    zh: "带星星",
                    ja: "星付き",
                    es: "Con estrellas",
                    ko: "별 포함",
                    ar: "مع نجوم",
                },
            },
            // SPARKHISTOGRAM STRECHED, SDQUARED, NO GAP
            {
                dataset: DATASET_SPARKHISTOGRAM_BASE.value,
                config: {
                    ...CONFIG_SPARKHISTOGRAM_BASIC.value,
                    style: {
                        ...CONFIG_SPARKHISTOGRAM_BASIC.value.style,
                        bars: {
                            ...CONFIG_SPARKHISTOGRAM_BASIC.value.style.bars,
                            borderRadius: 0,
                            gap: 1,
                            colors: {
                                positive: colors.value.orange,
                            },
                        },
                        layout: {
                            height: 300,
                        },
                        selector: {
                            stroke: colors.value.orange,
                        },
                    },
                },
                component: "VueUiSparkHistogram",
                icon: "chartSparkHistogram",
                id: "sparkhistogram-stretched",
                link: "vue-ui-sparkhistogram",
                description: {
                    en: "Stretched, no border radius, no space between",
                    fr: "Étiré, sans rayon de bordure, sans intervalle",
                    pt: "Esticado, sem raio de borda, sem espaço entre",
                    de: "Gestreckt, ohne Randradius, ohne Zwischenraum",
                    zh: "拉伸，无边框半径，无间隙",
                    ja: "伸縮、境界半径なし、間隔なし",
                    es: "Estirado, sin radio de borde, sin espacio entre",
                    ko: "늘어진, 테두리 반지름 없음, 간격 없음",
                    ar: "ممتد، بدون نصف قطر الحدود، بدون مسافة بين",
                },
            },
            // SPARKHISTOGRAM STRECHED, SDQUARED, NO GAP, BACKGROUND
            {
                dataset: DATASET_SPARKHISTOGRAM_BASE.value,
                config: {
                    ...CONFIG_SPARKHISTOGRAM_BASIC.value,
                    style: {
                        ...CONFIG_SPARKHISTOGRAM_BASIC.value.style,
                        bars: {
                            ...CONFIG_SPARKHISTOGRAM_BASIC.value.style.bars,
                            borderRadius: 0,
                            gap: 1,
                            colors: {
                                positive: "#FFFFFF",
                            },
                        },
                        layout: {
                            height: 300,
                        },
                        selector: {
                            stroke: colors.value.orange,
                        },
                    },
                },
                component: "VueUiSparkHistogram",
                icon: "chartSparkHistogram",
                id: "sparkhistogram-stretched-background",
                link: "vue-ui-sparkhistogram",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // QUADRANT BASIC
            {
                dataset: DATASET_QUADRANT_BASE.value,
                config: CONFIG_QUADRANT_BASIC.value,
                component: "VueUiQuadrant",
                icon: "chartQuadrant",
                id: "quadrant-basic",
                link: "vue-ui-quadrant",
                description: {
                    en: "Basic quadrant chart",
                    fr: "Graphique de quadrant de base",
                    pt: "Gráfico de quadrante básico",
                    de: "Grundlegendes Quadrantendiagramm",
                    zh: "基本象限图",
                    ja: "基本的な象限チャート",
                    es: "Gráfico de cuadrantes básico",
                    ko: "기본 사분면 차트",
                    ar: "مخطط ربعي أساسي",
                },
            },
            // QUADRANT WITH AREAS
            {
                dataset: DATASET_QUADRANT_BASE.value,
                config: {
                    ...CONFIG_QUADRANT_BASIC.value,
                    style: {
                        ...CONFIG_QUADRANT_BASIC.value.style,
                        chart: {
                            ...CONFIG_QUADRANT_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_QUADRANT_BASIC.value.style.chart
                                    .layout,
                                areas: {
                                    show: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiQuadrant",
                icon: "chartQuadrant",
                id: "quadrant-areas",
                link: "vue-ui-quadrant",
                description: {
                    en: "With gift wrap algorithm",
                    fr: "Avec l'algorithme de l'emballage cadeau",
                    pt: "Com algoritmo de embrulho de presente",
                    de: "Mit Geschenkverpackungsalgorithmus",
                    zh: "使用礼品包装算法",
                    ja: "ギフトラッピングアルゴリズム付き",
                    es: "Con algoritmo de envoltura de regalos",
                    ko: "선물 포장 알고리즘 포함",
                    ar: "مع خوارزمية التغليف الهدي",
                },
            },
            // QUADRANT PRACTICAL
            {
                dataset: DATASET_QUADRANT_TECH.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_QUADRANT_BASIC.value,
                    userConfig: {
                        style: {
                            chart: {
                                layout: {
                                    grid: {
                                        xAxis: {
                                            min: 10,
                                            max: 10,
                                        },
                                        yAxis: {
                                            min: 10,
                                            max: 10,
                                        },
                                        graduations: {
                                            roundingForce: 0,
                                        },
                                    },
                                    labels: {
                                        plotLabels: {
                                            show: false,
                                        },
                                        quadrantLabels: {
                                            tl: {
                                                text: "Visionaries",
                                                color: colors.value.textColor,
                                            },
                                            tr: {
                                                text: "Leaders",
                                                color: colors.value.textColor,
                                            },
                                            br: {
                                                text: "Challengers",
                                                color: colors.value.textColor,
                                            },
                                            bl: {
                                                text: "Niche players",
                                                color: colors.value.textColor,
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiQuadrant",
                icon: "chartQuadrant",
                id: "quadrant-tech",
                link: "vue-ui-quadrant",
                customQuadrant: true,
                tags: ["#datapoint"],
                slot: `<template #datapoint="{ datapoint }">
                <div style="width:100%;height:100%;overflow:visible">
                    <GoogleIcon v-if="datapoint.name.toUpperCase() === 'GOOGLE'" />
                    <!-- display other icons following the same conditioning -->
                </div>
                `,
                description: {
                    en: "Practical example",
                    fr: "Exemple pratique",
                    pt: "Exemplo prático",
                    de: "Praktisches Beispiel",
                    zh: "实际示例",
                    ja: "実践的な例",
                    es: "Ejemplo práctico",
                    ko: "실용적인 예시",
                    ar: "مثال عملي",
                },
            },
            // QUADRANT WITH AREAS, BACKGROUND
            {
                dataset: DATASET_QUADRANT_BASE.value,
                config: {
                    ...CONFIG_QUADRANT_BASIC.value,
                    style: {
                        ...CONFIG_QUADRANT_BASIC.value.style,
                        chart: {
                            ...CONFIG_QUADRANT_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_QUADRANT_BASIC.value.style.chart
                                    .layout,
                                areas: {
                                    show: true,
                                },
                            },
                        },
                    },
                },
                component: "VueUiQuadrant",
                icon: "chartQuadrant",
                id: "quadrant-areas-background",
                link: "vue-ui-quadrant",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // RADAR BASIC
            {
                dataset: DATASET_RADAR_BASE.value,
                config: CONFIG_RADAR_BASIC.value,
                component: "VueUiRadar",
                icon: "chartRadar",
                id: "radar-basic",
                link: "vue-ui-radar",
                description: {
                    en: "Basic radar chart",
                    fr: "Diagramme radar de base",
                    pt: "Gráfico de radar básico",
                    de: "Einfaches Radar-Diagramm",
                    zh: "基础雷达图",
                    ja: "基本レーダーチャート",
                    es: "Gráfico de radar básico",
                    ko: "기본 레이더 차트",
                    ar: "مخطط رادار أساسي",
                },
            },
            // RADAR FILLED
            {
                dataset: DATASET_RADAR_BASE.value,
                config: {
                    ...CONFIG_RADAR_BASIC.value,
                    style: {
                        ...CONFIG_RADAR_BASIC.value.style,
                        chart: {
                            ...CONFIG_RADAR_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_RADAR_BASIC.value.style.chart.layout,
                                dataPolygon: {
                                    transparent: false,
                                    opacity: 70,
                                },
                            },
                        },
                    },
                },
                component: "VueUiRadar",
                icon: "chartRadar",
                id: "radar-filled",
                link: "vue-ui-radar",
                description: {
                    en: "Filled polygon",
                    fr: "Polygone rempli",
                    pt: "Polígono preenchido",
                    de: "Gefülltes Polygon",
                    zh: "填充多边形",
                    ja: "塗りつぶされたポリゴン",
                    es: "Polígono relleno",
                    ko: "채워진 다각형",
                    ar: "مضلع مملوء",
                },
            },
            // RADAR BASIC MULTIPLE
            {
                dataset: DATASET_RADAR_MULTIPLE.value,
                config: CONFIG_RADAR_BASIC.value,
                component: "VueUiRadar",
                icon: "chartRadar",
                id: "radar-basic-multiple",
                link: "vue-ui-radar",
                description: {
                    en: "With multiple categories",
                    fr: "Avec plusieurs catégories",
                    pt: "Com várias categorias",
                    de: "Mit mehreren Kategorien",
                    zh: "包含多个类别",
                    ja: "複数のカテゴリー付き",
                    es: "Con múltiples categorías",
                    ko: "여러 카테고리 포함",
                    ar: "مع فئات متعددة",
                },
            },
            // RADAR FILLED MULTIPLE
            {
                dataset: DATASET_RADAR_MULTIPLE.value,
                config: {
                    ...CONFIG_RADAR_BASIC.value,
                    style: {
                        ...CONFIG_RADAR_BASIC.value.style,
                        chart: {
                            ...CONFIG_RADAR_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_RADAR_BASIC.value.style.chart.layout,
                                dataPolygon: {
                                    transparent: false,
                                    opacity: 50,
                                },
                            },
                        },
                    },
                },
                component: "VueUiRadar",
                icon: "chartRadar",
                id: "radar-filled-multiple",
                link: "vue-ui-radar",
                description: {
                    en: "Multiple categories with filled polygons",
                    fr: "Plusieurs catégories avec des polygones remplis",
                    pt: "Múltiplas categorias com polígonos preenchidos",
                    de: "Mehrere Kategorien mit gefüllten Polygonen",
                    zh: "包含多个类别的填充多边形",
                    ja: "塗りつぶされたポリゴンを含む複数のカテゴリー",
                    es: "Múltiples categorías con polígonos rellenos",
                    ko: "채워진 다각형이 포함된 여러 카테고리",
                    ar: "فئات متعددة مع مضلعات ممتلئة",
                },
            },
            // RADAR FILLED, BACKGROUND
            {
                dataset: {
                    ...DATASET_RADAR_BASE.value,
                    categories: DATASET_RADAR_BASE.value.categories.map((c) => {
                        return {
                            ...c,
                            color: "#FFFFFF",
                        };
                    }),
                },
                config: {
                    ...CONFIG_RADAR_BASIC.value,
                    style: {
                        ...CONFIG_RADAR_BASIC.value.style,
                        chart: {
                            ...CONFIG_RADAR_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_RADAR_BASIC.value.style.chart.layout,
                                grid: {
                                    ...CONFIG_RADAR_BASIC.value.style.chart
                                        .layout.grid,
                                    stroke: "#FFFFFF",
                                },
                                dataPolygon: {
                                    transparent: false,
                                    opacity: 70,
                                },
                                outerPolygon: {
                                    ...CONFIG_RADAR_BASIC.value.style.chart
                                        .layout.outerPolygon,
                                    stroke: "#FFFFFF",
                                },
                            },
                        },
                    },
                },
                component: "VueUiRadar",
                icon: "chartRadar",
                id: "radar-filled-background",
                link: "vue-ui-radar",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // STRIP PLOT BASIC
            {
                dataset: DATASET_STRIP_PLOT_BASIC.value,
                config: CONFIG_STRIP_PLOT_BASE.value,
                component: "VueUiStripPlot",
                icon: "chartStripPlot",
                id: "strip-plot-basic",
                link: "vue-ui-strip-plot",
                description: {
                    en: "Basic strip plot chart",
                    fr: "Diagramme de points de base",
                    pt: "Gráfico de pontos básico",
                    de: "Grundlegendes Punktdiagramm",
                    zh: "基本点图",
                    ja: "基本ストリッププロット",
                    es: "Gráfico de puntos básico",
                    ko: "기본 스트립 플롯",
                    ar: "مخطط نقاط أساسي",
                },
            },
            // STRIP PLOT SMALLER
            {
                dataset: DATASET_STRIP_PLOT_BASIC.value,
                config: {
                    ...CONFIG_STRIP_PLOT_BASE.value,
                    style: {
                        ...CONFIG_STRIP_PLOT_BASE.value,
                        chart: {
                            ...CONFIG_STRIP_PLOT_BASE.value.style.chart,
                            plots: {
                                ...CONFIG_STRIP_PLOT_BASE.value.style.chart
                                    .plots,
                                radius: 6,
                                opacity: 1,
                                gradient: {
                                    show: false,
                                },
                            },
                        },
                    },
                },
                component: "VueUiStripPlot",
                icon: "chartStripPlot",
                id: "strip-plot-smaller",
                link: "vue-ui-strip-plot",
                description: {
                    en: "Smaller plots, no gradient, no opacity",
                    fr: "Petits graphiques, sans dégradé, sans opacité",
                    pt: "Gráficos menores, sem gradiente, sem opacidade",
                    de: "Kleinere Diagramme, ohne Farbverlauf, ohne Transparenz",
                    zh: "较小的图，无渐变，无不透明度",
                    ja: "小さなプロット、グラデーションなし、不透明度なし",
                    es: "Gráficos más pequeños, sin degradado, sin opacidad",
                    ko: "작은 플롯, 그라디언트 없음, 불투명도 없음",
                    ar: "مخططات أصغر، بدون تدرج، بدون شفافية",
                },
            },
            // STRIP PLOT SHAPES STAR
            {
                dataset: DATASET_STRIP_PLOT_BASIC.value,
                config: {
                    ...CONFIG_STRIP_PLOT_BASE.value,
                    style: {
                        ...CONFIG_STRIP_PLOT_BASE.value,
                        chart: {
                            ...CONFIG_STRIP_PLOT_BASE.value.style.chart,
                            plots: {
                                ...CONFIG_STRIP_PLOT_BASE.value.style.chart
                                    .plots,
                                shape: "star",
                                radius: 12,
                                opacity: 1,
                            },
                        },
                    },
                },
                component: "VueUiStripPlot",
                icon: "chartStripPlot",
                id: "strip-plot-star",
                link: "vue-ui-strip-plot",
                description: {
                    en: "Datapoint markers with geometric shapes",
                    fr: "Marqueurs de points de données avec des formes géométriques",
                    pt: "Marcadores de pontos de dados com formas geométricas",
                    de: "Datenpunktmarkierungen mit geometrischen Formen",
                    zh: "带有几何形状的数据点标记",
                    ja: "幾何形状のデータポイントマーカー",
                    es: "Marcadores de puntos de datos con formas geométricas",
                    ko: "기하학적 모양의 데이터 포인트 마커",
                    ar: "علامات نقاط البيانات بأشكال هندسية",
                },
            },
            // STRIP PLOT SHAPES TRIANGLE
            {
                dataset: DATASET_STRIP_PLOT_BASIC.value,
                config: {
                    ...CONFIG_STRIP_PLOT_BASE.value,
                    style: {
                        ...CONFIG_STRIP_PLOT_BASE.value,
                        chart: {
                            ...CONFIG_STRIP_PLOT_BASE.value.style.chart,
                            plots: {
                                ...CONFIG_STRIP_PLOT_BASE.value.style.chart
                                    .plots,
                                shape: "triangle",
                                radius: 12,
                                opacity: 1,
                            },
                        },
                    },
                },
                component: "VueUiStripPlot",
                icon: "chartStripPlot",
                id: "strip-plot-triangle",
                link: "vue-ui-strip-plot",
                description: {
                    en: "Datapoint markers with geometric shapes",
                    fr: "Marqueurs de points de données avec des formes géométriques",
                    pt: "Marcadores de pontos de dados com formas geométricas",
                    de: "Datenpunktmarkierungen mit geometrischen Formen",
                    zh: "带有几何形状的数据点标记",
                    ja: "幾何形状のデータポイントマーカー",
                    es: "Marcadores de puntos de datos con formas geométricas",
                    ko: "기하학적 모양의 데이터 포인트 마커",
                    ar: "علامات نقاط البيانات بأشكال هندسية",
                },
            },
            // STRIP PLOT SCATTER
            {
                dataset: DATASET_STRIP_PLOT_BASIC.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STRIP_PLOT_BASE.value,
                    userConfig: {
                        type: "scatter",
                    },
                }),
                component: "VueUiStripPlot",
                icon: "chartStripPlot",
                id: "strip-plot-scatter",
                link: "vue-ui-strip-plot",
                description: {
                    en: "With plots displayed as scattered clusters",
                    fr: "Avec des points affichés en groupes dispersés",
                    pt: "Com pontos exibidos como agrupamentos dispersos",
                    de: "Mit Punkten, die als verstreute Cluster angezeigt werden",
                    zh: "点以分散的簇状显示",
                    ja: "点を散在するクラスターとして表示",
                    es: "Con puntos mostrados como grupos dispersos",
                    ko: "점이 흩어진 클러스터로 표시됨",
                    ar: "مع عرض النقاط كمجموعات متناثرة",
                },
            },
            // STRIP PLOT VIOLIN
            {
                dataset: DATASET_STRIP_PLOT_BASIC.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STRIP_PLOT_BASE.value,
                    userConfig: {
                        type: "violin",
                        style: {
                            chart: {
                                violin: {
                                    boxPlot: {
                                        medianCircleFill: isDarkMode.value
                                            ? "#3A3A3A"
                                            : "#FFFFFF",
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiStripPlot",
                icon: "chartStripPlot",
                id: "strip-plot-violin",
                link: "vue-ui-strip-plot",
                description: {
                    en: "Display as violin chart",
                    fr: "Afficher sous forme de graphique en violon",
                    pt: "Exibir como gráfico de violino",
                    de: "Als Violindiagramm anzeigen",
                    zh: "显示为小提琴图",
                    ja: "バイオリンチャートとして表示",
                    es: "Mostrar como gráfico de violín",
                    ko: "바이올린 차트로 표시",
                    ar: "عرض كمخطط كمان",
                },
            },
            // STRIP PLOT SCATTER VIOLIN
            {
                dataset: DATASET_STRIP_PLOT_BASIC.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_STRIP_PLOT_BASE.value,
                    userConfig: {
                        type: "violin",
                        style: {
                            chart: {
                                violin: {
                                    boxPlot: {
                                        show: false,
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiStripPlot",
                icon: "chartStripPlot",
                id: "strip-plot-scatter-violin",
                link: "vue-ui-strip-plot",
                description: {
                    en: "Display as violin chart with scattered plots",
                    fr: "Afficher sous forme de graphique en violon avec des points dispersés",
                    pt: "Exibir como gráfico de violino com pontos dispersos",
                    de: "Als Violindiagramm mit verstreuten Punkten anzeigen",
                    zh: "显示为带分散点的小提琴图",
                    ja: "散在する点付きのバイオリンチャートとして表示",
                    es: "Mostrar como gráfico de violín con puntos dispersos",
                    ko: "흩어진 점이 있는 바이올린 차트로 표시",
                    ar: "عرض كمخطط كمان مع نقاط متناثرة",
                },
            },
            // STRIP PLOT SHAPES STAR, BACKGROUND
            {
                dataset: DATASET_STRIP_PLOT_BASIC.value,
                config: {
                    ...CONFIG_STRIP_PLOT_BASE.value,
                    style: {
                        ...CONFIG_STRIP_PLOT_BASE.value,
                        chart: {
                            ...CONFIG_STRIP_PLOT_BASE.value.style.chart,
                            plots: {
                                ...CONFIG_STRIP_PLOT_BASE.value.style.chart
                                    .plots,
                                shape: "star",
                                radius: 12,
                                opacity: 1,
                            },
                        },
                    },
                },
                component: "VueUiStripPlot",
                icon: "chartStripPlot",
                id: "strip-plot-star-background",
                link: "vue-ui-strip-plot",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // BULLET BASIC
            {
                dataset: DATASET_BULLET_BASIC.value,
                config: CONFIG_BULLET_BASE.value,
                component: "VueUiBullet",
                icon: "chartBullet",
                id: "bullet-basic",
                link: "vue-ui-bullet",
                description: {
                    en: "Basic bullet chart",
                    fr: "Graphique à barres de performance basique",
                    pt: "Gráfico de desempenho básico",
                    de: "Einfaches Leistungsdiagramm",
                    zh: "基本绩效图",
                    ja: "基本パフォーマンスチャート",
                    es: "Gráfico básico de rendimiento",
                    ko: "기본 성능 차트",
                    ar: "مخطط الأداء الأساسي",
                },
            },
            // BULLET COLORS
            {
                dataset: DATASET_BULLET_COLORS.value,
                config: CONFIG_BULLET_BASE.value,
                component: "VueUiBullet",
                icon: "chartBullet",
                id: "bullet-colors",
                link: "vue-ui-bullet",
                description: {
                    en: "With custom segment colors",
                    fr: "Avec des couleurs de segments personnalisées",
                    pt: "Com cores de segmento personalizadas",
                    de: "Mit benutzerdefinierten Segmentfarben",
                    zh: "具有自定义分段颜色",
                    ja: "カスタムセグメントカラー付き",
                    es: "Con colores de segmentos personalizados",
                    ko: "사용자 정의 세그먼트 색상",
                    ar: "مع ألوان مقاطع مخصصة",
                },
            },
            // BULLET LARGER
            {
                dataset: DATASET_BULLET_BASIC.value,
                config: {
                    ...CONFIG_BULLET_BASE.value,
                    style: {
                        ...CONFIG_BULLET_BASE.value.style,
                        chart: {
                            ...CONFIG_BULLET_BASE.value.style.chart,
                            segments: {
                                ...CONFIG_BULLET_BASE.value.style.chart
                                    .segments,
                                baseColor: "#1f77b4",
                            },
                            valueBar: {
                                ...CONFIG_BULLET_BASE.value.style.chart
                                    .valueBar,
                                heightRatio: 0.5,
                            },
                        },
                    },
                },
                component: "VueUiBullet",
                icon: "chartBullet",
                id: "bullet-larger",
                link: "vue-ui-bullet",
                description: {
                    en: "With larger value bar",
                    fr: "Avec une barre de valeur plus grande",
                    pt: "Com barra de valor maior",
                    de: "Mit größerer Wertleiste",
                    zh: "具有更大数值条",
                    ja: "より大きな値のバー付き",
                    es: "Con barra de valor más grande",
                    ko: "더 큰 값 막대 포함",
                    ar: "مع شريط قيمة أكبر",
                },
            },
            // BULLET THINNER
            {
                dataset: DATASET_BULLET_BASIC.value,
                config: {
                    ...CONFIG_BULLET_BASE.value,
                    style: {
                        ...CONFIG_BULLET_BASE.value.style,
                        chart: {
                            ...CONFIG_BULLET_BASE.value.style.chart,
                            segments: {
                                ...CONFIG_BULLET_BASE.value.style.chart
                                    .segments,
                                baseColor: "#1f77b4",
                            },
                            valueBar: {
                                ...CONFIG_BULLET_BASE.value.style.chart
                                    .valueBar,
                                heightRatio: 0.15,
                            },
                        },
                    },
                },
                component: "VueUiBullet",
                icon: "chartBullet",
                id: "bullet-thinner",
                link: "vue-ui-bullet",
                description: {
                    en: "With thinner value bar",
                    fr: "Avec une barre de valeur plus fine",
                    pt: "Com barra de valor mais fina",
                    de: "Mit dünnerer Wertleiste",
                    zh: "具有更细的数值条",
                    ja: "より細い値のバー付き",
                    es: "Con barra de valor más delgada",
                    ko: "더 얇은 값 막대 포함",
                    ar: "مع شريط قيمة أنحف",
                },
            },
            // BULLET MIXED
            {
                dataset: DATASET_BULLET_MIXED.value,
                config: {
                    ...CONFIG_BULLET_BASE.value,
                    style: {
                        ...CONFIG_BULLET_BASE.value.style,
                        chart: {
                            ...CONFIG_BULLET_BASE.value.style.chart,
                            segments: {
                                ...CONFIG_BULLET_BASE.value.style.chart
                                    .segments,
                                dataLabels: {
                                    ...CONFIG_BULLET_BASE.value.style.chart
                                        .dataLabels,
                                    color: colors.value.textColor,
                                    suffix: "°C",
                                },
                            },
                        },
                    },
                },
                component: "VueUiBullet",
                icon: "chartBullet",
                id: "bullet-mixed",
                link: "vue-ui-bullet",
                description: {
                    en: "With negative and positive values",
                    fr: "Avec des valeurs négatives et positives",
                    pt: "Com valores negativos e positivos",
                    de: "Mit negativen und positiven Werten",
                    zh: "具有正负值",
                    ja: "負と正の値付き",
                    es: "Con valores negativos y positivos",
                    ko: "음수와 양수 포함",
                    ar: "مع القيم السالبة والموجبة",
                },
            },
            // BULLET BASIC, BACKGROUND
            {
                dataset: DATASET_BULLET_BACKGROUND.value,
                config: CONFIG_BULLET_BASE.value,
                component: "VueUiBullet",
                icon: "chartBullet",
                id: "bullet-background",
                link: "vue-ui-bullet",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // DAG BASIC
            {
                dataset: DATASET_DAG_BASIC.value,
                config: CONFIG_DAG_BASIC.value,
                component: "VueUiDag",
                icon: "chartDag",
                id: "dag-basic",
                link: "vue-ui-dag",
                description: {
                    en: "Basic DAG chart",
                    fr: "Diagramme DAG simple",
                    pt: "Gráfico DAG básico",
                    de: "Grundlegendes DAG-Diagramm",
                    zh: "基础 DAG 图表",
                    ja: "基本的 DAG チャート",
                    es: "Gráfico DAG básico",
                    ko: "기본 DAG 차트",
                    ar: "مخطط DAG أساسي",
                },
            },
            // DAG SPECIAL
            {
                dataset: DATASET_DAG_SPECIAL.value,
                config: CONFIG_DAG_BASIC.value,
                component: "VueUiDag",
                icon: "chartDag",
                id: "dag-special",
                link: "vue-ui-dag",
                description: {
                    en: "With individual colors",
                    fr: "Avec des couleurs individuelles",
                    pt: "Com cores individuais",
                    de: "Mit individuellen Farben",
                    zh: "具有单独颜色",
                    ja: "個別の色付き",
                    es: "Con colores individuales",
                    ko: "개별 색상 포함",
                    ar: "مع ألوان فردية",
                },
            },
            // DAG ANIMATED EDGES
            {
                dataset: DATASET_DAG_ANIMATED.value,
                config: CONFIG_DAG_BASIC.value,
                component: "VueUiDag",
                icon: "chartDag",
                id: "dag-animated-edges",
                link: "vue-ui-dag",
                description: {
                    en: "With animated edges",
                    fr: "Avec des arêtes animées",
                    pt: "Com arestas animadas",
                    de: "Mit animierten Kanten",
                    zh: "带有动画边",
                    ja: "アニメーションするエッジ付き",
                    es: "Con aristas animadas",
                    ko: "애니메이션 엣지 포함",
                    ar: "مع حواف متحركة",
                },
            },
            // DAG WITH BACKGROUND PATTERN
            {
                dataset: DATASET_DAG_BASIC.value,
                config: {
                    ...CONFIG_DAG_BASIC.value,
                    style: {
                        ...CONFIG_DAG_BASIC.value.style,
                        chart: {
                            ...CONFIG_DAG_BASIC.value.style.chart,
                            backgroundPattern: {
                                show: true,
                                dotColor: isDarkMode.value
                                    ? "#3A3A3A"
                                    : "#E1E5E8",
                            },
                        },
                    },
                },
                component: "VueUiDag",
                icon: "chartDag",
                id: "dag-background-pattern",
                link: "vue-ui-dag",
                description: {
                    en: "With background pattern enabled",
                    fr: "Avec motif de fond activé",
                    pt: "Com padrão de fundo ativado",
                    de: "Mit aktiviertem Hintergrundmuster",
                    zh: "启用背景图案",
                    ja: "背景パターン有効",
                    es: "Con patrón de fondo activado",
                    ko: "배경 패턴 활성화",
                    ar: "مع تفعيل نمط الخلفية",
                },
            },
            // DAG BASIC - LR
            {
                dataset: DATASET_DAG_BASIC.value,
                config: {
                    ...CONFIG_DAG_BASIC.value,
                    style: {
                        ...CONFIG_DAG_BASIC.value.style,
                        chart: {
                            ...CONFIG_DAG_BASIC.value.style.chart,
                            layout: {
                                rankDirection: "LR",
                            },
                        },
                    },
                },
                component: "VueUiDag",
                icon: "chartDag",
                id: "dag-basic-LR",
                link: "vue-ui-dag",
                description: {
                    en: "Basic DAG chart - Left to right",
                    fr: "Diagramme DAG basique - De gauche à droite",
                    pt: "Gráfico DAG básico - Da esquerda para a direita",
                    de: "Grundlegendes DAG-Diagramm – Von links nach rechts",
                    zh: "基础DAG图——从左到右",
                    ja: "基本的DAGチャート – 左から右へ",
                    es: "Gráfico DAG básico – De izquierda a derecha",
                    ko: "기본 DAG 차트 – 왼쪽에서 오른쪽으로",
                    ar: "مخطط DAG أساسي – من اليسار إلى اليمين",
                },
            },
            // DAG SPECIAL - LR
            {
                dataset: DATASET_DAG_SPECIAL.value,
                config: {
                    ...CONFIG_DAG_BASIC.value,
                    style: {
                        ...CONFIG_DAG_BASIC.value.style,
                        chart: {
                            ...CONFIG_DAG_BASIC.value.style.chart,
                            layout: {
                                rankDirection: "LR",
                            },
                        },
                    },
                },
                component: "VueUiDag",
                icon: "chartDag",
                id: "dag-special-LR",
                link: "vue-ui-dag",
                description: {
                    en: "With individual colors - Left to right",
                    fr: "Avec des couleurs individuelles – De gauche à droite",
                    pt: "Com cores individuais – Da esquerda para a direita",
                    de: "Mit individuellen Farben – Von links nach rechts",
                    zh: "具有独立颜色——从左到右",
                    ja: "個別の色付き – 左から右へ",
                    es: "Con colores individuales – De izquierda a derecha",
                    ko: "개별 색상 적용 – 왼쪽에서 오른쪽으로",
                    ar: "مع ألوان فردية – من اليسار إلى اليمين",
                },
            },
            // DAG STRAIGHT EDGES
            {
                dataset: DATASET_DAG_BASIC.value,
                config: {
                    ...CONFIG_DAG_BASIC.value,
                    style: {
                        ...CONFIG_DAG_BASIC.value.style,
                        chart: {
                            ...CONFIG_DAG_BASIC.value.style.chart,
                            layout: {
                                curvedEdges: false,
                            },
                        },
                    },
                },
                component: "VueUiDag",
                icon: "chartDag",
                id: "dag-straight-edges",
                link: "vue-ui-dag",
                description: {
                    en: "DAG with straight edges",
                    fr: "DAG avec arêtes droites",
                    pt: "DAG com arestas retas",
                    de: "DAG mit geraden Kanten",
                    zh: "具有直边的DAG",
                    ja: "直線エッジのあるDAG",
                    es: "DAG con aristas rectas",
                    ko: "직선 간선을 가진 DAG",
                    ar: "رسم DAG بحواف مستقيمة",
                },
            },
            // DAG CUSTOM NODES
            {
                dataset: DATASET_DAG_CUSTOM.value,
                config: CONFIG_DAG_CUSTOM.value,
                component: "VueUiDag",
                icon: "chartDag",
                id: "dag-custom-nodes",
                link: "vue-ui-dag",
                customNode: true,
                slot: `<template #node="{ node }">
                    <div :style="{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: isDarkMode ? '1px solid #4A4A4A' : '1px solid #CCCCCC',
                        padding: '0.3rem',
                        borderRadius: '50%',
                        backgroundColor: isDarkMode ? '#2A2A2A' : node.original.color
                    }">
                        <VueUiIcon :name="node.original.icon" :stroke="isDarkMode ? node.original.color : '#FFFFFF'"/>
                    </div>
                </template>`,
                description: {
                    en: "With custom node content",
                    fr: "Avec un contenu de nœud personnalisé",
                    pt: "Com conteúdo de nó personalizado",
                    de: "Mit benutzerdefiniertem Knoteninhalte",
                    zh: "具有自定义节点内容",
                    ja: "カスタムノードコンテンツ付き",
                    es: "Con contenido de nodo personalizado",
                    ko: "사용자 지정 노드 콘텐츠 포함",
                    ar: "مع محتوى عقدة مخصص",
                },
            },
            // FUNNEL BASIC
            {
                dataset: DATASET_FUNNEL_BASIC.value,
                config: CONFIG_FUNNEL_BASIC.value,
                component: "VueUiFunnel",
                icon: "chartFunnel",
                id: "funnel-basic",
                link: "vue-ui-funnel",
                description: {
                    en: "Basic funnel chart",
                    fr: "Graphique en entonnoir de base",
                    pt: "Gráfico de funil básico",
                    de: "Einfaches Trichterdiagramm",
                    zh: "基本漏斗图",
                    ja: "基本的なファネルチャート",
                    es: "Gráfico de embudo básico",
                    ko: "기본 퍼널 차트",
                    ar: "مخطط قمعي أساسي",
                },
            },
            // FUNNEL COLORS
            {
                dataset: DATASET_FUNNEL_COLORS.value,
                config: {
                    ...CONFIG_FUNNEL_BASIC.value,
                    style: {
                        ...CONFIG_FUNNEL_BASIC.value.style,
                        chart: {
                            ...CONFIG_FUNNEL_BASIC.value.style.chart,
                            circles: {
                                ...CONFIG_FUNNEL_BASIC.value.style.chart
                                    .circles,
                                strokeWidth: 6,
                                dataLabels: {
                                    adaptColorToBackground: false,
                                    color: colors.value.textColor,
                                },
                            },
                            bars: {
                                ...CONFIG_FUNNEL_BASIC.value.style.chart.bars,
                                borderRadius: 36,
                                strokeWidth: 6,
                            },
                        },
                    },
                },
                component: "VueUiFunnel",
                icon: "chartFunnel",
                id: "funnel-colors",
                link: "vue-ui-funnel",
                description: {
                    en: "With custom colors and rounded bars",
                    fr: "Avec des couleurs personnalisées et des barres arrondies",
                    pt: "Com cores personalizadas e barras arredondadas",
                    de: "Mit benutzerdefinierten Farben und abgerundeten Balken",
                    zh: "具有自定义颜色和圆角条形图",
                    ja: "カスタムカラーと丸みを帯びたバー付き",
                    es: "Con colores personalizados y barras redondeadas",
                    ko: "사용자 지정 색상 및 둥근 막대 포함",
                    ar: "مع ألوان مخصصة وأشرطة مستديرة",
                },
            },
            // FUNNEL COMPACT
            {
                dataset: DATASET_FUNNEL_BASIC.value,
                config: {
                    ...CONFIG_FUNNEL_BASIC.value,
                    style: {
                        ...CONFIG_FUNNEL_BASIC.value.style,
                        chart: {
                            ...CONFIG_FUNNEL_BASIC.value.style.chart,
                            height: 200,
                            barCircleSpacingRatio: 0,
                            circles: {
                                ...CONFIG_FUNNEL_BASIC.value.style.chart
                                    .circles,
                                dataLabels: {
                                    ...CONFIG_FUNNEL_BASIC.value.style.chart
                                        .dataLabels,
                                    fontSize: 10,
                                },
                            },
                            bars: {
                                ...CONFIG_FUNNEL_BASIC.value.style.chart.bars,
                                gapRatio: 0,
                                dataLabels: {
                                    ...CONFIG_FUNNEL_BASIC.value.style.chart
                                        .bars.dataLabels,
                                    name: {
                                        ...CONFIG_FUNNEL_BASIC.value.style.chart
                                            .bars.dataLabels.name,
                                        offsetY: 4,
                                        fontSize: 12,
                                    },
                                    value: {
                                        ...CONFIG_FUNNEL_BASIC.value.style.chart
                                            .bars.dataLabels.value,
                                        fontSize: 12,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiFunnel",
                icon: "chartFunnel",
                id: "funnel-compact",
                link: "vue-ui-funnel",
                description: {
                    en: "Compact",
                    fr: "Compact",
                    pt: "Compacto",
                    de: "Kompakt",
                    zh: "紧凑",
                    ja: "コンパクト",
                    es: "Compacto",
                    ko: "콤팩트",
                    ar: "مضغوط",
                },
            },
            // FUNNEL BACKGROUND
            {
                dataset: DATASET_FUNNEL_BASIC.value,
                config: {
                    ...CONFIG_FUNNEL_BASIC.value,
                    style: {
                        ...CONFIG_FUNNEL_BASIC.value.style,
                        chart: {
                            ...CONFIG_FUNNEL_BASIC.value.style.chart,
                            area: {
                                ...CONFIG_FUNNEL_BASIC.value.style.chart.area,
                                color: "#FFFFFF40",
                            },
                            circleLinks: {
                                ...CONFIG_FUNNEL_BASIC.value.style.chart
                                    .circleLinks,
                                color: "#FFFFFF40",
                            },
                            bars: {
                                ...CONFIG_FUNNEL_BASIC.value.style.chart.bars,
                                dataLabels: {
                                    ...CONFIG_FUNNEL_BASIC.value.style.chart
                                        .bars.dataLabels,
                                    name: {
                                        color: isDarkMode.value
                                            ? "#FFFFFF"
                                            : "#1A1A1A",
                                    },
                                    value: {
                                        color: isDarkMode.value
                                            ? "#FFFFFF"
                                            : "#1A1A1A",
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiFunnel",
                icon: "chartFunnel",
                id: "funnel-background",
                link: "vue-ui-funnel",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // TREEMAP BASIC
            {
                dataset: DATASET_TREEMAP_BASIC.value,
                config: {
                    ...CONFIG_TREEMAP_BASIC.value,
                    style: {
                        ...CONFIG_TREEMAP_BASIC.value.style,
                        chart: {
                            ...CONFIG_TREEMAP_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_TREEMAP_BASIC.value.style.chart
                                    .layout,
                                rects: {
                                    ...CONFIG_TREEMAP_BASIC.value.style.chart
                                        .layout.rects,
                                    group: {
                                        stroke: isDarkMode.value
                                            ? "#8A8A8A"
                                            : "#A1A1A1",
                                        label: {
                                            color: isDarkMode.value
                                                ? "#CCCCCC"
                                                : "#1A1A1A",
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiTreemap",
                icon: "chartTreemap",
                id: "treemap-basic",
                link: "vue-ui-treemap",
                description: {
                    en: "Basic treemap chart",
                    fr: "Graphique en treemap de base",
                    pt: "Gráfico de mapa de árvore básico",
                    de: "Einfaches Baumkartendiagramm",
                    zh: "基本树形图",
                    ja: "基本的なツリーマップチャート",
                    es: "Gráfico de mapa de árbol básico",
                    ko: "기본 트리맵 차트",
                    ar: "مخطط شجري أساسي",
                },
            },
            // TREEMAP ROUNDED CORNERS
            {
                dataset: DATASET_TREEMAP_BASIC.value,
                config: {
                    ...CONFIG_TREEMAP_BASIC.value,
                    style: {
                        ...CONFIG_TREEMAP_BASIC.value.style,
                        chart: {
                            ...CONFIG_TREEMAP_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_TREEMAP_BASIC.value.style.chart
                                    .layout,
                                rects: {
                                    ...CONFIG_TREEMAP_BASIC.value.style.chart
                                        .layout.rects,
                                    borderRadius: 24,
                                    group: {
                                        strokeWidth: 0,
                                        label: {
                                            color: isDarkMode.value
                                                ? "#CCCCCC"
                                                : "#1A1A1A",
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiTreemap",
                icon: "chartTreemap",
                id: "treemap-rounded-corners",
                link: "vue-ui-treemap",
                description: {
                    en: "Rounded corners",
                    fr: "Coins arrondis",
                    pt: "Cantos arredondados",
                    de: "Abgerundete Ecken",
                    zh: "圆角",
                    ja: "丸い角",
                    es: "Esquinas redondeadas",
                    ko: "둥근 모서리",
                    ar: "زوايا مستديرة",
                },
            },
            // TREEMAP NO GRADIENT
            {
                dataset: DATASET_TREEMAP_BASIC.value,
                config: {
                    ...CONFIG_TREEMAP_BASIC.value,
                    style: {
                        ...CONFIG_TREEMAP_BASIC.value.style,
                        chart: {
                            ...CONFIG_TREEMAP_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_TREEMAP_BASIC.value.style.chart
                                    .layout,
                                rects: {
                                    ...CONFIG_TREEMAP_BASIC.value.style.chart
                                        .layout.rects,
                                    colorRatio: 0.4,
                                    gradient: {
                                        show: false,
                                    },
                                    group: {
                                        stroke: isDarkMode.value
                                            ? "#8A8A8A"
                                            : "#A1A1A1",
                                        label: {
                                            color: isDarkMode.value
                                                ? "#CCCCCC"
                                                : "#1A1A1A",
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiTreemap",
                icon: "chartTreemap",
                id: "treemap-no-gradient",
                link: "vue-ui-treemap",
                description: {
                    en: "Without gradient",
                    fr: "Sans dégradé",
                    pt: "Sem gradiente",
                    de: "Ohne Verlauf",
                    zh: "无渐变",
                    ja: "グラデーションなし",
                    es: "Sin degradado",
                    ko: "그라데이션 없음",
                    ar: "بدون تدرج",
                },
            },
            // TREEMAP WITH GROUP BG
            {
                dataset: DATASET_TREEMAP_BASIC.value,
                config: {
                    ...CONFIG_TREEMAP_BASIC.value,
                    style: {
                        ...CONFIG_TREEMAP_BASIC.value.style,
                        chart: {
                            ...CONFIG_TREEMAP_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_TREEMAP_BASIC.value.style.chart
                                    .layout,
                                rects: {
                                    ...CONFIG_TREEMAP_BASIC.value.style.chart
                                        .layout.rects,
                                    colorRatio: 0,
                                    gradient: {
                                        show: false,
                                    },
                                    group: {
                                        useSeriesBackgroundColor: true,
                                        backgroundLighterRatio: 0.2,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiTreemap",
                icon: "chartTreemap",
                id: "treemap-no-gradient-with-group-bg",
                link: "vue-ui-treemap",
                description: {
                    en: "With group background color",
                    fr: "Avec couleur d’arrière-plan de groupe",
                    pt: "Com cor de fundo do grupo",
                    de: "Mit Gruppenhintergrundfarbe",
                    zh: "带有分组背景颜色",
                    ja: "グループの背景色付き",
                    es: "Con color de fondo del grupo",
                    ko: "그룹 배경색 포함",
                    ar: "مع لون خلفية المجموعة",
                },
            },
            // TREEMAP #RECT SLOT
            {
                dataset: DATASET_TREEMAP_PICS.value,
                config: {
                    ...CONFIG_TREEMAP_BASIC.value,
                    style: {
                        ...CONFIG_TREEMAP_BASIC.value.style,
                        chart: {
                            ...CONFIG_TREEMAP_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_TREEMAP_BASIC.value.style.chart
                                    .layout,
                                rects: {
                                    ...CONFIG_TREEMAP_BASIC.value.style.chart
                                        .layout.rects,
                                    stroke: "transparent",
                                    group: {
                                        stroke: "transparent",
                                        label: {
                                            color: isDarkMode.value
                                                ? "#CCCCCC"
                                                : "#1A1A1A",
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiTreemap",
                icon: "chartTreemap",
                id: "treemap-slot-rect",
                link: "vue-ui-treemap",
                useRectSlot: true,
                tags: ["#rect"],
                slot: `<template #rect="{ rect, shouldShow, fontSize, isZoom, textColor }">
                <div>{{ rect.name }}</div>
            </template>`,
                description: {
                    en: "Using the #rect slot",
                    fr: "Utiliser le slot #rect",
                    pt: "Usando o slot #rect",
                    de: "Den #rect-Slot verwenden",
                    zh: "使用 #rect 插槽",
                    ja: "#rect スロットを使用",
                    es: "Usando el slot #rect",
                    ko: "#rect 슬롯 사용",
                    ar: "استخدام فتحة #rect",
                },
            },
            // TREEMAP #GROUP-LABEL SLOT
            {
                dataset: DATASET_TREEMAP_BASIC.value,
                config: {
                    ...CONFIG_TREEMAP_BASIC.value,
                    style: {
                        ...CONFIG_TREEMAP_BASIC.value.style,
                        chart: {
                            ...CONFIG_TREEMAP_BASIC.value.style.chart,
                            layout: {
                                ...CONFIG_TREEMAP_BASIC.value.style.chart
                                    .layout,
                                rects: {
                                    ...CONFIG_TREEMAP_BASIC.value.style.chart
                                        .layout.rects,
                                    group: {
                                        stroke: isDarkMode.value
                                            ? "#8A8A8A"
                                            : "#A1A1A1",
                                        label: {
                                            color: isDarkMode.value
                                                ? "#CCCCCC"
                                                : "#1A1A1A",
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiTreemap",
                icon: "chartTreemap",
                id: "treemap-slot-group",
                link: "vue-ui-treemap",
                useGroupLabelSlot: true,
                tags: ["#group-label"],
                slot: `<template #group-label="{ group }">
                <div>
                    {{ group.name }}: {{ group.value }}
                </div>
            </template>`,
                description: {
                    en: "Using the #group slot",
                    fr: "Utiliser le slot #group",
                    pt: "Usando o slot #group",
                    de: "Den #group-Slot verwenden",
                    zh: "使用 #group 插槽",
                    ja: "#group スロットを使用",
                    es: "Usando el slot #group",
                    ko: "#group 슬롯 사용",
                    ar: "استخدام فتحة #group",
                },
            },
            // SUNBURST BASIC
            {
                dataset: DATASET_SUNBURST_BASIC.value,
                config: createSunburstConfig(),
                component: "VueUiSunburst",
                icon: "chartSunburst",
                id: "sunburst-basic",
                link: "vue-ui-sunburst",
                description: {
                    en: "Basic sunburst chart. Click an arc to drill down",
                    fr: "Graphique sunburst de base. Cliquez sur un arc pour l’explorer",
                    pt: "Gráfico sunburst básico. Clique num arco para explorá-lo",
                    de: "Einfaches Sunburst-Diagramm. Klicken Sie auf einen Bogen, um tiefer zu gehen",
                    zh: "基本旭日图。点击圆弧可下钻",
                    ja: "基本的なサンバーストチャート。円弧をクリックするとドリルダウンします",
                    es: "Gráfico sunburst básico. Haga clic en un arco para explorarlo",
                    ko: "기본 선버스트 차트. 호를 클릭하면 드릴다운됩니다",
                    ar: "مخطط شمسي أساسي. انقر على قوس للتعمق فيه",
                },
            },
            // SUNBURST TWO RINGS
            {
                dataset: DATASET_SUNBURST_BASIC.value,
                config: createSunburstConfig({ maxDepth: 2 }),
                component: "VueUiSunburst",
                icon: "chartSunburst",
                id: "sunburst-max-depth",
                link: "vue-ui-sunburst",
                description: {
                    en: "Only two visible rings. Deeper levels appear when drilling down",
                    fr: "Deux anneaux visibles seulement. Les niveaux plus profonds apparaissent en descendant",
                    pt: "Apenas dois anéis visíveis. Os níveis mais profundos aparecem ao explorar",
                    de: "Nur zwei sichtbare Ringe. Tiefere Ebenen erscheinen beim Drilldown",
                    zh: "仅显示两层圆环，下钻时显示更深层级",
                    ja: "表示するリングは 2 つだけ。より深い階層はドリルダウンで表示されます",
                    es: "Solo dos anillos visibles. Los niveles más profundos aparecen al explorar",
                    ko: "두 개의 고리만 표시. 더 깊은 단계는 드릴다운하면 나타납니다",
                    ar: "حلقتان مرئيتان فقط. تظهر المستويات الأعمق عند التعمق",
                },
            },
            // SUNBURST DEEP DATASET
            {
                dataset: DATASET_SUNBURST_DEEP.value,
                config: createSunburstConfig({
                    innerRadiusRatio: 0.15,
                    arcs: { lightenRatio: 0.1 },
                }),
                component: "VueUiSunburst",
                icon: "chartSunburst",
                id: "sunburst-deep",
                link: "vue-ui-sunburst",
                description: {
                    en: "Deep dataset with six levels. Drill down to reveal the smaller labels",
                    fr: "Données profondes sur six niveaux. Explorez les arcs pour révéler les petites étiquettes",
                    pt: "Dados profundos com seis níveis. Explore os arcos para revelar os rótulos menores",
                    de: "Tiefer Datensatz mit sechs Ebenen. Per Drilldown werden kleinere Beschriftungen sichtbar",
                    zh: "六层深度数据集。下钻可显示较小的标签",
                    ja: "6 階層の深いデータセット。ドリルダウンすると小さなラベルが表示されます",
                    es: "Datos profundos con seis niveles. Explore los arcos para revelar las etiquetas más pequeñas",
                    ko: "6단계의 깊은 데이터셋. 드릴다운하면 작은 라벨이 표시됩니다",
                    ar: "مجموعة بيانات عميقة من ستة مستويات. تعمّق لإظهار التسميات الأصغر",
                },
            },
            // SUNBURST LABELS WITH VALUES
            {
                dataset: DATASET_SUNBURST_BASIC.value,
                config: createSunburstConfig({
                    labels: {
                        showValue: true,
                        formatter: ({ value }) =>
                            new Intl.NumberFormat("en-US", {
                                style: "currency",
                                currency: "USD",
                                maximumFractionDigits: 0,
                            }).format(value),
                    },
                }),
                component: "VueUiSunburst",
                icon: "chartSunburst",
                id: "sunburst-values",
                link: "vue-ui-sunburst",
                description: {
                    en: "Labels with formatted values",
                    fr: "Étiquettes avec valeurs formatées",
                    pt: "Rótulos com valores formatados",
                    de: "Beschriftungen mit formatierten Werten",
                    zh: "带格式化数值的标签",
                    ja: "書式設定された値付きのラベル",
                    es: "Etiquetas con valores formateados",
                    ko: "서식이 지정된 값이 있는 라벨",
                    ar: "تسميات بقيم منسقة",
                },
            },
            // SUNBURST CUSTOM COLORS
            {
                dataset: DATASET_SUNBURST_COLORS.value,
                config: createSunburstConfig({ arcs: { lightenRatio: 0.25 } }),
                component: "VueUiSunburst",
                icon: "chartSunburst",
                id: "sunburst-colors",
                link: "vue-ui-sunburst",
                description: {
                    en: "Custom colors. Children without a color get a lighter shade of their parent",
                    fr: "Couleurs personnalisées. Les enfants sans couleur prennent une teinte plus claire de leur parent",
                    pt: "Cores personalizadas. Os filhos sem cor recebem um tom mais claro do pai",
                    de: "Benutzerdefinierte Farben. Untergeordnete Elemente ohne Farbe erhalten einen helleren Ton",
                    zh: "自定义颜色。未设置颜色的子项使用父级的较浅色调",
                    ja: "カスタムカラー。色のない子要素は親の明るい色合いになります",
                    es: "Colores personalizados. Los hijos sin color reciben un tono más claro de su padre",
                    ko: "사용자 지정 색상. 색상이 없는 하위 항목은 상위 항목의 더 밝은 색조를 사용합니다",
                    ar: "ألوان مخصصة. تأخذ العناصر الفرعية بلا لون درجة أفتح من لون الأب",
                },
            },
            // SUNBURST CENTER SLOT
            {
                dataset: DATASET_SUNBURST_BASIC.value,
                config: createSunburstConfig({ innerRadiusRatio: 0.35 }),
                component: "VueUiSunburst",
                icon: "chartSunburst",
                id: "sunburst-slot-center",
                link: "vue-ui-sunburst",
                useCenterSlot: true,
                tags: ["#center"],
                slot: `<template #center="{ svg, name, displayValue, isDrilled }">
                <g text-anchor="middle" style="pointer-events: none">
                    <circle :cx="svg.cx" :cy="svg.cy" :r="svg.innerRadius * 0.85" fill="#5f8aee20" stroke="#5f8aee" />
                    <text :x="svg.cx" :y="svg.cy - 6" fill="currentColor">{{ name }}</text>
                    <text :x="svg.cx" :y="svg.cy + 18" font-size="20" font-weight="bold" fill="currentColor">{{ displayValue }}</text>
                    <text v-if="isDrilled" :x="svg.cx" :y="svg.cy + 38" font-size="12" fill="currentColor">↩</text>
                </g>
            </template>`,
                description: {
                    en: "Using the #center slot",
                    fr: "Utiliser le slot #center",
                    pt: "Usando o slot #center",
                    de: "Den #center-Slot verwenden",
                    zh: "使用 #center 插槽",
                    ja: "#center スロットを使用",
                    es: "Usando el slot #center",
                    ko: "#center 슬롯 사용",
                    ar: "استخدام فتحة #center",
                },
            },
            // BASIC HISTORY PLOT
            {
                dataset: DATASET_HISTORY_PLOT_BASIC.value,
                config: CONFIG_HISTORY_PLOT_BASIC.value,
                component: "VueUiHistoryPlot",
                icon: "chartHistoryPlot",
                id: "history-plot-basic",
                link: "vue-ui-history-plot",
                description: {
                    en: "Basic layout",
                    fr: "Disposition de base",
                    pt: "Layout básico",
                    de: "Grundlegendes Layout",
                    zh: "基本布局",
                    ja: "基本レイアウト",
                    es: "Diseño básico",
                    ko: "기본 레이아웃",
                    ar: "تخطيط أساسي",
                },
            },
            // HISTORY PLOT THICK PATH
            {
                dataset: DATASET_HISTORY_PLOT_BASIC.value,
                config: {
                    ...CONFIG_HISTORY_PLOT_BASIC.value,
                    style: {
                        ...CONFIG_HISTORY_PLOT_BASIC.value.style,
                        chart: {
                            ...CONFIG_HISTORY_PLOT_BASIC.value.style.chart,
                            paths: {
                                useSerieColor: false,
                                strokeWidth: 24,
                                stroke: colors.value.gridStroke + "40",
                            },
                        },
                    },
                },
                component: "VueUiHistoryPlot",
                icon: "chartHistoryPlot",
                id: "history-plot-thick-path",
                link: "vue-ui-history-plot",
                description: {
                    en: "With thick path",
                    fr: "Avec chemin épais",
                    pt: "Com caminho grosso",
                    de: "Mit dickem Pfad",
                    zh: "带粗线路径",
                    ja: "太いパス付き",
                    es: "Con trazo grueso",
                    ko: "두꺼운 경로 포함",
                    ar: "بمسار سميك",
                },
            },
            // HISTORY PLOT SMOOTH
            {
                dataset: DATASET_HISTORY_PLOT_SMOOTH.value,
                config: CONFIG_HISTORY_PLOT_BASIC.value,
                component: "VueUiHistoryPlot",
                icon: "chartHistoryPlot",
                id: "history-plot-smooth",
                link: "vue-ui-history-plot",
                description: {
                    en: "With curved lines",
                    fr: "Avec des lignes courbes",
                    pt: "Com linhas curvas",
                    de: "Mit gekrümmten Linien",
                    zh: "使用曲线",
                    ja: "曲線を使用",
                    es: "Con líneas curvas",
                    ko: "곡선 사용",
                    ar: "مع خطوط منحنية",
                },
            },
            // HISTORY PLOT TEMPERATURE
            {
                dataset: DATASET_HISTORY_PLOT_TEMPERATURE.value,
                config: CONFIG_HISTORY_PLOT_BASIC.value,
                component: "VueUiHistoryPlot",
                icon: "chartHistoryPlot",
                id: "history-plot-temperature",
                link: "vue-ui-history-plot",
                description: {
                    en: "With per-series temperature colors",
                    fr: "Avec des couleurs de température par série",
                    pt: "Com cores de temperatura por série",
                    de: "Mit Temperaturfarben pro Serie",
                    zh: "使用按系列设置的温度颜色",
                    ja: "系列ごとの温度カラーを使用",
                    es: "Con colores de temperatura por serie",
                    ko: "시리즈별 온도 색상 사용",
                    ar: "مع ألوان حرارة لكل سلسلة",
                },
            },
            // BASIC HISTORY PLOT BACKGROUND
            {
                dataset: DATASET_HISTORY_PLOT_BASIC.value,
                config: CONFIG_HISTORY_PLOT_BASIC.value,
                component: "VueUiHistoryPlot",
                icon: "chartHistoryPlot",
                id: "history-plot-background",
                link: "vue-ui-history-plot",
                chartBackground: true,
                tags: ["#chart-background"],
                slot: `<template #chart-background>
                <div :style="{ height: '100%', width: '100%' }">
                    <img src="../assets/myImage.png" class="w-full object-cover h-full opacity-50" alt="my-image">
                </div>
            </template>`,
                description: {
                    en: "With a custom background",
                    fr: "Avec un arrière-plan personnalisé",
                    pt: "Com um fundo personalizado",
                    de: "Mit einem benutzerdefinierten Hintergrund",
                    zh: "带有自定义背景",
                    ja: "カスタム背景付き",
                    es: "Con un fondo personalizado",
                    ko: "사용자 정의 배경과 함께",
                    ar: "مع خلفية مخصصة",
                },
            },
            // BUMP VALUES
            {
                dataset: DATASET_BUMP_DEFAULT.value,
                config: CONFIG_BUMP_CLASSIC.value,
                component: "VueUiBump",
                icon: "chartBump",
                id: "bump-values",
                link: "vue-ui-bump",
                description: {
                    en: "Basic bump chart with values",
                    fr: "Graphique de type bump basique avec valeurs",
                    pt: "Gráfico bump básico com valores",
                    de: "Einfaches Bump-Diagramm mit Werten",
                    zh: "带数值的基础跃迁图",
                    ja: "値を含む基本的なバンプチャート",
                    es: "Gráfico bump básico con valores",
                    ko: "값이 포함된 기본 범프 차트",
                    ar: "مخطط بامب أساسي مع قيم",
                },
            },
            // BUMP RANKS
            {
                dataset: DATASET_BUMP_DEFAULT.value,
                config: {
                    ...CONFIG_BUMP_CLASSIC.value,
                    style: {
                        ...CONFIG_BUMP_CLASSIC.value.style,
                        chart: {
                            ...CONFIG_BUMP_CLASSIC.value.style.chart,
                            layout: {
                                ...CONFIG_BUMP_CLASSIC.value.style.chart.layout,
                                plots: {
                                    ...CONFIG_BUMP_CLASSIC.value.style.chart
                                        .layout.plots,
                                    radius: 16,
                                    labels: {
                                        displayedValue: "rank",
                                        fontSize: 16,
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiBump",
                icon: "chartBump",
                id: "bump-ranking",
                link: "vue-ui-bump",
                description: {
                    en: "Basic bump chart with ranks",
                    fr: "Graphique de type bump basique avec rangs",
                    pt: "Gráfico bump básico com classificações",
                    de: "Einfaches Bump-Diagramm mit Rängen",
                    zh: "带排名的基础跃迁图",
                    ja: "順位を含む基本的なバンプチャート",
                    es: "Gráfico bump básico con clasificaciones",
                    ko: "순위가 포함된 기본 범프 차트",
                    ar: "مخطط بامب أساسي مع مراتب",
                },
            },
            // BUMP RANKS DENSE
            {
                dataset: DATASET_BUMP_DEFAULT.value,
                config: {
                    ...CONFIG_BUMP_CLASSIC.value,
                    style: {
                        ...CONFIG_BUMP_CLASSIC.value.style,
                        chart: {
                            ...CONFIG_BUMP_CLASSIC.value.style.chart,
                            height: 200,
                            layout: {
                                ...CONFIG_BUMP_CLASSIC.value.style.chart.layout,
                                timeLabels: {
                                    ...CONFIG_BUMP_CLASSIC.value.style.chart
                                        .layout.timeLabels,
                                    offsetY: 12,
                                },
                                plots: {
                                    ...CONFIG_BUMP_CLASSIC.value.style.chart
                                        .layout.plots,
                                    labels: {
                                        displayedValue: "rank",
                                    },
                                },
                            },
                        },
                    },
                },
                component: "VueUiBump",
                icon: "chartBump",
                id: "bump-ranking-dense",
                link: "vue-ui-bump",
                description: {
                    en: "Dense bump chart with ranks",
                    fr: "Graphique de type bump dense avec rangs",
                    pt: "Gráfico bump denso com classificações",
                    de: "Dichtes Bump-Diagramm mit Rängen",
                    zh: "带排名的密集跃迁图",
                    ja: "順位を含む密集したバンプチャート",
                    es: "Gráfico bump denso con clasificaciones",
                    ko: "순위가 포함된 밀집 범프 차트",
                    ar: "مخطط بامب كثيف مع مراتب",
                },
            },
            // RINGS BASIC
            {
                dataset: DATASET_RINGS_BASIC.value,
                config: CONFIG_RINGS_BASE.value,
                component: "VueUiRings",
                icon: "chartRings",
                id: "rings-basic",
                link: "vue-ui-rings",
                description: {
                    en: "Basic rings chart",
                    fr: "Graphique en anneaux basique",
                    pt: "Gráfico de anéis básico",
                    de: "Einfaches Ringdiagramm",
                    zh: "基础环形图",
                    ja: "基本的なリングチャート",
                    es: "Gráfico de anillos básico",
                    ko: "기본 링 차트",
                    ar: "مخطط حلقات أساسي",
                },
            },
            // RINGS THICK NO GRADIENT NO SHADOW
            {
                dataset: DATASET_RINGS_BASIC.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_RINGS_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                layout: {
                                    rings: {
                                        stroke: isDarkMode.value
                                            ? "#3A3A3A"
                                            : "#E1E5E8",
                                        strokeWidth: 12,
                                        useShadow: false,
                                        gradient: {
                                            show: false,
                                        },
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiRings",
                icon: "chartRings",
                id: "rings-thick-no-gradient-no-shadow",
                link: "vue-ui-rings",
                description: {
                    en: "Thick borders, no gradient, no shadow",
                    fr: "Bordures épaisses, sans dégradé, sans ombre",
                    pt: "Bordas grossas, sem gradiente, sem sombra",
                    de: "Dicke Ränder, kein Farbverlauf, kein Schatten",
                    zh: "粗边框，无渐变，无阴影",
                    ja: "太い境界線、グラデーションなし、影なし",
                    es: "Bordes gruesos, sin degradado, sin sombra",
                    ko: "두꺼운 테두리, 그라데이션 없음, 그림자 없음",
                    ar: "حدود سميكة، بدون تدرج، بدون ظل",
                },
            },
            // RINGS WITH DATA LABELS LEFT
            {
                dataset: DATASET_RINGS_BASIC.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_RINGS_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                layout: {
                                    labels: {
                                        dataLabels: {
                                            show: true,
                                            color: colors.value.textColor,
                                            markers: {
                                                position: "left",
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiRings",
                icon: "chartRings",
                id: "rings-with-labels-left",
                link: "vue-ui-rings",
                description: {
                    en: "With data labels on the left side",
                    fr: "Avec des étiquettes de données sur le côté gauche",
                    pt: "Com rótulos de dados no lado esquerdo",
                    de: "Mit Datenbeschriftungen auf der linken Seite",
                    zh: "左侧带有数据标签",
                    ja: "左側にデータラベル付き",
                    es: "Con etiquetas de datos en el lado izquierdo",
                    ko: "왼쪽에 데이터 레이블 포함",
                    ar: "مع تسميات البيانات على الجانب الأيسر",
                },
            },
            // RINGS WITH DATA LABELS RIGHT
            {
                dataset: DATASET_RINGS_BASIC.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_RINGS_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                layout: {
                                    labels: {
                                        dataLabels: {
                                            show: true,
                                            color: colors.value.textColor,
                                        },
                                    },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiRings",
                icon: "chartRings",
                id: "rings-with-labels-right",
                link: "vue-ui-rings",
                description: {
                    en: "With data labels on the right side",
                    fr: "Avec des étiquettes de données sur le côté droit",
                    pt: "Com rótulos de dados no lado direito",
                    de: "Mit Datenbeschriftungen auf der rechten Seite",
                    zh: "右侧带有数据标签",
                    ja: "右側にデータラベル付き",
                    es: "Con etiquetas de datos en el lado derecho",
                    ko: "오른쪽에 데이터 레이블 포함",
                    ar: "مع تسميات البيانات على الجانب الأيمن",
                },
            },
            // CIRCLE PACK SIMPLE
            {
                dataset: DATASET_CIRCLE_PACK_SIMPLE.value,
                config: CONFIG_CIRCLE_PACK_BASE.value,
                component: "VueUiCirclePack",
                icon: "chartCirclePack",
                id: "circle-pack-simple",
                link: "vue-ui-circle-pack",
                description: {
                    en: "Simple one-level circle packing",
                    fr: "Empilement de cercles simple à un niveau",
                    pt: "Empacotamento de círculos simples de um nível",
                    de: "Einfaches einstufiges Kreispacken",
                    zh: "简单单层圆形打包图",
                    ja: "シンプルな単層サークルパッキング",
                    es: "Empaquetado de círculos simple de un nivel",
                    ko: "단순한 단일 레벨 원형 패킹",
                    ar: "تعبئة دائرية بسيطة بمستوى واحد",
                },
            },
            // CIRCLE PACK NESTED
            {
                dataset: DATASET_CIRCLE_PACK_NESTED.value,
                config: CONFIG_CIRCLE_PACK_BASE.value,
                component: "VueUiCirclePack",
                icon: "chartCirclePack",
                id: "circle-pack-nested",
                link: "vue-ui-circle-pack",
                description: {
                    en: "Circle packing with nested hierarchy",
                    fr: "Empilement de cercles avec hiérarchie imbriquée",
                    pt: "Empacotamento de círculos com hierarquia aninhada",
                    de: "Kreispackung mit verschachtelter Hierarchie",
                    zh: "具有嵌套层级的圆形打包图",
                    ja: "ネストされた階層を持つサークルパッキング",
                    es: "Empaquetado de círculos con jerarquía anidada",
                    ko: "중첩 계층 구조를 가진 원형 패킹",
                    ar: "تعبئة دائرية بهيكل هرمي متداخل",
                },
            },
            // CIRCLE PACK SIMPLE NO GRADIENT
            {
                dataset: DATASET_CIRCLE_PACK_SIMPLE.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_CIRCLE_PACK_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                circles: {
                                    gradient: { show: false },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiCirclePack",
                icon: "chartCirclePack",
                id: "circle-pack-simple-no-gradient",
                link: "vue-ui-circle-pack",
                description: {
                    en: "Simple one-level circle packing, no gradient",
                    fr: "Empilement de cercles simple à un niveau, sans dégradé",
                    pt: "Empacotamento de círculos simples de um nível, sem gradiente",
                    de: "Einfaches einstufiges Kreispacken ohne Farbverlauf",
                    zh: "简单单层圆形打包图，无渐变",
                    ja: "グラデーションなしのシンプルな単層サークルパッキング",
                    es: "Empaquetado de círculos simple de un nivel, sin degradado",
                    ko: "그라디언트 없는 단순한 단일 레벨 원형 패킹",
                    ar: "تعبئة دائرية بسيطة بمستوى واحد بدون تدرج",
                },
            },
            // CIRCLE PACK NESTED - NO GRADIENT
            {
                dataset: DATASET_CIRCLE_PACK_NESTED.value,
                config: mergeConfigs({
                    defaultConfig: CONFIG_CIRCLE_PACK_BASE.value,
                    userConfig: {
                        style: {
                            chart: {
                                circles: {
                                    gradient: { show: false },
                                },
                            },
                        },
                    },
                }),
                component: "VueUiCirclePack",
                icon: "chartCirclePack",
                id: "circle-pack-nested-no-gradient",
                link: "vue-ui-circle-pack",
                description: {
                    en: "Circle packing with nested hierarchy, no gradient",
                    fr: "Empilement de cercles avec hiérarchie imbriquée, sans dégradé",
                    pt: "Empacotamento de círculos com hierarquia aninhada, sem gradiente",
                    de: "Kreispackung mit verschachtelter Hierarchie ohne Farbverlauf",
                    zh: "具有嵌套层级的圆形打包图，无渐变",
                    ja: "グラデーションなしのネストされた階層を持つサークルパッキング",
                    es: "Empaquetado de círculos con jerarquía anidada, sin degradado",
                    ko: "그라디언트 없는 중첩 계층 구조 원형 패킹",
                    ar: "تعبئة دائرية بهيكل هرمي متداخل بدون تدرج",
                },
            },
        ];
    });

    return {
        examples,
        curvedMarkers,
    };
}
