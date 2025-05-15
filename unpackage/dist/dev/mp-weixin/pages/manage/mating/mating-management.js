"use strict";
const common_vendor = require("../../../common/vendor.js");
const common_assets = require("../../../common/assets.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "mating-management",
  setup(__props) {
    const router = common_vendor.ref("");
    const com = common_vendor.ref([{
      id: 1,
      IMEI: "866452264124",
      gender: "公",
      operatorName: "韩梅梅",
      predictedEstrusTime: "2024-01-23"
    }]);
    const viewDetails = () => {
      router.value = "new-mating";
      common_vendor.index.navigateTo({
        url: router.value
      });
    };
    const submit = () => {
      common_vendor.index.navigateBack({
        delta: 1
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(com.value, (item, index, i0) => {
          return {
            a: common_vendor.f(2, (i, k1, i1) => {
              return {
                a: common_vendor.o(($event) => viewDetails(_ctx.msg), "item-" + index + "-" + i),
                b: "51856e56-0-" + i0 + "-" + i1,
                c: "item-" + index + "-" + i
              };
            }),
            b: common_vendor.t(item.gender),
            c: common_vendor.t(item.IMEI),
            d: common_vendor.t(item.operatorName),
            e: common_vendor.t(item.predictedEstrusTime),
            f: index
          };
        }),
        b: common_assets._imports_0,
        c: common_vendor.p({
          type: "right",
          size: "30",
          color: "#999"
        }),
        d: common_vendor.o(submit)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-51856e56"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/manage/mating/mating-management.js.map
