"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/main/index.js";
  "./pages/map/index.js";
  "./pages/livestock/index.js";
  "./pages/manage/index.js";
}
const _sfc_main = {
  __name: "App",
  setup(__props) {
    common_vendor.onLaunch(() => {
      common_vendor.index.__f__("log", "at App.vue:5", "App Launch");
      setTimeout(() => {
        common_vendor.index.setTabBarBadge({
          index: 1,
          text: "31"
        });
        common_vendor.index.showTabBarRedDot({
          index: 3
        });
      }, 1e3);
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
