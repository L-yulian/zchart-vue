<template>
  <div class="box1">
    <dv-border-box1>
      <div ref="chartRef" style="width: 100%; height: 100%"></div>
    </dv-border-box1>
  </div>
</template>

<script setup lang="ts">
// import * as echarts from "echarts";
import { useEcharts } from "../../hooks/useEcharts";
import { ref } from "vue";

const options = ref({
  xAxis: {
    type: "category",
    data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      data: [120, 200, 150, 80, 70, 110, 130],
      type: "bar",
    },
  ],
});

const { chartRef } = useEcharts(options);
</script>

<style  scoped>
.box1 {
  width: 640px;
  height: 560px;
}
</style>
