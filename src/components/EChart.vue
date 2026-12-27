<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { use, init } from 'echarts/core'
import { LineChart, BarChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

use([LineChart, BarChart, PieChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps({ option: { type: Object, required: true }, flow: { type: Array, default: () => [] } })
const host = ref(null)
const wrapper = ref(null)
const size = ref({ width: 0, height: 0 })
let chart
let observer
const flowPaths = computed(() => {
  const grid = Array.isArray(props.option.grid) ? props.option.grid[0] : (props.option.grid || {})
  const xAxis = Array.isArray(props.option.xAxis) ? props.option.xAxis[0] : (props.option.xAxis || {})
  const axes = Array.isArray(props.option.yAxis) ? props.option.yAxis : [props.option.yAxis || {}]
  const labels = xAxis.data || []
  if (!size.value.width || !size.value.height || labels.length < 2) return []
  const left = Number(grid.left ?? 40), right = Number(grid.right ?? 14)
  const top = Number(grid.top ?? 30), bottom = Number(grid.bottom ?? 26)
  const plotWidth = Math.max(1, size.value.width - left - right)
  const plotHeight = Math.max(1, size.value.height - top - bottom)
  return props.flow.map((flow,index) => {
    const data = props.option.series?.[flow.seriesIndex]?.data || []
    const axis = axes[flow.yAxisIndex || 0] || {}
    const min = flow.yMin ?? axis.min ?? 0
    const max = flow.yMax ?? axis.max ?? Math.max(...data.map(d => Number(d?.value ?? d)), 1)
    const points = data.map((item,i) => {
      const value = Number(item?.value ?? item)
      return [left + i / Math.max(1, labels.length - 1) * plotWidth, top + (1 - (value - min) / (max - min || 1)) * plotHeight]
    })
    return { d: points.map(([x,y],i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' '), color:flow.color || '#46e8ff', duration:flow.duration || 4, delay:index * -.8 }
  }).filter(path => path.d)
})
onMounted(() => {
  chart = init(host.value, null, { renderer: 'canvas' })
  chart.setOption(props.option)
  observer = new ResizeObserver(([entry]) => {
    size.value = { width: entry.contentRect.width, height: entry.contentRect.height }
    chart?.resize()
  })
  observer.observe(wrapper.value)
})
watch(() => props.option, (value) => chart?.setOption(value, true), { deep: true })
onBeforeUnmount(() => { observer?.disconnect(); chart?.dispose() })
</script>
<template>
  <div ref="wrapper" class="chart-host">
    <div ref="host" class="chart-canvas" />
    <svg v-if="flowPaths.length" class="water-flow" :viewBox="`0 0 ${size.width} ${size.height}`" preserveAspectRatio="none" aria-hidden="true">
      <g v-for="(path,index) in flowPaths" :key="index">
        <path :d="path.d" class="water-glow" :stroke="path.color" />
        <path :d="path.d" class="water-streak" pathLength="100" :stroke="path.color" :style="{animationDuration:`${path.duration}s`,animationDelay:`${path.delay}s`}" />
        <circle r="4" :fill="path.color" class="water-drop"><animateMotion :dur="`${path.duration}s`" repeatCount="indefinite" :begin="`${path.delay}s`" :path="path.d" /></circle>
      </g>
    </svg>
  </div>
</template>
