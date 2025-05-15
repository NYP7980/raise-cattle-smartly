"use strict";
const common_vendor = require("../../../common/vendor.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "breeding-management",
  setup(__props) {
    const activeTab = common_vendor.ref("heat");
    const estrusTime = common_vendor.ref(true);
    const contraceptionTime = common_vendor.ref(false);
    const messages = common_vendor.ref([
      {
        id: 1,
        img: "/static/map/cow.png",
        livestockId: "866452264124",
        predictedEstrusTime: "2024-01-23",
        actualEstrusTime: "2024-01-24",
        contraceptionTime: "2024-01-23",
        operatorName: "韩梅梅"
      }
    ]);
    const handleHeat = () => {
      activeTab.value = "heat";
      estrusTime.value = true;
      contraceptionTime.value = false;
    };
    const handleControl = () => {
      activeTab.value = "control";
      estrusTime.value = false;
      contraceptionTime.value = true;
    };
    const router = common_vendor.ref("");
    const viewDetails = () => {
      if (estrusTime.value) {
        router.value = "estrus/estrus";
      } else {
        router.value = "control/control";
      }
      common_vendor.index.navigateTo({
        url: router.value
      });
    };
    common_vendor.onMounted(() => {
    });
    return (_ctx, _cache) => {
      return {
        a: activeTab.value === "heat" ? 1 : "",
        b: common_vendor.o(handleHeat),
        c: activeTab.value === "control" ? 1 : "",
        d: common_vendor.o(handleControl),
        e: common_vendor.f(messages.value, (msg, index, i0) => {
          return common_vendor.e({
            a: msg.img,
            b: common_vendor.t(msg.livestockId),
            c: common_vendor.o(($event) => viewDetails(), index),
            d: "9c8fa51c-0-" + i0
          }, estrusTime.value ? {
            e: common_vendor.t(msg.predictedEstrusTime),
            f: common_vendor.t(msg.actualEstrusTime)
          } : {}, contraceptionTime.value ? {
            g: common_vendor.t(msg.contraceptionTime)
          } : {}, {
            h: common_vendor.t(msg.operatorName),
            i: common_vendor.t(msg.predictedEstrusTime),
            j: index
          });
        }),
        f: common_vendor.p({
          type: "right",
          size: "30",
          color: "#999"
        }),
        g: estrusTime.value,
        h: contraceptionTime.value
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9c8fa51c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/manage/breeding/breeding-management.js.map
