"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/main/index.js";
  "./pages/map/index.js";
  "./pages/livestock/index.js";
  "./pages/manage/index.js";
  "./pages/manage/mating/mating-management.js";
  "./pages/manage/breeding/breeding-management.js";
  "./pages/manage/breeding/estrus/estrus.js";
  "./pages/manage/breeding/control/control.js";
  "./pages/manage/quarantine/vaccine-management.js";
  "./pages/manage/quarantine/quarantine-management.js";
  "./pages/manage/mating/new-mating.js";
  "./pages/manage/quarantine/new-vaccine.js";
  "./pages/manage/quarantine/new-quarantine.js";
  "./pages/manage/quarantine/select-livestock.js";
}
const _sfc_main = {
  __name: "App",
  setup(__props) {
    common_vendor.onLaunch(() => {
      common_vendor.index.__f__("log", "at App.vue:5", "App Launch");
    });
    common_vendor.onShow(() => {
      common_vendor.index.__f__("log", "at App.vue:18", "App Show");
    });
    common_vendor.onHide(() => {
      common_vendor.index.__f__("log", "at App.vue:22", "App Hide");
    });
    return () => {
    };
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
