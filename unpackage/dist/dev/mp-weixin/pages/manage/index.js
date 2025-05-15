"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const breeding = () => {
      common_vendor.index.navigateTo({
        url: "breeding/breeding-management"
      });
    };
    const mating = () => {
      common_vendor.index.navigateTo({
        url: "mating/mating-management"
      });
    };
    const quarantine = () => {
      common_vendor.index.navigateTo({
        url: "quarantine/quarantine-management"
      });
    };
    const vaccine = () => {
      common_vendor.index.navigateTo({
        url: "quarantine/vaccine-management"
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(breeding),
        b: common_vendor.o(mating),
        c: common_vendor.o(quarantine),
        d: common_vendor.o(vaccine)
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/manage/index.js.map
