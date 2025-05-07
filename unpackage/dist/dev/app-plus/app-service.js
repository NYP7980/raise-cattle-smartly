if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$4 = {};
  function _sfc_render$3(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "main" }, [
      vue.createElementVNode("view", { class: "container" }, [
        vue.createCommentVNode(" 状态栏 "),
        vue.createElementVNode("view", { class: "status-bar" }, [
          vue.createElementVNode("text", { class: "time" }, "4:21 PM"),
          vue.createElementVNode("view", { class: "battery" }, [
            vue.createElementVNode("text", null, "95%"),
            vue.createElementVNode("view", { class: "battery-icon" })
          ])
        ]),
        vue.createCommentVNode(" 内容区域 "),
        vue.createElementVNode("scroll-view", {
          class: "content",
          "scroll-y": ""
        }, [
          vue.createCommentVNode(" 标题 "),
          vue.createElementVNode("view", { class: "header" }, [
            vue.createElementVNode("text", { class: "title" }, "首页")
          ]),
          vue.createCommentVNode(" 牲畜报道 "),
          vue.createElementVNode("view", { class: "report-section" }, [
            vue.createElementVNode("view", { class: "section-header" }, [
              vue.createElementVNode("text", null, "牲畜报道"),
              vue.createElementVNode("text", { class: "time-range" }, "00:00~15:30")
            ]),
            vue.createElementVNode("view", { class: "stats-row" }, [
              vue.createElementVNode("view", { class: "stat-item" }, [
                vue.createElementVNode("text", { class: "number" }, "62"),
                vue.createElementVNode("text", null, "应到")
              ]),
              vue.createElementVNode("view", { class: "stat-item" }, [
                vue.createElementVNode("text", { class: "number green" }, "61"),
                vue.createElementVNode("text", null, "已到")
              ]),
              vue.createElementVNode("view", { class: "stat-item" }, [
                vue.createElementVNode("text", { class: "number red" }, "1"),
                vue.createElementVNode("text", null, "未到")
              ])
            ])
          ]),
          vue.createCommentVNode(" 设备状态 "),
          vue.createElementVNode("view", { class: "device-section" }, [
            vue.createElementVNode("view", { class: "device-card" }, [
              vue.createElementVNode("text", null, "异常设备"),
              vue.createElementVNode("text", { class: "count" }, "34")
            ]),
            vue.createElementVNode("view", { class: "device-card" }, [
              vue.createElementVNode("text", null, "监控设备"),
              vue.createElementVNode("text", { class: "count" }, "34")
            ])
          ]),
          vue.createCommentVNode(" 环境监控 "),
          vue.createElementVNode("view", { class: "monitor-section" }, [
            vue.createElementVNode("text", { class: "section-title" }, "养殖棚环境监控"),
            vue.createElementVNode("view", { class: "monitor-list" }, [
              vue.createElementVNode("view", { class: "monitor-item" }, [
                vue.createElementVNode("text", null, "养殖棚一号"),
                vue.createElementVNode("view", { class: "sensor-data" }, [
                  vue.createElementVNode("view", null, [
                    vue.createElementVNode("text", null, "空气温度"),
                    vue.createElementVNode("text", { class: "value" }, "99.2%RH")
                  ]),
                  vue.createElementVNode("view", null, [
                    vue.createElementVNode("text", null, "空气湿度"),
                    vue.createElementVNode("text", { class: "value" }, "99.2%RH")
                  ])
                ]),
                vue.createElementVNode("text", { class: "timestamp" }, "2024-01-18 15:00")
              ]),
              vue.createCommentVNode(" 重复第二个监控项 ")
            ])
          ])
        ])
      ])
    ]);
  }
  const PagesMainIndex = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-d311227b"], ["__file", "D:/code/HBuilder/uniapp/projects/project1-RaiseCattleSmartly/pages/main/index.vue"]]);
  const _sfc_main$3 = {};
  function _sfc_render$2(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "main" }, " 地图 ");
  }
  const PagesMapIndex = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__file", "D:/code/HBuilder/uniapp/projects/project1-RaiseCattleSmartly/pages/map/index.vue"]]);
  const _sfc_main$2 = {};
  function _sfc_render$1(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "main" }, " 牲畜 ");
  }
  const PagesLivestockIndex = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__file", "D:/code/HBuilder/uniapp/projects/project1-RaiseCattleSmartly/pages/livestock/index.vue"]]);
  const _sfc_main$1 = {};
  function _sfc_render(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "main" }, " 管理 ");
  }
  const PagesManageIndex = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "D:/code/HBuilder/uniapp/projects/project1-RaiseCattleSmartly/pages/manage/index.vue"]]);
  __definePage("pages/main/index", PagesMainIndex);
  __definePage("pages/map/index", PagesMapIndex);
  __definePage("pages/livestock/index", PagesLivestockIndex);
  __definePage("pages/manage/index", PagesManageIndex);
  const ON_SHOW = "onShow";
  const ON_HIDE = "onHide";
  const ON_LAUNCH = "onLaunch";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const createHook = (lifecycle) => (hook, target = vue.getCurrentInstance()) => {
    !vue.isInSSRComponentSetup && vue.injectHook(lifecycle, hook, target);
  };
  const onShow = /* @__PURE__ */ createHook(ON_SHOW);
  const onHide = /* @__PURE__ */ createHook(ON_HIDE);
  const onLaunch = /* @__PURE__ */ createHook(ON_LAUNCH);
  const _sfc_main = {
    __name: "App",
    setup(__props, { expose: __expose }) {
      __expose();
      onLaunch(() => {
        formatAppLog("log", "at App.vue:5", "App Launch");
        setTimeout(() => {
          uni.setTabBarBadge({
            index: 1,
            text: "31"
          });
          uni.showTabBarRedDot({
            index: 3
          });
        }, 1e3);
      });
      onShow(() => {
        formatAppLog("log", "at App.vue:18", "App Show");
      });
      onHide(() => {
        formatAppLog("log", "at App.vue:22", "App Hide");
      });
      const __returned__ = { get onLaunch() {
        return onLaunch;
      }, get onShow() {
        return onShow;
      }, get onHide() {
        return onHide;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "D:/code/HBuilder/uniapp/projects/project1-RaiseCattleSmartly/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
