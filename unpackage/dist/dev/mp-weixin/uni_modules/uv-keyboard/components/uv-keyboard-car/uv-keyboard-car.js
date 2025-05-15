"use strict";
const uni_modules_uvUiTools_libs_mixin_mpMixin = require("../../../uv-ui-tools/libs/mixin/mpMixin.js");
const uni_modules_uvUiTools_libs_mixin_mixin = require("../../../uv-ui-tools/libs/mixin/mixin.js");
const uni_modules_uvKeyboard_components_uvKeyboardCar_props = require("./props.js");
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  name: "uv-keyboard",
  mixins: [uni_modules_uvUiTools_libs_mixin_mpMixin.mpMixin, uni_modules_uvUiTools_libs_mixin_mixin.mixin, uni_modules_uvKeyboard_components_uvKeyboardCar_props.props],
  emits: ["backspace", "change", "changeCarInputMode"],
  data() {
    return {
      // 车牌输入时，abc=true为输入车牌号码，bac=false为输入省份中文简称
      abc: false
    };
  },
  computed: {
    areaList() {
      let data = [
        "京",
        "沪",
        "粤",
        "津",
        "冀",
        "豫",
        "云",
        "辽",
        "黑",
        "湘",
        "皖",
        "鲁",
        "苏",
        "浙",
        "赣",
        "鄂",
        "桂",
        "甘",
        "晋",
        "陕",
        "蒙",
        "吉",
        "闽",
        "贵",
        "渝",
        "川",
        "青",
        "琼",
        "宁",
        "挂",
        "藏",
        "港",
        "澳",
        "新",
        "使",
        "学"
      ];
      let tmp = [];
      if (this.random)
        data = this.$uv.randomArray(data);
      tmp[0] = data.slice(0, 10);
      tmp[1] = data.slice(10, 20);
      tmp[2] = data.slice(20, 30);
      tmp[3] = data.slice(30, 36);
      return tmp;
    },
    engKeyBoardList() {
      let data = [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        0,
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M"
      ];
      let tmp = [];
      if (this.random)
        data = this.$uv.randomArray(data);
      tmp[0] = data.slice(0, 10);
      tmp[1] = data.slice(10, 20);
      tmp[2] = data.slice(20, 30);
      tmp[3] = data.slice(30, 36);
      return tmp;
    },
    isDisabled(i, j) {
      return (i2, j2) => {
        let value = "";
        if (this.abc)
          value = this.engKeyBoardList[i2][j2];
        else
          value = this.areaList[i2][j2];
        return this.disKeys.indexOf(value) > -1;
      };
    }
  },
  methods: {
    // 点击键盘按钮
    carInputClick(i, j) {
      if (this.isDisabled(i, j))
        return;
      let value = "";
      if (this.abc)
        value = this.engKeyBoardList[i][j];
      else
        value = this.areaList[i][j];
      if (!this.abc && this.autoChange)
        this.$uv.sleep(200).then(() => this.abc = true);
      this.$emit("change", value);
    },
    // 修改汽车牌键盘的输入模式，中文|英文
    changeCarInputMode() {
      this.abc = !this.abc;
      this.$emit("changeCarInputMode", this.abc);
    },
    // 点击退格键
    backspaceClick() {
      this.$emit("backspace");
      clearInterval(this.timer);
      this.timer = null;
      this.timer = setInterval(() => {
        this.$emit("backspace");
      }, 250);
    },
    clearTimer() {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
};
if (!Array) {
  const _easycom_uv_icon2 = common_vendor.resolveComponent("uv-icon");
  _easycom_uv_icon2();
}
const _easycom_uv_icon = () => "../../../uv-icon/components/uv-icon/uv-icon.js";
if (!Math) {
  _easycom_uv_icon();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.abc ? $options.engKeyBoardList : $options.areaList, (group, i, i0) => {
      return common_vendor.e({
        a: i === 3
      }, i === 3 ? common_vendor.e({
        b: !_ctx.customabc
      }, !_ctx.customabc ? {
        c: common_vendor.n(!$data.abc && "uv-keyboard__button__inner-wrapper__left__lang--active"),
        d: common_vendor.n($data.abc && "uv-keyboard__button__inner-wrapper__left__lang--active")
      } : {}, {
        e: common_vendor.o((...args) => $options.changeCarInputMode && $options.changeCarInputMode(...args), i)
      }) : {}, {
        f: common_vendor.f(group, (item, j, i1) => {
          return common_vendor.e({
            a: common_vendor.t(item),
            b: common_vendor.n({
              "uv-keyboard__button__inner-wrapper__inner--disabled": $options.isDisabled(i, j)
            }),
            c: common_vendor.o(($event) => $options.carInputClick(i, j), j),
            d: $options.isDisabled(i, j) ? "none" : "uv-hover-class",
            e: $options.isDisabled(i, j)
          }, $options.isDisabled(i, j) ? {} : {}, {
            f: j
          });
        }),
        g: i === 3
      }, i === 3 ? {
        h: "3460c081-0-" + i0,
        i: common_vendor.p({
          size: "28",
          name: "backspace",
          color: "#303133"
        }),
        j: common_vendor.o((...args) => $options.backspaceClick && $options.backspaceClick(...args), i),
        k: common_vendor.o((...args) => $options.clearTimer && $options.clearTimer(...args), i)
      } : {}, {
        l: i,
        m: i,
        n: common_vendor.n(i + 1 === 4 && "uv-keyboard__button--center")
      });
    }),
    b: common_vendor.o((...args) => _ctx.noop && _ctx.noop(...args))
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3460c081"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/uv-keyboard/components/uv-keyboard-car/uv-keyboard-car.js.map
