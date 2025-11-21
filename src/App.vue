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
  <div class="app" :style="{transform: `scale(${scaleValue}) translate(-50%, -50%)`}">
    <Header />
    <div class="line1">
      <Box1 />
      <Box2 />
      <Box3 />
    </div>
    <div class="line2">
      <Box4 />
      <Box5 />

    </div>
  </div>
</template>

<style scoped>
.header {
  width: 100%;
  height: 90px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.head-title {
  width: 500px;
  position: relative;
}

.head-title span {
  color: aliceblue;
  position: absolute;
  font-size: 34px;
  font-weight: 400;
  top: 5px;
  width: 100%;
  text-align: center;
}
</style>
