"use strict";
const common_vendor = require("../../../common/vendor.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uv_search2 = common_vendor.resolveComponent("uv-search");
  (_easycom_uni_icons2 + _easycom_uv_search2)();
}
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uv_search = () => "../../../uni_modules/uv-search/components/uv-search/uv-search.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_uv_search)();
}
const _sfc_main = {
  __name: "select-livestock",
  setup(__props) {
    const com = common_vendor.ref([
      {
        id: 1,
        img: "/static/map/cow.png",
        IMEI: "866452264124"
      },
      {
        id: 1,
        img: "/static/map/cow.png",
        IMEI: "866452264124"
      },
      {
        id: 1,
        img: "/static/map/cow.png",
        IMEI: "866452264124"
      }
    ]);
    common_vendor.onMounted(() => {
    });
    const submit = () => {
      common_vendor.index.navigateBack({
        delta: 1
      });
    };
    const back = () => {
      common_vendor.index.navigateBack({
        delta: 1
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(back),
        b: common_vendor.p({
          type: "left",
          size: "30",
          color: "#999"
        }),
        c: common_vendor.o(($event) => _ctx.keyword = $event),
        d: common_vendor.p({
          placeholder: "输入牲畜名称或IMEI查询",
          shape: "square",
          showAction: false,
          bgColor: "#fff",
          height: "70rpx",
          modelValue: _ctx.keyword
        }),
        e: common_vendor.f(com.value, (msg, index, i0) => {
          return {
            a: msg.img,
            b: common_vendor.t(msg.IMEI),
            c: index
          };
        }),
        f: common_vendor.o(submit)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-5d77b753"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/manage/quarantine/select-livestock.js.map
