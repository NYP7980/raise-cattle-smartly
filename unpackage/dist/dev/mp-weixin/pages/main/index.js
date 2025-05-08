"use strict";
const common_vendor = require("../../common/vendor.js");
const uni_modules_iRainnaDayjs_js_sdk_dayjs_min = require("../../uni_modules/iRainna-dayjs/js_sdk/dayjs.min.js");
if (!Array) {
  const _easycom_uv_icon2 = common_vendor.resolveComponent("uv-icon");
  const _easycom_uv_badge2 = common_vendor.resolveComponent("uv-badge");
  const _easycom_uv_datetime_picker2 = common_vendor.resolveComponent("uv-datetime-picker");
  (_easycom_uv_icon2 + _easycom_uv_badge2 + _easycom_uv_datetime_picker2)();
}
const _easycom_uv_icon = () => "../../uni_modules/uv-icon/components/uv-icon/uv-icon.js";
const _easycom_uv_badge = () => "../../uni_modules/uv-badge/components/uv-badge/uv-badge.js";
const _easycom_uv_datetime_picker = () => "../../uni_modules/uv-datetime-picker/components/uv-datetime-picker/uv-datetime-picker.js";
if (!Math) {
  (_easycom_uv_icon + _easycom_uv_badge + _easycom_uv_datetime_picker)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const startPicker = common_vendor.ref(null);
    const endPicker = common_vendor.ref(null);
    const active_tab = common_vendor.ref(1);
    const sensor_data = common_vendor.reactive([
      {
        title: "空气温度",
        data: 99.2,
        unit: "%RH"
      },
      {
        title: "空气湿度",
        data: 99.2,
        unit: "%RH"
      },
      {
        title: "甲烷",
        data: 99.2,
        unit: "%RH"
      },
      {
        title: "二氧化碳",
        data: 99.2,
        unit: "%RH"
      },
      {
        title: "空气温度",
        data: 99.2,
        unit: "%RH"
      },
      {
        title: "空气温度",
        data: 99.2,
        unit: "%RH"
      },
      {
        title: "空气温度",
        data: 99.2,
        unit: "%RH"
      }
    ]);
    const sensor_data_1 = common_vendor.reactive([
      {
        title: "空气温度",
        data: 99.1,
        unit: "%RH"
      },
      {
        title: "空气湿度",
        data: 99.1,
        unit: "%RH"
      },
      {
        title: "甲烷",
        data: 99.1,
        unit: "%RH"
      },
      {
        title: "二氧化碳",
        data: 99.2,
        unit: "%RH"
      },
      {
        title: "空气温度",
        data: 99.2,
        unit: "%RH"
      },
      {
        title: "空气温度",
        data: 99.2,
        unit: "%RH"
      },
      {
        title: "空气温度",
        data: 99.2,
        unit: "%RH"
      }
    ]);
    const timeData = common_vendor.reactive({
      start: uni_modules_iRainnaDayjs_js_sdk_dayjs_min.dayjs().format("HH:mm"),
      // 当前时间
      end: uni_modules_iRainnaDayjs_js_sdk_dayjs_min.dayjs().add(6, "hour").format("HH:mm")
      // 12小时后
    });
    const setStartTime = () => {
      var _a;
      (_a = startPicker.value) == null ? void 0 : _a.open();
    };
    const setEndTime = () => {
      var _a;
      (_a = endPicker.value) == null ? void 0 : _a.open();
    };
    const handleConfirm = (type, {
      value: timeStr
    }) => {
      if (type === "start") {
        timeData.start = timeStr;
        const [startHour, startMinute] = timeStr.split(":").map(Number);
        let endHour = startHour + 6;
        if (endHour >= 24)
          endHour -= 24;
        const formattedEnd = `${String(endHour).padStart(2, "0")}:${String(startMinute).padStart(2, "0")}`;
        timeData.end = formattedEnd;
        if (endHour < startHour) {
          common_vendor.index.showToast({
            title: "结束时间已跨越至次日",
            icon: "none"
          });
        }
      } else {
        timeData.end = timeStr;
      }
      common_vendor.index.__f__("log", "at pages/main/index.vue:223", "当前时间段：", timeData);
    };
    common_vendor.computed(() => ({
      start: timeData.start,
      end: timeData.end
    }));
    const change_tab = (tab) => {
      active_tab.value = tab;
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          color: "white",
          name: "bell",
          size: "28"
        }),
        b: common_vendor.p({
          type: "error",
          max: "99",
          value: 100
        }),
        c: common_vendor.p({
          name: "jinggao",
          ["custom-prefix"]: "custom-icon"
        }),
        d: common_vendor.t(timeData.start),
        e: common_vendor.o(setStartTime),
        f: common_vendor.t(timeData.end),
        g: common_vendor.o(setEndTime),
        h: common_vendor.p({
          name: "jinggao",
          ["custom-prefix"]: "custom-icon"
        }),
        i: common_vendor.p({
          name: "jiankong",
          ["custom-prefix"]: "custom-icon"
        }),
        j: common_vendor.o(($event) => change_tab(1)),
        k: common_vendor.n({
          "shed-tab-active": active_tab.value === 1
        }),
        l: common_vendor.o(($event) => change_tab(2)),
        m: common_vendor.n({
          "shed-tab-active": active_tab.value === 2
        }),
        n: active_tab.value == 1
      }, active_tab.value == 1 ? {
        o: common_vendor.f(sensor_data, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.title),
            b: common_vendor.t(item.data),
            c: common_vendor.t(item.unit),
            d: item
          };
        }),
        p: common_vendor.t(common_vendor.unref(uni_modules_iRainnaDayjs_js_sdk_dayjs_min.dayjs)().format("MM-DD HH:mm"))
      } : {}, {
        q: active_tab.value == 2
      }, active_tab.value == 2 ? {
        r: common_vendor.f(sensor_data_1, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.title),
            b: common_vendor.t(item.data),
            c: common_vendor.t(item.unit),
            d: item
          };
        }),
        s: common_vendor.t(common_vendor.unref(uni_modules_iRainnaDayjs_js_sdk_dayjs_min.dayjs)().format("MM-DD HH:mm"))
      } : {}, {
        t: common_vendor.sr(startPicker, "d311227b-5", {
          "k": "startPicker"
        }),
        v: common_vendor.o(($event) => handleConfirm("start", $event)),
        w: common_vendor.p({
          ["model-value"]: timeData.start,
          mode: "time"
        }),
        x: common_vendor.sr(endPicker, "d311227b-6", {
          "k": "endPicker"
        }),
        y: common_vendor.o(($event) => handleConfirm("end", $event)),
        z: common_vendor.p({
          ["model-value"]: timeData.end,
          mode: "time"
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-d311227b"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/main/index.js.map
