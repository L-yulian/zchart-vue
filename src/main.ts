import { createApp } from "vue";
// @ts-ignore
import DataVVue3 from "@kjgl77/datav-vue3";
import "./style.css";
import App from "./App.vue";
const app = createApp(App);
app.use(DataVVue3);
app.mount("#root");
