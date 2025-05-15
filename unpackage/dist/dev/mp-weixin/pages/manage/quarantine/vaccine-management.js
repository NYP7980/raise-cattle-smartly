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
  __name: "vaccine-management",
  setup(__props) {
    const router = common_vendor.ref("");
    const com = common_vendor.ref([{
      id: 1,
      img: "/static/map/cow.png",
      IMEI: "866452264124",
      extension: "x123456789",
      name: "k口蹄疫疫苗",
      operatorName: "韩梅梅",
      predictedEstrusTime: "2024-01-23"
    }]);
    const viewDetails = () => {
      router.value = "quarantine-management";
      common_vendor.index.navigateTo({
        url: router.value
      });
    };
    const submit = () => {
      router.value = "new-vaccine";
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
            d: "52a64be9-1-" + i0,
            e: common_vendor.t(msg.extension),
            f: common_vendor.t(msg.name),
            g: common_vendor.t(msg.operatorName),
            h: common_vendor.t(msg.predictedEstrusTime),
            i: index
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
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-52a64be9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/manage/quarantine/vaccine-management.js.map
