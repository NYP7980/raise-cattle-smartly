"use strict";
const common_vendor = require("../../../common/vendor.js");
if (!Array) {
  const _easycom_uv_keyboard2 = common_vendor.resolveComponent("uv-keyboard");
  const _easycom_hbxw_address_picker2 = common_vendor.resolveComponent("hbxw-address-picker");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uv_keyboard2 + _easycom_hbxw_address_picker2 + _easycom_uni_icons2)();
}
const _easycom_uv_keyboard = () => "../../../uni_modules/uv-keyboard/components/uv-keyboard/uv-keyboard.js";
const _easycom_hbxw_address_picker = () => "../../../uni_modules/hbxw-address-picker/components/hbxw-address-picker/hbxw-address-picker.js";
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uv_keyboard + _easycom_hbxw_address_picker + _easycom_uni_icons)();
}
const _sfc_main = {
  __name: "new-quarantine",
  setup(__props) {
    const keyboard = common_vendor.ref(null);
    const addressPickerVisible = common_vendor.ref(false);
    const date = common_vendor.ref(null);
    const address = common_vendor.ref(["广东省", "珠海市", "香洲区"]);
    const quarantineInformation = common_vendor.ref([
      {
        title: "检疫单位",
        information: "雷山县动物卫生监督所"
      },
      {
        title: "检疫人员",
        information: "未填写"
      },
      {
        title: "联系电话",
        information: "未选择"
      },
      {
        title: "检疫地址",
        information: "未填写"
      },
      {
        title: "检疫类型",
        information: "未选择"
      },
      {
        title: "检疫结果",
        information: "未选择"
      },
      {
        title: "检疫证明上传",
        information: ""
      },
      {
        title: "检疫时间",
        information: "未选择"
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
      quarantineInformation.value[2].information = "";
    };
    const change = (e) => {
      quarantineInformation.value[2].information += e;
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-quarantine.vue:149", quarantineInformation.value[2].information);
    };
    const confirm = () => {
      const phone = quarantineInformation.value[2].information;
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phone) {
        common_vendor.index.__f__("log", "at pages/manage/quarantine/new-quarantine.vue:160", "电话号码不能为空");
        quarantineInformation.value[2].information = "未填写";
        return;
      }
      if (!phoneRegex.test(phone)) {
        common_vendor.index.__f__("log", "at pages/manage/quarantine/new-quarantine.vue:166", "请输入有效的手机号码");
        quarantineInformation.value[2].information = "未填写";
        return;
      }
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-quarantine.vue:171", "电话号码验证通过:", phone);
    };
    const backspace = () => {
      quarantineInformation.value[2].information = quarantineInformation.value[2].information.slice(0, -1);
    };
    const selectAddress = () => {
      addressPickerVisible.value = true;
    };
    const cancel = () => {
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-quarantine.vue:187", "---- cancel ----");
      addressPickerVisible.value = false;
    };
    const sure = (res) => {
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-quarantine.vue:193", "---- sure ----:", res);
      date.value = res;
      if (res && res.simple && res.simple.length === 3) {
        const formattedAddress = `${res.simple[0]}-${res.simple[1]}-${res.simple[2]}`;
        quarantineInformation.value[3].information = formattedAddress;
      }
      addressPickerVisible.value = false;
    };
    const addressChange = (res) => {
      common_vendor.index.__f__("log", "at pages/manage/quarantine/new-quarantine.vue:204", "---- change ----:", res);
      date.value = res;
    };
    const bindDateChange = (e, fieldIndex) => {
      const selectedDate = e.detail.value;
      if (fieldIndex !== void 0 && quarantineInformation.value[fieldIndex]) {
        quarantineInformation.value[fieldIndex].information = selectedDate;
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
        a: common_vendor.t(quarantineInformation.value[0].title),
        b: common_vendor.t(quarantineInformation.value[0].information),
        c: common_vendor.t(quarantineInformation.value[1].title),
        d: common_vendor.t(quarantineInformation.value[1].information),
        e: common_vendor.t(quarantineInformation.value[2].title),
        f: common_vendor.t(quarantineInformation.value[2].information),
        g: common_vendor.o(open),
        h: common_vendor.sr(keyboard, "e6734e3f-0", {
          "k": "keyboard"
        }),
        i: common_vendor.o(change),
        j: common_vendor.o(confirm),
        k: common_vendor.o(backspace),
        l: common_vendor.p({
          mode: "number"
        }),
        m: common_vendor.t(quarantineInformation.value[3].title),
        n: common_vendor.t(quarantineInformation.value[3].information),
        o: common_vendor.o(selectAddress),
        p: common_vendor.o(cancel),
        q: common_vendor.o(sure),
        r: common_vendor.o(addressChange),
        s: common_vendor.p({
          title: "选择地址",
          visible: addressPickerVisible.value,
          value: address.value
        }),
        t: common_vendor.t(quarantineInformation.value[4].title),
        v: common_vendor.t(quarantineInformation.value[4].information),
        w: common_vendor.t(quarantineInformation.value[5].title),
        x: common_vendor.t(quarantineInformation.value[5].information),
        y: common_vendor.t(quarantineInformation.value[6].title),
        z: common_vendor.t(quarantineInformation.value[6].information),
        A: common_vendor.t(quarantineInformation.value[7].title),
        B: common_vendor.t(quarantineInformation.value[7].information),
        C: date.value,
        D: common_vendor.o((e) => bindDateChange(e, 7)),
        E: common_vendor.f(cattleInformation.value, (item, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.title),
            b: item.title === "选择牲畜"
          }, item.title === "选择牲畜" ? {
            c: common_vendor.t(item.information),
            d: "e6734e3f-2-" + i0,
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
        F: common_vendor.o(submit)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e6734e3f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/manage/quarantine/new-quarantine.js.map
