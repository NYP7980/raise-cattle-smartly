"use strict";
const common_vendor = require("../../../common/vendor.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uv_keyboard2 = common_vendor.resolveComponent("uv-keyboard");
  const _easycom_hbxw_address_picker2 = common_vendor.resolveComponent("hbxw-address-picker");
  (_easycom_uni_icons2 + _easycom_uv_keyboard2 + _easycom_hbxw_address_picker2)();
}
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uv_keyboard = () => "../../../uni_modules/uv-keyboard/components/uv-keyboard/uv-keyboard.js";
const _easycom_hbxw_address_picker = () => "../../../uni_modules/hbxw-address-picker/components/hbxw-address-picker/hbxw-address-picker.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_uv_keyboard + _easycom_hbxw_address_picker)();
}
const _sfc_main = {
  __name: "new-vaccine",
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
    const vaccineInformation = common_vendor.ref([
      {
        title: "疫苗名称",
        information: "口蹄疫疫苗"
      },
      {
        title: "疫苗批次",
        information: "未填写"
      },
      {
        title: "接种支数",
        information: "1"
      }
    ]);
    const cattleInformation = common_vendor.ref([
      {
        title: "选择牲畜",
        information: "12456789111"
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
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-vaccine.vue:111", HerdsmanInformation.value[1].information);
    };
    const confirm = () => {
      const phone = HerdsmanInformation.value[1].information;
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phone) {
        common_vendor.index.__f__("log", "at pages/manage/quarantine/new-vaccine.vue:122", "电话号码不能为空");
        HerdsmanInformation.value[1].information = "未填写";
        return;
      }
      if (!phoneRegex.test(phone)) {
        common_vendor.index.__f__("log", "at pages/manage/quarantine/new-vaccine.vue:129", "请输入有效的手机号码");
        HerdsmanInformation.value[1].information = "未填写";
        return;
      }
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-vaccine.vue:134", "电话号码验证通过:", phone);
    };
    const backspace = () => {
      HerdsmanInformation.value[1].information = HerdsmanInformation.value[1].information.slice(0, -1);
    };
    const selectAddress = () => {
      addressPickerVisible.value = true;
    };
    const cancel = () => {
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-vaccine.vue:149", "---- cancel ----");
      addressPickerVisible.value = false;
    };
    const sure = (res) => {
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-vaccine.vue:155", "---- sure ----:", res);
      date.value = res;
      if (res && res.simple && res.simple.length === 3) {
        const formattedAddress = `${res.simple[0]}-${res.simple[1]}-${res.simple[2]}`;
        HerdsmanInformation.value[2].information = formattedAddress;
      }
      addressPickerVisible.value = false;
    };
    const addressChange = (res) => {
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-vaccine.vue:166", "---- change ----:", res);
      date.value = res;
    };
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
        a: common_vendor.o(($event) => back()),
        b: common_vendor.p({
          type: "left",
          size: "30",
          color: "#999"
        }),
        c: common_vendor.t(HerdsmanInformation.value[0].information),
        d: common_vendor.t(HerdsmanInformation.value[1].information),
        e: common_vendor.o(open),
        f: common_vendor.sr(keyboard, "6078e4ca-1", {
          "k": "keyboard"
        }),
        g: common_vendor.o(change),
        h: common_vendor.o(confirm),
        i: common_vendor.o(backspace),
        j: common_vendor.p({
          mode: "number"
        }),
        k: common_vendor.o((...args) => _ctx.handleShowKeyboard && _ctx.handleShowKeyboard(...args)),
        l: common_vendor.t(HerdsmanInformation.value[2].information),
        m: common_vendor.o(selectAddress),
        n: common_vendor.o(cancel),
        o: common_vendor.o(sure),
        p: common_vendor.o(addressChange),
        q: common_vendor.p({
          title: "选择地址",
          visible: addressPickerVisible.value,
          value: address.value
        }),
        r: common_vendor.f(vaccineInformation.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.title),
            b: common_vendor.t(item.information),
            c: index
          };
        }),
        s: common_vendor.f(cattleInformation.value, (item, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.title),
            b: item.title === "选择牲畜"
          }, item.title === "选择牲畜" ? {
            c: common_vendor.t(item.information),
            d: "6078e4ca-3-" + i0,
            e: common_vendor.p({
              type: "right",
              size: "30",
              color: "#dedede"
            })
          } : {
            f: common_vendor.t(item.information)
          }, {
            g: index
          });
        }),
        t: common_vendor.o(submit)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-6078e4ca"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/manage/quarantine/new-vaccine.js.map
