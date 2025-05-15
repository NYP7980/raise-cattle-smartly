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
  __name: "quarantine-management",
  setup(__props) {
    const router = common_vendor.ref("");
    const com = common_vendor.ref([{
      id: 1,
      img: "/static/map/cow.png",
      IMEI: "866452264124",
      unit: "雷山县动物卫生监督所",
      type: "《动物产地检疫合格证明》",
      personnel: "xxxx",
      operatorName: "韩梅梅",
      predictedEstrusTime: "2024-01-23"
    }]);
    const viewDetails = () => {
      router.value = "select-livestock";
      common_vendor.index.navigateTo({
        url: router.value
      });
    };
    const submit = () => {
      router.value = "new-quarantine";
      common_vendor.index.navigateTo({
        url: router.value
      });
    };
    const back = () => {
      common_vendor.index.navigateBack({
        delta: 1
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(($event) => back()),
        b: common_vendor.p({
          type: "left",
          size: "30",
          color: "#999"
        }),
        c: common_vendor.f(com.value, (msg, index, i0) => {
          return {
            a: msg.img,
            b: common_vendor.t(msg.IMEI),
            c: common_vendor.o(($event) => viewDetails(), index),
            d: "e5b3759f-1-" + i0,
            e: common_vendor.t(msg.unit),
            f: common_vendor.t(msg.type),
            g: common_vendor.t(msg.personnel),
            h: common_vendor.t(msg.operatorName),
            i: common_vendor.t(msg.predictedEstrusTime),
            j: index
          };
        }),
        d: common_vendor.p({
          type: "right",
          size: "30",
          color: "#999"
        }),
        e: common_vendor.o(submit)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e5b3759f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/manage/quarantine/quarantine-management.js.map
