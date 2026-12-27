import "./style.css";
import { createApp } from "vue";
import { create, NButton, NIcon, NMessageProvider } from "naive-ui";
import { router } from "./common/router";
import App from "./App.vue";

const app = createApp(App);
const naive = create({
  components: [NButton, NIcon, NMessageProvider],
});

app.use(naive);
app.use(router);

app.mount("#app");
