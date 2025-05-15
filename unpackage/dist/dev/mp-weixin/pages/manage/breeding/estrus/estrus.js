"use strict";
const common_vendor = require("../../../../common/vendor.js");
if (!Array) {
  const _easycom_uv_keyboard2 = common_vendor.resolveComponent("uv-keyboard");
  const _easycom_hbxw_address_picker2 = common_vendor.resolveComponent("hbxw-address-picker");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uv_keyboard2 + _easycom_hbxw_address_picker2 + _easycom_uni_icons2)();
}
const _easycom_uv_keyboard = () => "../../../../uni_modules/uv-keyboard/components/uv-keyboard/uv-keyboard.js";
const _easycom_hbxw_address_picker = () => "../../../../uni_modules/hbxw-address-picker/components/hbxw-address-picker/hbxw-address-picker.js";
const _easycom_uni_icons = () => "../../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uv_keyboard + _easycom_hbxw_address_picker + _easycom_uni_icons)();
}
const _sfc_main = {
  __name: "estrus",
  setup(__props) {
    const keyboard = common_vendor.ref(null);
    const addressPickerVisible = common_vendor.ref(false);
    const date = common_vendor.ref(null);
    const address = common_vendor.ref(["广东省", "珠海市", "香洲区"]);
    const HerdsmanInformation = common_vendor.ref([
      {
        title: "牧民",
        information: "韩梅梅"
      },
      {
        title: "电话",
        information: "未填写"
      },
      {
        title: "地址",
        information: "未选择"
      }
    ]);
    const cattleInformation = common_vendor.ref([
      {
        title: "选择牲畜",
        information: "12456789111"
      },
      {
        title: "实际发情时间",
        information: "未选择"
      },
      {
        title: "预测发情时间",
        information: "未选择"
      },
      {
        title: "备注",
        information: ""
      }
    ]);
    const open = () => {
      var _a;
      (_a = keyboard.value) == null ? void 0 : _a.open();
      HerdsmanInformation.value[1].information = "";
    };
    const change = (e) => {
      HerdsmanInformation.value[1].information += e;
      common_vendor.index.__f__("log", "at pages/manage/breeding/estrus/estrus.vue:104", HerdsmanInformation.value[1].information);
    };
    const confirm = () => {
      const phone = HerdsmanInformation.value[1].information;
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phone) {
        common_vendor.index.__f__("log", "at pages/manage/breeding/estrus/estrus.vue:115", "电话号码不能为空");
        HerdsmanInformation.value[1].information = "未填写";
        return;
      }
      if (!phoneRegex.test(phone)) {
        common_vendor.index.__f__("log", "at pages/manage/breeding/estrus/estrus.vue:122", "请输入有效的手机号码");
        HerdsmanInformation.value[1].information = "未填写";
        return;
      }
      common_vendor.index.__f__("log", "at pages/manage/breeding/estrus/estrus.vue:127", "电话号码验证通过:", phone);
    };
    const backspace = () => {
      HerdsmanInformation.value[1].information = HerdsmanInformation.value[1].information.slice(0, -1);
    };
    const selectAddress = () => {
      addressPickerVisible.value = true;
    };
    const cancel = () => {
      common_vendor.index.__f__("log", "at pages/manage/breeding/estrus/estrus.vue:142", "---- cancel ----");
      addressPickerVisible.value = false;
    };
    const sure = (res) => {
      common_vendor.index.__f__("log", "at pages/manage/breeding/estrus/estrus.vue:148", "---- sure ----:", res);
      date.value = res;
      if (res && res.simple && res.simple.length === 3) {
        const formattedAddress = `${res.simple[0]}-${res.simple[1]}-${res.simple[2]}`;
        HerdsmanInformation.value[2].information = formattedAddress;
      }
      addressPickerVisible.value = false;
    };
    const addressChange = (res) => {
      common_vendor.index.__f__("log", "at pages/manage/breeding/estrus/estrus.vue:159", "---- change ----:", res);
      date.value = res;
    };
    const bindDateChange = (e, fieldIndex) => {
      const selectedDate = e.detail.value;
      if (fieldIndex !== void 0 && cattleInformation.value[fieldIndex]) {
        cattleInformation.value[fieldIndex].information = selectedDate;
      }
    };
    common_vendor.onMounted(() => {
    });
    const submit = () => {
      common_vendor.index.navigateBack({
        delta: 1
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(HerdsmanInformation.value[0].information),
        b: common_vendor.t(HerdsmanInformation.value[1].information),
        c: common_vendor.o(open),
        d: common_vendor.sr(keyboard, "913b73af-0", {
          "k": "keyboard"
        }),
        e: common_vendor.o(change),
        f: common_vendor.o(confirm),
        g: common_vendor.o(backspace),
        h: common_vendor.p({
          mode: "number"
        }),
        i: common_vendor.o((...args) => _ctx.handleShowKeyboard && _ctx.handleShowKeyboard(...args)),
        j: common_vendor.t(HerdsmanInformation.value[2].information),
        k: common_vendor.o(selectAddress),
        l: common_vendor.o(cancel),
        m: common_vendor.o(sure),
        n: common_vendor.o(addressChange),
        o: common_vendor.p({
          title: "选择地址",
          visible: addressPickerVisible.value,
          value: address.value
        }),
        p: common_vendor.f(cattleInformation.value, (item, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.title),
            b: item.title === "选择牲畜"
          }, item.title === "选择牲畜" ? {
            c: common_vendor.t(item.information),
            d: "913b73af-2-" + i0,
            e: common_vendor.p({
              type: "right",
              size: "30",
              color: "#dedede"
            })
          } : item.title.includes("发情时间") ? {
            g: common_vendor.t(item.information),
            h: date.value,
            i: common_vendor.o((e) => bindDateChange(e, index), index)
          } : {
            j: common_vendor.t(item.information)
          }, {
            f: item.title.includes("发情时间"),
            k: index
          });
        }),
        q: common_vendor.o(submit)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-913b73af"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/manage/breeding/estrus/estrus.js.map
