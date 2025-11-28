<template>
  <div class="box1">
    
    <dv-border-box1>
        <button @click="makeData">生成 10 W 条数据</button>
        <p v-if="loading">Worker 正在计算……</p>
        <p v-if="dataList.length > 0" style="color: aliceblue;">
            已获得 {{ dataList.length }} 条数据，首条：
            <pre>{{ dataList[0] }}</pre>
        </p>
      <div ref="chartRef" style="width: 100%; height: 100%"></div>
    </dv-border-box1>
  </div>
</template>

<script setup lang="ts">
// import * as echarts from "echarts";
import { ref } from "vue";
import { useEcharts } from "../../hooks/useEcharts";
const loading = ref(false);
const dataList = ref([]);
// ① 实例化 ESM Worker（Vite 会自动处理路径）
const worker = new Worker(
    new URL("../../utils/worker.js", import.meta.url),
  {
    type: "module",
  }
);

// ② 监听 Worker 回传
worker.onmessage = ({ data }) => {
    console.log(data);
    
  dataList.value = data.list;
  console.log(dataList.value.length);
  
  loading.value = false;
};

// ③ 触发计算
function makeData() {
  loading.value = true;
  worker.postMessage({ cmd: "run" });
}
const options = ref({
  tooltip: {
    trigger: "item",
  },
  legend: {
    top: "5%",
    left: "center",
  },
  series: [
    {
      name: "Access From",
      type: "pie",
      radius: ["40%", "70%"],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: "#fff",
        borderWidth: 2,
      },
      label: {
        show: false,
        position: "center",
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 40,
          fontWeight: "bold",
        },
      },
      labelLine: {
        show: false,
      },
      data: [
        { value: 1048, name: "Search Engine" },
        { value: 735, name: "Direct" },
        { value: 580, name: "Email" },
        { value: 484, name: "Union Ads" },
        { value: 300, name: "Video Ads" },
      ],
    },
  ],
});

const { chartRef } = useEcharts(options);
</script>

<style  scoped>
.box1 {
  width: 100%;
  height: 560px;
}
</style>
