import { createXyAnalysisConfigFields } from "./xy-analysis-config.js";
import { xyAnalysisOptIn } from "../../../translations/xyAnalysis.js";
import { xyScales } from "../../../translations/xyScales.js";

// Authored presentation metadata; editable values remain in the page's demo presets.
export function createVueUiXyConfigFields(
    translations,
    lang,
    { locales = [], goToPage = () => {}, setActiveTab = () => {} } = {},
) {
    return [
        {
            component: "BaseComment",
            children: [{ text: xyAnalysisOptIn[lang] || xyAnalysisOptIn.en }],
        },
        createXyAnalysisConfigFields(locales, lang),
        {
            attr: "devHints",
            level: 1,
            children: [
                {
                    name: "enable",
                    attr: "devHints.enable",
                    type: "checkbox",
                    defaultVal: "false",
                },
            ],
        },
        { inactive: true, name: "debug", defaultVal: "false" },
        {
            name: "loading",
            attr: "loading",
            type: "checkbox",
            defaultVal: "false",
        },
        {
            inactive: true,
            name: "responsive",
            defaultVal: "false",
            comment: translations.responsive[lang],
        },
        {
            inactive: true,
            name: "responsiveProportionalSizing",
            defaultVal: "true",
            comment: translations.responsiveProportionalSizing[lang],
        },
        {
            inactive: true,
            name: "theme",
            defaultVal: "''",
            comment:
                "'' | 'dark' | 'celebration' | 'celebrationNight' | 'zen' | 'hack' | 'concrete'",
        },
        {
            inactive: true,
            name: "customPalette",
            defaultVal: "[]",
            comment: "string[]",
        },
        {
            name: "useCssAnimation",
            attr: "useCssAnimation",
            type: "checkbox",
            defaultVal: "true",
        },
        {
            attr: "transitions",
            level: 1,
            children: [
                {
                    name: "enable",
                    attr: "transitions.enable",
                    type: "checkbox",
                    defaultVal: "true",
                    refreshChart: true,
                },
                {
                    name: "pauseOnLoad",
                    attr: "transitions.pauseOnLoad",
                    type: "checkbox",
                    defaultVal: "true",
                },
                {
                    name: "pauseOnDatasetChange",
                    attr: "transitions.pauseOnDatasetChange",
                    type: "checkbox",
                    defaultVal: "false",
                },
                {
                    name: "activationDelayMs",
                    attr: "transitions.activationDelayMs",
                    type: "number",
                    min: 100,
                    max: 1000,
                    step: 50,
                    defaultVal: "300",
                },
            ],
        },
        {
            attr: "a11y",
            level: 1,
            children: [
                {
                    name: "includeTable",
                    attr: "a11y.includeTable",
                    type: "checkbox",
                    defaultVal: "false",
                    comment:
                        "Include a hidden data table for screen readers. Opt-in; independent of the visible table and its menu button.",
                },
                {
                    attr: "translations",
                    level: 2,
                    title: "a11y.translations",
                    children: [
                        {
                            name: "keyboardNavigation",
                            attr: "a11y.translations.keyboardNavigation",
                            type: "text",
                            defaultVal:
                                "'Use the left and right arrow keys to move between data points.'",
                        },
                        {
                            name: "tableAvailable",
                            attr: "a11y.translations.tableAvailable",
                            type: "text",
                            defaultVal:
                                "'A data table for this chart is available below.'",
                        },
                        {
                            name: "tableCaption",
                            attr: "a11y.translations.tableCaption",
                            type: "text",
                            defaultVal: "'Chart data table'",
                        },
                    ],
                },
            ],
        },
        {
            attr: "events",
            level: 1,
            children: [
                {
                    inactive: true,
                    name: "datapointEnter",
                    defaultVal: "null",
                    comment:
                        "({datapoint, seriesIndex}) => { console.log(datapoint) }",
                },
                {
                    inactive: true,
                    name: "datapointLeave",
                    defaultVal: "null",
                    comment:
                        "({datapoint, seriesIndex}) => { console.log(datapoint) }",
                },
                {
                    inactive: true,
                    name: "datapointClick",
                    defaultVal: "null",
                    comment:
                        "({datapoint, seriesIndex}) => { console.log(datapoint) }",
                },
            ],
        },
        {
            attr: "downsample",
            level: 1,
            children: [
                {
                    name: "threshold",
                    attr: "downsample.threshold",
                    type: "number",
                    defaultVal: "1095",
                    min: 100,
                    max: 5000,
                    comment: "Threshold above which LTTB algorithm kicks in",
                },
            ],
        },
        {
            attr: "chart",
            level: 1,
            children: [
                { inactive: true, name: "fontFamily", defaultVal: "'inherit'" },
                {
                    name: "backgroundColor",
                    attr: "chart.backgroundColor",
                    type: "color",
                    defaultVal: "#FFFFFF",
                },
                {
                    name: "color",
                    attr: "chart.color",
                    type: "color",
                    defaultVal: "#2D353C",
                },
                { inactive: true, name: "height", defaultVal: "600" },
                { inactive: true, name: "width", defaultVal: "1000" },
                {
                    brackets: true,
                    attr: "annotations",
                    level: 2,
                    title: "chart.annotations",
                    children: [
                        {
                            component: "BaseComment",
                            children: [
                                { text: translations.annotationsArray[lang] },
                            ],
                        },
                        { text: " { " },
                        {
                            indent: true,
                            inactive: true,
                            name: "show",
                            defaultVal: "false,",
                        },
                        {
                            indent: true,
                            attr: "yAxis",
                            title: "chart.annotations[i].yAxis",
                            level: 3,
                            children: [
                                {
                                    inactive: true,
                                    name: "yTop",
                                    defaultVal: "null,",
                                    comment: translations.annotationsYTop[lang],
                                },
                                {
                                    inactive: true,
                                    name: "yBottom",
                                    defaultVal: "null,",
                                    comment:
                                        translations.annotationsYBottom[lang],
                                },
                                {
                                    attr: "label",
                                    level: 4,
                                    title: "chart.annotations[i].yAxis.label",
                                    children: [
                                        {
                                            inactive: true,
                                            name: "text",
                                            defaultVal: "'',",
                                        },
                                        {
                                            inactive: true,
                                            name: "color",
                                            defaultVal: "'#2D353C',",
                                        },
                                        {
                                            inactive: true,
                                            name: "backgroundColor",
                                            defaultVal: "'#E1E5E8',",
                                        },
                                        {
                                            inactive: true,
                                            name: "offsetX",
                                            defaultVal: "0,",
                                        },
                                        {
                                            inactive: true,
                                            name: "offsetY",
                                            defaultVal: "0,",
                                        },
                                        {
                                            inactive: true,
                                            name: "fontSize",
                                            defaultVal: "14,",
                                        },
                                        {
                                            inactive: true,
                                            name: "textAnchor",
                                            defaultVal: "'start',",
                                            comment: "or 'end'",
                                        },
                                        {
                                            inactive: true,
                                            name: "position",
                                            defaultVal: "'start',",
                                            comment: "or 'end'",
                                        },
                                        {
                                            attr: "padding",
                                            level: 5,
                                            title: "chart.annotations[i].yAxis.label.padding",
                                            children: [
                                                {
                                                    inactive: true,
                                                    name: "top",
                                                    defaultVal: "5,",
                                                },
                                                {
                                                    inactive: true,
                                                    name: "right",
                                                    defaultVal: "10,",
                                                },
                                                {
                                                    inactive: true,
                                                    name: "bottom",
                                                    defaultVal: "5,",
                                                },
                                                {
                                                    inactive: true,
                                                    name: "left",
                                                    defaultVal: "10,",
                                                },
                                            ],
                                        },
                                        {
                                            attr: "border",
                                            level: 5,
                                            title: "chart.annotations[i].yAxis.label.border",
                                            children: [
                                                {
                                                    inactive: true,
                                                    name: "stroke",
                                                    defaultVal: "'#FFFFFF',",
                                                },
                                                {
                                                    inactive: true,
                                                    name: "strokeWidth",
                                                    defaultVal: "1,",
                                                },
                                                {
                                                    inactive: true,
                                                    name: "rx",
                                                    defaultVal: "0,",
                                                },
                                                {
                                                    inactive: true,
                                                    name: "ry",
                                                    defaultVal: "0,",
                                                },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    attr: "line",
                                    level: 4,
                                    title: "chart.annotations[i].yAxis.line",
                                    children: [
                                        {
                                            inactive: true,
                                            name: "stroke",
                                            defaultVal: "'#2D353C',",
                                        },
                                        {
                                            inactive: true,
                                            name: "strokeWidth",
                                            defaultVal: "1,",
                                        },
                                        {
                                            inactive: true,
                                            name: "strokeDasharray",
                                            defaultVal: "0,",
                                        },
                                    ],
                                },
                                {
                                    attr: "area",
                                    level: 2,
                                    title: "chart.annotations[i].yAxis.area",
                                    children: [
                                        {
                                            inactive: true,
                                            name: "fill",
                                            defaultVal: "'#E1E5E8',",
                                        },
                                        {
                                            inactive: true,
                                            name: "opacity",
                                            defaultVal: "30,",
                                        },
                                    ],
                                },
                            ],
                        },
                        { text: " }, " },
                        {
                            component: "BaseComment",
                            children: [{ text: "Other annotations..." }],
                        },
                    ],
                },
                {
                    attr: "comments",
                    level: 2,
                    title: "chart.comments",
                    children: [
                        {
                            name: "show",
                            attr: "chart.comments.show",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "showInTooltip",
                            attr: "chart.comments.showInTooltip",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "width",
                            attr: "chart.comments.width",
                            type: "number",
                            defaultVal: "200",
                            min: 50,
                            max: 400,
                            step: 10,
                        },
                        {
                            name: "offsetX",
                            attr: "chart.comments.offsetX",
                            type: "number",
                            defaultVal: "0",
                            min: -50,
                            max: 50,
                        },
                        {
                            name: "offsetY",
                            attr: "chart.comments.offsetY",
                            type: "number",
                            defaultVal: "0",
                            min: -50,
                            max: 50,
                        },
                    ],
                },
                {
                    attr: "grid",
                    level: 2,
                    title: "chart.grid",
                    children: [
                        {
                            name: "stroke",
                            attr: "chart.grid.stroke",
                            type: "color",
                            defaultVal: "#E1E5E8",
                        },
                        {
                            name: "showVerticalLines",
                            attr: "chart.grid.showVerticalLines",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "showHorizontalLines",
                            attr: "chart.grid.showHorizontalLines",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "position",
                            attr: "chart.grid.position",
                            type: "select",
                            defaultVal: "middle",
                            options: ["middle", "start"],
                            comment: "Since v2.3.40",
                            tooltip:
                                translations.docTooltips.xy.gridPosition[lang],
                        },
                        {
                            attr: "frame",
                            level: 3,
                            title: "chart.grid.frame",
                            children: [
                                {
                                    component: "span",
                                    children: [
                                        {
                                            component: "BaseComment",
                                            children: [
                                                { text: "Since v2.3.40" },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    name: "show",
                                    attr: "chart.grid.frame.show",
                                    type: "checkbox",
                                    defaultVal: "false",
                                },
                                {
                                    name: "stroke",
                                    attr: "chart.grid.frame.stroke",
                                    type: "color",
                                    defaultVal: "#E1E5E8",
                                },
                                {
                                    name: "strokeWidth",
                                    attr: "chart.grid.frame.strokeWidth",
                                    type: "number",
                                    defaultVal: "2",
                                    min: 0,
                                    max: 12,
                                },
                                {
                                    name: "strokeLinecap",
                                    attr: "chart.grid.frame.strokeLinecap",
                                    type: "select",
                                    defaultVal: "round",
                                    options: ["round", "square", "butt"],
                                },
                                {
                                    name: "strokeLinejoin",
                                    attr: "chart.grid.frame.strokeLinejoin",
                                    type: "select",
                                    defaultVal: "round",
                                    options: [
                                        "round",
                                        "arcs",
                                        "bevel",
                                        "miter",
                                        "miter-clip",
                                    ],
                                },
                                {
                                    name: "strokeDasharray",
                                    attr: "chart.grid.frame.strokeDasharray",
                                    type: "number",
                                    defaultVal: "0",
                                    min: 0,
                                    max: 100,
                                },
                            ],
                        },
                        {
                            attr: "labels",
                            level: 3,
                            title: "chart.grid.labels",
                            children: [
                                {
                                    name: "show",
                                    attr: "chart.grid.labels.show",
                                    type: "checkbox",
                                    defaultVal: "true",
                                    tooltip:
                                        translations.docTooltips.xy.labelsShow[
                                            lang
                                        ],
                                },
                                {
                                    name: "color",
                                    attr: "chart.grid.labels.color",
                                    type: "color",
                                    defaultVal: "#2D353C",
                                },
                                {
                                    name: "fontSize",
                                    attr: "chart.grid.labels.fontSize",
                                    type: "number",
                                    defaultVal: "12",
                                    min: 8,
                                    max: 42,
                                },
                                {
                                    attr: "axis",
                                    level: 4,
                                    title: "chart.grid.labels.axis",
                                    children: [
                                        {
                                            name: "yLabel",
                                            attr: "chart.grid.labels.axis.yLabel",
                                            type: "text",
                                            defaultVal: "''",
                                            tooltip:
                                                translations.docTooltips.xy
                                                    .axisLabels[lang],
                                        },
                                        {
                                            name: "yLabelOffsetX",
                                            attr: "chart.grid.labels.axis.yLabelOffsetX",
                                            type: "number",
                                            defaultVal: "0",
                                            min: -50,
                                            max: 50,
                                        },
                                        {
                                            name: "xLabel",
                                            attr: "chart.grid.labels.axis.xLabel",
                                            type: "text",
                                            defaultVal: "''",
                                            tooltip:
                                                translations.docTooltips.xy
                                                    .axisLabels[lang],
                                        },
                                        {
                                            name: "xLabelOffsetY",
                                            attr: "chart.grid.labels.axis.xLabelOffsetY",
                                            type: "number",
                                            defaultVal: "0",
                                            min: -50,
                                            max: 50,
                                        },
                                        {
                                            name: "fontSize",
                                            attr: "chart.grid.labels.axis.fontSize",
                                            type: "number",
                                            defaultVal: "12",
                                            min: 8,
                                            max: 42,
                                        },
                                    ],
                                },
                                {
                                    attr: "xAxis",
                                    level: 4,
                                    title: "chart.grid.labels.xAxis",
                                    children: [
                                        {
                                            name: "reverse",
                                            attr: "chart.grid.labels.xAxis.reverse",
                                            type: "checkbox",
                                            defaultVal: "false",
                                        },
                                        {
                                            name: "showBaseline",
                                            attr: "chart.grid.labels.xAxis.showBaseline",
                                            type: "checkbox",
                                            defaultVal: "true",
                                        },
                                        {
                                            name: "showCrosshairs",
                                            attr: "chart.grid.labels.xAxis.showCrosshairs",
                                            type: "checkbox",
                                            defaultVal: "true",
                                        },
                                        {
                                            name: "crosshairSize",
                                            attr: "chart.grid.labels.xAxis.crosshairSize",
                                            type: "number",
                                            defaultVal: "6",
                                            min: 0,
                                            max: 20,
                                        },
                                        {
                                            name: "crosshairsAlwaysAtZero",
                                            attr: "chart.grid.labels.xAxis.crosshairsAlwaysAtZero",
                                            type: "checkbox",
                                            defaultVal: "false",
                                        },
                                        {
                                            component: "BaseComment",
                                            children: [
                                                {
                                                    text: " The following settings will work only for continuous series (line or plot datasets series using {x,y}[] instead of number[]): ",
                                                },
                                            ],
                                        },
                                        {
                                            name: "commonScaleSteps",
                                            attr: "chart.grid.labels.xAxis.commonScaleSteps",
                                            type: "number",
                                            min: 2,
                                            max: 20,
                                            defaultVal: "10",
                                            comment:
                                                "For continuous series only",
                                        },
                                        {
                                            name: "useNiceScale",
                                            attr: "chart.grid.labels.xAxis.useNiceScale",
                                            type: "checkbox",
                                            defaultVal: "true",
                                            comment:
                                                "For continuous series only",
                                        },
                                        {
                                            inactive: true,
                                            name: "scaleMin",
                                            attr: "chart.grid.labels.xAxis.scaleMin",
                                            type: "number",
                                            defaultVal: "null",
                                            comment:
                                                "For continuous series only",
                                        },
                                        {
                                            inactive: true,
                                            name: "scaleMax",
                                            attr: "chart.grid.labels.xAxis.scaleMax",
                                            type: "number",
                                            defaultVal: "null",
                                            comment:
                                                "For continuous series only",
                                        },
                                        {
                                            name: "rounding",
                                            attr: "chart.grid.labels.xAxis.rounding",
                                            type: "number",
                                            min: 0,
                                            max: 6,
                                            defaultVal: "1",
                                            comment:
                                                "For continuous series only",
                                        },
                                        {
                                            inactive: true,
                                            name: "formatter",
                                            defaultVal: "null",
                                            comment:
                                                translations.formatterLink[
                                                    lang
                                                ],
                                        },
                                    ],
                                },
                                {
                                    attr: "xAxisLabels",
                                    level: 4,
                                    title: "chart.grid.labels.xAxisLabels",
                                    children: [
                                        {
                                            name: "show",
                                            attr: "chart.grid.labels.xAxisLabels.show",
                                            type: "checkbox",
                                            defaultVal: "true",
                                        },
                                        {
                                            name: "showOnlyFirstAndLast",
                                            attr: "chart.grid.labels.xAxisLabels.showOnlyFirstAndLast",
                                            type: "checkbox",
                                            defaultVal: "false",
                                        },
                                        {
                                            name: "showFirstAndLast",
                                            attr: "chart.grid.labels.xAxisLabels.showFirstAndLast",
                                            type: "checkbox",
                                            defaultVal: "true",
                                            comment: "Since v.3.25.0",
                                        },
                                        {
                                            attr: "avoidOverlap",
                                            level: 5,
                                            title: "chart.grid.labels.xAxisLabels.avoidOverlap",
                                            children: [
                                                {
                                                    name: "enable",
                                                    attr: "chart.grid.labels.xAxisLabels.avoidOverlap.enable",
                                                    type: "checkbox",
                                                    defaultVal: "false",
                                                    comment:
                                                        "Since v3.29.15. Evenly space time labels so they never overlap. Replaces autoRotate when enabled. Has no effect when showOnlyFirstAndLast is true.",
                                                },
                                                {
                                                    name: "minGap",
                                                    attr: "chart.grid.labels.xAxisLabels.avoidOverlap.minGap",
                                                    type: "number",
                                                    defaultVal: "8",
                                                    min: 0,
                                                    max: 100,
                                                    comment:
                                                        "Since v3.29.15. Minimum free space between two labels",
                                                },
                                            ],
                                        },
                                        {
                                            name: "color",
                                            attr: "chart.grid.labels.xAxisLabels.color",
                                            type: "color",
                                            defaultVal: "#2D353C",
                                        },
                                        {
                                            component: "span",
                                            children: [
                                                { text: "values: [], " },
                                                {
                                                    component: "BaseComment",
                                                    children: [
                                                        { text: "string[]" },
                                                    ],
                                                },
                                            ],
                                        },
                                        {
                                            attr: "datetimeFormatter",
                                            level: 5,
                                            title: "chart.grid.labels.xAxisLabels.datetimeFormatter",
                                            children: [
                                                {
                                                    name: "enable",
                                                    attr: "chart.grid.labels.xAxisLabels.datetimeFormatter.enable",
                                                    type: "checkbox",
                                                    defaultVal: "false",
                                                },
                                                {
                                                    name: "locale",
                                                    attr: "chart.grid.labels.xAxisLabels.datetimeFormatter.locale",
                                                    type: "select",
                                                    defaultVal: "en",
                                                    options: locales,
                                                },
                                                {
                                                    name: "useUTC",
                                                    attr: "chart.grid.labels.xAxisLabels.datetimeFormatter.useUTC",
                                                    type: "checkbox",
                                                    defaultVal: "false",
                                                },
                                                {
                                                    name: "januaryAsYear",
                                                    attr: "chart.grid.labels.xAxisLabels.datetimeFormatter.januaryAsYear",
                                                    type: "checkbox",
                                                    defaultVal: "false",
                                                },
                                                {
                                                    attr: "options",
                                                    level: 6,
                                                    title: "chart.grid.labels.xAxisLabels.datetimeFormatter.options",
                                                    children: [
                                                        {
                                                            name: "year",
                                                            attr: "chart.grid.labels.xAxisLabels.datetimeFormatter.options.year",
                                                            type: "text",
                                                            defaultVal: "yyyy",
                                                        },
                                                        {
                                                            name: "month",
                                                            attr: "chart.grid.labels.xAxisLabels.datetimeFormatter.options.month",
                                                            type: "text",
                                                            defaultVal: `MMM 'yy`,
                                                        },
                                                        {
                                                            name: "day",
                                                            attr: "chart.grid.labels.xAxisLabels.datetimeFormatter.options.day",
                                                            type: "text",
                                                            defaultVal: `dd MMM`,
                                                        },
                                                        {
                                                            name: "minute",
                                                            attr: "chart.grid.labels.xAxisLabels.datetimeFormatter.options.minute",
                                                            type: "text",
                                                            defaultVal: `HH:mm:ss`,
                                                        },
                                                        {
                                                            name: "second",
                                                            attr: "chart.grid.labels.xAxisLabels.datetimeFormatter.options.second",
                                                            type: "text",
                                                            defaultVal: `HH:mm:ss`,
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                        {
                                            name: "fontSize",
                                            attr: "chart.grid.labels.xAxisLabels.fontSize",
                                            type: "number",
                                            defaultVal: "12",
                                            min: 8,
                                            max: 42,
                                        },
                                        {
                                            name: "yOffset",
                                            attr: "chart.grid.labels.xAxisLabels.yOffset",
                                            type: "number",
                                            defaultVal: "0",
                                            min: -100,
                                            max: 100,
                                        },
                                        {
                                            name: "showOnlyAtModulo",
                                            attr: "chart.grid.labels.xAxisLabels.showOnlyAtModulo",
                                            type: "checkbox",
                                            defaultVal: "false",
                                        },
                                        {
                                            name: "modulo",
                                            attr: "chart.grid.labels.xAxisLabels.modulo",
                                            type: "number",
                                            defaultVal: "2",
                                            min: 1,
                                            max: 24,
                                        },
                                        {
                                            name: "rotation",
                                            attr: "chart.grid.labels.xAxisLabels.rotation",
                                            type: "range",
                                            defaultVal: "0",
                                            min: -90,
                                            max: 90,
                                        },
                                        {
                                            attr: "autoRotate",
                                            title: "chart.grid.labels.xAxisLabels.autoRotate",
                                            children: [
                                                {
                                                    name: "enable",
                                                    type: "checkbox",
                                                    defaultVal: "true",
                                                    attr: "chart.grid.labels.xAxisLabels.autoRotate.enable",
                                                },
                                                {
                                                    name: "angle",
                                                    type: "number",
                                                    min: -90,
                                                    max: 90,
                                                    attr: "chart.grid.labels.xAxisLabels.autoRotate.angle",
                                                },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    attr: "yAxis",
                                    level: 4,
                                    title: "chart.grid.labels.yAxis",
                                    children: [
                                        {
                                            name: "scale",
                                            attr: "chart.grid.labels.yAxis.scale",
                                            type: "select",
                                            options: [
                                                "linear",
                                                "log",
                                                "symlog",
                                            ],
                                            defaultVal: "linear",
                                            comment: ["linear", "log", "symlog"]
                                                .map(
                                                    (scale) =>
                                                        (xyScales[lang] ||
                                                            xyScales.en)[scale],
                                                )
                                                .join(" "),
                                        },
                                        {
                                            name: "symlogConstant",
                                            attr: "chart.grid.labels.yAxis.symlogConstant",
                                            type: "number",
                                            defaultVal: "1",
                                            min: 0.001,
                                            step: 0.1,
                                            comment: (
                                                xyScales[lang] || xyScales.en
                                            ).constant,
                                        },
                                        {
                                            name: "position",
                                            attr: "chart.grid.labels.yAxis.position",
                                            type: "select",
                                            options: ["left", "right"],
                                            defaultVal: "left",
                                        },
                                        {
                                            name: "reverse",
                                            attr: "chart.grid.labels.yAxis.reverse",
                                            type: "checkbox",
                                            defaultVal: "false",
                                        },
                                        {
                                            name: "commonScaleSteps",
                                            attr: "chart.grid.labels.yAxis.commonScaleSteps",
                                            type: "number",
                                            defaultVal: "10",
                                            min: 2,
                                            max: 20,
                                        },
                                        {
                                            name: "useIndividualScale",
                                            attr: "chart.grid.labels.yAxis.useIndividualScale",
                                            type: "checkbox",
                                            defaultVal: "false",
                                        },
                                        {
                                            name: "useNiceScale",
                                            attr: "chart.grid.labels.yAxis.useNiceScale",
                                            type: "checkbox",
                                            defaultVal: "false",
                                        },
                                        {
                                            name: "labelWidth",
                                            attr: "chart.grid.labels.yAxis.labelWidth",
                                            type: "number",
                                            defaultVal: "40",
                                            min: 40,
                                            max: 64,
                                        },
                                        {
                                            name: "stacked",
                                            attr: "chart.grid.labels.yAxis.stacked",
                                            type: "checkbox",
                                            defaultVal: "false",
                                            comment:
                                                "Always use in combination with useIndividualScale: true",
                                        },
                                        {
                                            name: "gap",
                                            attr: "chart.grid.labels.yAxis.gap",
                                            type: "number",
                                            defaultVal: "12",
                                            min: 12,
                                            max: 100,
                                            comment:
                                                "To be used with useIndividualScale: true && stacked: true",
                                        },
                                        {
                                            name: "showBaseline",
                                            attr: "chart.grid.labels.yAxis.showBaseline",
                                            type: "checkbox",
                                            defaultVal: "true",
                                        },
                                        {
                                            component: "div",
                                            class: "flex flex-row gap-2 place-items-center",
                                            children: [
                                                {
                                                    inactive: true,
                                                    name: "formatter",
                                                    defaultVal: "null",
                                                    comment:
                                                        translations
                                                            .formatterLink[
                                                            lang
                                                        ],
                                                },
                                                {
                                                    component: "div",
                                                    class: "min-w-[200px]",
                                                    children: [
                                                        {
                                                            component:
                                                                "BaseTabLink",
                                                            action: () =>
                                                                goToPage(
                                                                    "/customization#formatter",
                                                                ),
                                                            icon: "cursor",
                                                            children: [
                                                                {
                                                                    text: " Go to page ",
                                                                },
                                                            ],
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                        {
                                            name: "scaleMin",
                                            attr: "chart.grid.labels.yAxis.scaleMin",
                                            type: "number",
                                            defaultVal: "null",
                                            min: -1000,
                                            max: 0,
                                            comment:
                                                "Force the min scale for the whole chart",
                                        },
                                        {
                                            name: "scaleMax",
                                            attr: "chart.grid.labels.yAxis.scaleMax",
                                            type: "number",
                                            defaultVal: "null",
                                            min: 0,
                                            max: 1000,
                                            comment:
                                                "Force the max scale for the whole chart",
                                        },
                                        {
                                            name: "groupColor",
                                            attr: "chart.grid.labels.yAxis.groupColor",
                                            type: "color",
                                            defaultVal: "null",
                                            comment:
                                                "Set color of scales when they are grouped by the same scaleLabel (requires useIndividualScale: true)",
                                        },
                                        {
                                            name: "scaleLabelOffsetX",
                                            attr: "chart.grid.labels.yAxis.scaleLabelOffsetX",
                                            type: "number",
                                            defaultVal: "0",
                                            min: -100,
                                            max: 100,
                                            comment:
                                                "Active when useIndividualScale is set to true",
                                        },
                                        {
                                            name: "scaleValueOffsetX",
                                            attr: "chart.grid.labels.yAxis.scaleValueOffsetX",
                                            type: "number",
                                            defaultVal: "0",
                                            min: -100,
                                            max: 100,
                                            comment:
                                                "Active when useIndividualScale is set to true",
                                        },
                                        {
                                            name: "showCrosshairs",
                                            attr: "chart.grid.labels.yAxis.showCrosshairs",
                                            type: "checkbox",
                                            defaultVal: "true",
                                        },
                                        {
                                            name: "crosshairSize",
                                            attr: "chart.grid.labels.yAxis.crosshairSize",
                                            type: "number",
                                            defaultVal: "6",
                                            min: 0,
                                            max: 20,
                                        },
                                    ],
                                },
                                {
                                    attr: "zeroLine",
                                    level: 4,
                                    title: "chart.grid.labels.zeroLine",
                                    children: [
                                        {
                                            name: "show",
                                            attr: "chart.grid.labels.zeroLine.show",
                                            type: "checkbox",
                                            defaultVal: "true",
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "highlightArea",
                    level: 2,
                    title: "chart.highlightArea",
                    children: [
                        {
                            component: "span",
                            children: [
                                {
                                    component: "BaseComment",
                                    children: [
                                        {
                                            text: "Since v2.3.40, you can pass an array of highlighter objects in here for multiple highlight areas",
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "show",
                            attr: "chart.highlightArea.show",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "from",
                            attr: "chart.highlightArea.from",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 1000,
                        },
                        {
                            name: "to",
                            attr: "chart.highlightArea.to",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 1000,
                        },
                        {
                            name: "color",
                            attr: "chart.highlightArea.color",
                            type: "color",
                            rgba: false,
                            defaultVal: "#2D353C",
                        },
                        {
                            name: "opacity",
                            attr: "chart.highlightArea.opacity",
                            type: "range",
                            defaultVal: "20",
                            min: 0,
                            max: 100,
                        },
                        {
                            attr: "caption",
                            level: 3,
                            title: "chart.highlightArea.caption",
                            children: [
                                {
                                    name: "text",
                                    attr: "chart.highlightArea.caption.text",
                                    type: "text",
                                    defaultVal: "''",
                                },
                                {
                                    name: "fontSize",
                                    attr: "chart.highlightArea.caption.fontSize",
                                    type: "number",
                                    defaultVal: "10",
                                    min: 8,
                                    max: 42,
                                },
                                {
                                    name: "color",
                                    attr: "chart.highlightArea.caption.color",
                                    type: "color",
                                    defaultVal: "#2D353C",
                                },
                                {
                                    name: "bold",
                                    attr: "chart.highlightArea.caption.bold",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    name: "offsetY",
                                    attr: "chart.highlightArea.caption.offsetY",
                                    type: "number",
                                    defaultVal: "0",
                                    min: -100,
                                    max: 100,
                                },
                                {
                                    inactive: true,
                                    name: "fontFamily",
                                    defaultVal: "'inherit'",
                                },
                                {
                                    inactive: true,
                                    name: "width",
                                    defaultVal: "'auto' | number",
                                },
                                {
                                    name: "padding",
                                    attr: "chart.highlightArea.caption.padding",
                                    type: "number",
                                    defaultVal: "3",
                                    min: 0,
                                    max: 24,
                                },
                                {
                                    name: "textAlign",
                                    attr: "chart.highlightArea.caption.textAlign",
                                    type: "select",
                                    defaultVal: "left",
                                    options: ["left", "center", "right"],
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "highlighter",
                    level: 2,
                    title: "chart.highlighter",
                    children: [
                        {
                            name: "color",
                            attr: "chart.highlighter.color",
                            type: "color",
                            rgba: false,
                            defaultVal: "#2D353C",
                        },
                        {
                            name: "opacity",
                            attr: "chart.highlighter.opacity",
                            type: "range",
                            defaultVal: "5",
                            min: 0,
                            max: 30,
                        },
                        {
                            name: "useLine",
                            attr: "chart.highlighter.useLine",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "lineDasharray",
                            attr: "chart.highlighter.lineDasharray",
                            type: "number",
                            defaultVal: "2",
                            min: 0,
                            max: 64,
                        },
                        {
                            name: "lineWidth",
                            attr: "chart.highlighter.lineWidth",
                            type: "number",
                            defaultVal: "1",
                            min: 0,
                            max: 12,
                        },
                        {
                            attr: "crosshairs",
                            level: 3,
                            title: "chart.highlighter.crosshairs",
                            children: [
                                {
                                    name: "show",
                                    attr: "chart.highlighter.crosshairs.show",
                                    type: "checkbox",
                                    defaultVal: "false",
                                },
                                {
                                    name: "stroke",
                                    attr: "chart.highlighter.crosshairs.stroke",
                                    type: "color",
                                    defaultVal: "#2D353C",
                                },
                                {
                                    name: "strokeWidth",
                                    attr: "chart.highlighter.crosshairs.strokeWidth",
                                    type: "number",
                                    defaultVal: "1",
                                    min: 0,
                                    max: 12,
                                },
                                {
                                    name: "strokeDasharray",
                                    attr: "chart.highlighter.crosshairs.strokeDasharray",
                                    type: "number",
                                    defaultVal: "3",
                                    min: 0,
                                    max: 12,
                                },
                                {
                                    name: "stopOnPoint",
                                    attr: "chart.highlighter.crosshairs.stopOnPoint",
                                    type: "checkbox",
                                    defaultVal: "false",
                                },
                                {
                                    attr: "dot",
                                    level: 4,
                                    title: "chart.highlighter.crosshairs.dot",
                                    children: [
                                        {
                                            name: "radius",
                                            attr: "chart.highlighter.crosshairs.dot.radius",
                                            type: "number",
                                            defaultVal: "2",
                                            min: 0,
                                            max: 12,
                                        },
                                        {
                                            name: "fill",
                                            attr: "chart.highlighter.crosshairs.dot.fill",
                                            type: "color",
                                            defaultVal: "#2D353C",
                                        },
                                        {
                                            name: "stroke",
                                            attr: "chart.highlighter.crosshairs.dot.stroke",
                                            type: "color",
                                            defaultVal: "#FFFFFF",
                                        },
                                        {
                                            name: "strokeWidth",
                                            attr: "chart.highlighter.crosshairs.dot.strokeWidth",
                                            type: "number",
                                            defaultVal: "1",
                                            min: 0,
                                            max: 6,
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "labels",
                    level: 2,
                    title: "chart.labels",
                    children: [
                        {
                            name: "fontSize",
                            attr: "chart.labels.fontSize",
                            type: "number",
                            defaultVal: "10",
                            min: 8,
                            max: 42,
                        },
                        {
                            name: "prefix",
                            attr: "chart.labels.prefix",
                            type: "text",
                            defaultVal: "''",
                        },
                        {
                            name: "suffix",
                            attr: "chart.labels.suffix",
                            type: "text",
                            defaultVal: "''",
                        },
                    ],
                },
                {
                    attr: "legend",
                    level: 2,
                    title: "chart.legend",
                    children: [
                        {
                            name: "show",
                            attr: "chart.legend.show",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "color",
                            attr: "chart.legend.color",
                            type: "color",
                            defaultVal: "#2D353C",
                        },
                        {
                            name: "fontSize",
                            attr: "chart.legend.fontSize",
                            type: "number",
                            defaultVal: "14",
                            min: 8,
                            max: 48,
                        },
                        {
                            name: "position",
                            attr: "chart.legend.position",
                            type: "select",
                            defaultVal: "bottom",
                            options: ["top", "bottom"],
                        },
                        {
                            attr: "selectAllToggle",
                            level: 3,
                            title: "chart.legend.selectAllToggle",
                            children: [
                                {
                                    name: "show",
                                    attr: "chart.legend.selectAllToggle.show",
                                    type: "checkbox",
                                    defaultVal: "false",
                                },
                                {
                                    name: "backgroundColor",
                                    attr: "chart.legend.selectAllToggle.backgroundColor",
                                    type: "color",
                                    defaultVal: "#e1e5e8",
                                },
                                {
                                    name: "color",
                                    attr: "chart.legend.selectAllToggle.color",
                                    type: "color",
                                    defaultVal: "#2D353C",
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "padding",
                    level: 2,
                    title: "chart.padding",
                    children: [
                        {
                            name: "top",
                            attr: "chart.padding.top",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 200,
                        },
                        {
                            name: "right",
                            attr: "chart.padding.right",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 200,
                        },
                        {
                            name: "bottom",
                            attr: "chart.padding.bottom",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 200,
                        },
                        {
                            name: "left",
                            attr: "chart.padding.left",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 200,
                        },
                    ],
                },
                {
                    attr: "timeTag",
                    level: 2,
                    title: "chart.timeTag",
                    children: [
                        {
                            name: "show",
                            attr: "chart.timeTag.show",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "backgroundColor",
                            attr: "chart.timeTag.backgroundColor",
                            type: "color",
                            defaultVal: "#E1E5E8",
                        },
                        {
                            name: "color",
                            attr: "chart.timeTag.color",
                            type: "color",
                            defaultVal: "#2D353C",
                        },
                        {
                            name: "fontSize",
                            attr: "chart.timeTag.fontSize",
                            type: "number",
                            defaultVal: "12",
                            min: 8,
                            max: 42,
                        },
                        {
                            attr: "circleMarker",
                            level: 3,
                            title: "chart.timeTag.circleMarker",
                            children: [
                                {
                                    name: "radius",
                                    attr: "chart.timeTag.circleMarker.radius",
                                    type: "number",
                                    defaultVal: "3",
                                    min: 0,
                                    max: 12,
                                },
                                {
                                    name: "color",
                                    attr: "chart.timeTag.circleMarker.color",
                                    type: "color",
                                    defaultVal: "#2D353C",
                                },
                            ],
                        },
                        {
                            name: "useDefaultFormat",
                            attr: "chart.timeTag.useDefaultFormat",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "timeFormat",
                            attr: "chart.timeTag.timeFormat",
                            type: "text",
                            defaultVal: "yyyy-MM-dd HH:mm:ss",
                            comment: "Use with datetimeFormatter.enable = true",
                        },
                        {
                            component: "div",
                            class: "flex flex-row gap-2 place-items-center",
                            children: [
                                {
                                    inactive: true,
                                    name: "customFormat",
                                    defaultVal: "null",
                                    comment:
                                        "default behavior. To customize content, see 'custom tooltip' tab (works the same way as the tooltip)",
                                },
                                {
                                    component: "div",
                                    class: "min-w-[200px]",
                                    children: [
                                        {
                                            component: "BaseTabLink",
                                            action: () => setActiveTab(4),
                                            icon: "tooltip",
                                            children: [
                                                {
                                                    text: " Check out 'Custom tooltip' tab ",
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "title",
                    level: 2,
                    title: "chart.title",
                    children: [
                        {
                            name: "show",
                            attr: "chart.title.show",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "text",
                            attr: "chart.title.text",
                            type: "text",
                            defaultVal: "''",
                        },
                        {
                            name: "color",
                            attr: "chart.title.color",
                            type: "color",
                            defaultVal: "#2D353C",
                        },
                        {
                            name: "fontSize",
                            attr: "chart.title.fontSize",
                            type: "number",
                            defaultVal: "20",
                            min: 8,
                            max: 42,
                        },
                        {
                            name: "bold",
                            attr: "chart.title.bold",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "textAlign",
                            attr: "chart.title.textAlign",
                            type: "select",
                            defaultVal: "center",
                            options: ["left", "center", "right"],
                        },
                        {
                            name: "paddingLeft",
                            attr: "chart.title.paddingLeft",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 48,
                        },
                        {
                            name: "paddingRight",
                            attr: "chart.title.paddingRight",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 48,
                        },
                        {
                            attr: "subtitle",
                            level: 3,
                            title: "chart.title.subtitle",
                            children: [
                                {
                                    name: "fontSize",
                                    attr: "chart.title.subtitle.fontSize",
                                    type: "number",
                                    defaultVal: "16",
                                    min: 8,
                                    max: 48,
                                },
                                {
                                    name: "color",
                                    attr: "chart.title.subtitle.color",
                                    type: "color",
                                    defaultVal: "#A1A1A1",
                                },
                                {
                                    name: "text",
                                    attr: "chart.title.subtitle.text",
                                    type: "text",
                                    defaultVal: "''",
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "tooltip",
                    level: 2,
                    title: "chart.tooltip",
                    children: [
                        {
                            inactive: true,
                            name: "teleportTo",
                            defaultVal: "'body'",
                            comment:
                                "Sets the 'to' attr of the Teleport Vue component",
                        },
                        {
                            name: "show",
                            attr: "chart.tooltip.show",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "color",
                            attr: "chart.tooltip.color",
                            type: "color",
                            defaultVal: "#2D353C",
                            rgba: false,
                        },
                        {
                            name: "backgroundColor",
                            attr: "chart.tooltip.backgroundColor",
                            rgba: false,
                            type: "color",
                            defaultVal: "#FFFFFF",
                        },
                        {
                            name: "showValue",
                            attr: "chart.tooltip.showValue",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "showPercentage",
                            attr: "chart.tooltip.showPercentage",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            component: "div",
                            class: "flex flex-row gap-2 place-items-center",
                            children: [
                                {
                                    inactive: true,
                                    name: "customFormat",
                                    defaultVal: "null",
                                    comment:
                                        "default behavior. To customize content, see 'custom tooltip' tab (works the same way as the tooltip)",
                                },
                                {
                                    component: "div",
                                    class: "min-w-[200px]",
                                    children: [
                                        {
                                            component: "BaseTabLink",
                                            action: () => setActiveTab(4),
                                            icon: "tooltip",
                                            children: [
                                                {
                                                    text: " Check out 'Custom tooltip' tab ",
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "roundingValue",
                            attr: "chart.tooltip.roundingValue",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 6,
                        },
                        {
                            name: "roundingPercentage",
                            attr: "chart.tooltip.roundingPercentage",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 6,
                        },
                        {
                            name: "fontSize",
                            attr: "chart.tooltip.fontSize",
                            type: "number",
                            defaultVal: "14",
                            min: 8,
                            max: 42,
                        },
                        {
                            name: "borderRadius",
                            attr: "chart.tooltip.borderRadius",
                            type: "number",
                            defaultVal: "4",
                            min: 0,
                            max: 24,
                        },
                        {
                            name: "borderColor",
                            attr: "chart.tooltip.borderColor",
                            type: "color",
                            defaultVal: "#E1E5E8",
                        },
                        {
                            name: "borderWidth",
                            attr: "chart.tooltip.borderWidth",
                            type: "number",
                            defaultVal: "1",
                            min: 0,
                            max: 24,
                        },
                        {
                            name: "backgroundOpacity",
                            attr: "chart.tooltip.backgroundOpacity",
                            type: "range",
                            defaultVal: "100",
                            min: 0,
                            max: 100,
                        },
                        {
                            name: "position",
                            attr: "chart.tooltip.position",
                            type: "select",
                            defaultVal: "center",
                            options: ["left", "center", "right"],
                        },
                        {
                            name: "offsetY",
                            attr: "chart.tooltip.offsetY",
                            type: "number",
                            defaultVal: "24",
                            min: 0,
                            max: 64,
                        },
                        {
                            name: "showTimeLabel",
                            attr: "chart.tooltip.showTimeLabel",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "useDefaultTimeFormat",
                            attr: "chart.tooltip.useDefaultTimeFormat",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "timeFormat",
                            attr: "chart.tooltip.timeFormat",
                            type: "text",
                            defaultVal: "yyyy-MM-dd HH:mm:ss",
                        },
                        {
                            name: "smooth",
                            attr: "chart.tooltip.smooth",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "smoothForce",
                            attr: "chart.tooltip.smoothForce",
                            type: "number",
                            defaultVal: "0.18",
                            min: 0.1,
                            max: 1,
                            step: 0.01,
                        },
                        {
                            name: "smoothSnapThreshold",
                            attr: "chart.tooltip.smoothSnapThreshold",
                            type: "number",
                            defaultVal: "0.25",
                            min: 0.1,
                            max: 24,
                            step: 0.01,
                        },
                    ],
                },
                {
                    attr: "userOptions",
                    level: 2,
                    title: "chart.userOptions",
                    children: [
                        {
                            attr: "annotator",
                            level: 3,
                            title: "chart.userOptions.annotator",
                            children: [
                                {
                                    name: "useOutline",
                                    attr: "chart.userOptions.annotator.useOutline",
                                    type: "checkbox",
                                    defaultVal: "true",
                                    tooltip:
                                        "Outline manual and analysis annotations for readability.",
                                },
                                {
                                    name: "outlineThickness",
                                    attr: "chart.userOptions.annotator.outlineThickness",
                                    type: "number",
                                    min: 0,
                                    max: 10,
                                    step: 0.5,
                                    defaultVal: "1",
                                    tooltip: "Outline thickness in CSS pixels.",
                                },
                                {
                                    name: "outlineColor",
                                    attr: "chart.userOptions.annotator.outlineColor",
                                    type: "text",
                                    nullable: true,
                                    defaultVal: "null",
                                    tooltip:
                                        "CSS color, or leave empty to use the chart background color (null).",
                                },
                                {
                                    name: "showGroupActions",
                                    attr: "chart.userOptions.annotator.showGroupActions",
                                    type: "checkbox",
                                    defaultVal: "true",
                                    tooltip:
                                        "Show multi-selection, group and ungroup actions independently of followZoom.",
                                },
                                {
                                    name: "followZoom",
                                    attr: "chart.userOptions.annotator.followZoom",
                                    type: "checkbox",
                                    defaultVal: "true",
                                    tooltip:
                                        "Anchor annotations to chart coordinates so they follow zoom and pan.",
                                },
                            ],
                        },
                        {
                            name: "show",
                            attr: "chart.userOptions.show",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "showOnChartHover",
                            attr: "chart.userOptions.showOnChartHover",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "keepStateOnChartLeave",
                            attr: "chart.userOptions.keepStateOnChartLeave",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "position",
                            attr: "chart.userOptions.position",
                            type: "select",
                            defaultVal: "right",
                            options: ["right", "left"],
                        },
                        {
                            name: "useCursorPointer",
                            attr: "chart.userOptions.useCursorPointer",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        { component: "BaseAttrAnnotatorPalette" },
                        {
                            attr: "buttons",
                            level: 3,
                            title: "chart.userOptions.buttons",
                            children: [
                                {
                                    name: "analyze",
                                    attr: "chart.userOptions.buttons.analyze",
                                    type: "checkbox",
                                    defaultVal: "false",
                                },
                                {
                                    name: "tooltip",
                                    attr: "chart.userOptions.buttons.tooltip",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    name: "pdf",
                                    attr: "chart.userOptions.buttons.pdf",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    name: "img",
                                    attr: "chart.userOptions.buttons.img",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    name: "csv",
                                    attr: "chart.userOptions.buttons.csv",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    name: "table",
                                    attr: "chart.userOptions.buttons.table",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    name: "labels",
                                    attr: "chart.userOptions.buttons.labels",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    name: "stack",
                                    attr: "chart.userOptions.buttons.stack",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    name: "fullscreen",
                                    attr: "chart.userOptions.buttons.fullscreen",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    name: "annotator",
                                    attr: "chart.userOptions.buttons.annotator",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                            ],
                        },
                        {
                            attr: "buttonTitles",
                            level: 3,
                            title: "chart.userOptions.buttonTitles",
                            children: [
                                {
                                    name: "analyze",
                                    attr: "chart.userOptions.buttonTitles.analyze",
                                    type: "text",
                                    defaultVal: "Analyze dataset",
                                },
                                {
                                    name: "open",
                                    attr: "chart.userOptions.buttonTitles.open",
                                    type: "text",
                                    defaultVal: "Open options",
                                },
                                {
                                    name: "close",
                                    attr: "chart.userOptions.buttonTitles.close",
                                    type: "text",
                                    defaultVal: "Close options",
                                },
                                {
                                    name: "tooltip",
                                    attr: "chart.userOptions.buttonTitles.tooltip",
                                    type: "text",
                                    defaultVal: "Toggle tooltip",
                                },
                                {
                                    name: "pdf",
                                    attr: "chart.userOptions.buttonTitles.pdf",
                                    type: "text",
                                    defaultVal: "Download PDF",
                                },
                                {
                                    name: "csv",
                                    attr: "chart.userOptions.buttonTitles.csv",
                                    type: "text",
                                    defaultVal: "Download CSV",
                                },
                                {
                                    name: "img",
                                    attr: "chart.userOptions.buttonTitles.img",
                                    type: "text",
                                    defaultVal: "Download PNG",
                                },
                                {
                                    name: "table",
                                    attr: "chart.userOptions.buttonTitles.table",
                                    type: "text",
                                    defaultVal: "Toggle table",
                                },
                                {
                                    name: "labels",
                                    attr: "chart.userOptions.buttonTitles.labels",
                                    type: "text",
                                    defaultVal: "Toggle labels",
                                },
                                {
                                    name: "fullscreen",
                                    attr: "chart.userOptions.buttonTitles.fullscreen",
                                    type: "text",
                                    defaultVal: "Toggle fullscreen",
                                },
                                {
                                    name: "stack",
                                    attr: "chart.userOptions.buttonTitles.stack",
                                    type: "text",
                                    defaultVal: "Toggle stack mode",
                                },
                                {
                                    name: "annotator",
                                    attr: "chart.userOptions.buttonTitles.annotator",
                                    type: "text",
                                    defaultVal: "Toggle annotator",
                                },
                            ],
                        },
                        {
                            attr: "callbacks",
                            level: 3,
                            title: "chart.userOptions.callbacks",
                            children: [
                                {
                                    component: "BaseTabLink",
                                    action: () => setActiveTab(11),
                                    icon: "lambda",
                                    children: [
                                        { text: " Check out 'callbacks' tab " },
                                    ],
                                },
                            ],
                        },
                        {
                            attr: "print",
                            level: 3,
                            title: "chart.userOptions.print",
                            children: [
                                {
                                    name: "scale",
                                    attr: "chart.userOptions.print.scale",
                                    type: "number",
                                    min: 1,
                                    max: 5,
                                    defaultVal: "2",
                                    comment:
                                        "Set print quality (higher = larger file)",
                                },
                                {
                                    inactive: true,
                                    name: "orientation",
                                    defaultVal: "auto",
                                    comment: "'auto' | 'l' | 'p'",
                                },
                                {
                                    inactive: true,
                                    name: "overflowTolerance",
                                    defaultVal: "0.2",
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "zoom",
                    level: 2,
                    title: "chart.zoom",
                    children: [
                        {
                            name: "show",
                            attr: "chart.zoom.show",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "autoFit",
                            attr: "chart.zoom.autoFit",
                            type: "checkbox",
                            defaultVal: "false",
                            comment: "Since v3.23.1",
                        },
                        {
                            name: "maxWidth",
                            attr: "chart.zoom.maxWidth",
                            type: "number",
                            defaultVal: "null",
                            min: 200,
                            max: 800,
                            step: 50,
                            comment: "Since v3.13.4",
                        },
                        {
                            name: "color",
                            attr: "chart.zoom.color",
                            type: "color",
                            defaultVal: "#CCCCCC",
                        },
                        {
                            name: "highlightColor",
                            attr: "chart.zoom.highlightColor",
                            type: "color",
                            defaultVal: "#4A4A4A",
                        },
                        {
                            name: "fontSize",
                            attr: "chart.zoom.fontSize",
                            type: "number",
                            defaultVal: "14",
                            min: 8,
                            max: 42,
                        },
                        {
                            component: "div",
                            class: "flex flex-row gap-2 place-items-center",
                            children: [
                                {
                                    inactive: true,
                                    name: "useResetSlot",
                                    defaultVal: "false",
                                    comment:
                                        "To use a custom slot for the reset feature (see slots tab)",
                                },
                                {
                                    component: "div",
                                    class: "min-w-[200px]",
                                    children: [
                                        {
                                            component: "BaseTabLink",
                                            action: () => setActiveTab(3),
                                            icon: "skeleton",
                                            children: [
                                                {
                                                    text: " Check out 'Slots' tab ",
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            inactive: true,
                            name: "startIndex",
                            defaultVal: "null",
                            comment: "Force zoom start index (number)",
                        },
                        {
                            inactive: true,
                            name: "endIndex",
                            defaultVal: "null",
                            comment: "Force zoom end index (number)",
                        },
                        {
                            name: "enableRangeHandles",
                            attr: "chart.zoom.enableRangeHandles",
                            type: "checkbox",
                            defaultVal: "true",
                            comment: "Since v2.4.63",
                        },
                        {
                            name: "enableSelectionDrag",
                            attr: "chart.zoom.enableSelectionDrag",
                            type: "checkbox",
                            defaultVal: "true",
                            comment: "Since v2.4.63",
                        },
                        {
                            name: "useDefaultFormat",
                            attr: "chart.zoom.useDefaultFormat",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "timeFormat",
                            attr: "chart.zoom.timeFormat",
                            type: "text",
                            defaultVal: "yyyy-MM-dd HH:mm:ss",
                            comment: "Use with datetimeFormatter.enable = true",
                        },
                        {
                            component: "div",
                            class: "flex flex-row gap-2 place-items-center",
                            children: [
                                {
                                    inactive: true,
                                    name: "customFormat",
                                    defaultVal: "null",
                                    comment:
                                        "default behavior. To customize content, see 'custom tooltip' tab (works the same way as the tooltip)",
                                },
                                {
                                    component: "div",
                                    class: "min-w-[200px]",
                                    children: [
                                        {
                                            component: "BaseTabLink",
                                            action: () => setActiveTab(4),
                                            icon: "tooltip",
                                            children: [
                                                {
                                                    text: " Check out 'Custom tooltip' tab ",
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            name: "focusOnDrag",
                            attr: "chart.zoom.focusOnDrag",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "focusRangeRatio",
                            attr: "chart.zoom.focusRangeRatio",
                            type: "number",
                            defaultVal: "0.2",
                            min: 0.1,
                            max: 0.9,
                            step: 0.1,
                        },
                        {
                            attr: "minimap",
                            level: 3,
                            title: "chart.zoom.minimap",
                            children: [
                                {
                                    component: "span",
                                    children: [
                                        {
                                            component: "BaseComment",
                                            children: [
                                                { text: "Since v2.3.49" },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    name: "show",
                                    attr: "chart.zoom.minimap.show",
                                    type: "checkbox",
                                    defaultVal: "false",
                                },
                                {
                                    name: "smooth",
                                    attr: "chart.zoom.minimap.smooth",
                                    type: "checkbox",
                                    defaultVal: "false",
                                },
                                {
                                    name: "lineColor",
                                    attr: "chart.zoom.minimap.lineColor",
                                    type: "color",
                                    defaultVal: "#2D353C",
                                },
                                {
                                    name: "selectedColor",
                                    attr: "chart.zoom.minimap.selectedColor",
                                    type: "color",
                                    defaultVal: "#1F77B4",
                                },
                                {
                                    name: "selectedColorOpacity",
                                    attr: "chart.zoom.minimap.selectedColorOpacity",
                                    type: "range",
                                    defaultVal: "0.2",
                                    min: 0,
                                    max: 1,
                                    step: 0.01,
                                },
                                {
                                    name: "selectionRadius",
                                    attr: "chart.zoom.minimap.selectionRadius",
                                    type: "range",
                                    defaultVal: "2",
                                    min: 0,
                                    max: 24,
                                },
                                {
                                    name: "indicatorColor",
                                    attr: "chart.zoom.minimap.indicatorColor",
                                    type: "color",
                                    defaultVal: "#2D353C",
                                },
                                {
                                    name: "verticalHandles",
                                    attr: "chart.zoom.minimap.verticalHandles",
                                    type: "checkbox",
                                    defaultVal: "false",
                                    comment: "Since v2.4.72",
                                },
                                {
                                    name: "compact",
                                    attr: "chart.zoom.minimap.compact",
                                    type: "checkbox",
                                    defaultVal: "true",
                                    comment: "Since v3.1.8",
                                },
                                {
                                    name: "merged",
                                    attr: "chart.zoom.minimap.merged",
                                    type: "checkbox",
                                    defaultVal: "false",
                                    comment: "Since v3.1.8",
                                },
                                {
                                    name: "frameColor",
                                    attr: "chart.zoom.minimap.frameColor",
                                    type: "color",
                                    defaultVal: "#A1A1A1",
                                    comment: "Since v3.1.8",
                                },
                                {
                                    name: "additionalHeight",
                                    attr: "chart.zoom.minimap.additionalHeight",
                                    type: "number",
                                    defaultVal: "0",
                                    min: 0,
                                    max: 20,
                                    comment: "Since v3.15.0",
                                    refreshChart: true,
                                },
                                {
                                    name: "handleIconColor",
                                    attr: "chart.zoom.minimap.handleIconColor",
                                    type: "color",
                                    defaultVal: "null",
                                    comment: "Since v3.15.0",
                                },
                                {
                                    name: "handleBorderWidth",
                                    attr: "chart.zoom.minimap.handleBorderWidth",
                                    type: "number",
                                    defaultVal: "1",
                                    min: 0,
                                    max: 3,
                                    step: 0.1,
                                    comment: "Since v3.15.0",
                                },
                                {
                                    name: "handleBorderColor",
                                    attr: "chart.zoom.minimap.handleBorderColor",
                                    type: "color",
                                    defaultVal: "null",
                                    comment: "Since v3.15.0",
                                },
                                {
                                    name: "handleFill",
                                    attr: "chart.zoom.minimap.handleFill",
                                    type: "color",
                                    defaultVal: "null",
                                    comment: "Since v3.15.0",
                                },
                                {
                                    name: "handleWidth",
                                    attr: "chart.zoom.minimap.handleWidth",
                                    type: "number",
                                    defaultVal: "20",
                                    min: 20,
                                    max: 40,
                                    comment: "Since v3.15.0",
                                },
                                {
                                    name: "handleType",
                                    attr: "chart.zoom.minimap.handleType",
                                    type: "select",
                                    defaultVal: "grab",
                                    options: [
                                        "grab",
                                        "chevron",
                                        "arrow",
                                        "empty",
                                    ],
                                    comment: "Since v3.15.0",
                                },
                            ],
                        },
                        {
                            attr: "preview",
                            level: 3,
                            title: "chart.zoom.preview",
                            children: [
                                {
                                    name: "enable",
                                    attr: "chart.zoom.preview.enable",
                                    type: "checkbox",
                                    defaultVal: "true",
                                },
                                {
                                    inactive: true,
                                    name: "fill",
                                    attr: "chart.zoom.preview.fill",
                                    type: "color",
                                    defaultVal: "#CCCCCC50",
                                    comment:
                                        "Important: use a transparent color",
                                },
                                {
                                    name: "stroke",
                                    attr: "chart.zoom.preview.stroke",
                                    type: "color",
                                    defaultVal: "#6A6A6A",
                                },
                                {
                                    name: "strokeWidth",
                                    attr: "chart.zoom.preview.strokeWidth",
                                    type: "number",
                                    defaultVal: "2",
                                    min: 0,
                                    max: 12,
                                },
                                {
                                    name: "strokeDasharray",
                                    attr: "chart.zoom.preview.strokeDasharray",
                                    type: "number",
                                    defaultVal: "0",
                                    min: 0,
                                    max: 24,
                                },
                            ],
                        },
                        {
                            attr: "dragToZoom",
                            level: 3,
                            title: "chart.zoom.dragToZoom",
                            children: [
                                {
                                    component: "BaseComment",
                                    children: [
                                        { text: "Drag-to-zoom since v3.26.0" },
                                    ],
                                },
                                {
                                    name: "show",
                                    attr: "chart.zoom.dragToZoom.show",
                                    type: "checkbox",
                                    defaultVal: "false",
                                },
                                {
                                    attr: "selection",
                                    level: 4,
                                    title: "chart.zoom.dragToZoom.selection",
                                    children: [
                                        {
                                            name: "fill",
                                            attr: "chart.zoom.dragToZoom.selection.fill",
                                            type: "color",
                                            defaultVal: "#1f77b4",
                                        },
                                        {
                                            name: "stroke",
                                            attr: "chart.zoom.dragToZoom.selection.stroke",
                                            type: "color",
                                            defaultVal: "#A1A1A1",
                                        },
                                        {
                                            name: "fillOpacity",
                                            attr: "chart.zoom.dragToZoom.selection.fillOpacity",
                                            type: "number",
                                            defaultVal: "0.2",
                                            min: 0.1,
                                            max: 0.5,
                                            step: 0.1,
                                        },
                                        {
                                            name: "strokeOpacity",
                                            attr: "chart.zoom.dragToZoom.selection.strokeOpacity",
                                            type: "number",
                                            defaultVal: "0.5",
                                            min: 0,
                                            max: 1,
                                            step: 0.1,
                                        },
                                        {
                                            name: "strokeWidth",
                                            attr: "chart.zoom.dragToZoom.selection.strokeWidth",
                                            type: "number",
                                            defaultVal: "1",
                                            min: 0,
                                            max: 6,
                                        },
                                        {
                                            name: "strokeDasharray",
                                            attr: "chart.zoom.dragToZoom.selection.strokeDasharray",
                                            type: "text",
                                            defaultVal: "0",
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            attr: "bar",
            level: 1,
            children: [
                {
                    name: "showTransition",
                    attr: "bar.showTransition",
                    type: "checkbox",
                    defaultVal: "true",
                },
                {
                    name: "borderRadius",
                    attr: "bar.borderRadius",
                    type: "number",
                    defaultVal: "2",
                    min: 0,
                    max: 64,
                },
                {
                    name: "useGradient",
                    attr: "bar.useGradient",
                    type: "checkbox",
                    defaultVal: "true",
                },
                {
                    name: "periodGap",
                    attr: "bar.periodGap",
                    type: "range",
                    defaultVal: "0.1",
                    min: 0,
                    max: 0.9,
                    step: 0.01,
                },
                {
                    attr: "border",
                    level: 2,
                    title: "bar.border",
                    children: [
                        {
                            name: "useSerieColor",
                            attr: "bar.border.useSerieColor",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "strokeWidth",
                            attr: "bar.border.strokeWidth",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 12,
                        },
                        {
                            name: "stroke",
                            attr: "bar.border.stroke",
                            type: "color",
                            defaultVal: "#FFFFFF",
                        },
                    ],
                },
                {
                    attr: "labels",
                    level: 2,
                    title: "bar.labels",
                    children: [
                        {
                            name: "show",
                            attr: "bar.labels.show",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "offsetY",
                            attr: "bar.labels.offsetY",
                            type: "number",
                            defaultVal: "-6",
                            min: -50,
                            max: 50,
                        },
                        {
                            name: "offsetX",
                            attr: "bar.labels.offsetX",
                            type: "number",
                            defaultVal: "0",
                            min: -50,
                            max: 50,
                        },
                        {
                            name: "rotation",
                            attr: "bar.labels.rotation",
                            type: "number",
                            defaultVal: "0",
                            min: -360,
                            max: 360,
                        },
                        {
                            name: "textAnchor",
                            attr: "bar.labels.textAnchor",
                            type: "select",
                            defaultVal: "null",
                            options: [null, "start", "middle", "end"],
                        },
                        {
                            name: "alwaysOnTop",
                            attr: "bar.labels.alwaysOnTop",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "rounding",
                            attr: "bar.labels.rounding",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 6,
                        },
                        {
                            name: "color",
                            attr: "bar.labels.color",
                            type: "color",
                            defaultVal: "#2D353C",
                        },
                        {
                            component: "div",
                            class: "flex flex-row gap-2 place-items-center",
                            children: [
                                {
                                    inactive: true,
                                    name: "formatter",
                                    defaultVal: "null",
                                    comment: translations.formatterLink[lang],
                                },
                                {
                                    component: "div",
                                    class: "min-w-[200px]",
                                    children: [
                                        {
                                            component: "BaseTabLink",
                                            action: () =>
                                                goToPage(
                                                    "/customization#formatter",
                                                ),
                                            icon: "cursor",
                                            children: [
                                                { text: " Go to page " },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "serieName",
                    level: 2,
                    title: "bar.serieName",
                    children: [
                        {
                            name: "show",
                            attr: "bar.serieName.show",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "offsetY",
                            attr: "bar.serieName.offsetY",
                            type: "number",
                            defaultVal: "-6",
                            min: -50,
                            max: 50,
                        },
                        {
                            name: "useSerieColor",
                            attr: "bar.serieName.useSerieColor",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "color",
                            attr: "bar.serieName.color",
                            type: "color",
                            defaultVal: "#2D353C",
                        },
                        {
                            name: "bold",
                            attr: "bar.serieName.bold",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "useAbbreviation",
                            attr: "bar.serieName.useAbbreviation",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "abbreviationSize",
                            attr: "bar.serieName.abbreviationSize",
                            type: "number",
                            defaultVal: "3",
                            min: 1,
                            max: 8,
                        },
                    ],
                },
            ],
        },
        {
            attr: "line",
            level: 1,
            children: [
                {
                    name: "showTransition",
                    attr: "line.showTransition",
                    type: "checkbox",
                    defaultVal: "true",
                },
                {
                    name: "radius",
                    attr: "line.radius",
                    type: "number",
                    defaultVal: "3",
                    min: 0,
                    max: 12,
                },
                {
                    name: "useGradient",
                    attr: "line.useGradient",
                    type: "checkbox",
                    defaultVal: "true",
                },
                {
                    name: "strokeWidth",
                    attr: "line.strokeWidth",
                    type: "number",
                    defaultVal: "2",
                    min: 1,
                    max: 12,
                },
                {
                    name: "cutNullValues",
                    attr: "line.cutNullValues",
                    type: "checkbox",
                    defaultVal: "false",
                    comment: "Since v2.7.2",
                },
                {
                    attr: "nullDashes",
                    level: 2,
                    title: "line.nullDashes",
                    children: [
                        {
                            name: "show",
                            attr: "line.nullDashes.show",
                            type: "checkbox",
                            defaultVal: "false",
                            comment: "Since v3.25.12",
                        },
                    ],
                },
                {
                    attr: "interLine",
                    level: 2,
                    title: "line.interLine",
                    children: [
                        {
                            inactive: true,
                            name: "pairs",
                            attr: "line.interLine.pairs",
                            defaultVal: "[]",
                            comment: translations.xyInterLinePairs[lang],
                        },
                        {
                            inactive: true,
                            name: "colors",
                            attr: "line.interLine.colors",
                            defaultVal: "[]",
                            comment: translations.xyInterLineColors[lang],
                        },
                        {
                            inactive: true,
                            name: "fillOpacity",
                            attr: "line.interLine.fillOpacity",
                            defaultVal: "0.25",
                        },
                    ],
                },
                {
                    attr: "dot",
                    level: 2,
                    title: "line.dot",
                    children: [
                        {
                            name: "selectedRadius",
                            attr: "line.dot.selectedRadius",
                            type: "number",
                            defaultVal: "4.5",
                            min: 0,
                            max: 12,
                        },
                        {
                            name: "useSerieColor",
                            attr: "line.dot.useSerieColor",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "fill",
                            attr: "line.dot.fill",
                            type: "color",
                            defaultVal: "#FFFFFF",
                        },
                        {
                            name: "strokeWidth",
                            attr: "line.dot.strokeWidth",
                            type: "number",
                            defaultVal: "0.5",
                            min: 0,
                            max: 12,
                            step: 0.1,
                        },
                        {
                            name: "hideAboveMaxSerieLength",
                            attr: "line.dot.hideAboveMaxSerieLength",
                            defaultVal: "62",
                            type: "number",
                            min: 12,
                            max: 256,
                        },
                    ],
                },
                {
                    attr: "area",
                    level: 2,
                    title: "line.area",
                    children: [
                        {
                            name: "useGradient",
                            attr: "line.area.useGradient",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "opacity",
                            attr: "line.area.opacity",
                            type: "range",
                            defaultVal: "30",
                            min: 0,
                            max: 100,
                        },
                    ],
                },
                {
                    attr: "labels",
                    level: 2,
                    title: "line.labels",
                    children: [
                        {
                            name: "show",
                            attr: "line.labels.show",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "offsetY",
                            attr: "line.labels.offsetY",
                            type: "number",
                            defaultVal: "-6",
                            min: -50,
                            max: 50,
                        },
                        {
                            name: "offsetX",
                            attr: "line.labels.offsetX",
                            type: "number",
                            defaultVal: "0",
                            min: -50,
                            max: 50,
                        },
                        {
                            name: "rotation",
                            attr: "line.labels.rotation",
                            type: "number",
                            defaultVal: "0",
                            min: -360,
                            max: 360,
                        },
                        {
                            name: "textAnchor",
                            attr: "line.labels.textAnchor",
                            type: "select",
                            defaultVal: "null",
                            options: [null, "start", "middle", "end"],
                        },
                        {
                            name: "alwaysOnTop",
                            attr: "line.labels.alwaysOnTop",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "rounding",
                            attr: "line.labels.rounding",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 6,
                        },
                        {
                            name: "color",
                            attr: "line.labels.color",
                            type: "color",
                            defaultVal: "#2D353C",
                        },
                        {
                            component: "div",
                            class: "flex flex-row gap-2 place-items-center",
                            children: [
                                {
                                    inactive: true,
                                    name: "formatter",
                                    defaultVal: "null",
                                    comment: translations.formatterLink[lang],
                                },
                                {
                                    component: "div",
                                    class: "min-w-[200px]",
                                    children: [
                                        {
                                            component: "BaseTabLink",
                                            action: () =>
                                                goToPage(
                                                    "/customization#formatter",
                                                ),
                                            icon: "cursor",
                                            children: [
                                                { text: " Go to page " },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "tag",
                    level: 2,
                    title: "line.tag",
                    children: [
                        {
                            name: "followValue",
                            attr: "line.tag.followValue",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "fontSize",
                            attr: "line.tag.fontSize",
                            type: "number",
                            min: 8,
                            max: 42,
                            defaultVal: "14",
                        },
                        {
                            component: "div",
                            class: "flex flex-row gap-2 place-items-center",
                            children: [
                                {
                                    inactive: true,
                                    name: "formatter",
                                    defaultVal: "null",
                                    comment: translations.formatterLink[lang],
                                },
                                {
                                    component: "div",
                                    class: "min-w-[200px]",
                                    children: [
                                        {
                                            component: "BaseTabLink",
                                            action: () =>
                                                goToPage(
                                                    "/customization#formatter",
                                                ),
                                            icon: "cursor",
                                            children: [
                                                { text: " Go to page " },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            attr: "plot",
            level: 1,
            children: [
                {
                    name: "showTransition",
                    attr: "plot.showTransition",
                    type: "checkbox",
                    defaultVal: "true",
                },
                {
                    name: "radius",
                    attr: "plot.radius",
                    type: "number",
                    defaultVal: "3",
                    min: 0,
                    max: 12,
                },
                {
                    name: "useGradient",
                    attr: "plot.useGradient",
                    type: "checkbox",
                    defaultVal: "true",
                },
                {
                    attr: "dot",
                    level: 2,
                    title: "plot.dot",
                    children: [
                        {
                            name: "useSerieColor",
                            attr: "plot.dot.useSerieColor",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "fill",
                            attr: "plot.dot.fill",
                            type: "color",
                            defaultVal: "#FFFFFF",
                        },
                        {
                            name: "strokeWidth",
                            attr: "plot.dot.strokeWidth",
                            type: "number",
                            defaultVal: "0.5",
                            min: 0,
                            max: 12,
                            step: 0.1,
                        },
                    ],
                },
                {
                    attr: "labels",
                    level: 2,
                    title: "plot.labels",
                    children: [
                        {
                            name: "show",
                            attr: "plot.labels.show",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "offsetY",
                            attr: "plot.labels.offsetY",
                            type: "number",
                            defaultVal: "-6",
                            min: -50,
                            max: 50,
                        },
                        {
                            name: "offsetX",
                            attr: "plot.labels.offsetX",
                            type: "number",
                            defaultVal: "0",
                            min: -50,
                            max: 50,
                        },
                        {
                            name: "rotation",
                            attr: "plot.labels.rotation",
                            type: "number",
                            defaultVal: "0",
                            min: -360,
                            max: 360,
                        },
                        {
                            name: "textAnchor",
                            attr: "plot.labels.textAnchor",
                            type: "select",
                            defaultVal: "null",
                            options: [null, "start", "middle", "end"],
                        },
                        {
                            name: "alwaysOnTop",
                            attr: "plot.labels.alwaysOnTop",
                            type: "checkbox",
                            defaultVal: "false",
                        },
                        {
                            name: "rounding",
                            attr: "plot.labels.rounding",
                            type: "number",
                            defaultVal: "0",
                            min: 0,
                            max: 6,
                        },
                        {
                            name: "color",
                            attr: "plot.labels.color",
                            type: "color",
                            defaultVal: "#2D353C",
                        },
                        {
                            component: "div",
                            class: "flex flex-row gap-2 place-items-center",
                            children: [
                                {
                                    inactive: true,
                                    name: "formatter",
                                    defaultVal: "null",
                                    comment: translations.formatterLink[lang],
                                },
                                {
                                    component: "div",
                                    class: "min-w-[200px]",
                                    children: [
                                        {
                                            component: "BaseTabLink",
                                            action: () =>
                                                goToPage(
                                                    "/customization#formatter",
                                                ),
                                            icon: "cursor",
                                            children: [
                                                { text: " Go to page " },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    attr: "tag",
                    level: 2,
                    title: "plot.tag",
                    children: [
                        {
                            name: "followValue",
                            attr: "plot.tag.followValue",
                            type: "checkbox",
                            defaultVal: "true",
                        },
                        {
                            name: "fontSize",
                            attr: "plot.tag.fontSize",
                            type: "number",
                            min: 8,
                            max: 42,
                            defaultVal: "14",
                        },
                        {
                            component: "div",
                            class: "flex flex-row gap-2 place-items-center",
                            children: [
                                {
                                    inactive: true,
                                    name: "formatter",
                                    defaultVal: "null",
                                    comment: translations.formatterLink[lang],
                                },
                                {
                                    component: "div",
                                    class: "min-w-[200px]",
                                    children: [
                                        {
                                            component: "BaseTabLink",
                                            action: () =>
                                                goToPage(
                                                    "/customization#formatter",
                                                ),
                                            icon: "cursor",
                                            children: [
                                                { text: " Go to page " },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            name: "showTable",
            attr: "showTable",
            type: "checkbox",
            defaultVal: "false",
        },
        {
            attr: "table",
            level: 1,
            children: [
                {
                    name: "useDialog",
                    attr: "table.useDialog",
                    type: "checkbox",
                    defaultVal: "false",
                    comment: "since v3.1.0",
                },
                {
                    name: "responsiveBreakpoint",
                    attr: "table.responsiveBreakpoint",
                    type: "number",
                    defaultVal: "400",
                    min: 300,
                    max: 800,
                    step: 10,
                },
                {
                    name: "rounding",
                    attr: "table.rounding",
                    type: "number",
                    defaultVal: "0",
                    min: 0,
                    max: 6,
                },
                {
                    name: "showSum",
                    attr: "table.showSum",
                    type: "checkbox",
                    defaultVal: "true",
                    comment: "Since v2.3.84",
                },
                {
                    attr: "columnNames",
                    level: 2,
                    title: "table.columnNames",
                    children: [
                        {
                            name: "period",
                            attr: "table.columnNames.period",
                            type: "text",
                            defaultVal: "Period",
                        },
                        {
                            name: "total",
                            attr: "table.columnNames.total",
                            type: "text",
                            defaultVal: "Total",
                        },
                    ],
                },
                {
                    attr: "th",
                    level: 2,
                    title: "table.th",
                    children: [
                        {
                            name: "backgroundColor",
                            attr: "table.th.backgroundColor",
                            type: "color",
                            defaultVal: "#FAFAFA",
                        },
                        {
                            name: "color",
                            attr: "table.th.color",
                            type: "color",
                            defaultVal: "#2D353C",
                        },
                        {
                            name: "outline",
                            attr: "table.th.outline",
                            type: "text",
                            defaultVal: "none",
                        },
                    ],
                },
                {
                    attr: "td",
                    level: 2,
                    title: "table.th",
                    children: [
                        {
                            name: "backgroundColor",
                            attr: "table.td.backgroundColor",
                            type: "color",
                            defaultVal: "#FAFAFA",
                        },
                        {
                            name: "color",
                            attr: "table.td.color",
                            type: "color",
                            defaultVal: "#2D353C",
                        },
                        {
                            name: "outline",
                            attr: "table.td.outline",
                            type: "text",
                            defaultVal: "none",
                        },
                    ],
                },
            ],
        },
    ];
}
