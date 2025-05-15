"use strict";
const uni_modules_uvUiTools_libs_mixin_mpMixin = require("../../../uv-ui-tools/libs/mixin/mpMixin.js");
const uni_modules_uvUiTools_libs_mixin_mixin = require("../../../uv-ui-tools/libs/mixin/mixin.js");
const uni_modules_uvKeyboard_components_uvKeyboard_props = require("./props.js");
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  name: "uv-keyboard",
  mixins: [uni_modules_uvUiTools_libs_mixin_mpMixin.mpMixin, uni_modules_uvUiTools_libs_mixin_mixin.mixin, uni_modules_uvKeyboard_components_uvKeyboard_props.props],
  emits: ["close", "change", "confirm", "cancel", "backspace", "changeCarInputMode"],
  methods: {
    open() {
      this.$refs.keyboardPopup.open();
    },
    close() {
      this.$refs.keyboardPopup.close();
    },
    popupChange(e) {
      if (!e.show)
        this.$emit("close");
    },
    change(e) {
      this.$emit("change", e);
    },
    // 输入完成
    onConfirm() {
      this.$emit("confirm");
      if (this.closeOnClickConfirm)
        this.close();
    },
    // 取消输入
    onCancel() {
      this.$emit("cancel");
      this.close();
    },
    // 退格键
    backspace() {
      this.$emit("backspace");
    },
    // car模式切换中文|英文方法
    changeCarInputMode(e) {
      this.$emit("changeCarInputMode", e);
    },
    changeCarMode() {
      this.$refs.uvKeyboardCarRef && this.$refs.uvKeyboardCarRef.changeCarInputMode();
    }
  }
};
if (!Array) {
  const _easycom_uv_keyboard_number2 = common_vendor.resolveComponent("uv-keyboard-number");
  const _easycom_uv_keyboard_car2 = common_vendor.resolveComponent("uv-keyboard-car");
  const _easycom_uv_popup2 = common_vendor.resolveComponent("uv-popup");
  (_easycom_uv_keyboard_number2 + _easycom_uv_keyboard_car2 + _easycom_uv_popup2)();
}
const _easycom_uv_keyboard_number = () => "../uv-keyboard-number/uv-keyboard-number.js";
const _easycom_uv_keyboard_car = () => "../uv-keyboard-car/uv-keyboard-car.js";
const _easycom_uv_popup = () => "../../../uv-popup/components/uv-popup/uv-popup.js";
if (!Math) {
  (_easycom_uv_keyboard_number + _easycom_uv_keyboard_car + _easycom_uv_popup)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: _ctx.tooltip
  }, _ctx.tooltip ? common_vendor.e({
    b: _ctx.showCancel
  }, _ctx.showCancel ? {
    c: common_vendor.t(_ctx.showCancel && _ctx.cancelText),
    d: common_vendor.o((...args) => $options.onCancel && $options.onCancel(...args))
  } : {}, {
    e: _ctx.showTips
  }, _ctx.showTips ? {
    f: common_vendor.t(_ctx.tips ? _ctx.tips : _ctx.mode == "number" ? "数字键盘" : _ctx.mode == "card" ? "身份证键盘" : "车牌号键盘")
  } : {}, {
    g: _ctx.showConfirm
  }, _ctx.showConfirm ? {
    h: common_vendor.t(_ctx.showConfirm && _ctx.confirmText),
    i: common_vendor.o((...args) => $options.onConfirm && $options.onConfirm(...args))
  } : {}) : {}, {
    j: _ctx.mode == "number" || _ctx.mode == "card"
  }, _ctx.mode == "number" || _ctx.mode == "card" ? {
    k: common_vendor.o($options.backspace),
    l: common_vendor.o($options.change),
    m: common_vendor.p({
      random: _ctx.random,
      mode: _ctx.mode,
      dotDisabled: _ctx.dotDisabled
    })
  } : {
    n: common_vendor.sr("uvKeyboardCarRef", "7eb5d0db-2,7eb5d0db-0"),
    o: common_vendor.o($options.backspace),
    p: common_vendor.o($options.change),
    q: common_vendor.o($options.changeCarInputMode),
    r: common_vendor.p({
      random: _ctx.random,
      autoChange: _ctx.autoChange,
      disKeys: _ctx.disKeys,
      customabc: _ctx.customabc
    })
  }, {
    s: common_vendor.sr("keyboardPopup", "7eb5d0db-0"),
    t: common_vendor.o($options.popupChange),
    v: common_vendor.p({
      mode: "bottom",
      overlay: _ctx.overlay,
      closeOnClickOverlay: _ctx.closeOnClickOverlay,
      safeAreaInsetBottom: _ctx.safeAreaInsetBottom,
      zIndex: _ctx.zIndex,
      customStyle: {
        backgroundColor: "rgb(214, 218, 220)"
      }
    })
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-7eb5d0db"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/uv-keyboard/components/uv-keyboard/uv-keyboard.js.map
