"use strict";
const uni_modules_hbxwAddressPicker_components_hbxwAddressPicker_data = require("./data.js");
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  props: {
    value: {
      type: Array,
      default() {
        return null;
      }
    },
    // 选择器标题
    title: {
      type: String,
      default: "地址选择"
    },
    // 控制picker显示/隐藏
    visible: {
      type: Boolean,
      default: false
    },
    // 时间选择器层级
    zIndex: {
      type: Number,
      default: 9999
    },
    // 省市区数据 
    data: {
      type: Array,
      default() {
        return null;
      }
    },
    isCoustomData: {
      type: Boolean,
      default: false
    },
    nameFieldName: {
      type: String,
      default: "name"
    },
    childrenFieldName: {
      type: String,
      default: "children"
    },
    codeFieldName: {
      type: String,
      default: "code"
    }
  },
  data() {
    return {
      valuIn: [],
      provinces: [],
      citys: [],
      areas: [],
      province: "",
      city: "",
      area: "",
      indicatorStyle: `height: 50px;`
    };
  },
  computed: {
    // 优化省市区数据体积,如果不用外部数据，会使用简化的key
    nameKey() {
      if (this.isCoustomData) {
        return this.nameFieldName;
      }
      return "n";
    },
    childrenKey() {
      if (this.isCoustomData) {
        return this.childrenFieldName;
      }
      return "d";
    },
    codeKey() {
      if (this.isCoustomData) {
        return this.codeFieldName;
      }
      return "c";
    }
  },
  mounted() {
    if (!this.isCoustomData) {
      this.init();
    }
  },
  watch: {
    province(newVal) {
      this.citys = newVal[this.childrenKey];
      this.areas = newVal[this.childrenKey][0][this.childrenKey] ? newVal[this.childrenKey][0][this.childrenKey] : [];
    },
    city(newVal) {
      this.areas = newVal[this.childrenKey] ? newVal[this.childrenKey] : [];
    },
    data: {
      handler(newVal) {
        if (newVal) {
          this.init();
        }
      },
      immediate: true
    }
  },
  methods: {
    init() {
      let proviceIndex = 0, cityIndex = 0, areaIndex = 0;
      let data = this.data && this.isCoustomData ? this.data : uni_modules_hbxwAddressPicker_components_hbxwAddressPicker_data.addresData;
      if (!this.value || this.value.length == 0) {
        this.provinces = data;
        this.citys = data[proviceIndex][this.childrenKey];
        this.areas = data[proviceIndex][this.childrenKey][cityIndex][this.childrenKey] ? data[proviceIndex][this.childrenKey][cityIndex][this.childrenKey] : [];
        this.valuIn = [proviceIndex, cityIndex, areaIndex];
        this.setResult(proviceIndex, cityIndex, areaIndex);
        return;
      }
      const provice = this.value[0];
      const city = this.value[1];
      const area = this.value[2] ? this.value[2] : "";
      this.provinces = data;
      proviceIndex = this.provinces.findIndex((item) => {
        return item[this.nameKey] === provice;
      });
      if (proviceIndex === -1) {
        proviceIndex = 0;
      }
      this.citys = data[proviceIndex][this.childrenKey];
      cityIndex = this.citys.findIndex((item) => {
        return item[this.nameKey] === city;
      });
      if (cityIndex === -1) {
        cityIndex = 0;
      }
      this.areas = this.citys[cityIndex] && this.citys[cityIndex][this.childrenKey] ? this.citys[cityIndex][this.childrenKey] : null;
      if (this.areas) {
        areaIndex = this.areas.findIndex((item) => {
          return item[this.nameKey] === area;
        });
      }
      this.valuIn = [proviceIndex, cityIndex, areaIndex];
      this.setResult(proviceIndex, cityIndex, areaIndex);
    },
    cancel() {
      this.$emit("cancel");
    },
    sure() {
      this.$emit("sure", this.result);
    },
    setResult(provinceIndex, cityIndex = 0, areaIndex = 0) {
      let cityIndexTemp = cityIndex, areaIndexTemp = areaIndex;
      this.province = provinceIndex !== void 0 ? this.provinces[provinceIndex] : null;
      if (this.province[this.childrenKey].length <= cityIndex) {
        cityIndexTemp = 0;
      }
      this.city = cityIndex !== void 0 ? this.province[this.childrenKey][cityIndexTemp] : null;
      if (this.city[this.childrenKey].length <= areaIndex) {
        areaIndexTemp = 0;
      }
      this.area = areaIndex !== void 0 ? this.city[this.childrenKey] ? this.city[this.childrenKey][areaIndexTemp] : null : null;
      const province = this.province && this.province[this.nameKey] ? this.province[this.nameKey] : "";
      const city = this.city && this.city[this.nameKey] ? this.city[this.nameKey] : "";
      const area = this.area && this.area[this.nameKey] ? this.area[this.nameKey] : "";
      this.valuIn = [provinceIndex, cityIndexTemp, areaIndexTemp];
      this.result = {
        simple: [province, city, area],
        full: [{
          name: province,
          code: this.province[this.codeKey]
        }, {
          name: city,
          code: this.city[this.codeKey]
        }, this.area ? {
          name: area,
          code: this.area[this.codeKey]
        } : null]
      };
    },
    bindChange(e) {
      const [provinceIndex = 0, cityIndex = 0, areaIndex = 0] = e.detail.value;
      this.setResult(provinceIndex, cityIndex, areaIndex);
      this.$emit("change", this.result);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $props.visible
  }, $props.visible ? common_vendor.e({
    b: common_vendor.o((...args) => $options.cancel && $options.cancel(...args)),
    c: $props.title
  }, $props.title ? {
    d: common_vendor.t($props.title)
  } : {}, {
    e: common_vendor.o((...args) => $options.sure && $options.sure(...args)),
    f: common_vendor.f($data.provinces, (item, index, i0) => {
      return {
        a: common_vendor.t(item[$options.nameKey]),
        b: index
      };
    }),
    g: common_vendor.f($data.citys, (item, index, i0) => {
      return {
        a: common_vendor.t(item[$options.nameKey]),
        b: index
      };
    }),
    h: common_vendor.f($data.areas, (item, index, i0) => {
      return {
        a: common_vendor.t(item[$options.nameKey]),
        b: index
      };
    }),
    i: $data.areas.length > 0,
    j: $data.indicatorStyle,
    k: $data.valuIn,
    l: common_vendor.o((...args) => $options.bindChange && $options.bindChange(...args)),
    m: $props.zIndex
  }) : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-fc6c6c0b"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/hbxw-address-picker/components/hbxw-address-picker/hbxw-address-picker.js.map
