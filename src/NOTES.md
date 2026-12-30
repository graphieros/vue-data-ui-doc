## New `avoidOverlap` option for time labels

Available in `VueUiXy`, `VueUiStackbar`, `VueUiStackline` and `VueUiCandlestick`.

When `showFirstAndLast` was combined with `showOnlyAtModulo`, the last labels could overlap or be unevenly spaced. With `avoidOverlap`, labels are spread as evenly as possible between the first and the last, and fewer are shown when space is limited.

This option is opt-in: existing charts are unchanged.

```js
// VueUiXy
const config = {
    chart: {
        grid: {
            labels: {
                xAxisLabels: {
                    showOnlyAtModulo: true,
                    modulo: 4,
                    avoidOverlap: {
                        enable: true, // default: false
                        minGap: 8, // minimum space between labels
                    },
                },
            },
        },
    },
};
```

For 30 daily datapoints:

```
Before: 1  5  9  13  17  21  25  29 30
After:  1  5  9  13   18  22  26   30
```

Where to find it in the other charts:

```js
// VueUiStackbar, VueUiStackline
style.chart.grid.x.timeLabels.avoidOverlap;

// VueUiCandlestick
style.layout.grid.xAxis.dataLabels.avoidOverlap;
```

Good to know:

- `modulo` becomes the preferred density.
- Labels stay horizontal instead of using `autoRotate`. A custom `rotation` is respected.
- `showOnlyFirstAndLast` takes precedence over `avoidOverlap`.
- With a custom `#time-label` slot, spacing is based on the default label text. Increase `minGap` if your content is larger.
