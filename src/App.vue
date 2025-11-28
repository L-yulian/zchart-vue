<script setup lang="ts">
import { scale } from "./utils";
import { onMounted, onUnmounted, ref } from "vue";
//@ts-ignore
import Header from "./components/Header/index.vue";
//@ts-ignore
import Box1 from "./components/Box1/index.vue";
import Box2 from "./components/Box2/index.vue";
import Box3 from "./components/Box3/index.vue";
import Box4 from "./components/Box4/index.vue";
import Box5 from "./components/Box5/index.vue";

const scaleValue = ref(1);

const updateScale = () => {
  scaleValue.value = scale();
};

onMounted(() => {
  updateScale();
  window.addEventListener("resize", updateScale);
});

onUnmounted(() => {
  window.removeEventListener("resize", updateScale);
});
</script>

<template>
  <div class="dashboard">
    <div class="dashboard-title" >标题</div>
    <div class="dashboard-grid">
      <Box1 class="chart-container tech-border pie-chart" />
      <Box2 class="chart-container tech-border bar-chart" />
      <Box3 class="chart-container tech-border radar-chart" />
      <Box1 class="chart-container tech-border data-table" />
      <Box5 class="chart-container tech-border r-table" />
      <Box5 class="chart-container tech-border area-chart" />
    </div>
  </div>
</template>

<style scoped>
.dashboard {
    min-height: 100vh;
    padding: 20px;
    position: relative;
    font-family: 'Microsoft YaHei', Arial, sans-serif;
    background: linear-gradient(135deg, #0c1426 0%, #1a2332 50%, #0f1419 100%);
    color: #fff;
    overflow-x: hidden;
}

/* 科技感边框 */
.tech-border {
    position: relative;
    border: 2px solid transparent;
    background: linear-gradient(135deg, rgba(0, 255, 255, 0.1) 0%, rgba(0, 100, 255, 0.1) 100%);
    border-radius: 8px;
    backdrop-filter: blur(5px);
}

.tech-border::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, #00ffff, #0066ff, #00ffff, #0066ff);
    border-radius: 8px;
    z-index: -1;
    opacity: 0.6;
}

/* 标题 */
.dashboard-title {
    text-align: center;
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 30px;
    background: linear-gradient(45deg, #00ffff, #0066ff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    position: relative;
}

.dashboard-title::before,
.dashboard-title::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 100px;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00ffff, transparent);
}

.dashboard-title::before {
    left: -120px;
}

.dashboard-title::after {
    right: -120px;
}

/* 网格布局 */
.dashboard-grid {
    display: grid;
    gap: 20px;
    height: calc(100vh - 120px);
}

/* 横屏适配 */
@media screen and (orientation: landscape) and (min-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    grid-template-areas:
      "pie-chart bar-chart radar-chart"
      "data-table r-table area-chart";
  }

  .pie-chart {
    grid-area: pie-chart;
  }
  .bar-chart {
    grid-area: bar-chart;
  }
  .radar-chart {
    grid-area: radar-chart;
  }
  .data-table {
    grid-area: r-table;
  }
  .area-chart {
    grid-area: area-chart;
  }
}

@media screen and (orientation: portrait) , (max-width: 767px) {
  .dashboard-grid {
        grid-template-columns: 1fr;
        grid-template-rows: repeat(5, auto);
        height: auto;
        min-height: calc(100vh - 120px);
    }
}
</style>
