if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  var _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v;
  const ON_SHOW = "onShow";
  const ON_HIDE = "onHide";
  const ON_LAUNCH = "onLaunch";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  function resolveEasycom(component, easycom) {
    return typeof component === "string" ? easycom : component;
  }
  const createHook = (lifecycle) => (hook, target = vue.getCurrentInstance()) => {
    !vue.isInSSRComponentSetup && vue.injectHook(lifecycle, hook, target);
  };
  const onShow = /* @__PURE__ */ createHook(ON_SHOW);
  const onHide = /* @__PURE__ */ createHook(ON_HIDE);
  const onLaunch = /* @__PURE__ */ createHook(ON_LAUNCH);
  const mpMixin = {};
  function email(value) {
    return /^\w+((-\w+)|(\.\w+))*\@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/.test(value);
  }
  function mobile(value) {
    return /^1([3589]\d|4[5-9]|6[1-2,4-7]|7[0-8])\d{8}$/.test(value);
  }
  function url(value) {
    return /^((https|http|ftp|rtsp|mms):\/\/)(([0-9a-zA-Z_!~*'().&=+$%-]+: )?[0-9a-zA-Z_!~*'().&=+$%-]+@)?(([0-9]{1,3}.){3}[0-9]{1,3}|([0-9a-zA-Z_!~*'()-]+.)*([0-9a-zA-Z][0-9a-zA-Z-]{0,61})?[0-9a-zA-Z].[a-zA-Z]{2,6})(:[0-9]{1,4})?((\/?)|(\/[0-9a-zA-Z_!~*'().;?:@&=+$,%#-]+)+\/?)$/.test(value);
  }
  function date(value) {
    if (!value)
      return false;
    if (number(value))
      value = +value;
    return !/Invalid|NaN/.test(new Date(value).toString());
  }
  function dateISO(value) {
    return /^\d{4}[\/\-](0?[1-9]|1[012])[\/\-](0?[1-9]|[12][0-9]|3[01])$/.test(value);
  }
  function number(value) {
    return /^[\+-]?(\d+\.?\d*|\.\d+|\d\.\d+e\+\d+)$/.test(value);
  }
  function string(value) {
    return typeof value === "string";
  }
  function digits(value) {
    return /^\d+$/.test(value);
  }
  function idCard(value) {
    return /^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/.test(
      value
    );
  }
  function carNo(value) {
    const xreg = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领A-Z]{1}[A-Z]{1}(([0-9]{5}[DF]$)|([DF][A-HJ-NP-Z0-9][0-9]{4}$))/;
    const creg = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领A-Z]{1}[A-Z]{1}[A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳]{1}$/;
    if (value.length === 7) {
      return creg.test(value);
    }
    if (value.length === 8) {
      return xreg.test(value);
    }
    return false;
  }
  function amount(value) {
    return /^[1-9]\d*(,\d{3})*(\.\d{1,2})?$|^0\.\d{1,2}$/.test(value);
  }
  function chinese(value) {
    const reg = /^[\u4e00-\u9fa5]+$/gi;
    return reg.test(value);
  }
  function letter(value) {
    return /^[a-zA-Z]*$/.test(value);
  }
  function enOrNum(value) {
    const reg = /^[0-9a-zA-Z]*$/g;
    return reg.test(value);
  }
  function contains(value, param) {
    return value.indexOf(param) >= 0;
  }
  function range$1(value, param) {
    return value >= param[0] && value <= param[1];
  }
  function rangeLength(value, param) {
    return value.length >= param[0] && value.length <= param[1];
  }
  function landline(value) {
    const reg = /^\d{3,4}-\d{7,8}(-\d{3,4})?$/;
    return reg.test(value);
  }
  function empty(value) {
    switch (typeof value) {
      case "undefined":
        return true;
      case "string":
        if (value.replace(/(^[ \t\n\r]*)|([ \t\n\r]*$)/g, "").length == 0)
          return true;
        break;
      case "boolean":
        if (!value)
          return true;
        break;
      case "number":
        if (value === 0 || isNaN(value))
          return true;
        break;
      case "object":
        if (value === null || value.length === 0)
          return true;
        for (const i in value) {
          return false;
        }
        return true;
    }
    return false;
  }
  function jsonString(value) {
    if (typeof value === "string") {
      try {
        const obj = JSON.parse(value);
        if (typeof obj === "object" && obj) {
          return true;
        }
        return false;
      } catch (e) {
        return false;
      }
    }
    return false;
  }
  function array(value) {
    if (typeof Array.isArray === "function") {
      return Array.isArray(value);
    }
    return Object.prototype.toString.call(value) === "[object Array]";
  }
  function object(value) {
    return Object.prototype.toString.call(value) === "[object Object]";
  }
  function code(value, len = 6) {
    return new RegExp(`^\\d{${len}}$`).test(value);
  }
  function func(value) {
    return typeof value === "function";
  }
  function promise(value) {
    return object(value) && func(value.then) && func(value.catch);
  }
  function image(value) {
    const newValue = value.split("?")[0];
    const IMAGE_REGEXP = /\.(jpeg|jpg|gif|png|svg|webp|jfif|bmp|dpg)/i;
    return IMAGE_REGEXP.test(newValue);
  }
  function video(value) {
    const VIDEO_REGEXP = /\.(mp4|mpg|mpeg|dat|asf|avi|rm|rmvb|mov|wmv|flv|mkv|m3u8)/i;
    return VIDEO_REGEXP.test(value);
  }
  function regExp(o) {
    return o && Object.prototype.toString.call(o) === "[object RegExp]";
  }
  const test = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    amount,
    array,
    carNo,
    chinese,
    code,
    contains,
    date,
    dateISO,
    digits,
    email,
    empty,
    enOrNum,
    func,
    idCard,
    image,
    jsonString,
    landline,
    letter,
    mobile,
    number,
    object,
    promise,
    range: range$1,
    rangeLength,
    regExp,
    string,
    url,
    video
  }, Symbol.toStringTag, { value: "Module" }));
  function strip(num, precision = 15) {
    return +parseFloat(Number(num).toPrecision(precision));
  }
  function digitLength(num) {
    const eSplit = num.toString().split(/[eE]/);
    const len = (eSplit[0].split(".")[1] || "").length - +(eSplit[1] || 0);
    return len > 0 ? len : 0;
  }
  function float2Fixed(num) {
    if (num.toString().indexOf("e") === -1) {
      return Number(num.toString().replace(".", ""));
    }
    const dLen = digitLength(num);
    return dLen > 0 ? strip(Number(num) * Math.pow(10, dLen)) : Number(num);
  }
  function checkBoundary(num) {
    {
      if (num > Number.MAX_SAFE_INTEGER || num < Number.MIN_SAFE_INTEGER) {
        formatAppLog("warn", "at uni_modules/uv-ui-tools/libs/function/digit.js:45", `${num} 超出了精度限制，结果可能不正确`);
      }
    }
  }
  function iteratorOperation(arr, operation) {
    const [num1, num2, ...others] = arr;
    let res = operation(num1, num2);
    others.forEach((num) => {
      res = operation(res, num);
    });
    return res;
  }
  function times$1(...nums) {
    if (nums.length > 2) {
      return iteratorOperation(nums, times$1);
    }
    const [num1, num2] = nums;
    const num1Changed = float2Fixed(num1);
    const num2Changed = float2Fixed(num2);
    const baseNum = digitLength(num1) + digitLength(num2);
    const leftValue = num1Changed * num2Changed;
    checkBoundary(leftValue);
    return leftValue / Math.pow(10, baseNum);
  }
  function divide(...nums) {
    if (nums.length > 2) {
      return iteratorOperation(nums, divide);
    }
    const [num1, num2] = nums;
    const num1Changed = float2Fixed(num1);
    const num2Changed = float2Fixed(num2);
    checkBoundary(num1Changed);
    checkBoundary(num2Changed);
    return times$1(num1Changed / num2Changed, strip(Math.pow(10, digitLength(num2) - digitLength(num1))));
  }
  function round(num, ratio) {
    const base = Math.pow(10, ratio);
    let result = divide(Math.round(Math.abs(times$1(num, base))), base);
    if (num < 0 && result !== 0) {
      result = times$1(result, -1);
    }
    return result;
  }
  function range(min = 0, max = 0, value = 0) {
    return Math.max(min, Math.min(max, Number(value)));
  }
  function getPx(value, unit = false) {
    if (number(value)) {
      return unit ? `${value}px` : Number(value);
    }
    if (/(rpx|upx)$/.test(value)) {
      return unit ? `${uni.upx2px(parseInt(value))}px` : Number(uni.upx2px(parseInt(value)));
    }
    return unit ? `${parseInt(value)}px` : parseInt(value);
  }
  function sleep(value = 30) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, value);
    });
  }
  function os() {
    return uni.getSystemInfoSync().platform.toLowerCase();
  }
  function sys() {
    return uni.getSystemInfoSync();
  }
  function random(min, max) {
    if (min >= 0 && max > 0 && max >= min) {
      const gab = max - min + 1;
      return Math.floor(Math.random() * gab + min);
    }
    return 0;
  }
  function guid(len = 32, firstU = true, radix = null) {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split("");
    const uuid = [];
    radix = radix || chars.length;
    if (len) {
      for (let i = 0; i < len; i++)
        uuid[i] = chars[0 | Math.random() * radix];
    } else {
      let r;
      uuid[8] = uuid[13] = uuid[18] = uuid[23] = "-";
      uuid[14] = "4";
      for (let i = 0; i < 36; i++) {
        if (!uuid[i]) {
          r = 0 | Math.random() * 16;
          uuid[i] = chars[i == 19 ? r & 3 | 8 : r];
        }
      }
    }
    if (firstU) {
      uuid.shift();
      return `u${uuid.join("")}`;
    }
    return uuid.join("");
  }
  function $parent(name = void 0) {
    let parent = this.$parent;
    while (parent) {
      if (parent.$options && parent.$options.name !== name) {
        parent = parent.$parent;
      } else {
        return parent;
      }
    }
    return false;
  }
  function addStyle(customStyle, target = "object") {
    if (empty(customStyle) || typeof customStyle === "object" && target === "object" || target === "string" && typeof customStyle === "string") {
      return customStyle;
    }
    if (target === "object") {
      customStyle = trim(customStyle);
      const styleArray = customStyle.split(";");
      const style = {};
      for (let i = 0; i < styleArray.length; i++) {
        if (styleArray[i]) {
          const item = styleArray[i].split(":");
          style[trim(item[0])] = trim(item[1]);
        }
      }
      return style;
    }
    let string2 = "";
    for (const i in customStyle) {
      const key = i.replace(/([A-Z])/g, "-$1").toLowerCase();
      string2 += `${key}:${customStyle[i]};`;
    }
    return trim(string2);
  }
  function addUnit(value = "auto", unit = ((_b) => (_b = ((_a) => (_a = uni == null ? void 0 : uni.$uv) == null ? void 0 : _a.config)()) == null ? void 0 : _b.unit)() ? ((_d) => (_d = ((_c) => (_c = uni == null ? void 0 : uni.$uv) == null ? void 0 : _c.config)()) == null ? void 0 : _d.unit)() : "px") {
    value = String(value);
    return number(value) ? `${value}${unit}` : value;
  }
  function deepClone(obj, cache = /* @__PURE__ */ new WeakMap()) {
    if (obj === null || typeof obj !== "object")
      return obj;
    if (cache.has(obj))
      return cache.get(obj);
    let clone;
    if (obj instanceof Date) {
      clone = new Date(obj.getTime());
    } else if (obj instanceof RegExp) {
      clone = new RegExp(obj);
    } else if (obj instanceof Map) {
      clone = new Map(Array.from(obj, ([key, value]) => [key, deepClone(value, cache)]));
    } else if (obj instanceof Set) {
      clone = new Set(Array.from(obj, (value) => deepClone(value, cache)));
    } else if (Array.isArray(obj)) {
      clone = obj.map((value) => deepClone(value, cache));
    } else if (Object.prototype.toString.call(obj) === "[object Object]") {
      clone = Object.create(Object.getPrototypeOf(obj));
      cache.set(obj, clone);
      for (const [key, value] of Object.entries(obj)) {
        clone[key] = deepClone(value, cache);
      }
    } else {
      clone = Object.assign({}, obj);
    }
    cache.set(obj, clone);
    return clone;
  }
  function deepMerge(target = {}, source = {}) {
    target = deepClone(target);
    if (typeof target !== "object" || target === null || typeof source !== "object" || source === null)
      return target;
    const merged = Array.isArray(target) ? target.slice() : Object.assign({}, target);
    for (const prop in source) {
      if (!source.hasOwnProperty(prop))
        continue;
      const sourceValue = source[prop];
      const targetValue = merged[prop];
      if (sourceValue instanceof Date) {
        merged[prop] = new Date(sourceValue);
      } else if (sourceValue instanceof RegExp) {
        merged[prop] = new RegExp(sourceValue);
      } else if (sourceValue instanceof Map) {
        merged[prop] = new Map(sourceValue);
      } else if (sourceValue instanceof Set) {
        merged[prop] = new Set(sourceValue);
      } else if (typeof sourceValue === "object" && sourceValue !== null) {
        merged[prop] = deepMerge(targetValue, sourceValue);
      } else {
        merged[prop] = sourceValue;
      }
    }
    return merged;
  }
  function error(err) {
    {
      formatAppLog("error", "at uni_modules/uv-ui-tools/libs/function/index.js:250", `uvui提示：${err}`);
    }
  }
  function randomArray(array2 = []) {
    return array2.sort(() => Math.random() - 0.5);
  }
  if (!String.prototype.padStart) {
    String.prototype.padStart = function(maxLength, fillString = " ") {
      if (Object.prototype.toString.call(fillString) !== "[object String]") {
        throw new TypeError(
          "fillString must be String"
        );
      }
      const str = this;
      if (str.length >= maxLength)
        return String(str);
      const fillLength = maxLength - str.length;
      let times2 = Math.ceil(fillLength / fillString.length);
      while (times2 >>= 1) {
        fillString += fillString;
        if (times2 === 1) {
          fillString += fillString;
        }
      }
      return fillString.slice(0, fillLength) + str;
    };
  }
  function timeFormat(dateTime = null, formatStr = "yyyy-mm-dd") {
    let date2;
    if (!dateTime) {
      date2 = /* @__PURE__ */ new Date();
    } else if (/^\d{10}$/.test(dateTime == null ? void 0 : dateTime.toString().trim())) {
      date2 = new Date(dateTime * 1e3);
    } else if (typeof dateTime === "string" && /^\d+$/.test(dateTime.trim())) {
      date2 = new Date(Number(dateTime));
    } else if (typeof dateTime === "string" && dateTime.includes("-") && !dateTime.includes("T")) {
      date2 = new Date(dateTime.replace(/-/g, "/"));
    } else {
      date2 = new Date(dateTime);
    }
    const timeSource = {
      "y": date2.getFullYear().toString(),
      // 年
      "m": (date2.getMonth() + 1).toString().padStart(2, "0"),
      // 月
      "d": date2.getDate().toString().padStart(2, "0"),
      // 日
      "h": date2.getHours().toString().padStart(2, "0"),
      // 时
      "M": date2.getMinutes().toString().padStart(2, "0"),
      // 分
      "s": date2.getSeconds().toString().padStart(2, "0")
      // 秒
      // 有其他格式化字符需求可以继续添加，必须转化成字符串
    };
    for (const key in timeSource) {
      const [ret] = new RegExp(`${key}+`).exec(formatStr) || [];
      if (ret) {
        const beginIndex = key === "y" && ret.length === 2 ? 2 : 0;
        formatStr = formatStr.replace(ret, timeSource[key].slice(beginIndex));
      }
    }
    return formatStr;
  }
  function timeFrom(timestamp = null, format = "yyyy-mm-dd") {
    if (timestamp == null)
      timestamp = Number(/* @__PURE__ */ new Date());
    timestamp = parseInt(timestamp);
    if (timestamp.toString().length == 10)
      timestamp *= 1e3;
    let timer = (/* @__PURE__ */ new Date()).getTime() - timestamp;
    timer = parseInt(timer / 1e3);
    let tips = "";
    switch (true) {
      case timer < 300:
        tips = "刚刚";
        break;
      case (timer >= 300 && timer < 3600):
        tips = `${parseInt(timer / 60)}分钟前`;
        break;
      case (timer >= 3600 && timer < 86400):
        tips = `${parseInt(timer / 3600)}小时前`;
        break;
      case (timer >= 86400 && timer < 2592e3):
        tips = `${parseInt(timer / 86400)}天前`;
        break;
      default:
        if (format === false) {
          if (timer >= 2592e3 && timer < 365 * 86400) {
            tips = `${parseInt(timer / (86400 * 30))}个月前`;
          } else {
            tips = `${parseInt(timer / (86400 * 365))}年前`;
          }
        } else {
          tips = timeFormat(timestamp, format);
        }
    }
    return tips;
  }
  function trim(str, pos = "both") {
    str = String(str);
    if (pos == "both") {
      return str.replace(/^\s+|\s+$/g, "");
    }
    if (pos == "left") {
      return str.replace(/^\s*/, "");
    }
    if (pos == "right") {
      return str.replace(/(\s*$)/g, "");
    }
    if (pos == "all") {
      return str.replace(/\s+/g, "");
    }
    return str;
  }
  function queryParams(data = {}, isPrefix = true, arrayFormat = "brackets") {
    const prefix = isPrefix ? "?" : "";
    const _result = [];
    if (["indices", "brackets", "repeat", "comma"].indexOf(arrayFormat) == -1)
      arrayFormat = "brackets";
    for (const key in data) {
      const value = data[key];
      if (["", void 0, null].indexOf(value) >= 0) {
        continue;
      }
      if (value.constructor === Array) {
        switch (arrayFormat) {
          case "indices":
            for (let i = 0; i < value.length; i++) {
              _result.push(`${key}[${i}]=${value[i]}`);
            }
            break;
          case "brackets":
            value.forEach((_value) => {
              _result.push(`${key}[]=${_value}`);
            });
            break;
          case "repeat":
            value.forEach((_value) => {
              _result.push(`${key}=${_value}`);
            });
            break;
          case "comma":
            let commaStr = "";
            value.forEach((_value) => {
              commaStr += (commaStr ? "," : "") + _value;
            });
            _result.push(`${key}=${commaStr}`);
            break;
          default:
            value.forEach((_value) => {
              _result.push(`${key}[]=${_value}`);
            });
        }
      } else {
        _result.push(`${key}=${value}`);
      }
    }
    return _result.length ? prefix + _result.join("&") : "";
  }
  function toast(title, duration = 2e3) {
    uni.showToast({
      title: String(title),
      icon: "none",
      duration
    });
  }
  function type2icon(type = "success", fill = false) {
    if (["primary", "info", "error", "warning", "success"].indexOf(type) == -1)
      type = "success";
    let iconName = "";
    switch (type) {
      case "primary":
        iconName = "info-circle";
        break;
      case "info":
        iconName = "info-circle";
        break;
      case "error":
        iconName = "close-circle";
        break;
      case "warning":
        iconName = "error-circle";
        break;
      case "success":
        iconName = "checkmark-circle";
        break;
      default:
        iconName = "checkmark-circle";
    }
    if (fill)
      iconName += "-fill";
    return iconName;
  }
  function priceFormat(number2, decimals = 0, decimalPoint = ".", thousandsSeparator = ",") {
    number2 = `${number2}`.replace(/[^0-9+-Ee.]/g, "");
    const n = !isFinite(+number2) ? 0 : +number2;
    const prec = !isFinite(+decimals) ? 0 : Math.abs(decimals);
    const sep = typeof thousandsSeparator === "undefined" ? "," : thousandsSeparator;
    const dec = typeof decimalPoint === "undefined" ? "." : decimalPoint;
    let s = "";
    s = (prec ? round(n, prec) + "" : `${Math.round(n)}`).split(".");
    const re = /(-?\d+)(\d{3})/;
    while (re.test(s[0])) {
      s[0] = s[0].replace(re, `$1${sep}$2`);
    }
    if ((s[1] || "").length < prec) {
      s[1] = s[1] || "";
      s[1] += new Array(prec - s[1].length + 1).join("0");
    }
    return s.join(dec);
  }
  function getDuration(value, unit = true) {
    const valueNum = parseInt(value);
    if (unit) {
      if (/s$/.test(value))
        return value;
      return value > 30 ? `${value}ms` : `${value}s`;
    }
    if (/ms$/.test(value))
      return valueNum;
    if (/s$/.test(value))
      return valueNum > 30 ? valueNum : valueNum * 1e3;
    return valueNum;
  }
  function padZero(value) {
    return `00${value}`.slice(-2);
  }
  function formValidate(instance, event) {
    const formItem = $parent.call(instance, "uv-form-item");
    const form = $parent.call(instance, "uv-form");
    if (formItem && form) {
      form.validateField(formItem.prop, () => {
      }, event);
    }
  }
  function getProperty(obj, key) {
    if (!obj) {
      return;
    }
    if (typeof key !== "string" || key === "") {
      return "";
    }
    if (key.indexOf(".") !== -1) {
      const keys = key.split(".");
      let firstObj = obj[keys[0]] || {};
      for (let i = 1; i < keys.length; i++) {
        if (firstObj) {
          firstObj = firstObj[keys[i]];
        }
      }
      return firstObj;
    }
    return obj[key];
  }
  function setProperty(obj, key, value) {
    if (!obj) {
      return;
    }
    const inFn = function(_obj, keys, v) {
      if (keys.length === 1) {
        _obj[keys[0]] = v;
        return;
      }
      while (keys.length > 1) {
        const k = keys[0];
        if (!_obj[k] || typeof _obj[k] !== "object") {
          _obj[k] = {};
        }
        keys.shift();
        inFn(_obj[k], keys, v);
      }
    };
    if (typeof key !== "string" || key === "")
      ;
    else if (key.indexOf(".") !== -1) {
      const keys = key.split(".");
      inFn(obj, keys, value);
    } else {
      obj[key] = value;
    }
  }
  function page() {
    var _a;
    const pages2 = getCurrentPages();
    const route2 = (_a = pages2[pages2.length - 1]) == null ? void 0 : _a.route;
    return `/${route2 ? route2 : ""}`;
  }
  function pages() {
    const pages2 = getCurrentPages();
    return pages2;
  }
  function getHistoryPage(back = 0) {
    const pages2 = getCurrentPages();
    const len = pages2.length;
    return pages2[len - 1 + back];
  }
  function setConfig({
    props: props2 = {},
    config = {},
    color = {},
    zIndex = {}
  }) {
    const {
      deepMerge: deepMerge2
    } = uni.$uv;
    uni.$uv.config = deepMerge2(uni.$uv.config, config);
    uni.$uv.props = deepMerge2(uni.$uv.props, props2);
    uni.$uv.color = deepMerge2(uni.$uv.color, color);
    uni.$uv.zIndex = deepMerge2(uni.$uv.zIndex, zIndex);
  }
  const index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    $parent,
    addStyle,
    addUnit,
    deepClone,
    deepMerge,
    error,
    formValidate,
    getDuration,
    getHistoryPage,
    getProperty,
    getPx,
    guid,
    os,
    padZero,
    page,
    pages,
    priceFormat,
    queryParams,
    random,
    randomArray,
    range,
    setConfig,
    setProperty,
    sleep,
    sys,
    timeFormat,
    timeFrom,
    toast,
    trim,
    type2icon
  }, Symbol.toStringTag, { value: "Module" }));
  class Router {
    constructor() {
      this.config = {
        type: "navigateTo",
        url: "",
        delta: 1,
        // navigateBack页面后退时,回退的层数
        params: {},
        // 传递的参数
        animationType: "pop-in",
        // 窗口动画,只在APP有效
        animationDuration: 300,
        // 窗口动画持续时间,单位毫秒,只在APP有效
        intercept: false,
        // 是否需要拦截
        events: {}
        // 页面间通信接口，用于监听被打开页面发送到当前页面的数据。hbuilderx 2.8.9+ 开始支持。
      };
      this.route = this.route.bind(this);
    }
    // 判断url前面是否有"/"，如果没有则加上，否则无法跳转
    addRootPath(url2) {
      return url2[0] === "/" ? url2 : `/${url2}`;
    }
    // 整合路由参数
    mixinParam(url2, params) {
      url2 = url2 && this.addRootPath(url2);
      let query = "";
      if (/.*\/.*\?.*=.*/.test(url2)) {
        query = queryParams(params, false);
        return url2 += `&${query}`;
      }
      query = queryParams(params);
      return url2 += query;
    }
    // 对外的方法名称
    async route(options = {}, params = {}) {
      let mergeConfig = {};
      if (typeof options === "string") {
        mergeConfig.url = this.mixinParam(options, params);
        mergeConfig.type = "navigateTo";
      } else {
        mergeConfig = deepMerge(this.config, options);
        mergeConfig.url = this.mixinParam(options.url, options.params);
      }
      if (mergeConfig.url === page())
        return;
      if (params.intercept) {
        mergeConfig.intercept = params.intercept;
      }
      mergeConfig.params = params;
      mergeConfig = deepMerge(this.config, mergeConfig);
      if (typeof mergeConfig.intercept === "function") {
        const isNext = await new Promise((resolve, reject) => {
          mergeConfig.intercept(mergeConfig, resolve);
        });
        isNext && this.openPage(mergeConfig);
      } else {
        this.openPage(mergeConfig);
      }
    }
    // 执行路由跳转
    openPage(config) {
      const {
        url: url2,
        type,
        delta,
        animationType,
        animationDuration,
        events
      } = config;
      if (config.type == "navigateTo" || config.type == "to") {
        uni.navigateTo({
          url: url2,
          animationType,
          animationDuration,
          events
        });
      }
      if (config.type == "redirectTo" || config.type == "redirect") {
        uni.redirectTo({
          url: url2
        });
      }
      if (config.type == "switchTab" || config.type == "tab") {
        uni.switchTab({
          url: url2
        });
      }
      if (config.type == "reLaunch" || config.type == "launch") {
        uni.reLaunch({
          url: url2
        });
      }
      if (config.type == "navigateBack" || config.type == "back") {
        uni.navigateBack({
          delta
        });
      }
    }
  }
  const route = new Router().route;
  let timeout = null;
  function debounce(func2, wait = 500, immediate = false) {
    if (timeout !== null)
      clearTimeout(timeout);
    if (immediate) {
      const callNow = !timeout;
      timeout = setTimeout(() => {
        timeout = null;
      }, wait);
      if (callNow)
        typeof func2 === "function" && func2();
    } else {
      timeout = setTimeout(() => {
        typeof func2 === "function" && func2();
      }, wait);
    }
  }
  let flag;
  function throttle(func2, wait = 500, immediate = true) {
    if (immediate) {
      if (!flag) {
        flag = true;
        typeof func2 === "function" && func2();
        setTimeout(() => {
          flag = false;
        }, wait);
      }
    } else if (!flag) {
      flag = true;
      setTimeout(() => {
        flag = false;
        typeof func2 === "function" && func2();
      }, wait);
    }
  }
  const mixin = {
    // 定义每个组件都可能需要用到的外部样式以及类名
    props: {
      // 每个组件都有的父组件传递的样式，可以为字符串或者对象形式
      customStyle: {
        type: [Object, String],
        default: () => ({})
      },
      customClass: {
        type: String,
        default: ""
      },
      // 跳转的页面路径
      url: {
        type: String,
        default: ""
      },
      // 页面跳转的类型
      linkType: {
        type: String,
        default: "navigateTo"
      }
    },
    data() {
      return {};
    },
    onLoad() {
      this.$uv.getRect = this.$uvGetRect;
    },
    created() {
      this.$uv.getRect = this.$uvGetRect;
    },
    computed: {
      $uv() {
        var _a, _b;
        return {
          ...index,
          test,
          route,
          debounce,
          throttle,
          unit: (_b = (_a = uni == null ? void 0 : uni.$uv) == null ? void 0 : _a.config) == null ? void 0 : _b.unit
        };
      },
      /**
       * 生成bem规则类名
       * 由于微信小程序，H5，nvue之间绑定class的差异，无法通过:class="[bem()]"的形式进行同用
       * 故采用如下折中做法，最后返回的是数组（一般平台）或字符串（支付宝和字节跳动平台），类似['a', 'b', 'c']或'a b c'的形式
       * @param {String} name 组件名称
       * @param {Array} fixed 一直会存在的类名
       * @param {Array} change 会根据变量值为true或者false而出现或者隐藏的类名
       * @returns {Array|string}
       */
      bem() {
        return function(name, fixed, change) {
          const prefix = `uv-${name}--`;
          const classes = {};
          if (fixed) {
            fixed.map((item) => {
              classes[prefix + this[item]] = true;
            });
          }
          if (change) {
            change.map((item) => {
              this[item] ? classes[prefix + item] = this[item] : delete classes[prefix + item];
            });
          }
          return Object.keys(classes);
        };
      }
    },
    methods: {
      // 跳转某一个页面
      openPage(urlKey = "url") {
        const url2 = this[urlKey];
        if (url2) {
          uni[this.linkType]({
            url: url2
          });
        }
      },
      // 查询节点信息
      // 目前此方法在支付宝小程序中无法获取组件跟接点的尺寸，为支付宝的bug(2020-07-21)
      // 解决办法为在组件根部再套一个没有任何作用的view元素
      $uvGetRect(selector, all) {
        return new Promise((resolve) => {
          uni.createSelectorQuery().in(this)[all ? "selectAll" : "select"](selector).boundingClientRect((rect) => {
            if (all && Array.isArray(rect) && rect.length) {
              resolve(rect);
            }
            if (!all && rect) {
              resolve(rect);
            }
          }).exec();
        });
      },
      getParentData(parentName = "") {
        if (!this.parent)
          this.parent = {};
        this.parent = this.$uv.$parent.call(this, parentName);
        if (this.parent.children) {
          this.parent.children.indexOf(this) === -1 && this.parent.children.push(this);
        }
        if (this.parent && this.parentData) {
          Object.keys(this.parentData).map((key) => {
            this.parentData[key] = this.parent[key];
          });
        }
      },
      // 阻止事件冒泡
      preventEvent(e) {
        e && typeof e.stopPropagation === "function" && e.stopPropagation();
      },
      // 空操作
      noop(e) {
        this.preventEvent(e);
      }
    },
    onReachBottom() {
      uni.$emit("uvOnReachBottom");
    },
    beforeDestroy() {
      if (this.parent && array(this.parent.children)) {
        const childrenList = this.parent.children;
        childrenList.map((child, index2) => {
          if (child === this) {
            childrenList.splice(index2, 1);
          }
        });
      }
    },
    // 兼容vue3
    unmounted() {
      if (this.parent && array(this.parent.children)) {
        const childrenList = this.parent.children;
        childrenList.map((child, index2) => {
          if (child === this) {
            childrenList.splice(index2, 1);
          }
        });
      }
    }
  };
  const icons = {
    "uvicon-level": "e68f",
    "uvicon-checkbox-mark": "e659",
    "uvicon-folder": "e694",
    "uvicon-movie": "e67c",
    "uvicon-star-fill": "e61e",
    "uvicon-star": "e618",
    "uvicon-phone-fill": "e6ac",
    "uvicon-phone": "e6ba",
    "uvicon-apple-fill": "e635",
    "uvicon-backspace": "e64d",
    "uvicon-attach": "e640",
    "uvicon-empty-data": "e671",
    "uvicon-empty-address": "e68a",
    "uvicon-empty-favor": "e662",
    "uvicon-empty-car": "e657",
    "uvicon-empty-order": "e66b",
    "uvicon-empty-list": "e672",
    "uvicon-empty-search": "e677",
    "uvicon-empty-permission": "e67d",
    "uvicon-empty-news": "e67e",
    "uvicon-empty-history": "e685",
    "uvicon-empty-coupon": "e69b",
    "uvicon-empty-page": "e60e",
    "uvicon-empty-wifi-off": "e6cc",
    "uvicon-reload": "e627",
    "uvicon-order": "e695",
    "uvicon-server-man": "e601",
    "uvicon-search": "e632",
    "uvicon-more-dot-fill": "e66f",
    "uvicon-scan": "e631",
    "uvicon-map": "e665",
    "uvicon-map-fill": "e6a8",
    "uvicon-tags": "e621",
    "uvicon-tags-fill": "e613",
    "uvicon-eye": "e664",
    "uvicon-eye-fill": "e697",
    "uvicon-eye-off": "e69c",
    "uvicon-eye-off-outline": "e688",
    "uvicon-mic": "e66d",
    "uvicon-mic-off": "e691",
    "uvicon-calendar": "e65c",
    "uvicon-trash": "e623",
    "uvicon-trash-fill": "e6ce",
    "uvicon-play-left": "e6bf",
    "uvicon-play-right": "e6b3",
    "uvicon-minus": "e614",
    "uvicon-plus": "e625",
    "uvicon-info-circle": "e69f",
    "uvicon-info-circle-fill": "e6a7",
    "uvicon-question-circle": "e622",
    "uvicon-question-circle-fill": "e6bc",
    "uvicon-close": "e65a",
    "uvicon-checkmark": "e64a",
    "uvicon-checkmark-circle": "e643",
    "uvicon-checkmark-circle-fill": "e668",
    "uvicon-setting": "e602",
    "uvicon-setting-fill": "e6d0",
    "uvicon-heart": "e6a2",
    "uvicon-heart-fill": "e68b",
    "uvicon-camera": "e642",
    "uvicon-camera-fill": "e650",
    "uvicon-more-circle": "e69e",
    "uvicon-more-circle-fill": "e684",
    "uvicon-chat": "e656",
    "uvicon-chat-fill": "e63f",
    "uvicon-bag": "e647",
    "uvicon-error-circle": "e66e",
    "uvicon-error-circle-fill": "e655",
    "uvicon-close-circle": "e64e",
    "uvicon-close-circle-fill": "e666",
    "uvicon-share": "e629",
    "uvicon-share-fill": "e6bb",
    "uvicon-share-square": "e6c4",
    "uvicon-shopping-cart": "e6cb",
    "uvicon-shopping-cart-fill": "e630",
    "uvicon-bell": "e651",
    "uvicon-bell-fill": "e604",
    "uvicon-list": "e690",
    "uvicon-list-dot": "e6a9",
    "uvicon-zhifubao-circle-fill": "e617",
    "uvicon-weixin-circle-fill": "e6cd",
    "uvicon-weixin-fill": "e620",
    "uvicon-qq-fill": "e608",
    "uvicon-qq-circle-fill": "e6b9",
    "uvicon-moments-circel-fill": "e6c2",
    "uvicon-moments": "e6a0",
    "uvicon-car": "e64f",
    "uvicon-car-fill": "e648",
    "uvicon-warning-fill": "e6c7",
    "uvicon-warning": "e6c1",
    "uvicon-clock-fill": "e64b",
    "uvicon-clock": "e66c",
    "uvicon-edit-pen": "e65d",
    "uvicon-edit-pen-fill": "e679",
    "uvicon-email": "e673",
    "uvicon-email-fill": "e683",
    "uvicon-minus-circle": "e6a5",
    "uvicon-plus-circle": "e603",
    "uvicon-plus-circle-fill": "e611",
    "uvicon-file-text": "e687",
    "uvicon-file-text-fill": "e67f",
    "uvicon-pushpin": "e6d1",
    "uvicon-pushpin-fill": "e6b6",
    "uvicon-grid": "e68c",
    "uvicon-grid-fill": "e698",
    "uvicon-play-circle": "e6af",
    "uvicon-play-circle-fill": "e62a",
    "uvicon-pause-circle-fill": "e60c",
    "uvicon-pause": "e61c",
    "uvicon-pause-circle": "e696",
    "uvicon-gift-fill": "e6b0",
    "uvicon-gift": "e680",
    "uvicon-kefu-ermai": "e660",
    "uvicon-server-fill": "e610",
    "uvicon-coupon-fill": "e64c",
    "uvicon-coupon": "e65f",
    "uvicon-integral": "e693",
    "uvicon-integral-fill": "e6b1",
    "uvicon-home-fill": "e68e",
    "uvicon-home": "e67b",
    "uvicon-account": "e63a",
    "uvicon-account-fill": "e653",
    "uvicon-thumb-down-fill": "e628",
    "uvicon-thumb-down": "e60a",
    "uvicon-thumb-up": "e612",
    "uvicon-thumb-up-fill": "e62c",
    "uvicon-lock-fill": "e6a6",
    "uvicon-lock-open": "e68d",
    "uvicon-lock-opened-fill": "e6a1",
    "uvicon-lock": "e69d",
    "uvicon-red-packet": "e6c3",
    "uvicon-photo-fill": "e6b4",
    "uvicon-photo": "e60d",
    "uvicon-volume-off-fill": "e6c8",
    "uvicon-volume-off": "e6bd",
    "uvicon-volume-fill": "e624",
    "uvicon-volume": "e605",
    "uvicon-download": "e670",
    "uvicon-arrow-up-fill": "e636",
    "uvicon-arrow-down-fill": "e638",
    "uvicon-play-left-fill": "e6ae",
    "uvicon-play-right-fill": "e6ad",
    "uvicon-arrow-downward": "e634",
    "uvicon-arrow-leftward": "e63b",
    "uvicon-arrow-rightward": "e644",
    "uvicon-arrow-upward": "e641",
    "uvicon-arrow-down": "e63e",
    "uvicon-arrow-right": "e63c",
    "uvicon-arrow-left": "e646",
    "uvicon-arrow-up": "e633",
    "uvicon-skip-back-left": "e6c5",
    "uvicon-skip-forward-right": "e61f",
    "uvicon-arrow-left-double": "e637",
    "uvicon-man": "e675",
    "uvicon-woman": "e626",
    "uvicon-en": "e6b8",
    "uvicon-twitte": "e607",
    "uvicon-twitter-circle-fill": "e6cf"
  };
  const props$a = {
    props: {
      // 图标类名
      name: {
        type: String,
        default: ""
      },
      // 图标颜色，可接受主题色
      color: {
        type: String,
        default: "#606266"
      },
      // 字体大小，单位px
      size: {
        type: [String, Number],
        default: "16px"
      },
      // 是否显示粗体
      bold: {
        type: Boolean,
        default: false
      },
      // 点击图标的时候传递事件出去的index（用于区分点击了哪一个）
      index: {
        type: [String, Number],
        default: null
      },
      // 触摸图标时的类名
      hoverClass: {
        type: String,
        default: ""
      },
      // 自定义扩展前缀，方便用户扩展自己的图标库
      customPrefix: {
        type: String,
        default: "uvicon"
      },
      // 图标右边或者下面的文字
      label: {
        type: [String, Number],
        default: ""
      },
      // label的位置，只能右边或者下边
      labelPos: {
        type: String,
        default: "right"
      },
      // label的大小
      labelSize: {
        type: [String, Number],
        default: "15px"
      },
      // label的颜色
      labelColor: {
        type: String,
        default: "#606266"
      },
      // label与图标的距离
      space: {
        type: [String, Number],
        default: "3px"
      },
      // 图片的mode
      imgMode: {
        type: String,
        default: "aspectFit"
      },
      // 用于显示图片小图标时，图片的宽度
      width: {
        type: [String, Number],
        default: ""
      },
      // 用于显示图片小图标时，图片的高度
      height: {
        type: [String, Number],
        default: ""
      },
      // 用于解决某些情况下，让图标垂直居中的用途
      top: {
        type: [String, Number],
        default: 0
      },
      // 是否阻止事件传播
      stop: {
        type: Boolean,
        default: false
      },
      ...(_f = (_e = uni.$uv) == null ? void 0 : _e.props) == null ? void 0 : _f.icon
    }
  };
  const _export_sfc = (sfc, props2) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props2) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$o = {
    name: "uv-icon",
    emits: ["click"],
    mixins: [mpMixin, mixin, props$a],
    data() {
      return {
        colorType: [
          "primary",
          "success",
          "info",
          "error",
          "warning"
        ]
      };
    },
    computed: {
      uClasses() {
        let classes = [];
        classes.push(this.customPrefix);
        classes.push(this.customPrefix + "-" + this.name);
        if (this.color && this.colorType.includes(this.color))
          classes.push("uv-icon__icon--" + this.color);
        return classes;
      },
      iconStyle() {
        let style = {};
        style = {
          fontSize: this.$uv.addUnit(this.size),
          lineHeight: this.$uv.addUnit(this.size),
          fontWeight: this.bold ? "bold" : "normal",
          // 某些特殊情况需要设置一个到顶部的距离，才能更好的垂直居中
          top: this.$uv.addUnit(this.top)
        };
        if (this.color && !this.colorType.includes(this.color))
          style.color = this.color;
        return style;
      },
      // 判断传入的name属性，是否图片路径，只要带有"/"均认为是图片形式
      isImg() {
        const isBase64 = this.name.indexOf("data:") > -1 && this.name.indexOf("base64") > -1;
        return this.name.indexOf("/") !== -1 || isBase64;
      },
      imgStyle() {
        let style = {};
        style.width = this.width ? this.$uv.addUnit(this.width) : this.$uv.addUnit(this.size);
        style.height = this.height ? this.$uv.addUnit(this.height) : this.$uv.addUnit(this.size);
        return style;
      },
      // 通过图标名，查找对应的图标
      icon() {
        const code2 = icons["uvicon-" + this.name];
        return code2 ? unescape(`%u${code2}`) : ["uvicon"].indexOf(this.customPrefix) > -1 ? this.name : "";
      }
    },
    methods: {
      clickHandler(e) {
        this.$emit("click", this.index);
        this.stop && this.preventEvent(e);
      }
    }
  };
  function _sfc_render$n(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["uv-icon", ["uv-icon--" + _ctx.labelPos]]),
        onClick: _cache[0] || (_cache[0] = (...args) => $options.clickHandler && $options.clickHandler(...args))
      },
      [
        $options.isImg ? (vue.openBlock(), vue.createElementBlock("image", {
          key: 0,
          class: "uv-icon__img",
          src: _ctx.name,
          mode: _ctx.imgMode,
          style: vue.normalizeStyle([$options.imgStyle, _ctx.$uv.addStyle(_ctx.customStyle)])
        }, null, 12, ["src", "mode"])) : (vue.openBlock(), vue.createElementBlock("text", {
          key: 1,
          class: vue.normalizeClass(["uv-icon__icon", $options.uClasses]),
          style: vue.normalizeStyle([$options.iconStyle, _ctx.$uv.addStyle(_ctx.customStyle)]),
          "hover-class": _ctx.hoverClass
        }, vue.toDisplayString($options.icon), 15, ["hover-class"])),
        vue.createCommentVNode(' 这里进行空字符串判断，如果仅仅是v-if="label"，可能会出现传递0的时候，结果也无法显示 '),
        _ctx.label !== "" ? (vue.openBlock(), vue.createElementBlock(
          "text",
          {
            key: 2,
            class: "uv-icon__label",
            style: vue.normalizeStyle({
              color: _ctx.labelColor,
              fontSize: _ctx.$uv.addUnit(_ctx.labelSize),
              marginLeft: _ctx.labelPos == "right" ? _ctx.$uv.addUnit(_ctx.space) : 0,
              marginTop: _ctx.labelPos == "bottom" ? _ctx.$uv.addUnit(_ctx.space) : 0,
              marginRight: _ctx.labelPos == "left" ? _ctx.$uv.addUnit(_ctx.space) : 0,
              marginBottom: _ctx.labelPos == "top" ? _ctx.$uv.addUnit(_ctx.space) : 0
            })
          },
          vue.toDisplayString(_ctx.label),
          5
          /* TEXT, STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      2
      /* CLASS */
    );
  }
  const __easycom_0$5 = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["render", _sfc_render$n], ["__scopeId", "data-v-b7a6dd5d"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-icon/components/uv-icon/uv-icon.vue"]]);
  const props$9 = {
    props: {
      // 是否显示圆点
      isDot: {
        type: Boolean,
        default: false
      },
      // 显示的内容
      value: {
        type: [Number, String],
        default: ""
      },
      // 是否显示
      show: {
        type: Boolean,
        default: true
      },
      // 最大值，超过最大值会显示 '{max}+'
      max: {
        type: [Number, String],
        default: 999
      },
      // 主题类型，error|warning|success|primary
      type: {
        type: [String, void 0, null],
        default: "error"
      },
      // 当数值为 0 时，是否展示 Badge
      showZero: {
        type: Boolean,
        default: false
      },
      // 背景颜色，优先级比type高，如设置，type参数会失效
      bgColor: {
        type: [String, null],
        default: null
      },
      // 字体颜色
      color: {
        type: [String, null],
        default: null
      },
      // 徽标形状，circle-四角均为圆角，horn-左下角为直角
      shape: {
        type: [String, void 0, null],
        default: "circle"
      },
      // 设置数字的显示方式，overflow|ellipsis|limit
      // overflow会根据max字段判断，超出显示`${max}+`
      // ellipsis会根据max判断，超出显示`${max}...`
      // limit会依据1000作为判断条件，超出1000，显示`${value/1000}K`，比如2.2k、3.34w，最多保留2位小数
      numberType: {
        type: [String, void 0, null],
        default: "overflow"
      },
      // 设置badge的位置偏移，格式为 [x, y]，也即设置的为top和right的值，absolute为true时有效
      offset: {
        type: Array,
        default: () => []
      },
      // 是否反转背景和字体颜色
      inverted: {
        type: Boolean,
        default: false
      },
      // 是否绝对定位
      absolute: {
        type: Boolean,
        default: false
      },
      ...(_h = (_g = uni.$uv) == null ? void 0 : _g.props) == null ? void 0 : _h.badge
    }
  };
  const _sfc_main$n = {
    name: "uv-badge",
    mixins: [mpMixin, mixin, props$9],
    computed: {
      // 是否将badge中心与父组件右上角重合
      boxStyle() {
        let style = {};
        return style;
      },
      // 整个组件的样式
      badgeStyle() {
        const style = {};
        if (this.color) {
          style.color = this.color;
        }
        if (this.bgColor && !this.inverted) {
          style.backgroundColor = this.bgColor;
        }
        if (this.absolute) {
          style.position = "absolute";
          if (this.offset.length) {
            const top = this.offset[0];
            const right = this.offset[1] || top;
            style.top = this.$uv.addUnit(top);
            style.right = this.$uv.addUnit(right);
          }
        }
        return style;
      },
      showValue() {
        switch (this.numberType) {
          case "overflow":
            return Number(this.value) > Number(this.max) ? this.max + "+" : this.value;
          case "ellipsis":
            return Number(this.value) > Number(this.max) ? "..." : this.value;
          case "limit":
            return Number(this.value) > 999 ? Number(this.value) >= 9999 ? Math.floor(this.value / 1e4 * 100) / 100 + "w" : Math.floor(this.value / 1e3 * 100) / 100 + "k" : this.value;
          default:
            return Number(this.value);
        }
      },
      propsType() {
        return this.type || "error";
      }
    }
  };
  function _sfc_render$m(_ctx, _cache, $props, $setup, $data, $options) {
    return _ctx.show && ((Number(_ctx.value) === 0 ? _ctx.showZero : true) || _ctx.isDot) ? (vue.openBlock(), vue.createElementBlock(
      "text",
      {
        key: 0,
        class: vue.normalizeClass([[_ctx.isDot ? "uv-badge--dot" : "uv-badge--not-dot", _ctx.inverted && "uv-badge--inverted", _ctx.shape === "horn" && "uv-badge--horn", `uv-badge--${$options.propsType}${_ctx.inverted ? "--inverted" : ""}`], "uv-badge"]),
        style: vue.normalizeStyle([_ctx.$uv.addStyle(_ctx.customStyle), $options.badgeStyle])
      },
      vue.toDisplayString(_ctx.isDot ? "" : $options.showValue),
      7
      /* TEXT, CLASS, STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const __easycom_1$4 = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["render", _sfc_render$m], ["__scopeId", "data-v-91e4945b"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-badge/components/uv-badge/uv-badge.vue"]]);
  const props$8 = {
    props: {
      // 是否展示工具条
      show: {
        type: Boolean,
        default: true
      },
      // 是否显示下边框
      showBorder: {
        type: Boolean,
        default: false
      },
      // 取消按钮的文字
      cancelText: {
        type: String,
        default: "取消"
      },
      // 确认按钮的文字
      confirmText: {
        type: String,
        default: "确认"
      },
      // 取消按钮的颜色
      cancelColor: {
        type: String,
        default: "#909193"
      },
      // 确认按钮的颜色
      confirmColor: {
        type: String,
        default: "#3c9cff"
      },
      // 标题文字
      title: {
        type: String,
        default: ""
      },
      ...(_j = (_i = uni.$uv) == null ? void 0 : _i.props) == null ? void 0 : _j.toolbar
    }
  };
  const _sfc_main$m = {
    name: "uv-toolbar",
    emits: ["confirm", "cancel"],
    mixins: [mpMixin, mixin, props$8],
    methods: {
      // 点击取消按钮
      cancel() {
        this.$emit("cancel");
      },
      // 点击确定按钮
      confirm() {
        this.$emit("confirm");
      }
    }
  };
  function _sfc_render$l(_ctx, _cache, $props, $setup, $data, $options) {
    return _ctx.show ? (vue.openBlock(), vue.createElementBlock(
      "view",
      {
        key: 0,
        class: vue.normalizeClass(["uv-toolbar", { "uv-border-bottom": _ctx.showBorder }]),
        onTouchmove: _cache[2] || (_cache[2] = vue.withModifiers((...args) => _ctx.noop && _ctx.noop(...args), ["stop", "prevent"]))
      },
      [
        vue.createElementVNode("view", {
          class: "uv-toolbar__cancel__wrapper",
          "hover-class": "uv-hover-class"
        }, [
          vue.createElementVNode(
            "text",
            {
              class: "uv-toolbar__wrapper__cancel",
              onClick: _cache[0] || (_cache[0] = (...args) => $options.cancel && $options.cancel(...args)),
              style: vue.normalizeStyle({
                color: _ctx.cancelColor
              })
            },
            vue.toDisplayString(_ctx.cancelText),
            5
            /* TEXT, STYLE */
          )
        ]),
        _ctx.title ? (vue.openBlock(), vue.createElementBlock(
          "text",
          {
            key: 0,
            class: "uv-toolbar__title uv-line-1"
          },
          vue.toDisplayString(_ctx.title),
          1
          /* TEXT */
        )) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode("view", {
          class: "uv-toolbar__confirm__wrapper",
          "hover-class": "uv-hover-class"
        }, [
          vue.createElementVNode(
            "text",
            {
              class: "uv-toolbar__wrapper__confirm",
              onClick: _cache[1] || (_cache[1] = (...args) => $options.confirm && $options.confirm(...args)),
              style: vue.normalizeStyle({
                color: _ctx.confirmColor
              })
            },
            vue.toDisplayString(_ctx.confirmText),
            5
            /* TEXT, STYLE */
          )
        ])
      ],
      34
      /* CLASS, NEED_HYDRATION */
    )) : vue.createCommentVNode("v-if", true);
  }
  const __easycom_0$4 = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["render", _sfc_render$l], ["__scopeId", "data-v-298cf9e4"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-toolbar/components/uv-toolbar/uv-toolbar.vue"]]);
  function colorGradient(startColor = "rgb(0, 0, 0)", endColor = "rgb(255, 255, 255)", step = 10) {
    const startRGB = hexToRgb(startColor, false);
    const startR = startRGB[0];
    const startG = startRGB[1];
    const startB = startRGB[2];
    const endRGB = hexToRgb(endColor, false);
    const endR = endRGB[0];
    const endG = endRGB[1];
    const endB = endRGB[2];
    const sR = (endR - startR) / step;
    const sG = (endG - startG) / step;
    const sB = (endB - startB) / step;
    const colorArr = [];
    for (let i = 0; i < step; i++) {
      let hex = rgbToHex(`rgb(${Math.round(sR * i + startR)},${Math.round(sG * i + startG)},${Math.round(sB * i + startB)})`);
      if (i === 0)
        hex = rgbToHex(startColor);
      if (i === step - 1)
        hex = rgbToHex(endColor);
      colorArr.push(hex);
    }
    return colorArr;
  }
  function hexToRgb(sColor, str = true) {
    const reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
    sColor = String(sColor).toLowerCase();
    if (sColor && reg.test(sColor)) {
      if (sColor.length === 4) {
        let sColorNew = "#";
        for (let i = 1; i < 4; i += 1) {
          sColorNew += sColor.slice(i, i + 1).concat(sColor.slice(i, i + 1));
        }
        sColor = sColorNew;
      }
      const sColorChange = [];
      for (let i = 1; i < 7; i += 2) {
        sColorChange.push(parseInt(`0x${sColor.slice(i, i + 2)}`));
      }
      if (!str) {
        return sColorChange;
      }
      return `rgb(${sColorChange[0]},${sColorChange[1]},${sColorChange[2]})`;
    }
    if (/^(rgb|RGB)/.test(sColor)) {
      const arr = sColor.replace(/(?:\(|\)|rgb|RGB)*/g, "").split(",");
      return arr.map((val) => Number(val));
    }
    return sColor;
  }
  function rgbToHex(rgb) {
    const _this = rgb;
    const reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
    if (/^(rgb|RGB)/.test(_this)) {
      const aColor = _this.replace(/(?:\(|\)|rgb|RGB)*/g, "").split(",");
      let strHex = "#";
      for (let i = 0; i < aColor.length; i++) {
        let hex = Number(aColor[i]).toString(16);
        hex = String(hex).length == 1 ? `${0}${hex}` : hex;
        if (hex === "0") {
          hex += hex;
        }
        strHex += hex;
      }
      if (strHex.length !== 7) {
        strHex = _this;
      }
      return strHex;
    }
    if (reg.test(_this)) {
      const aNum = _this.replace(/#/, "").split("");
      if (aNum.length === 6) {
        return _this;
      }
      if (aNum.length === 3) {
        let numHex = "#";
        for (let i = 0; i < aNum.length; i += 1) {
          numHex += aNum[i] + aNum[i];
        }
        return numHex;
      }
    } else {
      return _this;
    }
  }
  const props$7 = {
    props: {
      // 是否显示组件
      show: {
        type: Boolean,
        default: true
      },
      // 颜色
      color: {
        type: String,
        default: "#909193"
      },
      // 提示文字颜色
      textColor: {
        type: String,
        default: "#909193"
      },
      // 文字和图标是否垂直排列
      vertical: {
        type: Boolean,
        default: false
      },
      // 模式选择，circle-圆形，spinner-花朵形，semicircle-半圆形
      mode: {
        type: String,
        default: "spinner"
      },
      // 图标大小，单位默认px
      size: {
        type: [String, Number],
        default: 24
      },
      // 文字大小
      textSize: {
        type: [String, Number],
        default: 15
      },
      // 文字样式
      textStyle: {
        type: Object,
        default() {
          return {};
        }
      },
      // 文字内容
      text: {
        type: [String, Number],
        default: ""
      },
      // 动画模式 https://www.runoob.com/cssref/css3-pr-animation-timing-function.html
      timingFunction: {
        type: String,
        default: "linear"
      },
      // 动画执行周期时间
      duration: {
        type: [String, Number],
        default: 1200
      },
      // mode=circle时的暗边颜色
      inactiveColor: {
        type: String,
        default: ""
      },
      ...(_l = (_k = uni.$uv) == null ? void 0 : _k.props) == null ? void 0 : _l.loadingIcon
    }
  };
  const _sfc_main$l = {
    name: "uv-loading-icon",
    mixins: [mpMixin, mixin, props$7],
    data() {
      return {
        // Array.form可以通过一个伪数组对象创建指定长度的数组
        // https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/from
        array12: Array.from({
          length: 12
        }),
        // 这里需要设置默认值为360，否则在安卓nvue上，会延迟一个duration周期后才执行
        // 在iOS nvue上，则会一开始默认执行两个周期的动画
        aniAngel: 360,
        // 动画旋转角度
        webviewHide: false,
        // 监听webview的状态，如果隐藏了页面，则停止动画，以免性能消耗
        loading: false
        // 是否运行中，针对nvue使用
      };
    },
    computed: {
      // 当为circle类型时，给其另外三边设置一个更轻一些的颜色
      // 之所以需要这么做的原因是，比如父组件传了color为红色，那么需要另外的三个边为浅红色
      // 而不能是固定的某一个其他颜色(因为这个固定的颜色可能浅蓝，导致效果没有那么细腻良好)
      otherBorderColor() {
        const lightColor = colorGradient(this.color, "#ffffff", 100)[80];
        if (this.mode === "circle") {
          return this.inactiveColor ? this.inactiveColor : lightColor;
        } else {
          return "transparent";
        }
      }
    },
    watch: {
      show(n) {
      }
    },
    mounted() {
      this.init();
    },
    methods: {
      init() {
        setTimeout(() => {
          this.show && this.addEventListenerToWebview();
        }, 20);
      },
      // 监听webview的显示与隐藏
      addEventListenerToWebview() {
        const pages2 = getCurrentPages();
        const page2 = pages2[pages2.length - 1];
        const currentWebview = page2.$getAppWebview();
        currentWebview.addEventListener("hide", () => {
          this.webviewHide = true;
        });
        currentWebview.addEventListener("show", () => {
          this.webviewHide = false;
        });
      }
    }
  };
  function _sfc_render$k(_ctx, _cache, $props, $setup, $data, $options) {
    return _ctx.show ? (vue.openBlock(), vue.createElementBlock(
      "view",
      {
        key: 0,
        class: vue.normalizeClass(["uv-loading-icon", [_ctx.vertical && "uv-loading-icon--vertical"]]),
        style: vue.normalizeStyle([_ctx.$uv.addStyle(_ctx.customStyle)])
      },
      [
        !$data.webviewHide ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: vue.normalizeClass(["uv-loading-icon__spinner", [`uv-loading-icon__spinner--${_ctx.mode}`]]),
            ref: "ani",
            style: vue.normalizeStyle({
              color: _ctx.color,
              width: _ctx.$uv.addUnit(_ctx.size),
              height: _ctx.$uv.addUnit(_ctx.size),
              borderTopColor: _ctx.color,
              borderBottomColor: $options.otherBorderColor,
              borderLeftColor: $options.otherBorderColor,
              borderRightColor: $options.otherBorderColor,
              "animation-duration": `${_ctx.duration}ms`,
              "animation-timing-function": _ctx.mode === "semicircle" || _ctx.mode === "circle" ? _ctx.timingFunction : ""
            })
          },
          [
            _ctx.mode === "spinner" ? (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              { key: 0 },
              vue.renderList($data.array12, (item, index2) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: index2,
                  class: "uv-loading-icon__dot"
                });
              }),
              128
              /* KEYED_FRAGMENT */
            )) : vue.createCommentVNode("v-if", true)
          ],
          6
          /* CLASS, STYLE */
        )) : vue.createCommentVNode("v-if", true),
        _ctx.text ? (vue.openBlock(), vue.createElementBlock(
          "text",
          {
            key: 1,
            class: "uv-loading-icon__text",
            style: vue.normalizeStyle([{
              fontSize: _ctx.$uv.addUnit(_ctx.textSize),
              color: _ctx.textColor
            }, _ctx.$uv.addStyle(_ctx.textStyle)])
          },
          vue.toDisplayString(_ctx.text),
          5
          /* TEXT, STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      6
      /* CLASS, STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const __easycom_1$3 = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["render", _sfc_render$k], ["__scopeId", "data-v-29b619ea"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-loading-icon/components/uv-loading-icon/uv-loading-icon.vue"]]);
  class MPAnimation {
    constructor(options, _this) {
      this.options = options;
      this.animation = uni.createAnimation({
        ...options
      });
      this.currentStepAnimates = {};
      this.next = 0;
      this.$ = _this;
    }
    _nvuePushAnimates(type, args) {
      let aniObj = this.currentStepAnimates[this.next];
      let styles = {};
      if (!aniObj) {
        styles = {
          styles: {},
          config: {}
        };
      } else {
        styles = aniObj;
      }
      if (animateTypes1.includes(type)) {
        if (!styles.styles.transform) {
          styles.styles.transform = "";
        }
        let unit = "";
        if (type === "rotate") {
          unit = "deg";
        }
        styles.styles.transform += `${type}(${args + unit}) `;
      } else {
        styles.styles[type] = `${args}`;
      }
      this.currentStepAnimates[this.next] = styles;
    }
    _animateRun(styles = {}, config = {}) {
      let ref = this.$.$refs["ani"].ref;
      if (!ref)
        return;
      return new Promise((resolve, reject) => {
        nvueAnimation.transition(ref, {
          styles,
          ...config
        }, (res) => {
          resolve();
        });
      });
    }
    _nvueNextAnimate(animates, step = 0, fn2) {
      let obj = animates[step];
      if (obj) {
        let {
          styles,
          config
        } = obj;
        this._animateRun(styles, config).then(() => {
          step += 1;
          this._nvueNextAnimate(animates, step, fn2);
        });
      } else {
        this.currentStepAnimates = {};
        typeof fn2 === "function" && fn2();
        this.isEnd = true;
      }
    }
    step(config = {}) {
      this.animation.step(config);
      return this;
    }
    run(fn2) {
      this.$.animationData = this.animation.export();
      this.$.timer = setTimeout(() => {
        typeof fn2 === "function" && fn2();
      }, this.$.durationTime);
    }
  }
  const animateTypes1 = [
    "matrix",
    "matrix3d",
    "rotate",
    "rotate3d",
    "rotateX",
    "rotateY",
    "rotateZ",
    "scale",
    "scale3d",
    "scaleX",
    "scaleY",
    "scaleZ",
    "skew",
    "skewX",
    "skewY",
    "translate",
    "translate3d",
    "translateX",
    "translateY",
    "translateZ"
  ];
  const animateTypes2 = ["opacity", "backgroundColor"];
  const animateTypes3 = ["width", "height", "left", "right", "top", "bottom"];
  animateTypes1.concat(animateTypes2, animateTypes3).forEach((type) => {
    MPAnimation.prototype[type] = function(...args) {
      this.animation[type](...args);
      return this;
    };
  });
  function createAnimation(option, _this) {
    if (!_this)
      return;
    clearTimeout(_this.timer);
    return new MPAnimation(option, _this);
  }
  const _sfc_main$k = {
    name: "uv-transition",
    mixins: [mpMixin, mixin],
    emits: ["click", "change"],
    props: {
      // 是否展示组件
      show: {
        type: Boolean,
        default: false
      },
      // 使用的动画模式
      mode: {
        type: [Array, String, null],
        default() {
          return "fade";
        }
      },
      // 动画的执行时间，单位ms
      duration: {
        type: [String, Number],
        default: 300
      },
      // 使用的动画过渡函数
      timingFunction: {
        type: String,
        default: "ease-out"
      },
      customClass: {
        type: String,
        default: ""
      },
      // nvue模式下 是否直接显示，在uv-list等cell下面使用就需要设置
      cellChild: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        isShow: false,
        transform: "",
        opacity: 1,
        animationData: {},
        durationTime: 300,
        config: {}
      };
    },
    watch: {
      show: {
        handler(newVal) {
          if (newVal) {
            this.open();
          } else {
            if (this.isShow) {
              this.close();
            }
          }
        },
        immediate: true
      }
    },
    computed: {
      // 初始化动画条件
      transformStyles() {
        const style = {
          transform: this.transform,
          opacity: this.opacity,
          ...this.$uv.addStyle(this.customStyle),
          "transition-duration": `${this.duration / 1e3}s`
        };
        return this.$uv.addStyle(style, "string");
      }
    },
    created() {
      this.config = {
        duration: this.duration,
        timingFunction: this.timingFunction,
        transformOrigin: "50% 50%",
        delay: 0
      };
      this.durationTime = this.duration;
    },
    methods: {
      /**
       *  ref 触发 初始化动画
       */
      init(obj = {}) {
        if (obj.duration) {
          this.durationTime = obj.duration;
        }
        this.animation = createAnimation(Object.assign(this.config, obj), this);
      },
      /**
       * 点击组件触发回调
       */
      onClick() {
        this.$emit("click", {
          detail: this.isShow
        });
      },
      /**
       * ref 触发 动画分组
       * @param {Object} obj
       */
      step(obj, config = {}) {
        if (!this.animation)
          return;
        for (let i in obj) {
          try {
            if (typeof obj[i] === "object") {
              this.animation[i](...obj[i]);
            } else {
              this.animation[i](obj[i]);
            }
          } catch (e) {
            formatAppLog("error", "at uni_modules/uv-transition/components/uv-transition/uv-transition.vue:166", `方法 ${i} 不存在`);
          }
        }
        this.animation.step(config);
        return this;
      },
      /**
       *  ref 触发 执行动画
       */
      run(fn2) {
        if (!this.animation)
          return;
        this.animation.run(fn2);
      },
      // 开始过度动画
      open() {
        clearTimeout(this.timer);
        this.transform = "";
        this.isShow = true;
        let { opacity, transform } = this.styleInit(false);
        if (typeof opacity !== "undefined") {
          this.opacity = opacity;
        }
        this.transform = transform;
        this.$nextTick(() => {
          this.timer = setTimeout(() => {
            this.animation = createAnimation(this.config, this);
            this.tranfromInit(false).step();
            this.animation.run();
            this.$emit("change", {
              detail: this.isShow
            });
          }, 20);
        });
      },
      // 关闭过渡动画
      close(type) {
        if (!this.animation)
          return;
        this.tranfromInit(true).step().run(() => {
          this.isShow = false;
          this.animationData = null;
          this.animation = null;
          let { opacity, transform } = this.styleInit(false);
          this.opacity = opacity || 1;
          this.transform = transform;
          this.$emit("change", {
            detail: this.isShow
          });
        });
      },
      // 处理动画开始前的默认样式
      styleInit(type) {
        let styles = {
          transform: ""
        };
        let buildStyle = (type2, mode) => {
          if (mode === "fade") {
            styles.opacity = this.animationType(type2)[mode];
          } else {
            styles.transform += this.animationType(type2)[mode] + " ";
          }
        };
        if (typeof this.mode === "string") {
          buildStyle(type, this.mode);
        } else {
          this.mode.forEach((mode) => {
            buildStyle(type, mode);
          });
        }
        return styles;
      },
      // 处理内置组合动画
      tranfromInit(type) {
        let buildTranfrom = (type2, mode) => {
          let aniNum = null;
          if (mode === "fade") {
            aniNum = type2 ? 0 : 1;
          } else {
            aniNum = type2 ? "-100%" : "0";
            if (mode === "zoom-in") {
              aniNum = type2 ? 0.8 : 1;
            }
            if (mode === "zoom-out") {
              aniNum = type2 ? 1.2 : 1;
            }
            if (mode === "slide-right") {
              aniNum = type2 ? "100%" : "0";
            }
            if (mode === "slide-bottom") {
              aniNum = type2 ? "100%" : "0";
            }
          }
          this.animation[this.animationMode()[mode]](aniNum);
        };
        if (typeof this.mode === "string") {
          buildTranfrom(type, this.mode);
        } else {
          this.mode.forEach((mode) => {
            buildTranfrom(type, mode);
          });
        }
        return this.animation;
      },
      animationType(type) {
        return {
          fade: type ? 1 : 0,
          "slide-top": `translateY(${type ? "0" : "-100%"})`,
          "slide-right": `translateX(${type ? "0" : "100%"})`,
          "slide-bottom": `translateY(${type ? "0" : "100%"})`,
          "slide-left": `translateX(${type ? "0" : "-100%"})`,
          "zoom-in": `scaleX(${type ? 1 : 0.8}) scaleY(${type ? 1 : 0.8})`,
          "zoom-out": `scaleX(${type ? 1 : 1.2}) scaleY(${type ? 1 : 1.2})`
        };
      },
      // 内置动画类型与实际动画对应字典
      animationMode() {
        return {
          fade: "opacity",
          "slide-top": "translateY",
          "slide-right": "translateX",
          "slide-bottom": "translateY",
          "slide-left": "translateX",
          "zoom-in": "scale",
          "zoom-out": "scale"
        };
      },
      // 驼峰转中横线
      toLine(name) {
        return name.replace(/([A-Z])/g, "-$1").toLowerCase();
      }
    }
  };
  function _sfc_render$j(_ctx, _cache, $props, $setup, $data, $options) {
    return $data.isShow ? (vue.openBlock(), vue.createElementBlock("view", {
      key: 0,
      ref: "ani",
      animation: $data.animationData,
      class: vue.normalizeClass($props.customClass),
      style: vue.normalizeStyle($options.transformStyles),
      onClick: _cache[0] || (_cache[0] = (...args) => $options.onClick && $options.onClick(...args))
    }, [
      vue.renderSlot(_ctx.$slots, "default")
    ], 14, ["animation"])) : vue.createCommentVNode("v-if", true);
  }
  const __easycom_4 = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["render", _sfc_render$j], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-transition/components/uv-transition/uv-transition.vue"]]);
  const props$6 = {
    props: {
      // 是否显示遮罩
      show: {
        type: Boolean,
        default: false
      },
      // 层级z-index
      zIndex: {
        type: [String, Number],
        default: 10070
      },
      // 遮罩的过渡时间，单位为ms
      duration: {
        type: [String, Number],
        default: 300
      },
      // 不透明度值，当做rgba的第四个参数
      opacity: {
        type: [String, Number],
        default: 0.5
      },
      ...(_n = (_m = uni.$uv) == null ? void 0 : _m.props) == null ? void 0 : _n.overlay
    }
  };
  const _sfc_main$j = {
    name: "uv-overlay",
    emits: ["click"],
    mixins: [mpMixin, mixin, props$6],
    watch: {
      show(newVal) {
      }
    },
    computed: {
      overlayStyle() {
        const style = {
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: this.zIndex,
          bottom: 0,
          "background-color": `rgba(0, 0, 0, ${this.opacity})`
        };
        return this.$uv.deepMerge(style, this.$uv.addStyle(this.customStyle));
      }
    },
    methods: {
      clickHandler() {
        this.$emit("click");
      },
      clear() {
      }
    }
  };
  function _sfc_render$i(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_transition = resolveEasycom(vue.resolveDynamicComponent("uv-transition"), __easycom_4);
    return vue.openBlock(), vue.createBlock(_component_uv_transition, {
      show: _ctx.show,
      mode: "fade",
      "custom-class": "uv-overlay",
      duration: _ctx.duration,
      "custom-style": $options.overlayStyle,
      onClick: $options.clickHandler,
      onTouchmove: vue.withModifiers($options.clear, ["stop", "prevent"])
    }, {
      default: vue.withCtx(() => [
        vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
      ]),
      _: 3
      /* FORWARDED */
    }, 8, ["show", "duration", "custom-style", "onClick", "onTouchmove"]);
  }
  const __easycom_0$3 = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["render", _sfc_render$i], ["__scopeId", "data-v-7303e1aa"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-overlay/components/uv-overlay/uv-overlay.vue"]]);
  const props$5 = {
    props: {
      bgColor: {
        type: String,
        default: "transparent"
      }
    }
  };
  const _sfc_main$i = {
    name: "uv-status-bar",
    mixins: [mpMixin, mixin, props$5],
    data() {
      return {};
    },
    computed: {
      style() {
        const style = {};
        style.height = this.$uv.addUnit(this.$uv.sys().statusBarHeight, "px");
        if (this.bgColor) {
          if (this.bgColor.indexOf("gradient") > -1) {
            style.backgroundImage = this.bgColor;
          } else {
            style.background = this.bgColor;
          }
        }
        return this.$uv.deepMerge(style, this.$uv.addStyle(this.customStyle));
      }
    }
  };
  function _sfc_render$h(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        style: vue.normalizeStyle([$options.style]),
        class: "uv-status-bar"
      },
      [
        vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
      ],
      4
      /* STYLE */
    );
  }
  const __easycom_1$2 = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$h], ["__scopeId", "data-v-f5bd6f5a"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-status-bar/components/uv-status-bar/uv-status-bar.vue"]]);
  const _sfc_main$h = {
    name: "uv-safe-bottom",
    mixins: [mpMixin, mixin],
    data() {
      return {
        safeAreaBottomHeight: 0,
        isNvue: false
      };
    },
    computed: {
      style() {
        const style = {};
        return this.$uv.deepMerge(style, this.$uv.addStyle(this.customStyle));
      }
    },
    mounted() {
    }
  };
  function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["uv-safe-bottom", [!$data.isNvue && "uv-safe-area-inset-bottom"]]),
        style: vue.normalizeStyle([$options.style])
      },
      null,
      6
      /* CLASS, STYLE */
    );
  }
  const __easycom_2$3 = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g], ["__scopeId", "data-v-560f16b2"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-safe-bottom/components/uv-safe-bottom/uv-safe-bottom.vue"]]);
  const _sfc_main$g = {
    name: "uv-popup",
    components: {},
    mixins: [mpMixin, mixin],
    emits: ["change", "maskClick"],
    props: {
      // 弹出层类型，可选值，top: 顶部弹出层；bottom：底部弹出层；center：全屏弹出层
      // message: 消息提示 ; dialog : 对话框
      mode: {
        type: String,
        default: "center"
      },
      // 动画时长，单位ms
      duration: {
        type: [String, Number],
        default: 300
      },
      // 层级
      zIndex: {
        type: [String, Number],
        default: 10075
      },
      bgColor: {
        type: String,
        default: "#ffffff"
      },
      safeArea: {
        type: Boolean,
        default: true
      },
      // 是否显示遮罩
      overlay: {
        type: Boolean,
        default: true
      },
      // 点击遮罩是否关闭弹窗
      closeOnClickOverlay: {
        type: Boolean,
        default: true
      },
      // 遮罩的透明度，0-1之间
      overlayOpacity: {
        type: [Number, String],
        default: 0.4
      },
      // 自定义遮罩的样式
      overlayStyle: {
        type: [Object, String],
        default: ""
      },
      // 是否为iPhoneX留出底部安全距离
      safeAreaInsetBottom: {
        type: Boolean,
        default: true
      },
      // 是否留出顶部安全距离（状态栏高度）
      safeAreaInsetTop: {
        type: Boolean,
        default: false
      },
      // 是否显示关闭图标
      closeable: {
        type: Boolean,
        default: false
      },
      // 自定义关闭图标位置，top-left为左上角，top-right为右上角，bottom-left为左下角，bottom-right为右下角
      closeIconPos: {
        type: String,
        default: "top-right"
      },
      // mode=center，也即中部弹出时，是否使用缩放模式
      zoom: {
        type: Boolean,
        default: true
      },
      round: {
        type: [Number, String],
        default: 0
      },
      ...(_p = (_o = uni.$uv) == null ? void 0 : _o.props) == null ? void 0 : _p.popup
    },
    watch: {
      /**
       * 监听type类型
       */
      type: {
        handler: function(type) {
          if (!this.config[type])
            return;
          this[this.config[type]](true);
        },
        immediate: true
      },
      isDesktop: {
        handler: function(newVal) {
          if (!this.config[newVal])
            return;
          this[this.config[this.mode]](true);
        },
        immediate: true
      },
      // H5 下禁止底部滚动
      showPopup(show) {
      }
    },
    data() {
      return {
        ani: [],
        showPopup: false,
        showTrans: false,
        popupWidth: 0,
        popupHeight: 0,
        config: {
          top: "top",
          bottom: "bottom",
          center: "center",
          left: "left",
          right: "right",
          message: "top",
          dialog: "center",
          share: "bottom"
        },
        transitionStyle: {
          position: "fixed",
          left: 0,
          right: 0
        },
        maskShow: true,
        mkclick: true,
        popupClass: this.isDesktop ? "fixforpc-top" : "top",
        direction: ""
      };
    },
    computed: {
      isDesktop() {
        return this.popupWidth >= 500 && this.popupHeight >= 500;
      },
      bg() {
        if (this.bgColor === "" || this.bgColor === "none" || this.$uv.getPx(this.round) > 0) {
          return "transparent";
        }
        return this.bgColor;
      },
      contentStyle() {
        const style = {};
        if (this.bgColor) {
          style.backgroundColor = this.bg;
        }
        if (this.round) {
          const value = this.$uv.addUnit(this.round);
          const mode = this.direction ? this.direction : this.mode;
          style.backgroundColor = this.bgColor;
          if (mode === "top") {
            style.borderBottomLeftRadius = value;
            style.borderBottomRightRadius = value;
          } else if (mode === "bottom") {
            style.borderTopLeftRadius = value;
            style.borderTopRightRadius = value;
          } else if (mode === "center") {
            style.borderRadius = value;
          }
        }
        return this.$uv.deepMerge(style, this.$uv.addStyle(this.customStyle));
      }
    },
    // TODO vue3
    unmounted() {
      this.setH5Visible();
    },
    created() {
      this.messageChild = null;
      this.clearPropagation = false;
    },
    methods: {
      setH5Visible() {
      },
      /**
       * 公用方法，不显示遮罩层
       */
      closeMask() {
        this.maskShow = false;
      },
      // TODO nvue 取消冒泡
      clear(e) {
        e.stopPropagation();
        this.clearPropagation = true;
      },
      open(direction) {
        if (this.showPopup) {
          return;
        }
        let innerType = ["top", "center", "bottom", "left", "right", "message", "dialog", "share"];
        if (!(direction && innerType.indexOf(direction) !== -1)) {
          direction = this.mode;
        } else {
          this.direction = direction;
        }
        if (!this.config[direction]) {
          return this.$uv.error(`缺少类型：${direction}`);
        }
        this[this.config[direction]]();
        this.$emit("change", {
          show: true,
          type: direction
        });
      },
      close(type) {
        this.showTrans = false;
        this.$emit("change", {
          show: false,
          type: this.mode
        });
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
          this.showPopup = false;
        }, 300);
      },
      // TODO 处理冒泡事件，头条的冒泡事件有问题 ，先这样兼容
      touchstart() {
        this.clearPropagation = false;
      },
      onTap() {
        if (this.clearPropagation) {
          this.clearPropagation = false;
          return;
        }
        this.$emit("maskClick");
        if (!this.closeOnClickOverlay)
          return;
        this.close();
      },
      /**
       * 顶部弹出样式处理
       */
      top(type) {
        this.popupClass = this.isDesktop ? "fixforpc-top" : "top";
        this.ani = ["slide-top"];
        this.transitionStyle = {
          position: "fixed",
          zIndex: this.zIndex,
          left: 0,
          right: 0,
          backgroundColor: this.bg
        };
        if (type)
          return;
        this.showPopup = true;
        this.showTrans = true;
        this.$nextTick(() => {
          if (this.messageChild && this.mode === "message") {
            this.messageChild.timerClose();
          }
        });
      },
      /**
       * 底部弹出样式处理
       */
      bottom(type) {
        this.popupClass = "bottom";
        this.ani = ["slide-bottom"];
        this.transitionStyle = {
          position: "fixed",
          zIndex: this.zIndex,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: this.bg
        };
        if (type)
          return;
        this.showPopup = true;
        this.showTrans = true;
      },
      /**
       * 中间弹出样式处理
       */
      center(type) {
        this.popupClass = "center";
        this.ani = this.zoom ? ["zoom-in", "fade"] : ["fade"];
        this.transitionStyle = {
          position: "fixed",
          zIndex: this.zIndex,
          display: "flex",
          flexDirection: "column",
          bottom: 0,
          left: 0,
          right: 0,
          top: 0,
          justifyContent: "center",
          alignItems: "center"
        };
        if (type)
          return;
        this.showPopup = true;
        this.showTrans = true;
      },
      left(type) {
        this.popupClass = "left";
        this.ani = ["slide-left"];
        this.transitionStyle = {
          position: "fixed",
          zIndex: this.zIndex,
          left: 0,
          bottom: 0,
          top: 0,
          backgroundColor: this.bg,
          display: "flex",
          flexDirection: "column"
        };
        if (type)
          return;
        this.showPopup = true;
        this.showTrans = true;
      },
      right(type) {
        this.popupClass = "right";
        this.ani = ["slide-right"];
        this.transitionStyle = {
          position: "fixed",
          zIndex: this.zIndex,
          bottom: 0,
          right: 0,
          top: 0,
          backgroundColor: this.bg,
          display: "flex",
          flexDirection: "column"
        };
        if (type)
          return;
        this.showPopup = true;
        this.showTrans = true;
      }
    }
  };
  function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_overlay = resolveEasycom(vue.resolveDynamicComponent("uv-overlay"), __easycom_0$3);
    const _component_uv_status_bar = resolveEasycom(vue.resolveDynamicComponent("uv-status-bar"), __easycom_1$2);
    const _component_uv_safe_bottom = resolveEasycom(vue.resolveDynamicComponent("uv-safe-bottom"), __easycom_2$3);
    const _component_uv_icon = resolveEasycom(vue.resolveDynamicComponent("uv-icon"), __easycom_0$5);
    const _component_uv_transition = resolveEasycom(vue.resolveDynamicComponent("uv-transition"), __easycom_4);
    return $data.showPopup ? (vue.openBlock(), vue.createElementBlock(
      "view",
      {
        key: 0,
        class: vue.normalizeClass(["uv-popup", [$data.popupClass, $options.isDesktop ? "fixforpc-z-index" : ""]]),
        style: vue.normalizeStyle([{ zIndex: $props.zIndex }])
      },
      [
        vue.createElementVNode(
          "view",
          {
            onTouchstart: _cache[2] || (_cache[2] = (...args) => $options.touchstart && $options.touchstart(...args))
          },
          [
            vue.createCommentVNode(" 遮罩层 "),
            $data.maskShow && $props.overlay ? (vue.openBlock(), vue.createBlock(_component_uv_overlay, {
              key: "1",
              show: $data.showTrans,
              duration: $props.duration,
              "custom-style": $props.overlayStyle,
              opacity: $props.overlayOpacity,
              zIndex: $props.zIndex,
              onClick: $options.onTap
            }, null, 8, ["show", "duration", "custom-style", "opacity", "zIndex", "onClick"])) : vue.createCommentVNode("v-if", true),
            vue.createVNode(_component_uv_transition, {
              key: "2",
              mode: $data.ani,
              name: "content",
              "custom-style": $data.transitionStyle,
              duration: $props.duration,
              show: $data.showTrans,
              onClick: $options.onTap
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode(
                  "view",
                  {
                    class: vue.normalizeClass(["uv-popup__content", [$data.popupClass]]),
                    style: vue.normalizeStyle([$options.contentStyle]),
                    onClick: _cache[1] || (_cache[1] = (...args) => $options.clear && $options.clear(...args))
                  },
                  [
                    $props.safeAreaInsetTop ? (vue.openBlock(), vue.createBlock(_component_uv_status_bar, { key: 0 })) : vue.createCommentVNode("v-if", true),
                    vue.renderSlot(_ctx.$slots, "default", {}, void 0, true),
                    $props.safeAreaInsetBottom ? (vue.openBlock(), vue.createBlock(_component_uv_safe_bottom, { key: 1 })) : vue.createCommentVNode("v-if", true),
                    $props.closeable ? (vue.openBlock(), vue.createElementBlock(
                      "view",
                      {
                        key: 2,
                        onClick: _cache[0] || (_cache[0] = vue.withModifiers((...args) => $options.close && $options.close(...args), ["stop"])),
                        class: vue.normalizeClass(["uv-popup__content__close", ["uv-popup__content__close--" + $props.closeIconPos]]),
                        "hover-class": "uv-popup__content__close--hover",
                        "hover-stay-time": "150"
                      },
                      [
                        vue.createVNode(_component_uv_icon, {
                          name: "close",
                          color: "#909399",
                          size: "18",
                          bold: ""
                        })
                      ],
                      2
                      /* CLASS */
                    )) : vue.createCommentVNode("v-if", true)
                  ],
                  6
                  /* CLASS, STYLE */
                )
              ]),
              _: 3
              /* FORWARDED */
            }, 8, ["mode", "custom-style", "duration", "show", "onClick"])
          ],
          32
          /* NEED_HYDRATION */
        )
      ],
      6
      /* CLASS, STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const __easycom_2$2 = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f], ["__scopeId", "data-v-01a3ad6e"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-popup/components/uv-popup/uv-popup.vue"]]);
  const props$4 = {
    props: {
      // 是否展示顶部的操作栏
      showToolbar: {
        type: Boolean,
        default: true
      },
      // 顶部标题
      title: {
        type: String,
        default: ""
      },
      // 弹窗圆角
      round: {
        type: [String, Number],
        default: 0
      },
      // 对象数组，设置每一列的数据
      columns: {
        type: Array,
        default: () => []
      },
      // 是否显示加载中状态
      loading: {
        type: Boolean,
        default: false
      },
      // 各列中，单个选项的高度
      itemHeight: {
        type: [String, Number],
        default: 44
      },
      // 取消按钮的文字
      cancelText: {
        type: String,
        default: "取消"
      },
      // 确认按钮的文字
      confirmText: {
        type: String,
        default: "确定"
      },
      // 取消按钮的颜色
      cancelColor: {
        type: String,
        default: "#909193"
      },
      // 确认按钮的颜色
      confirmColor: {
        type: String,
        default: "#3c9cff"
      },
      // 文字颜色
      color: {
        type: String,
        default: ""
      },
      // 选中文字的颜色
      activeColor: {
        type: String,
        default: ""
      },
      // 每列中可见选项的数量
      visibleItemCount: {
        type: [String, Number],
        default: 5
      },
      // 选项对象中，需要展示的属性键名
      keyName: {
        type: String,
        default: "text"
      },
      // 是否允许点击遮罩关闭选择器
      closeOnClickOverlay: {
        type: Boolean,
        default: true
      },
      // 是否允许点击确认关闭选择器
      closeOnClickConfirm: {
        type: Boolean,
        default: true
      },
      // 各列的默认索引
      defaultIndex: {
        type: Array,
        default: () => []
      },
      // 是否在手指松开时立即触发 change 事件。若不开启则会在滚动动画结束后触发 change 事件，只在微信2.21.1及以上有效
      immediateChange: {
        type: Boolean,
        default: true
      },
      ...(_r = (_q = uni.$uv) == null ? void 0 : _q.props) == null ? void 0 : _r.picker
    }
  };
  const _sfc_main$f = {
    name: "uv-picker",
    emits: ["confirm", "cancel", "close", "change"],
    mixins: [mpMixin, mixin, props$4],
    computed: {
      // 为了解决支付宝不生效
      textStyle() {
        return (index2, index1) => {
          const style = {};
          style.display = "block";
          if (this.color) {
            style.color = this.color;
          }
          if (this.activeColor && index1 === this.innerIndex[index2]) {
            style.color = this.activeColor;
          }
          return style;
        };
      }
    },
    data() {
      return {
        // 上一次选择的列索引
        lastIndex: [],
        // 索引值 ，对应picker-view的value
        innerIndex: [],
        // 各列的值
        innerColumns: [],
        // 上一次的变化列索引
        columnIndex: 0
      };
    },
    watch: {
      // 监听默认索引的变化，重新设置对应的值
      defaultIndex: {
        immediate: true,
        handler(n) {
          this.setIndexs(n, true);
        }
      },
      // 监听columns参数的变化
      columns: {
        deep: true,
        immediate: true,
        handler(n) {
          this.setColumns(n);
        }
      }
    },
    methods: {
      open() {
        this.$refs.pickerPopup.open();
      },
      close() {
        this.$refs.pickerPopup.close();
      },
      popupChange(e) {
        if (!e.show)
          this.$emit("close");
      },
      // 获取item需要显示的文字，判别为对象还是文本
      getItemText(item) {
        if (this.$uv.test.object(item)) {
          return item[this.keyName];
        } else {
          return item;
        }
      },
      // 点击工具栏的取消按钮
      cancel() {
        this.$emit("cancel");
        this.close();
      },
      // 点击工具栏的确定按钮
      confirm() {
        this.$emit("confirm", this.$uv.deepClone({
          indexs: this.innerIndex,
          value: this.innerColumns.map((item, index2) => item[this.innerIndex[index2]]),
          values: this.innerColumns
        }));
        if (this.closeOnClickConfirm) {
          this.close();
        }
      },
      // 选择器某一列的数据发生变化时触发
      changeHandler(e) {
        const {
          value
        } = e.detail;
        let index2 = 0, columnIndex = 0;
        for (let i = 0; i < value.length; i++) {
          let item = value[i];
          if (item !== (this.lastIndex[i] || 0)) {
            columnIndex = i;
            index2 = item;
            break;
          }
        }
        this.columnIndex = columnIndex;
        const values = this.innerColumns;
        this.setLastIndex(value);
        this.setIndexs(value);
        this.$emit("change", {
          value: this.innerColumns.map((item, index3) => item[value[index3]]),
          index: index2,
          indexs: value,
          // values为当前变化列的数组内容
          values,
          columnIndex
        });
      },
      // 设置index索引，此方法可被外部调用设置
      setIndexs(index2, setLastIndex) {
        this.innerIndex = this.$uv.deepClone(index2);
        if (setLastIndex) {
          this.setLastIndex(index2);
        }
      },
      // 记录上一次的各列索引位置
      setLastIndex(index2) {
        this.lastIndex = this.$uv.deepClone(index2);
      },
      // 设置对应列选项的所有值
      setColumnValues(columnIndex, values) {
        this.innerColumns.splice(columnIndex, 1, values);
        let tmpIndex = this.$uv.deepClone(this.innerIndex);
        for (let i = 0; i < this.innerColumns.length; i++) {
          if (i > this.columnIndex) {
            tmpIndex[i] = 0;
          }
        }
        this.setIndexs(tmpIndex);
      },
      // 获取对应列的所有选项
      getColumnValues(columnIndex) {
        (async () => {
          await this.$uv.sleep();
        })();
        return this.innerColumns[columnIndex];
      },
      // 设置整体各列的columns的值
      setColumns(columns) {
        this.innerColumns = this.$uv.deepClone(columns);
        if (this.innerIndex.length === 0) {
          this.innerIndex = new Array(columns.length).fill(0);
        }
      },
      // 获取各列选中值对应的索引
      getIndexs() {
        return this.innerIndex;
      },
      // 获取各列选中的值
      getValues() {
        (async () => {
          await this.$uv.sleep();
        })();
        return this.innerColumns.map((item, index2) => item[this.innerIndex[index2]]);
      }
    }
  };
  function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_toolbar = resolveEasycom(vue.resolveDynamicComponent("uv-toolbar"), __easycom_0$4);
    const _component_uv_loading_icon = resolveEasycom(vue.resolveDynamicComponent("uv-loading-icon"), __easycom_1$3);
    const _component_uv_popup = resolveEasycom(vue.resolveDynamicComponent("uv-popup"), __easycom_2$2);
    return vue.openBlock(), vue.createBlock(_component_uv_popup, {
      ref: "pickerPopup",
      mode: "bottom",
      round: _ctx.round,
      "close-on-click-overlay": _ctx.closeOnClickOverlay,
      onChange: $options.popupChange
    }, {
      default: vue.withCtx(() => [
        vue.createElementVNode("view", { class: "uv-picker" }, [
          _ctx.showToolbar ? (vue.openBlock(), vue.createBlock(_component_uv_toolbar, {
            key: 0,
            cancelColor: _ctx.cancelColor,
            confirmColor: _ctx.confirmColor,
            cancelText: _ctx.cancelText,
            confirmText: _ctx.confirmText,
            title: _ctx.title,
            onCancel: $options.cancel,
            onConfirm: $options.confirm
          }, null, 8, ["cancelColor", "confirmColor", "cancelText", "confirmText", "title", "onCancel", "onConfirm"])) : vue.createCommentVNode("v-if", true),
          vue.createElementVNode("picker-view", {
            class: "uv-picker__view",
            indicatorStyle: `height: ${_ctx.$uv.addUnit(_ctx.itemHeight)}`,
            value: $data.innerIndex,
            immediateChange: _ctx.immediateChange,
            style: vue.normalizeStyle({
              height: `${_ctx.$uv.addUnit(_ctx.visibleItemCount * _ctx.itemHeight)}`
            }),
            onChange: _cache[0] || (_cache[0] = (...args) => $options.changeHandler && $options.changeHandler(...args))
          }, [
            vue.createCommentVNode(" @pickend在这里为了解决抖音等滚到底不触发change兼容性问题 "),
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.innerColumns, (item, index2) => {
                return vue.openBlock(), vue.createElementBlock("picker-view-column", {
                  key: index2,
                  class: "uv-picker__view__column"
                }, [
                  _ctx.$uv.test.array(item) ? (vue.openBlock(true), vue.createElementBlock(
                    vue.Fragment,
                    { key: 0 },
                    vue.renderList(item, (item1, index1) => {
                      return vue.openBlock(), vue.createElementBlock(
                        "text",
                        {
                          class: "uv-picker__view__column__item uv-line-1",
                          key: index1,
                          style: vue.normalizeStyle([{
                            height: _ctx.$uv.addUnit(_ctx.itemHeight),
                            lineHeight: _ctx.$uv.addUnit(_ctx.itemHeight),
                            fontWeight: index1 === $data.innerIndex[index2] ? "bold" : "normal"
                          }, $options.textStyle(index2, index1)])
                        },
                        vue.toDisplayString($options.getItemText(item1)),
                        5
                        /* TEXT, STYLE */
                      );
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )) : vue.createCommentVNode("v-if", true)
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ], 44, ["indicatorStyle", "value", "immediateChange"]),
          _ctx.loading ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "uv-picker--loading"
          }, [
            vue.createVNode(_component_uv_loading_icon, { mode: "circle" })
          ])) : vue.createCommentVNode("v-if", true)
        ])
      ]),
      _: 1
      /* STABLE */
    }, 8, ["round", "close-on-click-overlay", "onChange"]);
  }
  const __easycom_0$2 = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e], ["__scopeId", "data-v-f74a1703"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-picker/components/uv-picker/uv-picker.vue"]]);
  const props$3 = {
    props: {
      value: {
        type: [String, Number],
        default: ""
      },
      modelValue: {
        type: [String, Number],
        default: ""
      },
      // 是否打开组件
      show: {
        type: Boolean,
        default: false
      },
      // 是否展示顶部的操作栏
      showToolbar: {
        type: Boolean,
        default: true
      },
      // 顶部标题
      title: {
        type: String,
        default: ""
      },
      // 展示格式，mode=date为日期选择，mode=time为时间选择，mode=year-month为年月选择，mode=datetime为日期时间选择
      mode: {
        type: String,
        default: "datetime"
      },
      // 可选的最大时间
      maxDate: {
        type: Number,
        // 最大默认值为后10年
        default: new Date((/* @__PURE__ */ new Date()).getFullYear() + 10, 0, 1).getTime()
      },
      // 可选的最小时间
      minDate: {
        type: Number,
        // 最小默认值为前10年
        default: new Date((/* @__PURE__ */ new Date()).getFullYear() - 10, 0, 1).getTime()
      },
      // 可选的最小小时，仅mode=time有效
      minHour: {
        type: Number,
        default: 0
      },
      // 可选的最大小时，仅mode=time有效
      maxHour: {
        type: Number,
        default: 23
      },
      // 可选的最小分钟，仅mode=time有效
      minMinute: {
        type: Number,
        default: 0
      },
      // 可选的最大分钟，仅mode=time有效
      maxMinute: {
        type: Number,
        default: 59
      },
      // 选项过滤函数
      filter: {
        type: [Function, null],
        default: null
      },
      // 选项格式化函数
      formatter: {
        type: [Function, null],
        default: null
      },
      // 是否显示加载中状态
      loading: {
        type: Boolean,
        default: false
      },
      // 各列中，单个选项的高度
      itemHeight: {
        type: [String, Number],
        default: 44
      },
      // 取消按钮的文字
      cancelText: {
        type: String,
        default: "取消"
      },
      // 确认按钮的文字
      confirmText: {
        type: String,
        default: "确认"
      },
      // 取消按钮的颜色
      cancelColor: {
        type: String,
        default: "#909193"
      },
      // 确认按钮的颜色
      confirmColor: {
        type: String,
        default: "#3c9cff"
      },
      // 每列中可见选项的数量
      visibleItemCount: {
        type: [String, Number],
        default: 5
      },
      // 是否允许点击遮罩关闭选择器
      closeOnClickOverlay: {
        type: Boolean,
        default: true
      },
      // 是否允许点击确认关闭选择器
      closeOnClickConfirm: {
        type: Boolean,
        default: true
      },
      // 是否清空上次选择内容
      clearDate: {
        type: Boolean,
        default: false
      },
      // 圆角
      round: {
        type: [String, Number],
        default: 0
      },
      ...(_t = (_s = uni.$uv) == null ? void 0 : _s.props) == null ? void 0 : _t.datetimePicker
    }
  };
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var require_dayjs_min = __commonJS({
    "uvuidayjs"(exports, module) {
      !function(t, e) {
        "object" == typeof exports && "undefined" != typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define(e) : (t = "undefined" != typeof globalThis ? globalThis : t || self).dayjs = e();
      }(exports, function() {
        var t = 1e3, e = 6e4, n = 36e5, r = "millisecond", i = "second", s = "minute", u = "hour", a = "day", o = "week", f = "month", h = "quarter", c = "year", d = "date", l = "Invalid Date", $ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, y = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, M = { name: "en", weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), ordinal: function(t2) {
          var e2 = ["th", "st", "nd", "rd"], n2 = t2 % 100;
          return "[" + t2 + (e2[(n2 - 20) % 10] || e2[n2] || e2[0]) + "]";
        } }, m = function(t2, e2, n2) {
          var r2 = String(t2);
          return !r2 || r2.length >= e2 ? t2 : "" + Array(e2 + 1 - r2.length).join(n2) + t2;
        }, v = { s: m, z: function(t2) {
          var e2 = -t2.utcOffset(), n2 = Math.abs(e2), r2 = Math.floor(n2 / 60), i2 = n2 % 60;
          return (e2 <= 0 ? "+" : "-") + m(r2, 2, "0") + ":" + m(i2, 2, "0");
        }, m: function t2(e2, n2) {
          if (e2.date() < n2.date())
            return -t2(n2, e2);
          var r2 = 12 * (n2.year() - e2.year()) + (n2.month() - e2.month()), i2 = e2.clone().add(r2, f), s2 = n2 - i2 < 0, u2 = e2.clone().add(r2 + (s2 ? -1 : 1), f);
          return +(-(r2 + (n2 - i2) / (s2 ? i2 - u2 : u2 - i2)) || 0);
        }, a: function(t2) {
          return t2 < 0 ? Math.ceil(t2) || 0 : Math.floor(t2);
        }, p: function(t2) {
          return { M: f, y: c, w: o, d: a, D: d, h: u, m: s, s: i, ms: r, Q: h }[t2] || String(t2 || "").toLowerCase().replace(/s$/, "");
        }, u: function(t2) {
          return void 0 === t2;
        } }, g = "en", D = {};
        D[g] = M;
        var p = function(t2) {
          return t2 instanceof _;
        }, S = function t2(e2, n2, r2) {
          var i2;
          if (!e2)
            return g;
          if ("string" == typeof e2) {
            var s2 = e2.toLowerCase();
            D[s2] && (i2 = s2), n2 && (D[s2] = n2, i2 = s2);
            var u2 = e2.split("-");
            if (!i2 && u2.length > 1)
              return t2(u2[0]);
          } else {
            var a2 = e2.name;
            D[a2] = e2, i2 = a2;
          }
          return !r2 && i2 && (g = i2), i2 || !r2 && g;
        }, w = function(t2, e2) {
          if (p(t2))
            return t2.clone();
          var n2 = "object" == typeof e2 ? e2 : {};
          return n2.date = t2, n2.args = arguments, new _(n2);
        }, O = v;
        O.l = S, O.i = p, O.w = function(t2, e2) {
          return w(t2, { locale: e2.$L, utc: e2.$u, x: e2.$x, $offset: e2.$offset });
        };
        var _ = function() {
          function M2(t2) {
            this.$L = S(t2.locale, null, true), this.parse(t2);
          }
          var m2 = M2.prototype;
          return m2.parse = function(t2) {
            this.$d = function(t3) {
              var e2 = t3.date, n2 = t3.utc;
              if (null === e2)
                return /* @__PURE__ */ new Date(NaN);
              if (O.u(e2))
                return /* @__PURE__ */ new Date();
              if (e2 instanceof Date)
                return new Date(e2);
              if ("string" == typeof e2 && !/Z$/i.test(e2)) {
                var r2 = e2.match($);
                if (r2) {
                  var i2 = r2[2] - 1 || 0, s2 = (r2[7] || "0").substring(0, 3);
                  return n2 ? new Date(Date.UTC(r2[1], i2, r2[3] || 1, r2[4] || 0, r2[5] || 0, r2[6] || 0, s2)) : new Date(r2[1], i2, r2[3] || 1, r2[4] || 0, r2[5] || 0, r2[6] || 0, s2);
                }
              }
              return new Date(e2);
            }(t2), this.$x = t2.x || {}, this.init();
          }, m2.init = function() {
            var t2 = this.$d;
            this.$y = t2.getFullYear(), this.$M = t2.getMonth(), this.$D = t2.getDate(), this.$W = t2.getDay(), this.$H = t2.getHours(), this.$m = t2.getMinutes(), this.$s = t2.getSeconds(), this.$ms = t2.getMilliseconds();
          }, m2.$utils = function() {
            return O;
          }, m2.isValid = function() {
            return !(this.$d.toString() === l);
          }, m2.isSame = function(t2, e2) {
            var n2 = w(t2);
            return this.startOf(e2) <= n2 && n2 <= this.endOf(e2);
          }, m2.isAfter = function(t2, e2) {
            return w(t2) < this.startOf(e2);
          }, m2.isBefore = function(t2, e2) {
            return this.endOf(e2) < w(t2);
          }, m2.$g = function(t2, e2, n2) {
            return O.u(t2) ? this[e2] : this.set(n2, t2);
          }, m2.unix = function() {
            return Math.floor(this.valueOf() / 1e3);
          }, m2.valueOf = function() {
            return this.$d.getTime();
          }, m2.startOf = function(t2, e2) {
            var n2 = this, r2 = !!O.u(e2) || e2, h2 = O.p(t2), l2 = function(t3, e3) {
              var i2 = O.w(n2.$u ? Date.UTC(n2.$y, e3, t3) : new Date(n2.$y, e3, t3), n2);
              return r2 ? i2 : i2.endOf(a);
            }, $2 = function(t3, e3) {
              return O.w(n2.toDate()[t3].apply(n2.toDate("s"), (r2 ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(e3)), n2);
            }, y2 = this.$W, M3 = this.$M, m3 = this.$D, v2 = "set" + (this.$u ? "UTC" : "");
            switch (h2) {
              case c:
                return r2 ? l2(1, 0) : l2(31, 11);
              case f:
                return r2 ? l2(1, M3) : l2(0, M3 + 1);
              case o:
                var g2 = this.$locale().weekStart || 0, D2 = (y2 < g2 ? y2 + 7 : y2) - g2;
                return l2(r2 ? m3 - D2 : m3 + (6 - D2), M3);
              case a:
              case d:
                return $2(v2 + "Hours", 0);
              case u:
                return $2(v2 + "Minutes", 1);
              case s:
                return $2(v2 + "Seconds", 2);
              case i:
                return $2(v2 + "Milliseconds", 3);
              default:
                return this.clone();
            }
          }, m2.endOf = function(t2) {
            return this.startOf(t2, false);
          }, m2.$set = function(t2, e2) {
            var n2, o2 = O.p(t2), h2 = "set" + (this.$u ? "UTC" : ""), l2 = (n2 = {}, n2[a] = h2 + "Date", n2[d] = h2 + "Date", n2[f] = h2 + "Month", n2[c] = h2 + "FullYear", n2[u] = h2 + "Hours", n2[s] = h2 + "Minutes", n2[i] = h2 + "Seconds", n2[r] = h2 + "Milliseconds", n2)[o2], $2 = o2 === a ? this.$D + (e2 - this.$W) : e2;
            if (o2 === f || o2 === c) {
              var y2 = this.clone().set(d, 1);
              y2.$d[l2]($2), y2.init(), this.$d = y2.set(d, Math.min(this.$D, y2.daysInMonth())).$d;
            } else
              l2 && this.$d[l2]($2);
            return this.init(), this;
          }, m2.set = function(t2, e2) {
            return this.clone().$set(t2, e2);
          }, m2.get = function(t2) {
            return this[O.p(t2)]();
          }, m2.add = function(r2, h2) {
            var d2, l2 = this;
            r2 = Number(r2);
            var $2 = O.p(h2), y2 = function(t2) {
              var e2 = w(l2);
              return O.w(e2.date(e2.date() + Math.round(t2 * r2)), l2);
            };
            if ($2 === f)
              return this.set(f, this.$M + r2);
            if ($2 === c)
              return this.set(c, this.$y + r2);
            if ($2 === a)
              return y2(1);
            if ($2 === o)
              return y2(7);
            var M3 = (d2 = {}, d2[s] = e, d2[u] = n, d2[i] = t, d2)[$2] || 1, m3 = this.$d.getTime() + r2 * M3;
            return O.w(m3, this);
          }, m2.subtract = function(t2, e2) {
            return this.add(-1 * t2, e2);
          }, m2.format = function(t2) {
            var e2 = this, n2 = this.$locale();
            if (!this.isValid())
              return n2.invalidDate || l;
            var r2 = t2 || "YYYY-MM-DDTHH:mm:ssZ", i2 = O.z(this), s2 = this.$H, u2 = this.$m, a2 = this.$M, o2 = n2.weekdays, f2 = n2.months, h2 = function(t3, n3, i3, s3) {
              return t3 && (t3[n3] || t3(e2, r2)) || i3[n3].slice(0, s3);
            }, c2 = function(t3) {
              return O.s(s2 % 12 || 12, t3, "0");
            }, d2 = n2.meridiem || function(t3, e3, n3) {
              var r3 = t3 < 12 ? "AM" : "PM";
              return n3 ? r3.toLowerCase() : r3;
            }, $2 = { YY: String(this.$y).slice(-2), YYYY: this.$y, M: a2 + 1, MM: O.s(a2 + 1, 2, "0"), MMM: h2(n2.monthsShort, a2, f2, 3), MMMM: h2(f2, a2), D: this.$D, DD: O.s(this.$D, 2, "0"), d: String(this.$W), dd: h2(n2.weekdaysMin, this.$W, o2, 2), ddd: h2(n2.weekdaysShort, this.$W, o2, 3), dddd: o2[this.$W], H: String(s2), HH: O.s(s2, 2, "0"), h: c2(1), hh: c2(2), a: d2(s2, u2, true), A: d2(s2, u2, false), m: String(u2), mm: O.s(u2, 2, "0"), s: String(this.$s), ss: O.s(this.$s, 2, "0"), SSS: O.s(this.$ms, 3, "0"), Z: i2 };
            return r2.replace(y, function(t3, e3) {
              return e3 || $2[t3] || i2.replace(":", "");
            });
          }, m2.utcOffset = function() {
            return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
          }, m2.diff = function(r2, d2, l2) {
            var $2, y2 = O.p(d2), M3 = w(r2), m3 = (M3.utcOffset() - this.utcOffset()) * e, v2 = this - M3, g2 = O.m(this, M3);
            return g2 = ($2 = {}, $2[c] = g2 / 12, $2[f] = g2, $2[h] = g2 / 3, $2[o] = (v2 - m3) / 6048e5, $2[a] = (v2 - m3) / 864e5, $2[u] = v2 / n, $2[s] = v2 / e, $2[i] = v2 / t, $2)[y2] || v2, l2 ? g2 : O.a(g2);
          }, m2.daysInMonth = function() {
            return this.endOf(f).$D;
          }, m2.$locale = function() {
            return D[this.$L];
          }, m2.locale = function(t2, e2) {
            if (!t2)
              return this.$L;
            var n2 = this.clone(), r2 = S(t2, e2, true);
            return r2 && (n2.$L = r2), n2;
          }, m2.clone = function() {
            return O.w(this.$d, this);
          }, m2.toDate = function() {
            return new Date(this.valueOf());
          }, m2.toJSON = function() {
            return this.isValid() ? this.toISOString() : null;
          }, m2.toISOString = function() {
            return this.$d.toISOString();
          }, m2.toString = function() {
            return this.$d.toUTCString();
          }, M2;
        }(), T = _.prototype;
        return w.prototype = T, [["$ms", r], ["$s", i], ["$m", s], ["$H", u], ["$W", a], ["$M", f], ["$y", c], ["$D", d]].forEach(function(t2) {
          T[t2[1]] = function(e2) {
            return this.$g(e2, t2[0], t2[1]);
          };
        }), w.extend = function(t2, e2) {
          return t2.$i || (t2(e2, _, w), t2.$i = true), w;
        }, w.locale = S, w.isDayjs = p, w.unix = function(t2) {
          return w(1e3 * t2);
        }, w.en = D[g], w.Ls = D, w.p = {}, w;
      });
    }
  });
  const dayjs$1 = require_dayjs_min();
  function times(n, iteratee) {
    let index2 = -1;
    const result = Array(n < 0 ? 0 : n);
    while (++index2 < n) {
      result[index2] = iteratee(index2);
    }
    return result;
  }
  const _sfc_main$e = {
    name: "uv-datetime-picker",
    emits: ["close", "cancel", "confirm", "input", "change", "update:modelValue"],
    mixins: [mpMixin, mixin, props$3],
    data() {
      return {
        columns: [],
        innerDefaultIndex: [],
        innerFormatter: (type, value) => value
      };
    },
    watch: {
      propsChange() {
        this.$uv.sleep(100).then((res) => {
          this.init();
        });
      }
    },
    computed: {
      // 如果以下这些变量发生了变化，意味着需要重新初始化各列的值
      propsChange() {
        const propsValue = this.value || this.modelValue;
        return [this.mode, this.maxDate, this.minDate, this.minHour, this.maxHour, this.minMinute, this.maxMinute, this.filter, propsValue];
      }
    },
    mounted() {
      this.init();
    },
    methods: {
      init() {
        this.getValue();
        this.updateColumnValue(this.innerValue);
      },
      getValue() {
        const propsValue = this.value || this.modelValue;
        this.innerValue = this.correctValue(propsValue);
      },
      // 在微信小程序中，不支持将函数当做props参数，故只能通过ref形式调用
      setFormatter(e) {
        this.innerFormatter = e;
      },
      open() {
        this.$refs.picker.open();
        setTimeout(() => {
          this.getValue();
          this.updateColumnValue(this.innerValue);
        }, 10);
      },
      close() {
        this.$emit("close");
      },
      // 点击工具栏的取消按钮
      cancel() {
        this.$emit("cancel");
      },
      // 点击工具栏的确定按钮
      confirm() {
        this.$emit("confirm", {
          value: this.innerValue,
          mode: this.mode
        });
        if (!this.clearDate) {
          this.$emit("input", this.innerValue);
          this.$emit("update:modelValue", this.innerValue);
        }
      },
      //用正则截取输出值,当出现多组数字时,抛出错误
      intercept(e, type) {
        let judge = e.match(/\d+/g);
        if (judge.length > 1) {
          this.$uv.error("请勿在过滤或格式化函数时添加数字");
          return 0;
        } else if (type && judge[0].length == 4) {
          return judge[0];
        } else if (judge[0].length > 2) {
          this.$uv.error("请勿在过滤或格式化函数时添加数字");
          return 0;
        } else {
          return judge[0];
        }
      },
      // 列发生变化时触发
      change(e) {
        const { indexs, values } = e;
        let selectValue = "";
        if (this.mode === "time") {
          selectValue = `${this.intercept(values[0][indexs[0]])}:${this.intercept(values[1][indexs[1]])}`;
        } else if (this.mode === "year") {
          const year = parseInt(this.intercept(values[0][indexs[0]], "year"));
          selectValue = Number(new Date(year, 0));
        } else {
          const year = parseInt(this.intercept(values[0][indexs[0]], "year"));
          const month = parseInt(this.intercept(values[1][indexs[1]]));
          let date2 = parseInt(values[2] ? this.intercept(values[2][indexs[2]]) : 1);
          let hour = 0, minute = 0;
          const maxDate = dayjs$1(`${year}-${month}`).daysInMonth();
          if (this.mode === "year-month") {
            date2 = 1;
          }
          date2 = Math.min(maxDate, date2);
          if (this.mode === "datetime") {
            hour = parseInt(this.intercept(values[3][indexs[3]]));
            minute = parseInt(this.intercept(values[4][indexs[4]]));
          }
          selectValue = Number(new Date(year, month - 1, date2, hour, minute));
        }
        selectValue = this.correctValue(selectValue);
        this.innerValue = selectValue;
        this.updateColumnValue(selectValue);
        this.$emit("change", {
          value: selectValue,
          mode: this.mode
        });
      },
      // 更新各列的值，进行补0、格式化等操作
      updateColumnValue(value) {
        this.innerValue = value;
        this.updateColumns();
        this.updateIndexs(value);
      },
      // 更新索引
      updateIndexs(value) {
        let values = [];
        const formatter = this.formatter || this.innerFormatter;
        if (this.mode === "time") {
          const timeArr = value.split(":");
          values = [formatter("hour", timeArr[0]), formatter("minute", timeArr[1])];
        } else {
          values = [
            formatter("year", `${dayjs$1(value).year()}`),
            // 月份补0
            formatter("month", this.$uv.padZero(dayjs$1(value).month() + 1))
          ];
          if (this.mode === "date") {
            values.push(formatter("day", this.$uv.padZero(dayjs$1(value).date())));
          }
          if (this.mode === "datetime") {
            values.push(formatter("day", this.$uv.padZero(dayjs$1(value).date())), formatter("hour", this.$uv.padZero(dayjs$1(value).hour())), formatter("minute", this.$uv.padZero(dayjs$1(value).minute())));
          }
        }
        const indexs = this.columns.map((column, index2) => {
          return Math.max(0, column.findIndex((item) => item === values[index2]));
        });
        this.$nextTick(() => {
          this.$uv.sleep(100).then((res) => {
            this.$refs.picker.setIndexs(indexs, true);
          });
        });
      },
      // 更新各列的值
      updateColumns() {
        const formatter = this.formatter || this.innerFormatter;
        const results = this.getOriginColumns().map((column) => column.values.map((value) => formatter(column.type, value)));
        this.columns = results;
      },
      getOriginColumns() {
        const results = this.getRanges().map(({ type, range: range2 }) => {
          let values = times(range2[1] - range2[0] + 1, (index2) => {
            let value = range2[0] + index2;
            value = type === "year" ? `${value}` : this.$uv.padZero(value);
            return value;
          });
          if (this.filter) {
            values = this.filter(type, values);
          }
          return { type, values };
        });
        return results;
      },
      // 通过最大值和最小值生成数组
      generateArray(start, end) {
        return Array.from(new Array(end + 1).keys()).slice(start);
      },
      // 得出合法的时间
      correctValue(value) {
        const isDateMode = this.mode !== "time";
        if (isDateMode && !this.$uv.test.date(value)) {
          value = this.minDate;
        } else if (!isDateMode && !value) {
          value = `${this.$uv.padZero(this.minHour)}:${this.$uv.padZero(this.minMinute)}`;
        }
        if (!isDateMode) {
          if (String(value).indexOf(":") === -1)
            return this.$uv.error("时间错误，请传递如12:24的格式");
          let [hour, minute] = value.split(":");
          hour = this.$uv.padZero(this.$uv.range(this.minHour, this.maxHour, Number(hour)));
          minute = this.$uv.padZero(this.$uv.range(this.minMinute, this.maxMinute, Number(minute)));
          return `${hour}:${minute}`;
        } else {
          value = dayjs$1(value).isBefore(dayjs$1(this.minDate)) ? this.minDate : value;
          value = dayjs$1(value).isAfter(dayjs$1(this.maxDate)) ? this.maxDate : value;
          return value;
        }
      },
      // 获取每列的最大和最小值
      getRanges() {
        if (this.mode === "time") {
          return [{
            type: "hour",
            range: [this.minHour, this.maxHour]
          }, {
            type: "minute",
            range: [this.minMinute, this.maxMinute]
          }];
        }
        const { maxYear, maxDate, maxMonth, maxHour, maxMinute } = this.getBoundary("max", this.innerValue);
        const { minYear, minDate, minMonth, minHour, minMinute } = this.getBoundary("min", this.innerValue);
        const result = [{
          type: "year",
          range: [minYear, maxYear]
        }, {
          type: "month",
          range: [minMonth, maxMonth]
        }, {
          type: "day",
          range: [minDate, maxDate]
        }, {
          type: "hour",
          range: [minHour, maxHour]
        }, {
          type: "minute",
          range: [minMinute, maxMinute]
        }];
        if (this.mode === "date")
          result.splice(3, 2);
        if (this.mode === "year-month")
          result.splice(2, 3);
        if (this.mode === "year")
          result.splice(1, 4);
        return result;
      },
      // 根据minDate、maxDate、minHour、maxHour等边界值，判断各列的开始和结束边界值
      getBoundary(type, innerValue) {
        const value = new Date(innerValue);
        const boundary = new Date(this[`${type}Date`]);
        const year = dayjs$1(boundary).year();
        let month = 1;
        let date2 = 1;
        let hour = 0;
        let minute = 0;
        if (type === "max") {
          month = 12;
          date2 = dayjs$1(value).daysInMonth();
          hour = 23;
          minute = 59;
        }
        if (dayjs$1(value).year() === year) {
          month = dayjs$1(boundary).month() + 1;
          if (dayjs$1(value).month() + 1 === month) {
            date2 = dayjs$1(boundary).date();
            if (dayjs$1(value).date() === date2) {
              hour = dayjs$1(boundary).hour();
              if (dayjs$1(value).hour() === hour) {
                minute = dayjs$1(boundary).minute();
              }
            }
          }
        }
        return {
          [`${type}Year`]: year,
          [`${type}Month`]: month,
          [`${type}Date`]: date2,
          [`${type}Hour`]: hour,
          [`${type}Minute`]: minute
        };
      }
    }
  };
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_picker = resolveEasycom(vue.resolveDynamicComponent("uv-picker"), __easycom_0$2);
    return vue.openBlock(), vue.createBlock(_component_uv_picker, {
      ref: "picker",
      closeOnClickOverlay: _ctx.closeOnClickOverlay,
      closeOnClickConfirm: _ctx.closeOnClickConfirm,
      columns: $data.columns,
      title: _ctx.title,
      itemHeight: _ctx.itemHeight,
      showToolbar: _ctx.showToolbar,
      visibleItemCount: _ctx.visibleItemCount,
      defaultIndex: $data.innerDefaultIndex,
      cancelText: _ctx.cancelText,
      confirmText: _ctx.confirmText,
      cancelColor: _ctx.cancelColor,
      confirmColor: _ctx.confirmColor,
      round: _ctx.round,
      onClose: $options.close,
      onCancel: $options.cancel,
      onConfirm: $options.confirm,
      onChange: $options.change
    }, null, 8, ["closeOnClickOverlay", "closeOnClickConfirm", "columns", "title", "itemHeight", "showToolbar", "visibleItemCount", "defaultIndex", "cancelText", "confirmText", "cancelColor", "confirmColor", "round", "onClose", "onCancel", "onConfirm", "onChange"]);
  }
  const __easycom_2$1 = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-datetime-picker/components/uv-datetime-picker/uv-datetime-picker.vue"]]);
  const fn = function() {
    var t = 1e3, e = 6e4, n = 36e5, r = "millisecond", i = "second", s = "minute", u = "hour", a = "day", o = "week", c = "month", f = "quarter", h = "year", d = "date", l = "Invalid Date", $ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, y = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, M = { name: "en", weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), ordinal: function(t2) {
      var e2 = ["th", "st", "nd", "rd"], n2 = t2 % 100;
      return "[" + t2 + (e2[(n2 - 20) % 10] || e2[n2] || e2[0]) + "]";
    } }, m = function(t2, e2, n2) {
      var r2 = String(t2);
      return !r2 || r2.length >= e2 ? t2 : "" + Array(e2 + 1 - r2.length).join(n2) + t2;
    }, v = { s: m, z: function(t2) {
      var e2 = -t2.utcOffset(), n2 = Math.abs(e2), r2 = Math.floor(n2 / 60), i2 = n2 % 60;
      return (e2 <= 0 ? "+" : "-") + m(r2, 2, "0") + ":" + m(i2, 2, "0");
    }, m: function t2(e2, n2) {
      if (e2.date() < n2.date())
        return -t2(n2, e2);
      var r2 = 12 * (n2.year() - e2.year()) + (n2.month() - e2.month()), i2 = e2.clone().add(r2, c), s2 = n2 - i2 < 0, u2 = e2.clone().add(r2 + (s2 ? -1 : 1), c);
      return +(-(r2 + (n2 - i2) / (s2 ? i2 - u2 : u2 - i2)) || 0);
    }, a: function(t2) {
      return t2 < 0 ? Math.ceil(t2) || 0 : Math.floor(t2);
    }, p: function(t2) {
      return { M: c, y: h, w: o, d: a, D: d, h: u, m: s, s: i, ms: r, Q: f }[t2] || String(t2 || "").toLowerCase().replace(/s$/, "");
    }, u: function(t2) {
      return void 0 === t2;
    } }, g = "en", D = {};
    D[g] = M;
    var p = function(t2) {
      return t2 instanceof b;
    }, S = function t2(e2, n2, r2) {
      var i2;
      if (!e2)
        return g;
      if ("string" == typeof e2) {
        var s2 = e2.toLowerCase();
        D[s2] && (i2 = s2), n2 && (D[s2] = n2, i2 = s2);
        var u2 = e2.split("-");
        if (!i2 && u2.length > 1)
          return t2(u2[0]);
      } else {
        var a2 = e2.name;
        D[a2] = e2, i2 = a2;
      }
      return !r2 && i2 && (g = i2), i2 || !r2 && g;
    }, w = function(t2, e2) {
      if (p(t2))
        return t2.clone();
      var n2 = "object" == typeof e2 ? e2 : {};
      return n2.date = t2, n2.args = arguments, new b(n2);
    }, O = v;
    O.l = S, O.i = p, O.w = function(t2, e2) {
      return w(t2, { locale: e2.$L, utc: e2.$u, x: e2.$x, $offset: e2.$offset });
    };
    var b = function() {
      function M2(t2) {
        this.$L = S(t2.locale, null, true), this.parse(t2);
      }
      var m2 = M2.prototype;
      return m2.parse = function(t2) {
        this.$d = function(t3) {
          var e2 = t3.date, n2 = t3.utc;
          if (null === e2)
            return /* @__PURE__ */ new Date(NaN);
          if (O.u(e2))
            return /* @__PURE__ */ new Date();
          if (e2 instanceof Date)
            return new Date(e2);
          if ("string" == typeof e2 && !/Z$/i.test(e2)) {
            var r2 = e2.match($);
            if (r2) {
              var i2 = r2[2] - 1 || 0, s2 = (r2[7] || "0").substring(0, 3);
              return n2 ? new Date(Date.UTC(r2[1], i2, r2[3] || 1, r2[4] || 0, r2[5] || 0, r2[6] || 0, s2)) : new Date(r2[1], i2, r2[3] || 1, r2[4] || 0, r2[5] || 0, r2[6] || 0, s2);
            }
          }
          return new Date(e2);
        }(t2), this.$x = t2.x || {}, this.init();
      }, m2.init = function() {
        var t2 = this.$d;
        this.$y = t2.getFullYear(), this.$M = t2.getMonth(), this.$D = t2.getDate(), this.$W = t2.getDay(), this.$H = t2.getHours(), this.$m = t2.getMinutes(), this.$s = t2.getSeconds(), this.$ms = t2.getMilliseconds();
      }, m2.$utils = function() {
        return O;
      }, m2.isValid = function() {
        return !(this.$d.toString() === l);
      }, m2.isSame = function(t2, e2) {
        var n2 = w(t2);
        return this.startOf(e2) <= n2 && n2 <= this.endOf(e2);
      }, m2.isAfter = function(t2, e2) {
        return w(t2) < this.startOf(e2);
      }, m2.isBefore = function(t2, e2) {
        return this.endOf(e2) < w(t2);
      }, m2.$g = function(t2, e2, n2) {
        return O.u(t2) ? this[e2] : this.set(n2, t2);
      }, m2.unix = function() {
        return Math.floor(this.valueOf() / 1e3);
      }, m2.valueOf = function() {
        return this.$d.getTime();
      }, m2.startOf = function(t2, e2) {
        var n2 = this, r2 = !!O.u(e2) || e2, f2 = O.p(t2), l2 = function(t3, e3) {
          var i2 = O.w(n2.$u ? Date.UTC(n2.$y, e3, t3) : new Date(n2.$y, e3, t3), n2);
          return r2 ? i2 : i2.endOf(a);
        }, $2 = function(t3, e3) {
          return O.w(n2.toDate()[t3].apply(n2.toDate("s"), (r2 ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(e3)), n2);
        }, y2 = this.$W, M3 = this.$M, m3 = this.$D, v2 = "set" + (this.$u ? "UTC" : "");
        switch (f2) {
          case h:
            return r2 ? l2(1, 0) : l2(31, 11);
          case c:
            return r2 ? l2(1, M3) : l2(0, M3 + 1);
          case o:
            var g2 = this.$locale().weekStart || 0, D2 = (y2 < g2 ? y2 + 7 : y2) - g2;
            return l2(r2 ? m3 - D2 : m3 + (6 - D2), M3);
          case a:
          case d:
            return $2(v2 + "Hours", 0);
          case u:
            return $2(v2 + "Minutes", 1);
          case s:
            return $2(v2 + "Seconds", 2);
          case i:
            return $2(v2 + "Milliseconds", 3);
          default:
            return this.clone();
        }
      }, m2.endOf = function(t2) {
        return this.startOf(t2, false);
      }, m2.$set = function(t2, e2) {
        var n2, o2 = O.p(t2), f2 = "set" + (this.$u ? "UTC" : ""), l2 = (n2 = {}, n2[a] = f2 + "Date", n2[d] = f2 + "Date", n2[c] = f2 + "Month", n2[h] = f2 + "FullYear", n2[u] = f2 + "Hours", n2[s] = f2 + "Minutes", n2[i] = f2 + "Seconds", n2[r] = f2 + "Milliseconds", n2)[o2], $2 = o2 === a ? this.$D + (e2 - this.$W) : e2;
        if (o2 === c || o2 === h) {
          var y2 = this.clone().set(d, 1);
          y2.$d[l2]($2), y2.init(), this.$d = y2.set(d, Math.min(this.$D, y2.daysInMonth())).$d;
        } else
          l2 && this.$d[l2]($2);
        return this.init(), this;
      }, m2.set = function(t2, e2) {
        return this.clone().$set(t2, e2);
      }, m2.get = function(t2) {
        return this[O.p(t2)]();
      }, m2.add = function(r2, f2) {
        var d2, l2 = this;
        r2 = Number(r2);
        var $2 = O.p(f2), y2 = function(t2) {
          var e2 = w(l2);
          return O.w(e2.date(e2.date() + Math.round(t2 * r2)), l2);
        };
        if ($2 === c)
          return this.set(c, this.$M + r2);
        if ($2 === h)
          return this.set(h, this.$y + r2);
        if ($2 === a)
          return y2(1);
        if ($2 === o)
          return y2(7);
        var M3 = (d2 = {}, d2[s] = e, d2[u] = n, d2[i] = t, d2)[$2] || 1, m3 = this.$d.getTime() + r2 * M3;
        return O.w(m3, this);
      }, m2.subtract = function(t2, e2) {
        return this.add(-1 * t2, e2);
      }, m2.format = function(t2) {
        var e2 = this, n2 = this.$locale();
        if (!this.isValid())
          return n2.invalidDate || l;
        var r2 = t2 || "YYYY-MM-DDTHH:mm:ssZ", i2 = O.z(this), s2 = this.$H, u2 = this.$m, a2 = this.$M, o2 = n2.weekdays, c2 = n2.months, f2 = n2.meridiem, h2 = function(t3, n3, i3, s3) {
          return t3 && (t3[n3] || t3(e2, r2)) || i3[n3].slice(0, s3);
        }, d2 = function(t3) {
          return O.s(s2 % 12 || 12, t3, "0");
        }, $2 = f2 || function(t3, e3, n3) {
          var r3 = t3 < 12 ? "AM" : "PM";
          return n3 ? r3.toLowerCase() : r3;
        };
        return r2.replace(y, function(t3, r3) {
          return r3 || function(t4) {
            switch (t4) {
              case "YY":
                return String(e2.$y).slice(-2);
              case "YYYY":
                return O.s(e2.$y, 4, "0");
              case "M":
                return a2 + 1;
              case "MM":
                return O.s(a2 + 1, 2, "0");
              case "MMM":
                return h2(n2.monthsShort, a2, c2, 3);
              case "MMMM":
                return h2(c2, a2);
              case "D":
                return e2.$D;
              case "DD":
                return O.s(e2.$D, 2, "0");
              case "d":
                return String(e2.$W);
              case "dd":
                return h2(n2.weekdaysMin, e2.$W, o2, 2);
              case "ddd":
                return h2(n2.weekdaysShort, e2.$W, o2, 3);
              case "dddd":
                return o2[e2.$W];
              case "H":
                return String(s2);
              case "HH":
                return O.s(s2, 2, "0");
              case "h":
                return d2(1);
              case "hh":
                return d2(2);
              case "a":
                return $2(s2, u2, true);
              case "A":
                return $2(s2, u2, false);
              case "m":
                return String(u2);
              case "mm":
                return O.s(u2, 2, "0");
              case "s":
                return String(e2.$s);
              case "ss":
                return O.s(e2.$s, 2, "0");
              case "SSS":
                return O.s(e2.$ms, 3, "0");
              case "Z":
                return i2;
            }
            return null;
          }(t3) || i2.replace(":", "");
        });
      }, m2.utcOffset = function() {
        return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
      }, m2.diff = function(r2, d2, l2) {
        var $2, y2 = this, M3 = O.p(d2), m3 = w(r2), v2 = (m3.utcOffset() - this.utcOffset()) * e, g2 = this - m3, D2 = function() {
          return O.m(y2, m3);
        };
        switch (M3) {
          case h:
            $2 = D2() / 12;
            break;
          case c:
            $2 = D2();
            break;
          case f:
            $2 = D2() / 3;
            break;
          case o:
            $2 = (g2 - v2) / 6048e5;
            break;
          case a:
            $2 = (g2 - v2) / 864e5;
            break;
          case u:
            $2 = g2 / n;
            break;
          case s:
            $2 = g2 / e;
            break;
          case i:
            $2 = g2 / t;
            break;
          default:
            $2 = g2;
        }
        return l2 ? $2 : O.a($2);
      }, m2.daysInMonth = function() {
        return this.endOf(c).$D;
      }, m2.$locale = function() {
        return D[this.$L];
      }, m2.locale = function(t2, e2) {
        if (!t2)
          return this.$L;
        var n2 = this.clone(), r2 = S(t2, e2, true);
        return r2 && (n2.$L = r2), n2;
      }, m2.clone = function() {
        return O.w(this.$d, this);
      }, m2.toDate = function() {
        return new Date(this.valueOf());
      }, m2.toJSON = function() {
        return this.isValid() ? this.toISOString() : null;
      }, m2.toISOString = function() {
        return this.$d.toISOString();
      }, m2.toString = function() {
        return this.$d.toUTCString();
      }, M2;
    }(), _ = b.prototype;
    return w.prototype = _, [["$ms", r], ["$s", i], ["$m", s], ["$H", u], ["$W", a], ["$M", c], ["$y", h], ["$D", d]].forEach(function(t2) {
      _[t2[1]] = function(e2) {
        return this.$g(e2, t2[0], t2[1]);
      };
    }), w.extend = function(t2, e2) {
      return t2.$i || (t2(e2, b, w), t2.$i = true), w;
    }, w.locale = S, w.isDayjs = p, w.unix = function(t2) {
      return w(1e3 * t2);
    }, w.en = D[g], w.Ls = D, w.p = {}, w;
  };
  const dayjs = fn();
  const _sfc_main$d = {
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const startPicker = vue.ref(null);
      const endPicker = vue.ref(null);
      const active_tab = vue.ref(1);
      const sensor_data = vue.reactive([
        {
          title: "空气温度",
          data: 99.2,
          unit: "%RH"
        },
        {
          title: "空气湿度",
          data: 99.2,
          unit: "%RH"
        },
        {
          title: "甲烷",
          data: 99.2,
          unit: "%RH"
        },
        {
          title: "二氧化碳",
          data: 99.2,
          unit: "%RH"
        },
        {
          title: "空气温度",
          data: 99.2,
          unit: "%RH"
        },
        {
          title: "空气温度",
          data: 99.2,
          unit: "%RH"
        },
        {
          title: "空气温度",
          data: 99.2,
          unit: "%RH"
        }
      ]);
      const sensor_data_1 = vue.reactive([
        {
          title: "空气温度",
          data: 99.1,
          unit: "%RH"
        },
        {
          title: "空气湿度",
          data: 99.1,
          unit: "%RH"
        },
        {
          title: "甲烷",
          data: 99.1,
          unit: "%RH"
        },
        {
          title: "二氧化碳",
          data: 99.2,
          unit: "%RH"
        },
        {
          title: "空气温度",
          data: 99.2,
          unit: "%RH"
        },
        {
          title: "空气温度",
          data: 99.2,
          unit: "%RH"
        },
        {
          title: "空气温度",
          data: 99.2,
          unit: "%RH"
        }
      ]);
      const timeData = vue.reactive({
        start: dayjs().format("HH:mm"),
        // 当前时间
        end: dayjs().add(6, "hour").format("HH:mm")
        // 12小时后
      });
      const setStartTime = () => {
        var _a;
        (_a = startPicker.value) == null ? void 0 : _a.open();
      };
      const setEndTime = () => {
        var _a;
        (_a = endPicker.value) == null ? void 0 : _a.open();
      };
      const handleConfirm = (type, {
        value: timeStr
      }) => {
        if (type === "start") {
          timeData.start = timeStr;
          const [startHour, startMinute] = timeStr.split(":").map(Number);
          let endHour = startHour + 6;
          if (endHour >= 24)
            endHour -= 24;
          const formattedEnd = `${String(endHour).padStart(2, "0")}:${String(startMinute).padStart(2, "0")}`;
          timeData.end = formattedEnd;
          if (endHour < startHour) {
            uni.showToast({
              title: "结束时间已跨越至次日",
              icon: "none"
            });
          }
        } else {
          timeData.end = timeStr;
        }
        formatAppLog("log", "at pages/main/index.vue:223", "当前时间段：", timeData);
      };
      const formattedTime = vue.computed(() => ({
        start: timeData.start,
        end: timeData.end
      }));
      const change_tab = (tab) => {
        active_tab.value = tab;
      };
      const __returned__ = { startPicker, endPicker, active_tab, sensor_data, sensor_data_1, timeData, setStartTime, setEndTime, handleConfirm, formattedTime, change_tab, ref: vue.ref, reactive: vue.reactive, computed: vue.computed, get dayjs() {
        return dayjs;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_icon = resolveEasycom(vue.resolveDynamicComponent("uv-icon"), __easycom_0$5);
    const _component_uv_badge = resolveEasycom(vue.resolveDynamicComponent("uv-badge"), __easycom_1$4);
    const _component_uv_datetime_picker = resolveEasycom(vue.resolveDynamicComponent("uv-datetime-picker"), __easycom_2$1);
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createElementVNode("view", { class: "main" }, [
          vue.createElementVNode("view", { class: "container" }, [
            vue.createElementVNode("view", { class: "header" }, [
              vue.createElementVNode("view", { class: "msg-box" }, [
                vue.createVNode(_component_uv_icon, {
                  class: "uv-icon-bell",
                  color: "white",
                  name: "bell",
                  size: "28"
                }),
                vue.createElementVNode("view", { class: "badge-box" }, [
                  vue.createVNode(_component_uv_badge, {
                    type: "error",
                    max: "99",
                    value: 100
                  })
                ])
              ]),
              vue.createElementVNode("p", { class: "page-title" }, "首页")
            ]),
            vue.createCommentVNode(" 内容区域 "),
            vue.createElementVNode("scroll-view", {
              class: "content",
              "scroll-y": ""
            }, [
              vue.createCommentVNode(" 牲畜报道 "),
              vue.createElementVNode("view", { class: "report-section" }, [
                vue.createElementVNode("view", { class: "section-header" }, [
                  vue.createElementVNode("text", { class: "title green" }, "牲畜报道")
                ]),
                vue.createElementVNode("view", null, [
                  vue.createElementVNode("view", { class: "time-picker" }, [
                    vue.createVNode(_component_uv_icon, {
                      name: "jinggao",
                      "custom-prefix": "custom-icon"
                    }),
                    vue.createElementVNode(
                      "text",
                      {
                        class: "timestamp",
                        onClick: $setup.setStartTime
                      },
                      vue.toDisplayString($setup.timeData.start),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("p", null, "~"),
                    vue.createElementVNode(
                      "text",
                      {
                        class: "timestamp",
                        onClick: $setup.setEndTime
                      },
                      vue.toDisplayString($setup.timeData.end),
                      1
                      /* TEXT */
                    )
                  ])
                ]),
                vue.createElementVNode("view", { class: "stats-row" }, [
                  vue.createElementVNode("view", { class: "stat-item" }, [
                    vue.createElementVNode("text", { class: "large-number" }, "62"),
                    vue.createElementVNode("text", null, "应到")
                  ]),
                  vue.createElementVNode("view", { class: "stat-item" }, [
                    vue.createElementVNode("text", { class: "large-number" }, "61"),
                    vue.createElementVNode("text", null, "已到")
                  ]),
                  vue.createElementVNode("view", { class: "stat-item" }, [
                    vue.createElementVNode("text", { class: "large-number warning" }, "1"),
                    vue.createElementVNode("text", null, "未到")
                  ])
                ])
              ]),
              vue.createCommentVNode(" 设备状态 "),
              vue.createElementVNode("view", { class: "device-section" }, [
                vue.createVNode(_component_uv_icon, {
                  name: "jinggao",
                  "custom-prefix": "custom-icon"
                }),
                vue.createElementVNode("text", { class: "device-text" }, "异常设备"),
                vue.createElementVNode("text", { class: "count" }, "34")
              ]),
              vue.createElementVNode("view", { class: "device-section" }, [
                vue.createVNode(_component_uv_icon, {
                  name: "jiankong",
                  "custom-prefix": "custom-icon"
                }),
                vue.createElementVNode("text", { class: "device-text" }, "监控设备"),
                vue.createElementVNode("text", { class: "count" }, "34")
              ]),
              vue.createCommentVNode(" 环境监控 "),
              vue.createElementVNode("view", { class: "monitor-section" }, [
                vue.createElementVNode("text", { class: "section-title" }, "养殖棚环境监控"),
                vue.createElementVNode("view", { class: "monitor-list" }, [
                  vue.createElementVNode("view", { class: "monitor-item" }, [
                    vue.createElementVNode("view", { class: "shed-tab-title" }, [
                      vue.createElementVNode(
                        "text",
                        {
                          onClick: _cache[0] || (_cache[0] = ($event) => $setup.change_tab(1)),
                          class: vue.normalizeClass(["shed-tab", { "shed-tab-active": $setup.active_tab === 1 }])
                        },
                        "养殖棚一号",
                        2
                        /* CLASS */
                      ),
                      vue.createElementVNode(
                        "text",
                        {
                          onClick: _cache[1] || (_cache[1] = ($event) => $setup.change_tab(2)),
                          class: vue.normalizeClass(["shed-tab", { "shed-tab-active": $setup.active_tab === 2 }])
                        },
                        "养殖棚二号",
                        2
                        /* CLASS */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "sensor-detail" }, [
                      $setup.active_tab == 1 ? (vue.openBlock(true), vue.createElementBlock(
                        vue.Fragment,
                        { key: 0 },
                        vue.renderList($setup.sensor_data, (item) => {
                          return vue.openBlock(), vue.createElementBlock("view", {
                            class: "env-item",
                            key: item
                          }, [
                            vue.createElementVNode("view", { class: "item-left" }, [
                              vue.createElementVNode(
                                "text",
                                null,
                                vue.toDisplayString(item.title),
                                1
                                /* TEXT */
                              ),
                              vue.createElementVNode("view", null, [
                                vue.createElementVNode(
                                  "text",
                                  { class: "large-number" },
                                  vue.toDisplayString(item.data),
                                  1
                                  /* TEXT */
                                ),
                                vue.createElementVNode(
                                  "text",
                                  { class: "timestamp unit" },
                                  vue.toDisplayString(item.unit),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              vue.createElementVNode(
                                "text",
                                { class: "timestamp" },
                                vue.toDisplayString($setup.dayjs().format("MM-DD HH:mm")),
                                1
                                /* TEXT */
                              )
                            ]),
                            vue.createElementVNode("view", { class: "ball" })
                          ]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      )) : vue.createCommentVNode("v-if", true),
                      $setup.active_tab == 2 ? (vue.openBlock(true), vue.createElementBlock(
                        vue.Fragment,
                        { key: 1 },
                        vue.renderList($setup.sensor_data_1, (item) => {
                          return vue.openBlock(), vue.createElementBlock("view", {
                            class: "env-item",
                            key: item
                          }, [
                            vue.createElementVNode("view", { class: "item-left" }, [
                              vue.createElementVNode(
                                "text",
                                null,
                                vue.toDisplayString(item.title),
                                1
                                /* TEXT */
                              ),
                              vue.createElementVNode("view", null, [
                                vue.createElementVNode(
                                  "text",
                                  { class: "large-number" },
                                  vue.toDisplayString(item.data),
                                  1
                                  /* TEXT */
                                ),
                                vue.createElementVNode(
                                  "text",
                                  { class: "timestamp unit" },
                                  vue.toDisplayString(item.unit),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              vue.createElementVNode(
                                "text",
                                { class: "timestamp" },
                                vue.toDisplayString($setup.dayjs().format("MM-DD HH:mm")),
                                1
                                /* TEXT */
                              )
                            ]),
                            vue.createElementVNode("view", { class: "ball" })
                          ]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      )) : vue.createCommentVNode("v-if", true)
                    ])
                  ])
                ])
              ])
            ])
          ])
        ]),
        vue.createVNode(_component_uv_datetime_picker, {
          ref: "startPicker",
          "model-value": $setup.timeData.start,
          mode: "time",
          onConfirm: _cache[2] || (_cache[2] = ($event) => $setup.handleConfirm("start", $event))
        }, null, 8, ["model-value"]),
        vue.createVNode(_component_uv_datetime_picker, {
          ref: "endPicker",
          "model-value": $setup.timeData.end,
          mode: "time",
          onConfirm: _cache[3] || (_cache[3] = ($event) => $setup.handleConfirm("end", $event))
        }, null, 8, ["model-value"])
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const PagesMainIndex = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__scopeId", "data-v-d311227b"], ["__file", "D:/HBuilder/raise-cattle-smartly/pages/main/index.vue"]]);
  const _imports_0$1 = "/static/map/area.jpg";
  const _imports_1 = "/static/map/p.png";
  const _imports_0 = "/static/map/cow.png";
  const _sfc_main$c = {
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const num = vue.ref(66);
      const latitude = vue.ref(43.4333);
      const longitude = vue.ref(116);
      const windowHeight = vue.ref(0);
      const screenHeight = vue.ref(0);
      const statisticsRef = vue.ref(null);
      const statisticsGroup1Ref = vue.ref(null);
      const statisticsGroup2Ref = vue.ref(null);
      const isMarkerClicked = vue.ref(false);
      const showRollCallBox = vue.ref(false);
      const showCowNew = vue.ref(false);
      const showPolygons = vue.ref(true);
      const showPolyline = vue.ref(false);
      const showCowRange = vue.ref(false);
      let range2 = vue.ref(0);
      let direction = vue.ref("");
      const getHeight = () => {
        windowHeight.value = uni.getSystemInfoSync().windowHeight;
        formatAppLog("log", "at pages/map/index.vue:120", windowHeight.value);
        screenHeight.value = uni.getSystemInfoSync().screenHeight;
        formatAppLog("log", "at pages/map/index.vue:123", screenHeight.value);
      };
      getHeight();
      const com = vue.ref([{
        id: 1,
        IMEI: "866452264124",
        time: "2024-01-15 12:33:22",
        location: "贵州省黔东南雷山县望丰乡",
        distance: "1Km"
      }]);
      const covers = vue.ref([]);
      const baseCovers = [
        {
          id: 1,
          latitude: 43.4333,
          longitude: 116,
          iconPath: "/static/map/cow.png",
          width: 40,
          height: 40
        },
        {
          id: 2,
          latitude: 43.5,
          longitude: 116.005,
          iconPath: "/static/map/cow.png",
          width: 40,
          height: 40
        }
      ];
      const polygons = vue.ref([{
        points: [
          {
            latitude: 43.42,
            longitude: 115.99
          },
          {
            latitude: 43.44,
            longitude: 115.98
          },
          {
            latitude: 43.45,
            longitude: 116.01
          },
          {
            latitude: 43.43,
            longitude: 116.02
          },
          {
            latitude: 43.41,
            longitude: 116
          }
        ],
        strokeWidth: 4,
        strokeColor: "#0bcb75",
        fillColor: "#b1e5bb"
      }]);
      let polyline = vue.ref([]);
      vue.onMounted(() => {
      });
      const showPoins = (a) => {
        const polygonPoints = a.value[0].points;
        const newMarkers = polygonPoints.map((point, index2) => ({
          id: index2 + 3,
          // 给新的标记点设置不同的id
          latitude: point.latitude,
          longitude: point.longitude,
          iconPath: "/static/map/seat.png",
          // 这里使用你想要的图标路径
          width: 40,
          height: 40
        }));
        if (showPolygons.value) {
          covers.value = [...baseCovers, ...newMarkers];
        } else {
          covers.value = [...baseCovers];
        }
      };
      showPoins(polygons);
      const handleMarkerTap = () => {
        if (isMarkerClicked.value) {
          isMarkerClicked.value = false;
          showRollCallBox.value = false;
          return;
        }
        isMarkerClicked.value = true;
        showRollCallBox.value = true;
      };
      const rollCall = () => {
        showRollCallBox.value = false;
        showCowNew.value = true;
        showPolygons.value = false;
        showPoins(polygons);
      };
      const algorithm = (point1, point2) => {
        let [la1, lo1] = point1;
        let [la2, lo2] = point2;
        var La1 = la1 * Math.PI / 180;
        var La2 = la2 * Math.PI / 180;
        var La3 = La1 - La2;
        var Lb3 = lo1 * Math.PI / 180 - lo2 * Math.PI / 180;
        range2.value = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(La3 / 2), 2) + Math.cos(La1) * Math.cos(La2) * Math.pow(Math.sin(Lb3 / 2), 2)));
        range2.value = range2.value * 6378.137;
        range2.value = Math.floor(Math.round(range2.value * 1e4) / 10);
        const y = Math.sin(Lb3) * Math.cos(La2);
        const x = Math.cos(La1) * Math.sin(La2) - Math.sin(La1) * Math.cos(La2) * Math.cos(Lb3);
        let bearing = Math.atan2(y, x);
        bearing = (bearing * 180 / Math.PI + 360) % 360;
        if (bearing >= 337.5 || bearing < 22.5) {
          direction.value = "正北";
        } else if (bearing >= 22.5 && bearing < 67.5) {
          direction.value = "东北";
        } else if (bearing >= 67.5 && bearing < 112.5) {
          direction.value = "正东";
        } else if (bearing >= 112.5 && bearing < 157.5) {
          direction.value = "东南";
        } else if (bearing >= 157.5 && bearing < 202.5) {
          direction.value = "正南";
        } else if (bearing >= 202.5 && bearing < 247.5) {
          direction.value = "西南";
        } else if (bearing >= 247.5 && bearing < 292.5) {
          direction.value = "正西";
        } else if (bearing >= 292.5 && bearing < 337.5) {
          direction.value = "西北";
        }
        polyline.value = [{
          points: [
            {
              latitude: la1,
              longitude: lo1
            },
            {
              latitude: la2,
              longitude: lo2
            }
          ],
          width: 4,
          color: "#0bcb75"
        }];
        showPolyline.value = true;
        showPoins(polyline);
        const point = [{
          id: 3,
          latitude: la1,
          longitude: lo1,
          iconPath: "/static/map/seat.png",
          width: 40,
          height: 40
        }];
        covers.value = [...baseCovers, ...point];
        showCowRange.value = true;
        showCowNew.value = false;
        showCowRange.value = true;
        showCowNew.value = false;
      };
      const __returned__ = { num, latitude, longitude, windowHeight, screenHeight, statisticsRef, statisticsGroup1Ref, statisticsGroup2Ref, isMarkerClicked, showRollCallBox, showCowNew, showPolygons, showPolyline, showCowRange, get range() {
        return range2;
      }, set range(v) {
        range2 = v;
      }, get direction() {
        return direction;
      }, set direction(v) {
        direction = v;
      }, getHeight, com, covers, baseCovers, polygons, get polyline() {
        return polyline;
      }, set polyline(v) {
        polyline = v;
      }, showPoins, handleMarkerTap, rollCall, algorithm, ref: vue.ref, onMounted: vue.onMounted };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "box" }, [
      vue.createElementVNode("view", { class: "content" }, [
        vue.createElementVNode("view", { class: "page-body" }, [
          vue.createElementVNode("view", { class: "page-section page-section-gap" })
        ])
      ]),
      vue.createElementVNode(
        "view",
        {
          class: "statistics",
          ref: "statisticsRef",
          style: vue.normalizeStyle({ backgroundColor: $setup.isMarkerClicked ? "transparent" : "#fff" })
        },
        [
          $setup.showRollCallBox ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "roll-call-box",
            onClick: $setup.rollCall
          }, " 手动点名 ")) : vue.createCommentVNode("v-if", true),
          vue.createElementVNode(
            "view",
            {
              class: "statisticsGroup1",
              ref: "statisticsGroup1Ref",
              style: vue.normalizeStyle({ display: $setup.isMarkerClicked ? "none" : "flex" })
            },
            [
              vue.createElementVNode("view", { class: "in-fence" }, [
                vue.createElementVNode("view", { class: "text" }, [
                  vue.createElementVNode("view", { class: "data" }, [
                    vue.createElementVNode(
                      "view",
                      { class: "num" },
                      vue.toDisplayString($setup.num),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("view", { class: "unit" }, "头")
                  ]),
                  vue.createElementVNode("view", { class: "account" }, " 栏内 ")
                ])
              ]),
              vue.createElementVNode("view", { class: "out-fence" }, [
                vue.createElementVNode("view", { class: "text" }, [
                  vue.createElementVNode("view", { class: "data" }, [
                    vue.createElementVNode(
                      "view",
                      { class: "num" },
                      vue.toDisplayString($setup.num),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("view", { class: "unit" }, "头")
                  ]),
                  vue.createElementVNode("view", { class: "account" }, " 栏外 ")
                ])
              ])
            ],
            4
            /* STYLE */
          ),
          vue.createElementVNode(
            "view",
            {
              class: "statisticsGroup2",
              ref: "statisticsGroup2Ref",
              style: vue.normalizeStyle({ display: $setup.isMarkerClicked ? "none" : "flex" })
            },
            [
              vue.createElementVNode("view", { class: "area" }, [
                vue.createElementVNode("image", { src: _imports_0$1 }),
                vue.createTextVNode("面积:5000 ")
              ]),
              vue.createElementVNode("view", { class: "perimeter" }, [
                vue.createElementVNode("image", { src: _imports_1 }),
                vue.createTextVNode("周长:2000 ")
              ])
            ],
            4
            /* STYLE */
          )
        ],
        4
        /* STYLE */
      ),
      $setup.showCowNew ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "cow-new"
      }, [
        vue.createElementVNode("view", { class: "cow-IMEI" }, [
          vue.createElementVNode("image", {
            src: _imports_0,
            mode: ""
          }),
          vue.createElementVNode("view", { class: "IMEI-content" }, [
            vue.createElementVNode("p", null, "牛的编号"),
            vue.createElementVNode(
              "p",
              { style: { "color": "#999" } },
              "IMEI：" + vue.toDisplayString($setup.com[0].IMEI),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("p", { style: { "color": "#0bcb75", "margin-right": "32rpx" } }, "切换")
        ]),
        vue.createElementVNode("view", { class: "cow-content" }, [
          vue.createElementVNode("view", { class: "item" }, [
            vue.createElementVNode("label", null, "定位时间："),
            vue.createElementVNode(
              "p",
              null,
              vue.toDisplayString($setup.com[0].time),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "item" }, [
            vue.createElementVNode("label", null, "定位地点："),
            vue.createElementVNode(
              "p",
              null,
              vue.toDisplayString($setup.com[0].location),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "item" }, [
            vue.createElementVNode("label", null, "距离："),
            vue.createElementVNode(
              "p",
              null,
              vue.toDisplayString($setup.com[0].distance),
              1
              /* TEXT */
            )
          ])
        ]),
        vue.createElementVNode("button", { class: "shine" }, "闪光响铃"),
        vue.createElementVNode("view", { class: "nav" }, [
          vue.createElementVNode("button", null, "地图导航"),
          vue.createElementVNode("button", {
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.algorithm([43.45, 116.01], [43.4333, 116]))
          }, "直线导航")
        ])
      ])) : vue.createCommentVNode("v-if", true),
      $setup.showCowRange ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "cow-range"
      }, [
        vue.createElementVNode("view", { class: "cow-distance" }, [
          vue.createElementVNode("p", { style: { "font-size": "31rpx" } }, "小黄牛位于您"),
          vue.createElementVNode(
            "p",
            { style: { "font-size": "31rpx", "color": "#0bcb75", "margin-left": "20rpx", "font-weight": "700" } },
            vue.toDisplayString($setup.direction) + "方向" + vue.toDisplayString($setup.range) + "米",
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("p", { style: { "font-size": "23rpx", "color": "#999", "margin-top": "18rpx" } }, "请沿着指定方向前进")
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesMapIndex = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b], ["__scopeId", "data-v-a3704cdf"], ["__file", "D:/HBuilder/raise-cattle-smartly/pages/map/index.vue"]]);
  const _sfc_main$b = {};
  function _sfc_render$a(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "main" }, " 牲畜 ");
  }
  const PagesLivestockIndex = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a], ["__file", "D:/HBuilder/raise-cattle-smartly/pages/livestock/index.vue"]]);
  const _sfc_main$a = {
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const breeding = () => {
        uni.navigateTo({
          url: "breeding/breeding-management"
        });
      };
      const mating = () => {
        uni.navigateTo({
          url: "mating/mating-management"
        });
      };
      const __returned__ = { breeding, mating };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createElementVNode("view", {
          class: "main",
          onClick: $setup.breeding,
          style: { "margin-top": "150rpx" }
        }, " 繁殖 "),
        vue.createElementVNode("view", {
          class: "main",
          onClick: $setup.mating
        }, " 配种 ")
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const PagesManageIndex = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__file", "D:/HBuilder/raise-cattle-smartly/pages/manage/index.vue"]]);
  const fontData = [
    {
      "font_class": "arrow-down",
      "unicode": ""
    },
    {
      "font_class": "arrow-left",
      "unicode": ""
    },
    {
      "font_class": "arrow-right",
      "unicode": ""
    },
    {
      "font_class": "arrow-up",
      "unicode": ""
    },
    {
      "font_class": "auth",
      "unicode": ""
    },
    {
      "font_class": "auth-filled",
      "unicode": ""
    },
    {
      "font_class": "back",
      "unicode": ""
    },
    {
      "font_class": "bars",
      "unicode": ""
    },
    {
      "font_class": "calendar",
      "unicode": ""
    },
    {
      "font_class": "calendar-filled",
      "unicode": ""
    },
    {
      "font_class": "camera",
      "unicode": ""
    },
    {
      "font_class": "camera-filled",
      "unicode": ""
    },
    {
      "font_class": "cart",
      "unicode": ""
    },
    {
      "font_class": "cart-filled",
      "unicode": ""
    },
    {
      "font_class": "chat",
      "unicode": ""
    },
    {
      "font_class": "chat-filled",
      "unicode": ""
    },
    {
      "font_class": "chatboxes",
      "unicode": ""
    },
    {
      "font_class": "chatboxes-filled",
      "unicode": ""
    },
    {
      "font_class": "chatbubble",
      "unicode": ""
    },
    {
      "font_class": "chatbubble-filled",
      "unicode": ""
    },
    {
      "font_class": "checkbox",
      "unicode": ""
    },
    {
      "font_class": "checkbox-filled",
      "unicode": ""
    },
    {
      "font_class": "checkmarkempty",
      "unicode": ""
    },
    {
      "font_class": "circle",
      "unicode": ""
    },
    {
      "font_class": "circle-filled",
      "unicode": ""
    },
    {
      "font_class": "clear",
      "unicode": ""
    },
    {
      "font_class": "close",
      "unicode": ""
    },
    {
      "font_class": "closeempty",
      "unicode": ""
    },
    {
      "font_class": "cloud-download",
      "unicode": ""
    },
    {
      "font_class": "cloud-download-filled",
      "unicode": ""
    },
    {
      "font_class": "cloud-upload",
      "unicode": ""
    },
    {
      "font_class": "cloud-upload-filled",
      "unicode": ""
    },
    {
      "font_class": "color",
      "unicode": ""
    },
    {
      "font_class": "color-filled",
      "unicode": ""
    },
    {
      "font_class": "compose",
      "unicode": ""
    },
    {
      "font_class": "contact",
      "unicode": ""
    },
    {
      "font_class": "contact-filled",
      "unicode": ""
    },
    {
      "font_class": "down",
      "unicode": ""
    },
    {
      "font_class": "bottom",
      "unicode": ""
    },
    {
      "font_class": "download",
      "unicode": ""
    },
    {
      "font_class": "download-filled",
      "unicode": ""
    },
    {
      "font_class": "email",
      "unicode": ""
    },
    {
      "font_class": "email-filled",
      "unicode": ""
    },
    {
      "font_class": "eye",
      "unicode": ""
    },
    {
      "font_class": "eye-filled",
      "unicode": ""
    },
    {
      "font_class": "eye-slash",
      "unicode": ""
    },
    {
      "font_class": "eye-slash-filled",
      "unicode": ""
    },
    {
      "font_class": "fire",
      "unicode": ""
    },
    {
      "font_class": "fire-filled",
      "unicode": ""
    },
    {
      "font_class": "flag",
      "unicode": ""
    },
    {
      "font_class": "flag-filled",
      "unicode": ""
    },
    {
      "font_class": "folder-add",
      "unicode": ""
    },
    {
      "font_class": "folder-add-filled",
      "unicode": ""
    },
    {
      "font_class": "font",
      "unicode": ""
    },
    {
      "font_class": "forward",
      "unicode": ""
    },
    {
      "font_class": "gear",
      "unicode": ""
    },
    {
      "font_class": "gear-filled",
      "unicode": ""
    },
    {
      "font_class": "gift",
      "unicode": ""
    },
    {
      "font_class": "gift-filled",
      "unicode": ""
    },
    {
      "font_class": "hand-down",
      "unicode": ""
    },
    {
      "font_class": "hand-down-filled",
      "unicode": ""
    },
    {
      "font_class": "hand-up",
      "unicode": ""
    },
    {
      "font_class": "hand-up-filled",
      "unicode": ""
    },
    {
      "font_class": "headphones",
      "unicode": ""
    },
    {
      "font_class": "heart",
      "unicode": ""
    },
    {
      "font_class": "heart-filled",
      "unicode": ""
    },
    {
      "font_class": "help",
      "unicode": ""
    },
    {
      "font_class": "help-filled",
      "unicode": ""
    },
    {
      "font_class": "home",
      "unicode": ""
    },
    {
      "font_class": "home-filled",
      "unicode": ""
    },
    {
      "font_class": "image",
      "unicode": ""
    },
    {
      "font_class": "image-filled",
      "unicode": ""
    },
    {
      "font_class": "images",
      "unicode": ""
    },
    {
      "font_class": "images-filled",
      "unicode": ""
    },
    {
      "font_class": "info",
      "unicode": ""
    },
    {
      "font_class": "info-filled",
      "unicode": ""
    },
    {
      "font_class": "left",
      "unicode": ""
    },
    {
      "font_class": "link",
      "unicode": ""
    },
    {
      "font_class": "list",
      "unicode": ""
    },
    {
      "font_class": "location",
      "unicode": ""
    },
    {
      "font_class": "location-filled",
      "unicode": ""
    },
    {
      "font_class": "locked",
      "unicode": ""
    },
    {
      "font_class": "locked-filled",
      "unicode": ""
    },
    {
      "font_class": "loop",
      "unicode": ""
    },
    {
      "font_class": "mail-open",
      "unicode": ""
    },
    {
      "font_class": "mail-open-filled",
      "unicode": ""
    },
    {
      "font_class": "map",
      "unicode": ""
    },
    {
      "font_class": "map-filled",
      "unicode": ""
    },
    {
      "font_class": "map-pin",
      "unicode": ""
    },
    {
      "font_class": "map-pin-ellipse",
      "unicode": ""
    },
    {
      "font_class": "medal",
      "unicode": ""
    },
    {
      "font_class": "medal-filled",
      "unicode": ""
    },
    {
      "font_class": "mic",
      "unicode": ""
    },
    {
      "font_class": "mic-filled",
      "unicode": ""
    },
    {
      "font_class": "micoff",
      "unicode": ""
    },
    {
      "font_class": "micoff-filled",
      "unicode": ""
    },
    {
      "font_class": "minus",
      "unicode": ""
    },
    {
      "font_class": "minus-filled",
      "unicode": ""
    },
    {
      "font_class": "more",
      "unicode": ""
    },
    {
      "font_class": "more-filled",
      "unicode": ""
    },
    {
      "font_class": "navigate",
      "unicode": ""
    },
    {
      "font_class": "navigate-filled",
      "unicode": ""
    },
    {
      "font_class": "notification",
      "unicode": ""
    },
    {
      "font_class": "notification-filled",
      "unicode": ""
    },
    {
      "font_class": "paperclip",
      "unicode": ""
    },
    {
      "font_class": "paperplane",
      "unicode": ""
    },
    {
      "font_class": "paperplane-filled",
      "unicode": ""
    },
    {
      "font_class": "person",
      "unicode": ""
    },
    {
      "font_class": "person-filled",
      "unicode": ""
    },
    {
      "font_class": "personadd",
      "unicode": ""
    },
    {
      "font_class": "personadd-filled",
      "unicode": ""
    },
    {
      "font_class": "personadd-filled-copy",
      "unicode": ""
    },
    {
      "font_class": "phone",
      "unicode": ""
    },
    {
      "font_class": "phone-filled",
      "unicode": ""
    },
    {
      "font_class": "plus",
      "unicode": ""
    },
    {
      "font_class": "plus-filled",
      "unicode": ""
    },
    {
      "font_class": "plusempty",
      "unicode": ""
    },
    {
      "font_class": "pulldown",
      "unicode": ""
    },
    {
      "font_class": "pyq",
      "unicode": ""
    },
    {
      "font_class": "qq",
      "unicode": ""
    },
    {
      "font_class": "redo",
      "unicode": ""
    },
    {
      "font_class": "redo-filled",
      "unicode": ""
    },
    {
      "font_class": "refresh",
      "unicode": ""
    },
    {
      "font_class": "refresh-filled",
      "unicode": ""
    },
    {
      "font_class": "refreshempty",
      "unicode": ""
    },
    {
      "font_class": "reload",
      "unicode": ""
    },
    {
      "font_class": "right",
      "unicode": ""
    },
    {
      "font_class": "scan",
      "unicode": ""
    },
    {
      "font_class": "search",
      "unicode": ""
    },
    {
      "font_class": "settings",
      "unicode": ""
    },
    {
      "font_class": "settings-filled",
      "unicode": ""
    },
    {
      "font_class": "shop",
      "unicode": ""
    },
    {
      "font_class": "shop-filled",
      "unicode": ""
    },
    {
      "font_class": "smallcircle",
      "unicode": ""
    },
    {
      "font_class": "smallcircle-filled",
      "unicode": ""
    },
    {
      "font_class": "sound",
      "unicode": ""
    },
    {
      "font_class": "sound-filled",
      "unicode": ""
    },
    {
      "font_class": "spinner-cycle",
      "unicode": ""
    },
    {
      "font_class": "staff",
      "unicode": ""
    },
    {
      "font_class": "staff-filled",
      "unicode": ""
    },
    {
      "font_class": "star",
      "unicode": ""
    },
    {
      "font_class": "star-filled",
      "unicode": ""
    },
    {
      "font_class": "starhalf",
      "unicode": ""
    },
    {
      "font_class": "trash",
      "unicode": ""
    },
    {
      "font_class": "trash-filled",
      "unicode": ""
    },
    {
      "font_class": "tune",
      "unicode": ""
    },
    {
      "font_class": "tune-filled",
      "unicode": ""
    },
    {
      "font_class": "undo",
      "unicode": ""
    },
    {
      "font_class": "undo-filled",
      "unicode": ""
    },
    {
      "font_class": "up",
      "unicode": ""
    },
    {
      "font_class": "top",
      "unicode": ""
    },
    {
      "font_class": "upload",
      "unicode": ""
    },
    {
      "font_class": "upload-filled",
      "unicode": ""
    },
    {
      "font_class": "videocam",
      "unicode": ""
    },
    {
      "font_class": "videocam-filled",
      "unicode": ""
    },
    {
      "font_class": "vip",
      "unicode": ""
    },
    {
      "font_class": "vip-filled",
      "unicode": ""
    },
    {
      "font_class": "wallet",
      "unicode": ""
    },
    {
      "font_class": "wallet-filled",
      "unicode": ""
    },
    {
      "font_class": "weibo",
      "unicode": ""
    },
    {
      "font_class": "weixin",
      "unicode": ""
    }
  ];
  const getVal = (val) => {
    const reg = /^[0-9]*$/g;
    return typeof val === "number" || reg.test(val) ? val + "px" : val;
  };
  const _sfc_main$9 = {
    name: "UniIcons",
    emits: ["click"],
    props: {
      type: {
        type: String,
        default: ""
      },
      color: {
        type: String,
        default: "#333333"
      },
      size: {
        type: [Number, String],
        default: 16
      },
      customPrefix: {
        type: String,
        default: ""
      },
      fontFamily: {
        type: String,
        default: ""
      }
    },
    data() {
      return {
        icons: fontData
      };
    },
    computed: {
      unicode() {
        let code2 = this.icons.find((v) => v.font_class === this.type);
        if (code2) {
          return code2.unicode;
        }
        return "";
      },
      iconSize() {
        return getVal(this.size);
      },
      styleObj() {
        if (this.fontFamily !== "") {
          return `color: ${this.color}; font-size: ${this.iconSize}; font-family: ${this.fontFamily};`;
        }
        return `color: ${this.color}; font-size: ${this.iconSize};`;
      }
    },
    methods: {
      _onClick() {
        this.$emit("click");
      }
    }
  };
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "text",
      {
        style: vue.normalizeStyle($options.styleObj),
        class: vue.normalizeClass(["uni-icons", ["uniui-" + $props.type, $props.customPrefix, $props.customPrefix ? $props.type : ""]]),
        onClick: _cache[0] || (_cache[0] = (...args) => $options._onClick && $options._onClick(...args))
      },
      [
        vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
      ],
      6
      /* CLASS, STYLE */
    );
  }
  const __easycom_2 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__scopeId", "data-v-d31e1c47"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uni-icons/components/uni-icons/uni-icons.vue"]]);
  const _sfc_main$8 = {
    __name: "mating-management",
    setup(__props, { expose: __expose }) {
      __expose();
      const com = vue.ref([{
        id: 1,
        IMEI: "866452264124",
        gender: "公",
        operatorName: "韩梅梅",
        predictedEstrusTime: "2024-01-23"
      }]);
      const submit = () => {
        uni.navigateBack({
          delta: 1
        });
      };
      const __returned__ = { com, submit, ref: vue.ref, onMounted: vue.onMounted };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "box" }, [
      vue.createElementVNode("view", { class: "title" }, " 配种 "),
      vue.createElementVNode("view", { class: "content" }, [
        vue.createCommentVNode(" 使用 v-for 循环生成 cow-IMEI 区块 "),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.com, (item, index2) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "cow-IMEI",
              key: index2
            }, [
              vue.createCommentVNode(" 使用 v-for 循环生成每个 cow-IMEI 中的 item "),
              (vue.openBlock(), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList(2, (i) => {
                  return vue.createElementVNode("view", {
                    class: "item",
                    key: "item-" + index2 + "-" + i
                  }, [
                    vue.createElementVNode("image", {
                      src: _imports_0,
                      mode: ""
                    }),
                    vue.createElementVNode("view", { class: "IMEI-content" }, [
                      vue.createElementVNode(
                        "p",
                        null,
                        vue.toDisplayString(item.gender) + "：牲畜编号",
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "p",
                        { style: { "color": "#999" } },
                        "IMEI：" + vue.toDisplayString(item.IMEI),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createVNode(_component_uni_icons, {
                      type: "right",
                      size: "30",
                      color: "#dedede"
                    })
                  ]);
                }),
                64
                /* STABLE_FRAGMENT */
              )),
              vue.createElementVNode("view", { class: "operator" }, [
                vue.createElementVNode(
                  "view",
                  null,
                  "操作员: " + vue.toDisplayString(item.operatorName),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "view",
                  { style: { "margin-right": "30rpx" } },
                  vue.toDisplayString(item.predictedEstrusTime),
                  1
                  /* TEXT */
                )
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("view", {
        class: "add",
        onClick: $setup.submit
      }, " 新增 ")
    ]);
  }
  const PagesManageMatingMatingManagement = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-51856e56"], ["__file", "D:/HBuilder/raise-cattle-smartly/pages/manage/mating/mating-management.vue"]]);
  const _sfc_main$7 = {
    __name: "breeding-management",
    setup(__props, { expose: __expose }) {
      __expose();
      const activeTab = vue.ref("heat");
      const estrusTime = vue.ref(true);
      const contraceptionTime = vue.ref(false);
      const messages = vue.ref([
        {
          id: 1,
          img: "/static/map/cow.png",
          livestockId: "866452264124",
          predictedEstrusTime: "2024-01-23",
          actualEstrusTime: "2024-01-24",
          contraceptionTime: "2024-01-23",
          operatorName: "韩梅梅"
        }
      ]);
      const handleHeat = () => {
        activeTab.value = "heat";
        estrusTime.value = true;
        contraceptionTime.value = false;
      };
      const handleControl = () => {
        activeTab.value = "control";
        estrusTime.value = false;
        contraceptionTime.value = true;
      };
      const router = vue.ref("");
      const viewDetails = () => {
        if (estrusTime.value) {
          router.value = "estrus/estrus";
        } else {
          router.value = "control/control";
        }
        uni.navigateTo({
          url: router.value
        });
      };
      vue.onMounted(() => {
      });
      const __returned__ = { activeTab, estrusTime, contraceptionTime, messages, handleHeat, handleControl, router, viewDetails, ref: vue.ref, onMounted: vue.onMounted };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "box" }, [
      vue.createElementVNode("view", { class: "title" }, [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["tab-btn", { active: $setup.activeTab === "heat" }]),
            onClick: $setup.handleHeat
          },
          " 发情 ",
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["tab-btn", { active: $setup.activeTab === "control" }]),
            onClick: $setup.handleControl
          },
          " 节育 ",
          2
          /* CLASS */
        )
      ]),
      vue.createElementVNode("view", { class: "content" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.messages, (msg, index2) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: index2,
              class: "livestock-information"
            }, [
              vue.createElementVNode("view", { class: "livestockId" }, [
                vue.createElementVNode("view", { class: "icon" }, [
                  vue.createElementVNode("image", {
                    src: msg.img,
                    mode: "aspectFit"
                  }, null, 8, ["src"])
                ]),
                vue.createElementVNode("view", { class: "info" }, [
                  vue.createElementVNode("view", null, "牲畜编号"),
                  vue.createElementVNode(
                    "view",
                    { style: { "color": "#999" } },
                    "IMEI: " + vue.toDisplayString(msg.livestockId),
                    1
                    /* TEXT */
                  )
                ]),
                vue.createVNode(_component_uni_icons, {
                  type: "right",
                  size: "30",
                  color: "#999",
                  onClick: ($event) => $setup.viewDetails(msg)
                }, null, 8, ["onClick"])
              ]),
              vue.createElementVNode("view", { class: "time" }, [
                $setup.estrusTime ? (vue.openBlock(), vue.createElementBlock("view", { key: 0 }, [
                  vue.createElementVNode(
                    "view",
                    { style: { "margin-bottom": "30rpx" } },
                    "预测发情时间: " + vue.toDisplayString(msg.predictedEstrusTime),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "view",
                    null,
                    "实际发情时间: " + vue.toDisplayString(msg.actualEstrusTime),
                    1
                    /* TEXT */
                  )
                ])) : vue.createCommentVNode("v-if", true),
                $setup.contraceptionTime ? (vue.openBlock(), vue.createElementBlock("view", { key: 1 }, [
                  vue.createElementVNode(
                    "view",
                    null,
                    "节育时间: " + vue.toDisplayString(msg.contraceptionTime),
                    1
                    /* TEXT */
                  )
                ])) : vue.createCommentVNode("v-if", true)
              ]),
              vue.createElementVNode("view", { class: "operator" }, [
                vue.createElementVNode(
                  "view",
                  null,
                  "操作员: " + vue.toDisplayString(msg.operatorName),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "view",
                  { style: { "margin-right": "30rpx" } },
                  vue.toDisplayString(msg.predictedEstrusTime),
                  1
                  /* TEXT */
                )
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("view", { class: "add" }, " 新增 ")
    ]);
  }
  const PagesManageBreedingBreedingManagement = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__scopeId", "data-v-9c8fa51c"], ["__file", "D:/HBuilder/raise-cattle-smartly/pages/manage/breeding/breeding-management.vue"]]);
  const props$2 = {
    props: {
      // 键盘的类型，number-数字键盘，card-身份证键盘
      mode: {
        type: String,
        default: "number"
      },
      // 是否显示键盘的"."符号
      dotDisabled: {
        type: Boolean,
        default: false
      },
      // 是否打乱键盘按键的顺序
      random: {
        type: Boolean,
        default: false
      }
    }
  };
  const _sfc_main$6 = {
    mixins: [mpMixin, mixin, props$2],
    emits: ["backspace", "change"],
    data() {
      return {
        backspace: "backspace",
        // 退格键内容
        dot: ".",
        // 点
        timer: null,
        // 长按多次删除的事件监听
        cardX: "X"
        // 身份证的X符号
      };
    },
    computed: {
      // 键盘需要显示的内容
      numList() {
        if (this.dotDisabled && this.mode == "number") {
          if (!this.random) {
            return [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
          } else {
            return this.$uv.randomArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]);
          }
        } else if (!this.dotDisabled && this.mode == "number") {
          if (!this.random) {
            return [1, 2, 3, 4, 5, 6, 7, 8, 9, this.dot, 0];
          } else {
            return this.$uv.randomArray([1, 2, 3, 4, 5, 6, 7, 8, 9, this.dot, 0]);
          }
        } else if (this.mode == "card") {
          if (!this.random) {
            return [1, 2, 3, 4, 5, 6, 7, 8, 9, this.cardX, 0];
          } else {
            return this.$uv.randomArray([1, 2, 3, 4, 5, 6, 7, 8, 9, this.cardX, 0]);
          }
        }
      },
      // 按键的样式，在非乱序&&数字键盘&&不显示点按钮时，index为9时，按键占位两个空间
      itemStyle() {
        return (index2) => {
          let style = {};
          if (this.mode == "number" && this.dotDisabled && index2 == 9)
            style.width = "464rpx";
          return style;
        };
      },
      // 是否让按键显示灰色，只在非乱序&&数字键盘&&且允许点按键的时候
      btnBgGray() {
        return (index2) => {
          if (!this.random && index2 == 9 && (this.mode != "number" || this.mode == "number" && !this.dotDisabled))
            return true;
          else
            return false;
        };
      }
    },
    created() {
    },
    methods: {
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
      },
      // 获取键盘显示的内容
      keyboardClick(val) {
        if (!this.dotDisabled && val != this.dot && val != this.cardX)
          val = Number(val);
        this.$emit("change", val);
      }
    }
  };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_icon = resolveEasycom(vue.resolveDynamicComponent("uv-icon"), __easycom_0$5);
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "uv-keyboard",
        onTouchmove: _cache[2] || (_cache[2] = vue.withModifiers((...args) => _ctx.noop && _ctx.noop(...args), ["stop", "prevent"]))
      },
      [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($options.numList, (item, index2) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "uv-keyboard__button-wrapper",
              key: index2
            }, [
              vue.createElementVNode("view", {
                class: "uv-keyboard__button-wrapper__button",
                style: vue.normalizeStyle([$options.itemStyle(index2)]),
                onClick: ($event) => $options.keyboardClick(item),
                "hover-class": "uv-hover-class",
                "hover-stay-time": 200
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "uv-keyboard__button-wrapper__button__text" },
                  vue.toDisplayString(item),
                  1
                  /* TEXT */
                )
              ], 12, ["onClick"])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        vue.createElementVNode("view", { class: "uv-keyboard__button-wrapper" }, [
          vue.createElementVNode(
            "view",
            {
              class: "uv-keyboard__button-wrapper__button uv-keyboard__button-wrapper__button--gray",
              "hover-class": "uv-hover-class",
              "hover-stay-time": 200,
              onTouchstart: _cache[0] || (_cache[0] = vue.withModifiers((...args) => $options.backspaceClick && $options.backspaceClick(...args), ["stop"])),
              onTouchend: _cache[1] || (_cache[1] = (...args) => $options.clearTimer && $options.clearTimer(...args))
            },
            [
              vue.createVNode(_component_uv_icon, {
                name: "backspace",
                color: "#303133",
                size: "28"
              })
            ],
            32
            /* NEED_HYDRATION */
          )
        ])
      ],
      32
      /* NEED_HYDRATION */
    );
  }
  const __easycom_0$1 = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-ac786518"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-keyboard/components/uv-keyboard-number/uv-keyboard-number.vue"]]);
  const props$1 = {
    props: {
      // 是否打乱键盘按键的顺序
      random: {
        type: Boolean,
        default: false
      },
      // 输入一个中文后，是否自动切换到英文
      autoChange: {
        type: Boolean,
        default: false
      },
      // 被禁用的键
      disKeys: {
        type: Array,
        default: () => []
      },
      // 是否自定义abc
      customabc: {
        type: Boolean,
        default: false
      }
    }
  };
  const _sfc_main$5 = {
    name: "uv-keyboard",
    mixins: [mpMixin, mixin, props$1],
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
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_icon = resolveEasycom(vue.resolveDynamicComponent("uv-icon"), __easycom_0$5);
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "uv-keyboard",
        onTouchmove: _cache[3] || (_cache[3] = vue.withModifiers((...args) => _ctx.noop && _ctx.noop(...args), ["stop", "prevent"]))
      },
      [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.abc ? $options.engKeyBoardList : $options.areaList, (group, i) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: i,
              class: vue.normalizeClass(["uv-keyboard__button", [i + 1 === 4 && "uv-keyboard__button--center"]]),
              index: i
            }, [
              i === 3 ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "uv-keyboard__button__inner-wrapper"
              }, [
                vue.createElementVNode("view", {
                  class: "uv-keyboard__button__inner-wrapper__left",
                  "hover-class": "uv-hover-class",
                  "hover-stay-time": 200,
                  onClick: _cache[0] || (_cache[0] = (...args) => $options.changeCarInputMode && $options.changeCarInputMode(...args))
                }, [
                  vue.renderSlot(_ctx.$slots, "default", {}, () => [
                    !_ctx.customabc ? (vue.openBlock(), vue.createElementBlock(
                      vue.Fragment,
                      { key: 0 },
                      [
                        vue.createElementVNode(
                          "text",
                          {
                            class: vue.normalizeClass(["uv-keyboard__button__inner-wrapper__left__lang", [!$data.abc && "uv-keyboard__button__inner-wrapper__left__lang--active"]])
                          },
                          "中",
                          2
                          /* CLASS */
                        ),
                        vue.createElementVNode("text", { class: "uv-keyboard__button__inner-wrapper__left__line" }, "/"),
                        vue.createElementVNode(
                          "text",
                          {
                            class: vue.normalizeClass(["uv-keyboard__button__inner-wrapper__left__lang", [$data.abc && "uv-keyboard__button__inner-wrapper__left__lang--active"]])
                          },
                          "英",
                          2
                          /* CLASS */
                        )
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    )) : vue.createCommentVNode("v-if", true)
                  ], true)
                ])
              ])) : vue.createCommentVNode("v-if", true),
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList(group, (item, j) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    class: "uv-keyboard__button__inner-wrapper",
                    key: j
                  }, [
                    vue.createElementVNode("view", {
                      class: vue.normalizeClass(["uv-keyboard__button__inner-wrapper__inner", { "uv-keyboard__button__inner-wrapper__inner--disabled": $options.isDisabled(i, j) }]),
                      "hover-stay-time": 200,
                      onClick: ($event) => $options.carInputClick(i, j),
                      "hover-class": $options.isDisabled(i, j) ? "none" : "uv-hover-class"
                    }, [
                      vue.createElementVNode(
                        "text",
                        { class: "uv-keyboard__button__inner-wrapper__inner__text" },
                        vue.toDisplayString(item),
                        1
                        /* TEXT */
                      )
                    ], 10, ["onClick", "hover-class"]),
                    $options.isDisabled(i, j) ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 0,
                      class: "uv-keyboard__button__inner-wrapper__disabled--mask"
                    })) : vue.createCommentVNode("v-if", true)
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              )),
              i === 3 ? (vue.openBlock(), vue.createElementBlock(
                "view",
                {
                  key: 1,
                  onTouchstart: _cache[1] || (_cache[1] = (...args) => $options.backspaceClick && $options.backspaceClick(...args)),
                  onTouchend: _cache[2] || (_cache[2] = (...args) => $options.clearTimer && $options.clearTimer(...args)),
                  class: "uv-keyboard__button__inner-wrapper"
                },
                [
                  vue.createElementVNode("view", {
                    class: "uv-keyboard__button__inner-wrapper__right",
                    "hover-class": "uv-hover-class",
                    "hover-stay-time": 200
                  }, [
                    vue.createVNode(_component_uv_icon, {
                      size: "28",
                      name: "backspace",
                      color: "#303133"
                    })
                  ])
                ],
                32
                /* NEED_HYDRATION */
              )) : vue.createCommentVNode("v-if", true)
            ], 10, ["index"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ],
      32
      /* NEED_HYDRATION */
    );
  }
  const __easycom_1$1 = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__scopeId", "data-v-3460c081"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-keyboard/components/uv-keyboard-car/uv-keyboard-car.vue"]]);
  const props = {
    props: {
      // 键盘的类型，number-数字键盘，card-身份证键盘，car-车牌号键盘
      mode: {
        type: String,
        default: "number"
      },
      // 是否显示键盘的"."符号
      dotDisabled: {
        type: Boolean,
        default: false
      },
      // 是否显示顶部工具条
      tooltip: {
        type: Boolean,
        default: true
      },
      // 是否显示工具条中间的提示
      showTips: {
        type: Boolean,
        default: true
      },
      // 工具条中间的提示文字
      tips: {
        type: String,
        default: ""
      },
      // 是否显示工具条左边的"取消"按钮
      showCancel: {
        type: Boolean,
        default: true
      },
      // 是否显示工具条右边的"完成"按钮
      showConfirm: {
        type: Boolean,
        default: true
      },
      // 是否打乱键盘按键的顺序
      random: {
        type: Boolean,
        default: false
      },
      // 是否开启底部安全区适配，开启的话，会在iPhoneX机型底部添加一定的内边距
      safeAreaInsetBottom: {
        type: Boolean,
        default: true
      },
      // 是否允许通过点击遮罩关闭键盘
      closeOnClickOverlay: {
        type: Boolean,
        default: true
      },
      // 是否允许点击确认按钮关闭组件
      closeOnClickConfirm: {
        type: Boolean,
        default: true
      },
      // 是否显示遮罩，某些时候数字键盘时，用户希望看到自己的数值，所以可能不想要遮罩
      overlay: {
        type: Boolean,
        default: true
      },
      // z-index值
      zIndex: {
        type: [String, Number],
        default: 10075
      },
      // 取消按钮的文字
      cancelText: {
        type: String,
        default: "取消"
      },
      // 确认按钮的文字
      confirmText: {
        type: String,
        default: "确定"
      },
      // 输入一个中文后，是否自动切换到英文
      autoChange: {
        type: Boolean,
        default: false
      },
      // 被禁用的键
      disKeys: {
        type: Array,
        default: () => []
      },
      // 是否自定义abc
      customabc: {
        type: Boolean,
        default: false
      },
      ...(_v = (_u = uni.$uv) == null ? void 0 : _u.props) == null ? void 0 : _v.keyboard
    }
  };
  const _sfc_main$4 = {
    name: "uv-keyboard",
    mixins: [mpMixin, mixin, props],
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
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_keyboard_number = resolveEasycom(vue.resolveDynamicComponent("uv-keyboard-number"), __easycom_0$1);
    const _component_uv_keyboard_car = resolveEasycom(vue.resolveDynamicComponent("uv-keyboard-car"), __easycom_1$1);
    const _component_uv_popup = resolveEasycom(vue.resolveDynamicComponent("uv-popup"), __easycom_2$2);
    return vue.openBlock(), vue.createBlock(_component_uv_popup, {
      ref: "keyboardPopup",
      mode: "bottom",
      overlay: _ctx.overlay,
      closeOnClickOverlay: _ctx.closeOnClickOverlay,
      safeAreaInsetBottom: _ctx.safeAreaInsetBottom,
      zIndex: _ctx.zIndex,
      customStyle: { backgroundColor: "rgb(214, 218, 220)" },
      onChange: $options.popupChange
    }, {
      default: vue.withCtx(() => [
        vue.createElementVNode("view", { class: "uv-keyboard" }, [
          vue.renderSlot(_ctx.$slots, "default", {}, void 0, true),
          _ctx.tooltip ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "uv-keyboard__tooltip"
          }, [
            vue.createElementVNode("view", {
              "hover-class": "uv-hover-class",
              "hover-stay-time": 100
            }, [
              _ctx.showCancel ? (vue.openBlock(), vue.createElementBlock(
                "text",
                {
                  key: 0,
                  class: "uv-keyboard__tooltip__item uv-keyboard__tooltip__cancel",
                  onClick: _cache[0] || (_cache[0] = (...args) => $options.onCancel && $options.onCancel(...args))
                },
                vue.toDisplayString(_ctx.showCancel && _ctx.cancelText),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true)
            ]),
            vue.createElementVNode("view", null, [
              _ctx.showTips ? (vue.openBlock(), vue.createElementBlock(
                "text",
                {
                  key: 0,
                  class: "uv-keyboard__tooltip__item uv-keyboard__tooltip__tips"
                },
                vue.toDisplayString(_ctx.tips ? _ctx.tips : _ctx.mode == "number" ? "数字键盘" : _ctx.mode == "card" ? "身份证键盘" : "车牌号键盘"),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true)
            ]),
            vue.createElementVNode("view", {
              "hover-class": "uv-hover-class",
              "hover-stay-time": 100
            }, [
              _ctx.showConfirm ? (vue.openBlock(), vue.createElementBlock(
                "text",
                {
                  key: 0,
                  onClick: _cache[1] || (_cache[1] = (...args) => $options.onConfirm && $options.onConfirm(...args)),
                  class: "uv-keyboard__tooltip__item uv-keyboard__tooltip__submit",
                  "hover-class": "uv-hover-class"
                },
                vue.toDisplayString(_ctx.showConfirm && _ctx.confirmText),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true)
            ])
          ])) : vue.createCommentVNode("v-if", true),
          _ctx.mode == "number" || _ctx.mode == "card" ? (vue.openBlock(), vue.createBlock(_component_uv_keyboard_number, {
            key: 1,
            random: _ctx.random,
            onBackspace: $options.backspace,
            onChange: $options.change,
            mode: _ctx.mode,
            dotDisabled: _ctx.dotDisabled
          }, null, 8, ["random", "onBackspace", "onChange", "mode", "dotDisabled"])) : (vue.openBlock(), vue.createBlock(_component_uv_keyboard_car, {
            key: 2,
            ref: "uvKeyboardCarRef",
            random: _ctx.random,
            autoChange: _ctx.autoChange,
            disKeys: _ctx.disKeys,
            customabc: _ctx.customabc,
            onBackspace: $options.backspace,
            onChange: $options.change,
            onChangeCarInputMode: $options.changeCarInputMode
          }, {
            default: vue.withCtx(() => [
              vue.renderSlot(_ctx.$slots, "abc", {}, void 0, true)
            ]),
            _: 3
            /* FORWARDED */
          }, 8, ["random", "autoChange", "disKeys", "customabc", "onBackspace", "onChange", "onChangeCarInputMode"]))
        ])
      ]),
      _: 3
      /* FORWARDED */
    }, 8, ["overlay", "closeOnClickOverlay", "safeAreaInsetBottom", "zIndex", "customStyle", "onChange"]);
  }
  const __easycom_0 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-7eb5d0db"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/uv-keyboard/components/uv-keyboard/uv-keyboard.vue"]]);
  const addresData = [{ c: "110000", n: "北京市", d: [{ c: "110101", n: "东城区" }, { c: "110102", n: "西城区" }, { c: "110105", n: "朝阳区" }, { c: "110106", n: "丰台区" }, { c: "110107", n: "石景山区" }, { c: "110108", n: "海淀区" }, { c: "110109", n: "门头沟区" }, { c: "110111", n: "房山区" }, { c: "110112", n: "通州区" }, { c: "110113", n: "顺义区" }, { c: "110114", n: "昌平区" }, { c: "110115", n: "大兴区" }, { c: "110116", n: "怀柔区" }, { c: "110117", n: "平谷区" }, { c: "110118", n: "密云区" }, { c: "110119", n: "延庆区" }] }, { c: "120000", n: "天津市", d: [{ c: "120101", n: "和平区" }, { c: "120102", n: "河东区" }, { c: "120103", n: "河西区" }, { c: "120104", n: "南开区" }, { c: "120105", n: "河北区" }, { c: "120106", n: "红桥区" }, { c: "120110", n: "东丽区" }, { c: "120111", n: "西青区" }, { c: "120112", n: "津南区" }, { c: "120113", n: "北辰区" }, { c: "120114", n: "武清区" }, { c: "120115", n: "宝坻区" }, { c: "120116", n: "滨海新区" }, { c: "120117", n: "宁河区" }, { c: "120118", n: "静海区" }, { c: "120119", n: "蓟州区" }] }, { c: "130000", n: "河北省", d: [{ c: "130100", n: "石家庄市", d: [{ c: "130102", n: "长安区" }, { c: "130104", n: "桥西区" }, { c: "130105", n: "新华区" }, { c: "130107", n: "井陉矿区" }, { c: "130108", n: "裕华区" }, { c: "130109", n: "藁城区" }, { c: "130110", n: "鹿泉区" }, { c: "130111", n: "栾城区" }, { c: "130121", n: "井陉县" }, { c: "130123", n: "正定县" }, { c: "130125", n: "行唐县" }, { c: "130126", n: "灵寿县" }, { c: "130127", n: "高邑县" }, { c: "130128", n: "深泽县" }, { c: "130129", n: "赞皇县" }, { c: "130130", n: "无极县" }, { c: "130131", n: "平山县" }, { c: "130132", n: "元氏县" }, { c: "130133", n: "赵县" }, { c: "130181", n: "辛集市" }, { c: "130183", n: "晋州市" }, { c: "130184", n: "新乐市" }, { c: "130101", n: "市辖区" }, { c: "130171", n: "石家庄高新技术产业开发区" }, { c: "130172", n: "石家庄循环化工园区" }] }, { c: "130200", n: "唐山市", d: [{ c: "130202", n: "路南区" }, { c: "130203", n: "路北区" }, { c: "130204", n: "古冶区" }, { c: "130205", n: "开平区" }, { c: "130207", n: "丰南区" }, { c: "130208", n: "丰润区" }, { c: "130209", n: "曹妃甸区" }, { c: "130224", n: "滦南县" }, { c: "130225", n: "乐亭县" }, { c: "130227", n: "迁西县" }, { c: "130229", n: "玉田县" }, { c: "130281", n: "遵化市" }, { c: "130283", n: "迁安市" }, { c: "130284", n: "滦州市" }, { c: "130201", n: "市辖区" }, { c: "130271", n: "河北唐山芦台经济开发区" }, { c: "130272", n: "唐山市汉沽管理区" }, { c: "130273", n: "唐山高新技术产业开发区" }, { c: "130274", n: "河北唐山海港经济开发区" }] }, { c: "130300", n: "秦皇岛市", d: [{ c: "130302", n: "海港区" }, { c: "130303", n: "山海关区" }, { c: "130304", n: "北戴河区" }, { c: "130306", n: "抚宁区" }, { c: "130321", n: "青龙满族自治县" }, { c: "130322", n: "昌黎县" }, { c: "130324", n: "卢龙县" }, { c: "130301", n: "市辖区" }, { c: "130371", n: "秦皇岛市经济技术开发区" }, { c: "130372", n: "北戴河新区" }] }, { c: "130400", n: "邯郸市", d: [{ c: "130402", n: "邯山区" }, { c: "130403", n: "丛台区" }, { c: "130404", n: "复兴区" }, { c: "130406", n: "峰峰矿区" }, { c: "130407", n: "肥乡区" }, { c: "130408", n: "永年区" }, { c: "130423", n: "临漳县" }, { c: "130424", n: "成安县" }, { c: "130425", n: "大名县" }, { c: "130426", n: "涉县" }, { c: "130427", n: "磁县" }, { c: "130430", n: "邱县" }, { c: "130431", n: "鸡泽县" }, { c: "130432", n: "广平县" }, { c: "130433", n: "馆陶县" }, { c: "130434", n: "魏县" }, { c: "130435", n: "曲周县" }, { c: "130481", n: "武安市" }, { c: "130401", n: "市辖区" }, { c: "130471", n: "邯郸经济技术开发区" }, { c: "130473", n: "邯郸冀南新区" }] }, { c: "130500", n: "邢台市", d: [{ c: "130502", n: "襄都区" }, { c: "130503", n: "信都区" }, { c: "130505", n: "任泽区" }, { c: "130506", n: "南和区" }, { c: "130522", n: "临城县" }, { c: "130523", n: "内丘县" }, { c: "130524", n: "柏乡县" }, { c: "130525", n: "隆尧县" }, { c: "130528", n: "宁晋县" }, { c: "130529", n: "巨鹿县" }, { c: "130530", n: "新河县" }, { c: "130531", n: "广宗县" }, { c: "130532", n: "平乡县" }, { c: "130533", n: "威县" }, { c: "130534", n: "清河县" }, { c: "130535", n: "临西县" }, { c: "130581", n: "南宫市" }, { c: "130582", n: "沙河市" }, { c: "130501", n: "市辖区" }, { c: "130571", n: "河北邢台经济开发区" }] }, { c: "130600", n: "保定市", d: [{ c: "130602", n: "竞秀区" }, { c: "130606", n: "莲池区" }, { c: "130607", n: "满城区" }, { c: "130608", n: "清苑区" }, { c: "130609", n: "徐水区" }, { c: "130623", n: "涞水县" }, { c: "130624", n: "阜平县" }, { c: "130626", n: "定兴县" }, { c: "130627", n: "唐县" }, { c: "130628", n: "高阳县" }, { c: "130629", n: "容城县" }, { c: "130630", n: "涞源县" }, { c: "130631", n: "望都县" }, { c: "130632", n: "安新县" }, { c: "130633", n: "易县" }, { c: "130634", n: "曲阳县" }, { c: "130635", n: "蠡县" }, { c: "130636", n: "顺平县" }, { c: "130637", n: "博野县" }, { c: "130638", n: "雄县" }, { c: "130681", n: "涿州市" }, { c: "130682", n: "定州市" }, { c: "130683", n: "安国市" }, { c: "130684", n: "高碑店市" }, { c: "130601", n: "市辖区" }, { c: "130671", n: "保定高新技术产业开发区" }, { c: "130672", n: "保定白沟新城" }] }, { c: "130700", n: "张家口市", d: [{ c: "130702", n: "桥东区" }, { c: "130703", n: "桥西区" }, { c: "130705", n: "宣化区" }, { c: "130706", n: "下花园区" }, { c: "130708", n: "万全区" }, { c: "130709", n: "崇礼区" }, { c: "130722", n: "张北县" }, { c: "130723", n: "康保县" }, { c: "130724", n: "沽源县" }, { c: "130725", n: "尚义县" }, { c: "130726", n: "蔚县" }, { c: "130727", n: "阳原县" }, { c: "130728", n: "怀安县" }, { c: "130730", n: "怀来县" }, { c: "130731", n: "涿鹿县" }, { c: "130732", n: "赤城县" }, { c: "130701", n: "市辖区" }, { c: "130771", n: "张家口经济开发区" }, { c: "130772", n: "张家口市察北管理区" }, { c: "130773", n: "张家口市塞北管理区" }] }, { c: "130800", n: "承德市", d: [{ c: "130802", n: "双桥区" }, { c: "130803", n: "双滦区" }, { c: "130804", n: "鹰手营子矿区" }, { c: "130821", n: "承德县" }, { c: "130822", n: "兴隆县" }, { c: "130824", n: "滦平县" }, { c: "130825", n: "隆化县" }, { c: "130826", n: "丰宁满族自治县" }, { c: "130827", n: "宽城满族自治县" }, { c: "130828", n: "围场满族蒙古族自治县" }, { c: "130881", n: "平泉市" }, { c: "130801", n: "市辖区" }, { c: "130871", n: "承德高新技术产业开发区" }] }, { c: "130900", n: "沧州市", d: [{ c: "130902", n: "新华区" }, { c: "130903", n: "运河区" }, { c: "130921", n: "沧县" }, { c: "130922", n: "青县" }, { c: "130923", n: "东光县" }, { c: "130924", n: "海兴县" }, { c: "130925", n: "盐山县" }, { c: "130926", n: "肃宁县" }, { c: "130927", n: "南皮县" }, { c: "130928", n: "吴桥县" }, { c: "130929", n: "献县" }, { c: "130930", n: "孟村回族自治县" }, { c: "130981", n: "泊头市" }, { c: "130982", n: "任丘市" }, { c: "130983", n: "黄骅市" }, { c: "130984", n: "河间市" }, { c: "130901", n: "市辖区" }, { c: "130971", n: "河北沧州经济开发区" }, { c: "130972", n: "沧州高新技术产业开发区" }, { c: "130973", n: "沧州渤海新区" }] }, { c: "131000", n: "廊坊市", d: [{ c: "131002", n: "安次区" }, { c: "131003", n: "广阳区" }, { c: "131022", n: "固安县" }, { c: "131023", n: "永清县" }, { c: "131024", n: "香河县" }, { c: "131025", n: "大城县" }, { c: "131026", n: "文安县" }, { c: "131028", n: "大厂回族自治县" }, { c: "131081", n: "霸州市" }, { c: "131082", n: "三河市" }, { c: "131001", n: "市辖区" }, { c: "131071", n: "廊坊经济技术开发区" }] }, { c: "131100", n: "衡水市", d: [{ c: "131102", n: "桃城区" }, { c: "131103", n: "冀州区" }, { c: "131121", n: "枣强县" }, { c: "131122", n: "武邑县" }, { c: "131123", n: "武强县" }, { c: "131124", n: "饶阳县" }, { c: "131125", n: "安平县" }, { c: "131126", n: "故城县" }, { c: "131127", n: "景县" }, { c: "131128", n: "阜城县" }, { c: "131182", n: "深州市" }, { c: "131101", n: "市辖区" }, { c: "131171", n: "河北衡水高新技术产业开发区" }, { c: "131172", n: "衡水滨湖新区" }] }] }, { c: "140000", n: "山西省", d: [{ c: "140100", n: "太原市", d: [{ c: "140105", n: "小店区" }, { c: "140106", n: "迎泽区" }, { c: "140107", n: "杏花岭区" }, { c: "140108", n: "尖草坪区" }, { c: "140109", n: "万柏林区" }, { c: "140110", n: "晋源区" }, { c: "140121", n: "清徐县" }, { c: "140122", n: "阳曲县" }, { c: "140123", n: "娄烦县" }, { c: "140181", n: "古交市" }, { c: "140101", n: "市辖区" }, { c: "140171", n: "山西转型综合改革示范区" }] }, { c: "140200", n: "大同市", d: [{ c: "140212", n: "新荣区" }, { c: "140213", n: "平城区" }, { c: "140214", n: "云冈区" }, { c: "140215", n: "云州区" }, { c: "140221", n: "阳高县" }, { c: "140222", n: "天镇县" }, { c: "140223", n: "广灵县" }, { c: "140224", n: "灵丘县" }, { c: "140225", n: "浑源县" }, { c: "140226", n: "左云县" }, { c: "140201", n: "市辖区" }, { c: "140271", n: "山西大同经济开发区" }] }, { c: "140300", n: "阳泉市", d: [{ c: "140302", n: "城区" }, { c: "140303", n: "矿区" }, { c: "140311", n: "郊区" }, { c: "140321", n: "平定县" }, { c: "140322", n: "盂县" }, { c: "140301", n: "市辖区" }] }, { c: "140400", n: "长治市", d: [{ c: "140403", n: "潞州区" }, { c: "140404", n: "上党区" }, { c: "140405", n: "屯留区" }, { c: "140406", n: "潞城区" }, { c: "140423", n: "襄垣县" }, { c: "140425", n: "平顺县" }, { c: "140426", n: "黎城县" }, { c: "140427", n: "壶关县" }, { c: "140428", n: "长子县" }, { c: "140429", n: "武乡县" }, { c: "140430", n: "沁县" }, { c: "140431", n: "沁源县" }, { c: "140401", n: "市辖区" }, { c: "140471", n: "山西长治高新技术产业园区" }] }, { c: "140500", n: "晋城市", d: [{ c: "140502", n: "城区" }, { c: "140521", n: "沁水县" }, { c: "140522", n: "阳城县" }, { c: "140524", n: "陵川县" }, { c: "140525", n: "泽州县" }, { c: "140581", n: "高平市" }, { c: "140501", n: "市辖区" }] }, { c: "140600", n: "朔州市", d: [{ c: "140602", n: "朔城区" }, { c: "140603", n: "平鲁区" }, { c: "140621", n: "山阴县" }, { c: "140622", n: "应县" }, { c: "140623", n: "右玉县" }, { c: "140681", n: "怀仁市" }, { c: "140601", n: "市辖区" }, { c: "140671", n: "山西朔州经济开发区" }] }, { c: "140700", n: "晋中市", d: [{ c: "140702", n: "榆次区" }, { c: "140703", n: "太谷区" }, { c: "140721", n: "榆社县" }, { c: "140722", n: "左权县" }, { c: "140723", n: "和顺县" }, { c: "140724", n: "昔阳县" }, { c: "140725", n: "寿阳县" }, { c: "140727", n: "祁县" }, { c: "140728", n: "平遥县" }, { c: "140729", n: "灵石县" }, { c: "140781", n: "介休市" }, { c: "140701", n: "市辖区" }] }, { c: "140800", n: "运城市", d: [{ c: "140802", n: "盐湖区" }, { c: "140821", n: "临猗县" }, { c: "140822", n: "万荣县" }, { c: "140823", n: "闻喜县" }, { c: "140824", n: "稷山县" }, { c: "140825", n: "新绛县" }, { c: "140826", n: "绛县" }, { c: "140827", n: "垣曲县" }, { c: "140828", n: "夏县" }, { c: "140829", n: "平陆县" }, { c: "140830", n: "芮城县" }, { c: "140881", n: "永济市" }, { c: "140882", n: "河津市" }, { c: "140801", n: "市辖区" }] }, { c: "140900", n: "忻州市", d: [{ c: "140902", n: "忻府区" }, { c: "140921", n: "定襄县" }, { c: "140922", n: "五台县" }, { c: "140923", n: "代县" }, { c: "140924", n: "繁峙县" }, { c: "140925", n: "宁武县" }, { c: "140926", n: "静乐县" }, { c: "140927", n: "神池县" }, { c: "140928", n: "五寨县" }, { c: "140929", n: "岢岚县" }, { c: "140930", n: "河曲县" }, { c: "140931", n: "保德县" }, { c: "140932", n: "偏关县" }, { c: "140981", n: "原平市" }, { c: "140901", n: "市辖区" }, { c: "140971", n: "五台山风景名胜区" }] }, { c: "141000", n: "临汾市", d: [{ c: "141002", n: "尧都区" }, { c: "141021", n: "曲沃县" }, { c: "141022", n: "翼城县" }, { c: "141023", n: "襄汾县" }, { c: "141024", n: "洪洞县" }, { c: "141025", n: "古县" }, { c: "141026", n: "安泽县" }, { c: "141027", n: "浮山县" }, { c: "141028", n: "吉县" }, { c: "141029", n: "乡宁县" }, { c: "141030", n: "大宁县" }, { c: "141031", n: "隰县" }, { c: "141032", n: "永和县" }, { c: "141033", n: "蒲县" }, { c: "141034", n: "汾西县" }, { c: "141081", n: "侯马市" }, { c: "141082", n: "霍州市" }, { c: "141001", n: "市辖区" }] }, { c: "141100", n: "吕梁市", d: [{ c: "141102", n: "离石区" }, { c: "141121", n: "文水县" }, { c: "141122", n: "交城县" }, { c: "141123", n: "兴县" }, { c: "141124", n: "临县" }, { c: "141125", n: "柳林县" }, { c: "141126", n: "石楼县" }, { c: "141127", n: "岚县" }, { c: "141128", n: "方山县" }, { c: "141129", n: "中阳县" }, { c: "141130", n: "交口县" }, { c: "141181", n: "孝义市" }, { c: "141182", n: "汾阳市" }, { c: "141101", n: "市辖区" }] }] }, { c: "150000", n: "内蒙古自治区", d: [{ c: "150100", n: "呼和浩特市", d: [{ c: "150102", n: "新城区" }, { c: "150103", n: "回民区" }, { c: "150104", n: "玉泉区" }, { c: "150105", n: "赛罕区" }, { c: "150121", n: "土默特左旗" }, { c: "150122", n: "托克托县" }, { c: "150123", n: "和林格尔县" }, { c: "150124", n: "清水河县" }, { c: "150125", n: "武川县" }, { c: "150101", n: "市辖区" }, { c: "150172", n: "呼和浩特经济技术开发区" }] }, { c: "150200", n: "包头市", d: [{ c: "150202", n: "东河区" }, { c: "150203", n: "昆都仑区" }, { c: "150204", n: "青山区" }, { c: "150205", n: "石拐区" }, { c: "150206", n: "白云鄂博矿区" }, { c: "150207", n: "九原区" }, { c: "150221", n: "土默特右旗" }, { c: "150222", n: "固阳县" }, { c: "150223", n: "达尔罕茂明安联合旗" }, { c: "150201", n: "市辖区" }, { c: "150271", n: "包头稀土高新技术产业开发区" }] }, { c: "150300", n: "乌海市", d: [{ c: "150302", n: "海勃湾区" }, { c: "150303", n: "海南区" }, { c: "150304", n: "乌达区" }, { c: "150301", n: "市辖区" }] }, { c: "150400", n: "赤峰市", d: [{ c: "150402", n: "红山区" }, { c: "150403", n: "元宝山区" }, { c: "150404", n: "松山区" }, { c: "150421", n: "阿鲁科尔沁旗" }, { c: "150422", n: "巴林左旗" }, { c: "150423", n: "巴林右旗" }, { c: "150424", n: "林西县" }, { c: "150425", n: "克什克腾旗" }, { c: "150426", n: "翁牛特旗" }, { c: "150428", n: "喀喇沁旗" }, { c: "150429", n: "宁城县" }, { c: "150430", n: "敖汉旗" }, { c: "150401", n: "市辖区" }] }, { c: "150500", n: "通辽市", d: [{ c: "150502", n: "科尔沁区" }, { c: "150521", n: "科尔沁左翼中旗" }, { c: "150522", n: "科尔沁左翼后旗" }, { c: "150523", n: "开鲁县" }, { c: "150524", n: "库伦旗" }, { c: "150525", n: "奈曼旗" }, { c: "150526", n: "扎鲁特旗" }, { c: "150581", n: "霍林郭勒市" }, { c: "150501", n: "市辖区" }, { c: "150571", n: "通辽经济技术开发区" }] }, { c: "150600", n: "鄂尔多斯市", d: [{ c: "150602", n: "东胜区" }, { c: "150603", n: "康巴什区" }, { c: "150621", n: "达拉特旗" }, { c: "150622", n: "准格尔旗" }, { c: "150623", n: "鄂托克前旗" }, { c: "150624", n: "鄂托克旗" }, { c: "150625", n: "杭锦旗" }, { c: "150626", n: "乌审旗" }, { c: "150627", n: "伊金霍洛旗" }, { c: "150601", n: "市辖区" }] }, { c: "150700", n: "呼伦贝尔市", d: [{ c: "150702", n: "海拉尔区" }, { c: "150703", n: "扎赉诺尔区" }, { c: "150721", n: "阿荣旗" }, { c: "150722", n: "莫力达瓦达斡尔族自治旗" }, { c: "150723", n: "鄂伦春自治旗" }, { c: "150724", n: "鄂温克族自治旗" }, { c: "150725", n: "陈巴尔虎旗" }, { c: "150726", n: "新巴尔虎左旗" }, { c: "150727", n: "新巴尔虎右旗" }, { c: "150781", n: "满洲里市" }, { c: "150782", n: "牙克石市" }, { c: "150783", n: "扎兰屯市" }, { c: "150784", n: "额尔古纳市" }, { c: "150785", n: "根河市" }, { c: "150701", n: "市辖区" }] }, { c: "150800", n: "巴彦淖尔市", d: [{ c: "150802", n: "临河区" }, { c: "150821", n: "五原县" }, { c: "150822", n: "磴口县" }, { c: "150823", n: "乌拉特前旗" }, { c: "150824", n: "乌拉特中旗" }, { c: "150825", n: "乌拉特后旗" }, { c: "150826", n: "杭锦后旗" }, { c: "150801", n: "市辖区" }] }, { c: "150900", n: "乌兰察布市", d: [{ c: "150902", n: "集宁区" }, { c: "150921", n: "卓资县" }, { c: "150922", n: "化德县" }, { c: "150923", n: "商都县" }, { c: "150924", n: "兴和县" }, { c: "150925", n: "凉城县" }, { c: "150926", n: "察哈尔右翼前旗" }, { c: "150927", n: "察哈尔右翼中旗" }, { c: "150928", n: "察哈尔右翼后旗" }, { c: "150929", n: "四子王旗" }, { c: "150981", n: "丰镇市" }, { c: "150901", n: "市辖区" }] }, { c: "152200", n: "兴安盟", d: [{ c: "152201", n: "乌兰浩特市" }, { c: "152202", n: "阿尔山市" }, { c: "152221", n: "科尔沁右翼前旗" }, { c: "152222", n: "科尔沁右翼中旗" }, { c: "152223", n: "扎赉特旗" }, { c: "152224", n: "突泉县" }] }, { c: "152500", n: "锡林郭勒盟", d: [{ c: "152501", n: "二连浩特市" }, { c: "152502", n: "锡林浩特市" }, { c: "152522", n: "阿巴嘎旗" }, { c: "152523", n: "苏尼特左旗" }, { c: "152524", n: "苏尼特右旗" }, { c: "152525", n: "东乌珠穆沁旗" }, { c: "152526", n: "西乌珠穆沁旗" }, { c: "152527", n: "太仆寺旗" }, { c: "152528", n: "镶黄旗" }, { c: "152529", n: "正镶白旗" }, { c: "152530", n: "正蓝旗" }, { c: "152531", n: "多伦县" }, { c: "152571", n: "乌拉盖管委会" }] }, { c: "152900", n: "阿拉善盟", d: [{ c: "152921", n: "阿拉善左旗" }, { c: "152922", n: "阿拉善右旗" }, { c: "152923", n: "额济纳旗" }, { c: "152971", n: "内蒙古阿拉善高新技术产业开发区" }] }] }, { c: "210000", n: "辽宁省", d: [{ c: "210100", n: "沈阳市", d: [{ c: "210102", n: "和平区" }, { c: "210103", n: "沈河区" }, { c: "210104", n: "大东区" }, { c: "210105", n: "皇姑区" }, { c: "210106", n: "铁西区" }, { c: "210111", n: "苏家屯区" }, { c: "210112", n: "浑南区" }, { c: "210113", n: "沈北新区" }, { c: "210114", n: "于洪区" }, { c: "210115", n: "辽中区" }, { c: "210123", n: "康平县" }, { c: "210124", n: "法库县" }, { c: "210181", n: "新民市" }, { c: "210101", n: "市辖区" }] }, { c: "210200", n: "大连市", d: [{ c: "210202", n: "中山区" }, { c: "210203", n: "西岗区" }, { c: "210204", n: "沙河口区" }, { c: "210211", n: "甘井子区" }, { c: "210212", n: "旅顺口区" }, { c: "210213", n: "金州区" }, { c: "210214", n: "普兰店区" }, { c: "210224", n: "长海县" }, { c: "210281", n: "瓦房店市" }, { c: "210283", n: "庄河市" }, { c: "210201", n: "市辖区" }] }, { c: "210300", n: "鞍山市", d: [{ c: "210302", n: "铁东区" }, { c: "210303", n: "铁西区" }, { c: "210304", n: "立山区" }, { c: "210311", n: "千山区" }, { c: "210321", n: "台安县" }, { c: "210323", n: "岫岩满族自治县" }, { c: "210381", n: "海城市" }, { c: "210301", n: "市辖区" }] }, { c: "210400", n: "抚顺市", d: [{ c: "210402", n: "新抚区" }, { c: "210403", n: "东洲区" }, { c: "210404", n: "望花区" }, { c: "210411", n: "顺城区" }, { c: "210421", n: "抚顺县" }, { c: "210422", n: "新宾满族自治县" }, { c: "210423", n: "清原满族自治县" }, { c: "210401", n: "市辖区" }] }, { c: "210500", n: "本溪市", d: [{ c: "210502", n: "平山区" }, { c: "210503", n: "溪湖区" }, { c: "210504", n: "明山区" }, { c: "210505", n: "南芬区" }, { c: "210521", n: "本溪满族自治县" }, { c: "210522", n: "桓仁满族自治县" }, { c: "210501", n: "市辖区" }] }, { c: "210600", n: "丹东市", d: [{ c: "210602", n: "元宝区" }, { c: "210603", n: "振兴区" }, { c: "210604", n: "振安区" }, { c: "210624", n: "宽甸满族自治县" }, { c: "210681", n: "东港市" }, { c: "210682", n: "凤城市" }, { c: "210601", n: "市辖区" }] }, { c: "210700", n: "锦州市", d: [{ c: "210702", n: "古塔区" }, { c: "210703", n: "凌河区" }, { c: "210711", n: "太和区" }, { c: "210726", n: "黑山县" }, { c: "210727", n: "义县" }, { c: "210781", n: "凌海市" }, { c: "210782", n: "北镇市" }, { c: "210701", n: "市辖区" }] }, { c: "210800", n: "营口市", d: [{ c: "210802", n: "站前区" }, { c: "210803", n: "西市区" }, { c: "210804", n: "鲅鱼圈区" }, { c: "210811", n: "老边区" }, { c: "210881", n: "盖州市" }, { c: "210882", n: "大石桥市" }, { c: "210801", n: "市辖区" }] }, { c: "210900", n: "阜新市", d: [{ c: "210902", n: "海州区" }, { c: "210903", n: "新邱区" }, { c: "210904", n: "太平区" }, { c: "210905", n: "清河门区" }, { c: "210911", n: "细河区" }, { c: "210921", n: "阜新蒙古族自治县" }, { c: "210922", n: "彰武县" }, { c: "210901", n: "市辖区" }] }, { c: "211000", n: "辽阳市", d: [{ c: "211002", n: "白塔区" }, { c: "211003", n: "文圣区" }, { c: "211004", n: "宏伟区" }, { c: "211005", n: "弓长岭区" }, { c: "211011", n: "太子河区" }, { c: "211021", n: "辽阳县" }, { c: "211081", n: "灯塔市" }, { c: "211001", n: "市辖区" }] }, { c: "211100", n: "盘锦市", d: [{ c: "211102", n: "双台子区" }, { c: "211103", n: "兴隆台区" }, { c: "211104", n: "大洼区" }, { c: "211122", n: "盘山县" }, { c: "211101", n: "市辖区" }] }, { c: "211200", n: "铁岭市", d: [{ c: "211202", n: "银州区" }, { c: "211204", n: "清河区" }, { c: "211221", n: "铁岭县" }, { c: "211223", n: "西丰县" }, { c: "211224", n: "昌图县" }, { c: "211281", n: "调兵山市" }, { c: "211282", n: "开原市" }, { c: "211201", n: "市辖区" }] }, { c: "211300", n: "朝阳市", d: [{ c: "211302", n: "双塔区" }, { c: "211303", n: "龙城区" }, { c: "211321", n: "朝阳县" }, { c: "211322", n: "建平县" }, { c: "211324", n: "喀喇沁左翼蒙古族自治县" }, { c: "211381", n: "北票市" }, { c: "211382", n: "凌源市" }, { c: "211301", n: "市辖区" }] }, { c: "211400", n: "葫芦岛市", d: [{ c: "211402", n: "连山区" }, { c: "211403", n: "龙港区" }, { c: "211404", n: "南票区" }, { c: "211421", n: "绥中县" }, { c: "211422", n: "建昌县" }, { c: "211481", n: "兴城市" }, { c: "211401", n: "市辖区" }] }] }, { c: "220000", n: "吉林省", d: [{ c: "220100", n: "长春市", d: [{ c: "220102", n: "南关区" }, { c: "220103", n: "宽城区" }, { c: "220104", n: "朝阳区" }, { c: "220105", n: "二道区" }, { c: "220106", n: "绿园区" }, { c: "220112", n: "双阳区" }, { c: "220113", n: "九台区" }, { c: "220122", n: "农安县" }, { c: "220182", n: "榆树市" }, { c: "220183", n: "德惠市" }, { c: "220184", n: "公主岭市" }, { c: "220101", n: "市辖区" }, { c: "220171", n: "长春经济技术开发区" }, { c: "220172", n: "长春净月高新技术产业开发区" }, { c: "220173", n: "长春高新技术产业开发区" }, { c: "220174", n: "长春汽车经济技术开发区" }] }, { c: "220200", n: "吉林市", d: [{ c: "220202", n: "昌邑区" }, { c: "220203", n: "龙潭区" }, { c: "220204", n: "船营区" }, { c: "220211", n: "丰满区" }, { c: "220221", n: "永吉县" }, { c: "220281", n: "蛟河市" }, { c: "220282", n: "桦甸市" }, { c: "220283", n: "舒兰市" }, { c: "220284", n: "磐石市" }, { c: "220201", n: "市辖区" }, { c: "220271", n: "吉林经济开发区" }, { c: "220272", n: "吉林高新技术产业开发区" }, { c: "220273", n: "吉林中国新加坡食品区" }] }, { c: "220300", n: "四平市", d: [{ c: "220302", n: "铁西区" }, { c: "220303", n: "铁东区" }, { c: "220322", n: "梨树县" }, { c: "220323", n: "伊通满族自治县" }, { c: "220382", n: "双辽市" }, { c: "220301", n: "市辖区" }] }, { c: "220400", n: "辽源市", d: [{ c: "220402", n: "龙山区" }, { c: "220403", n: "西安区" }, { c: "220421", n: "东丰县" }, { c: "220422", n: "东辽县" }, { c: "220401", n: "市辖区" }] }, { c: "220500", n: "通化市", d: [{ c: "220502", n: "东昌区" }, { c: "220503", n: "二道江区" }, { c: "220521", n: "通化县" }, { c: "220523", n: "辉南县" }, { c: "220524", n: "柳河县" }, { c: "220581", n: "梅河口市" }, { c: "220582", n: "集安市" }, { c: "220501", n: "市辖区" }] }, { c: "220600", n: "白山市", d: [{ c: "220602", n: "浑江区" }, { c: "220605", n: "江源区" }, { c: "220621", n: "抚松县" }, { c: "220622", n: "靖宇县" }, { c: "220623", n: "长白朝鲜族自治县" }, { c: "220681", n: "临江市" }, { c: "220601", n: "市辖区" }] }, { c: "220700", n: "松原市", d: [{ c: "220702", n: "宁江区" }, { c: "220721", n: "前郭尔罗斯蒙古族自治县" }, { c: "220722", n: "长岭县" }, { c: "220723", n: "乾安县" }, { c: "220781", n: "扶余市" }, { c: "220701", n: "市辖区" }, { c: "220771", n: "吉林松原经济开发区" }] }, { c: "220800", n: "白城市", d: [{ c: "220802", n: "洮北区" }, { c: "220821", n: "镇赉县" }, { c: "220822", n: "通榆县" }, { c: "220881", n: "洮南市" }, { c: "220882", n: "大安市" }, { c: "220801", n: "市辖区" }, { c: "220871", n: "吉林白城经济开发区" }] }, { c: "222400", n: "延边朝鲜族自治州", d: [{ c: "222401", n: "延吉市" }, { c: "222402", n: "图们市" }, { c: "222403", n: "敦化市" }, { c: "222404", n: "珲春市" }, { c: "222405", n: "龙井市" }, { c: "222406", n: "和龙市" }, { c: "222424", n: "汪清县" }, { c: "222426", n: "安图县" }] }] }, { c: "230000", n: "黑龙江省", d: [{ c: "230100", n: "哈尔滨市", d: [{ c: "230102", n: "道里区" }, { c: "230103", n: "南岗区" }, { c: "230104", n: "道外区" }, { c: "230108", n: "平房区" }, { c: "230109", n: "松北区" }, { c: "230110", n: "香坊区" }, { c: "230111", n: "呼兰区" }, { c: "230112", n: "阿城区" }, { c: "230113", n: "双城区" }, { c: "230123", n: "依兰县" }, { c: "230124", n: "方正县" }, { c: "230125", n: "宾县" }, { c: "230126", n: "巴彦县" }, { c: "230127", n: "木兰县" }, { c: "230128", n: "通河县" }, { c: "230129", n: "延寿县" }, { c: "230183", n: "尚志市" }, { c: "230184", n: "五常市" }, { c: "230101", n: "市辖区" }] }, { c: "230200", n: "齐齐哈尔市", d: [{ c: "230202", n: "龙沙区" }, { c: "230203", n: "建华区" }, { c: "230204", n: "铁锋区" }, { c: "230205", n: "昂昂溪区" }, { c: "230206", n: "富拉尔基区" }, { c: "230207", n: "碾子山区" }, { c: "230208", n: "梅里斯达斡尔族区" }, { c: "230221", n: "龙江县" }, { c: "230223", n: "依安县" }, { c: "230224", n: "泰来县" }, { c: "230225", n: "甘南县" }, { c: "230227", n: "富裕县" }, { c: "230229", n: "克山县" }, { c: "230230", n: "克东县" }, { c: "230231", n: "拜泉县" }, { c: "230281", n: "讷河市" }, { c: "230201", n: "市辖区" }] }, { c: "230300", n: "鸡西市", d: [{ c: "230302", n: "鸡冠区" }, { c: "230303", n: "恒山区" }, { c: "230304", n: "滴道区" }, { c: "230305", n: "梨树区" }, { c: "230306", n: "城子河区" }, { c: "230307", n: "麻山区" }, { c: "230321", n: "鸡东县" }, { c: "230381", n: "虎林市" }, { c: "230382", n: "密山市" }, { c: "230301", n: "市辖区" }] }, { c: "230400", n: "鹤岗市", d: [{ c: "230402", n: "向阳区" }, { c: "230403", n: "工农区" }, { c: "230404", n: "南山区" }, { c: "230405", n: "兴安区" }, { c: "230406", n: "东山区" }, { c: "230407", n: "兴山区" }, { c: "230421", n: "萝北县" }, { c: "230422", n: "绥滨县" }, { c: "230401", n: "市辖区" }] }, { c: "230500", n: "双鸭山市", d: [{ c: "230502", n: "尖山区" }, { c: "230503", n: "岭东区" }, { c: "230505", n: "四方台区" }, { c: "230506", n: "宝山区" }, { c: "230521", n: "集贤县" }, { c: "230522", n: "友谊县" }, { c: "230523", n: "宝清县" }, { c: "230524", n: "饶河县" }, { c: "230501", n: "市辖区" }] }, { c: "230600", n: "大庆市", d: [{ c: "230602", n: "萨尔图区" }, { c: "230603", n: "龙凤区" }, { c: "230604", n: "让胡路区" }, { c: "230605", n: "红岗区" }, { c: "230606", n: "大同区" }, { c: "230621", n: "肇州县" }, { c: "230622", n: "肇源县" }, { c: "230623", n: "林甸县" }, { c: "230624", n: "杜尔伯特蒙古族自治县" }, { c: "230601", n: "市辖区" }, { c: "230671", n: "大庆高新技术产业开发区" }] }, { c: "230700", n: "伊春市", d: [{ c: "230717", n: "伊美区" }, { c: "230718", n: "乌翠区" }, { c: "230719", n: "友好区" }, { c: "230722", n: "嘉荫县" }, { c: "230723", n: "汤旺县" }, { c: "230724", n: "丰林县" }, { c: "230725", n: "大箐山县" }, { c: "230726", n: "南岔县" }, { c: "230751", n: "金林区" }, { c: "230781", n: "铁力市" }, { c: "230701", n: "市辖区" }] }, { c: "230800", n: "佳木斯市", d: [{ c: "230803", n: "向阳区" }, { c: "230804", n: "前进区" }, { c: "230805", n: "东风区" }, { c: "230811", n: "郊区" }, { c: "230822", n: "桦南县" }, { c: "230826", n: "桦川县" }, { c: "230828", n: "汤原县" }, { c: "230881", n: "同江市" }, { c: "230882", n: "富锦市" }, { c: "230883", n: "抚远市" }, { c: "230801", n: "市辖区" }] }, { c: "230900", n: "七台河市", d: [{ c: "230902", n: "新兴区" }, { c: "230903", n: "桃山区" }, { c: "230904", n: "茄子河区" }, { c: "230921", n: "勃利县" }, { c: "230901", n: "市辖区" }] }, { c: "231000", n: "牡丹江市", d: [{ c: "231002", n: "东安区" }, { c: "231003", n: "阳明区" }, { c: "231004", n: "爱民区" }, { c: "231005", n: "西安区" }, { c: "231025", n: "林口县" }, { c: "231081", n: "绥芬河市" }, { c: "231083", n: "海林市" }, { c: "231084", n: "宁安市" }, { c: "231085", n: "穆棱市" }, { c: "231086", n: "东宁市" }, { c: "231001", n: "市辖区" }, { c: "231071", n: "牡丹江经济技术开发区" }] }, { c: "231100", n: "黑河市", d: [{ c: "231102", n: "爱辉区" }, { c: "231123", n: "逊克县" }, { c: "231124", n: "孙吴县" }, { c: "231181", n: "北安市" }, { c: "231182", n: "五大连池市" }, { c: "231183", n: "嫩江市" }, { c: "231101", n: "市辖区" }] }, { c: "231200", n: "绥化市", d: [{ c: "231202", n: "北林区" }, { c: "231221", n: "望奎县" }, { c: "231222", n: "兰西县" }, { c: "231223", n: "青冈县" }, { c: "231224", n: "庆安县" }, { c: "231225", n: "明水县" }, { c: "231226", n: "绥棱县" }, { c: "231281", n: "安达市" }, { c: "231282", n: "肇东市" }, { c: "231283", n: "海伦市" }, { c: "231201", n: "市辖区" }] }, { c: "232700", n: "大兴安岭地区", d: [{ c: "232701", n: "漠河市" }, { c: "232721", n: "呼玛县" }, { c: "232722", n: "塔河县" }, { c: "232761", n: "加格达奇区" }, { c: "232762", n: "松岭区" }, { c: "232763", n: "新林区" }, { c: "232764", n: "呼中区" }] }] }, { c: "310000", n: "上海市", d: [{ c: "310101", n: "黄浦区" }, { c: "310104", n: "徐汇区" }, { c: "310105", n: "长宁区" }, { c: "310106", n: "静安区" }, { c: "310107", n: "普陀区" }, { c: "310109", n: "虹口区" }, { c: "310110", n: "杨浦区" }, { c: "310112", n: "闵行区" }, { c: "310113", n: "宝山区" }, { c: "310114", n: "嘉定区" }, { c: "310115", n: "浦东新区" }, { c: "310116", n: "金山区" }, { c: "310117", n: "松江区" }, { c: "310118", n: "青浦区" }, { c: "310120", n: "奉贤区" }, { c: "310151", n: "崇明区" }] }, { c: "320000", n: "江苏省", d: [{ c: "320100", n: "南京市", d: [{ c: "320102", n: "玄武区" }, { c: "320104", n: "秦淮区" }, { c: "320105", n: "建邺区" }, { c: "320106", n: "鼓楼区" }, { c: "320111", n: "浦口区" }, { c: "320113", n: "栖霞区" }, { c: "320114", n: "雨花台区" }, { c: "320115", n: "江宁区" }, { c: "320116", n: "六合区" }, { c: "320117", n: "溧水区" }, { c: "320118", n: "高淳区" }, { c: "320101", n: "市辖区" }] }, { c: "320200", n: "无锡市", d: [{ c: "320205", n: "锡山区" }, { c: "320206", n: "惠山区" }, { c: "320211", n: "滨湖区" }, { c: "320213", n: "梁溪区" }, { c: "320214", n: "新吴区" }, { c: "320281", n: "江阴市" }, { c: "320282", n: "宜兴市" }, { c: "320201", n: "市辖区" }] }, { c: "320300", n: "徐州市", d: [{ c: "320302", n: "鼓楼区" }, { c: "320303", n: "云龙区" }, { c: "320305", n: "贾汪区" }, { c: "320311", n: "泉山区" }, { c: "320312", n: "铜山区" }, { c: "320321", n: "丰县" }, { c: "320322", n: "沛县" }, { c: "320324", n: "睢宁县" }, { c: "320381", n: "新沂市" }, { c: "320382", n: "邳州市" }, { c: "320301", n: "市辖区" }, { c: "320371", n: "徐州经济技术开发区" }] }, { c: "320400", n: "常州市", d: [{ c: "320402", n: "天宁区" }, { c: "320404", n: "钟楼区" }, { c: "320411", n: "新北区" }, { c: "320412", n: "武进区" }, { c: "320413", n: "金坛区" }, { c: "320481", n: "溧阳市" }, { c: "320401", n: "市辖区" }] }, { c: "320500", n: "苏州市", d: [{ c: "320505", n: "虎丘区" }, { c: "320506", n: "吴中区" }, { c: "320507", n: "相城区" }, { c: "320508", n: "姑苏区" }, { c: "320509", n: "吴江区" }, { c: "320581", n: "常熟市" }, { c: "320582", n: "张家港市" }, { c: "320583", n: "昆山市" }, { c: "320585", n: "太仓市" }, { c: "320501", n: "市辖区" }, { c: "320571", n: "苏州工业园区" }] }, { c: "320600", n: "南通市", d: [{ c: "320612", n: "通州区" }, { c: "320613", n: "崇川区" }, { c: "320614", n: "海门区" }, { c: "320623", n: "如东县" }, { c: "320681", n: "启东市" }, { c: "320682", n: "如皋市" }, { c: "320685", n: "海安市" }, { c: "320601", n: "市辖区" }, { c: "320671", n: "南通经济技术开发区" }] }, { c: "320700", n: "连云港市", d: [{ c: "320703", n: "连云区" }, { c: "320706", n: "海州区" }, { c: "320707", n: "赣榆区" }, { c: "320722", n: "东海县" }, { c: "320723", n: "灌云县" }, { c: "320724", n: "灌南县" }, { c: "320701", n: "市辖区" }, { c: "320771", n: "连云港经济技术开发区" }, { c: "320772", n: "连云港高新技术产业开发区" }] }, { c: "320800", n: "淮安市", d: [{ c: "320803", n: "淮安区" }, { c: "320804", n: "淮阴区" }, { c: "320812", n: "清江浦区" }, { c: "320813", n: "洪泽区" }, { c: "320826", n: "涟水县" }, { c: "320830", n: "盱眙县" }, { c: "320831", n: "金湖县" }, { c: "320801", n: "市辖区" }, { c: "320871", n: "淮安经济技术开发区" }] }, { c: "320900", n: "盐城市", d: [{ c: "320902", n: "亭湖区" }, { c: "320903", n: "盐都区" }, { c: "320904", n: "大丰区" }, { c: "320921", n: "响水县" }, { c: "320922", n: "滨海县" }, { c: "320923", n: "阜宁县" }, { c: "320924", n: "射阳县" }, { c: "320925", n: "建湖县" }, { c: "320981", n: "东台市" }, { c: "320901", n: "市辖区" }, { c: "320971", n: "盐城经济技术开发区" }] }, { c: "321000", n: "扬州市", d: [{ c: "321002", n: "广陵区" }, { c: "321003", n: "邗江区" }, { c: "321012", n: "江都区" }, { c: "321023", n: "宝应县" }, { c: "321081", n: "仪征市" }, { c: "321084", n: "高邮市" }, { c: "321001", n: "市辖区" }, { c: "321071", n: "扬州经济技术开发区" }] }, { c: "321100", n: "镇江市", d: [{ c: "321102", n: "京口区" }, { c: "321111", n: "润州区" }, { c: "321112", n: "丹徒区" }, { c: "321181", n: "丹阳市" }, { c: "321182", n: "扬中市" }, { c: "321183", n: "句容市" }, { c: "321101", n: "市辖区" }, { c: "321171", n: "镇江新区" }] }, { c: "321200", n: "泰州市", d: [{ c: "321202", n: "海陵区" }, { c: "321203", n: "高港区" }, { c: "321204", n: "姜堰区" }, { c: "321281", n: "兴化市" }, { c: "321282", n: "靖江市" }, { c: "321283", n: "泰兴市" }, { c: "321201", n: "市辖区" }, { c: "321271", n: "泰州医药高新技术产业开发区" }] }, { c: "321300", n: "宿迁市", d: [{ c: "321302", n: "宿城区" }, { c: "321311", n: "宿豫区" }, { c: "321322", n: "沭阳县" }, { c: "321323", n: "泗阳县" }, { c: "321324", n: "泗洪县" }, { c: "321301", n: "市辖区" }, { c: "321371", n: "宿迁经济技术开发区" }] }] }, { c: "330000", n: "浙江省", d: [{ c: "330100", n: "杭州市", d: [{ c: "330102", n: "上城区" }, { c: "330103", n: "下城区" }, { c: "330104", n: "江干区" }, { c: "330105", n: "拱墅区" }, { c: "330106", n: "西湖区" }, { c: "330108", n: "滨江区" }, { c: "330109", n: "萧山区" }, { c: "330110", n: "余杭区" }, { c: "330111", n: "富阳区" }, { c: "330112", n: "临安区" }, { c: "330122", n: "桐庐县" }, { c: "330127", n: "淳安县" }, { c: "330182", n: "建德市" }, { c: "330101", n: "市辖区" }, { c: "330113", n: "临平区" }, { c: "330114", n: "钱塘区" }] }, { c: "330200", n: "宁波市", d: [{ c: "330203", n: "海曙区" }, { c: "330205", n: "江北区" }, { c: "330206", n: "北仑区" }, { c: "330211", n: "镇海区" }, { c: "330212", n: "鄞州区" }, { c: "330213", n: "奉化区" }, { c: "330225", n: "象山县" }, { c: "330226", n: "宁海县" }, { c: "330281", n: "余姚市" }, { c: "330282", n: "慈溪市" }, { c: "330201", n: "市辖区" }] }, { c: "330300", n: "温州市", d: [{ c: "330302", n: "鹿城区" }, { c: "330303", n: "龙湾区" }, { c: "330304", n: "瓯海区" }, { c: "330305", n: "洞头区" }, { c: "330324", n: "永嘉县" }, { c: "330326", n: "平阳县" }, { c: "330327", n: "苍南县" }, { c: "330328", n: "文成县" }, { c: "330329", n: "泰顺县" }, { c: "330381", n: "瑞安市" }, { c: "330382", n: "乐清市" }, { c: "330383", n: "龙港市" }, { c: "330301", n: "市辖区" }, { c: "330371", n: "温州经济技术开发区" }] }, { c: "330400", n: "嘉兴市", d: [{ c: "330402", n: "南湖区" }, { c: "330411", n: "秀洲区" }, { c: "330421", n: "嘉善县" }, { c: "330424", n: "海盐县" }, { c: "330481", n: "海宁市" }, { c: "330482", n: "平湖市" }, { c: "330483", n: "桐乡市" }, { c: "330401", n: "市辖区" }] }, { c: "330500", n: "湖州市", d: [{ c: "330502", n: "吴兴区" }, { c: "330503", n: "南浔区" }, { c: "330521", n: "德清县" }, { c: "330522", n: "长兴县" }, { c: "330523", n: "安吉县" }, { c: "330501", n: "市辖区" }] }, { c: "330600", n: "绍兴市", d: [{ c: "330602", n: "越城区" }, { c: "330603", n: "柯桥区" }, { c: "330604", n: "上虞区" }, { c: "330624", n: "新昌县" }, { c: "330681", n: "诸暨市" }, { c: "330683", n: "嵊州市" }, { c: "330601", n: "市辖区" }] }, { c: "330700", n: "金华市", d: [{ c: "330702", n: "婺城区" }, { c: "330703", n: "金东区" }, { c: "330723", n: "武义县" }, { c: "330726", n: "浦江县" }, { c: "330727", n: "磐安县" }, { c: "330781", n: "兰溪市" }, { c: "330782", n: "义乌市" }, { c: "330783", n: "东阳市" }, { c: "330784", n: "永康市" }, { c: "330701", n: "市辖区" }] }, { c: "330800", n: "衢州市", d: [{ c: "330802", n: "柯城区" }, { c: "330803", n: "衢江区" }, { c: "330822", n: "常山县" }, { c: "330824", n: "开化县" }, { c: "330825", n: "龙游县" }, { c: "330881", n: "江山市" }, { c: "330801", n: "市辖区" }] }, { c: "330900", n: "舟山市", d: [{ c: "330902", n: "定海区" }, { c: "330903", n: "普陀区" }, { c: "330921", n: "岱山县" }, { c: "330922", n: "嵊泗县" }, { c: "330901", n: "市辖区" }] }, { c: "331000", n: "台州市", d: [{ c: "331002", n: "椒江区" }, { c: "331003", n: "黄岩区" }, { c: "331004", n: "路桥区" }, { c: "331022", n: "三门县" }, { c: "331023", n: "天台县" }, { c: "331024", n: "仙居县" }, { c: "331081", n: "温岭市" }, { c: "331082", n: "临海市" }, { c: "331083", n: "玉环市" }, { c: "331001", n: "市辖区" }] }, { c: "331100", n: "丽水市", d: [{ c: "331102", n: "莲都区" }, { c: "331121", n: "青田县" }, { c: "331122", n: "缙云县" }, { c: "331123", n: "遂昌县" }, { c: "331124", n: "松阳县" }, { c: "331125", n: "云和县" }, { c: "331126", n: "庆元县" }, { c: "331127", n: "景宁畲族自治县" }, { c: "331181", n: "龙泉市" }, { c: "331101", n: "市辖区" }] }] }, { c: "340000", n: "安徽省", d: [{ c: "340100", n: "合肥市", d: [{ c: "340102", n: "瑶海区" }, { c: "340103", n: "庐阳区" }, { c: "340104", n: "�山区" }, { c: "340111", n: "包河区" }, { c: "340121", n: "长丰县" }, { c: "340122", n: "肥东县" }, { c: "340123", n: "肥西县" }, { c: "340124", n: "庐江县" }, { c: "340181", n: "巢湖市" }, { c: "340101", n: "市辖区" }, { c: "340171", n: "合肥高新技术产业开发区" }, { c: "340172", n: "合肥经济技术开发区" }, { c: "340173", n: "合肥新站高新技术产业开发区" }] }, { c: "340200", n: "芜湖市", d: [{ c: "340202", n: "镜湖区" }, { c: "340207", n: "鸠江区" }, { c: "340209", n: "弋江区" }, { c: "340210", n: "湾沚区" }, { c: "340212", n: "繁昌区" }, { c: "340223", n: "南陵县" }, { c: "340281", n: "无为市" }, { c: "340201", n: "市辖区" }, { c: "340271", n: "芜湖经济技术开发区" }, { c: "340272", n: "安徽芜湖三山经济开发区" }] }, { c: "340300", n: "蚌埠市", d: [{ c: "340302", n: "龙子湖区" }, { c: "340303", n: "蚌山区" }, { c: "340304", n: "禹会区" }, { c: "340311", n: "淮上区" }, { c: "340321", n: "怀远县" }, { c: "340322", n: "五河县" }, { c: "340323", n: "固镇县" }, { c: "340301", n: "市辖区" }, { c: "340371", n: "蚌埠市高新技术开发区" }, { c: "340372", n: "蚌埠市经济开发区" }] }, { c: "340400", n: "淮南市", d: [{ c: "340402", n: "大通区" }, { c: "340403", n: "田家庵区" }, { c: "340404", n: "谢家集区" }, { c: "340405", n: "八公山区" }, { c: "340406", n: "潘集区" }, { c: "340421", n: "凤台县" }, { c: "340422", n: "寿县" }, { c: "340401", n: "市辖区" }] }, { c: "340500", n: "马鞍山市", d: [{ c: "340503", n: "花山区" }, { c: "340504", n: "雨山区" }, { c: "340506", n: "博望区" }, { c: "340521", n: "当涂县" }, { c: "340522", n: "含山县" }, { c: "340523", n: "和县" }, { c: "340501", n: "市辖区" }] }, { c: "340600", n: "淮北市", d: [{ c: "340602", n: "杜集区" }, { c: "340603", n: "相山区" }, { c: "340604", n: "烈山区" }, { c: "340621", n: "濉溪县" }, { c: "340601", n: "市辖区" }] }, { c: "340700", n: "铜陵市", d: [{ c: "340705", n: "铜官区" }, { c: "340706", n: "义安区" }, { c: "340711", n: "郊区" }, { c: "340722", n: "枞阳县" }, { c: "340701", n: "市辖区" }] }, { c: "340800", n: "安庆市", d: [{ c: "340802", n: "迎江区" }, { c: "340803", n: "大观区" }, { c: "340811", n: "宜秀区" }, { c: "340822", n: "怀宁县" }, { c: "340825", n: "太湖县" }, { c: "340826", n: "宿松县" }, { c: "340827", n: "望江县" }, { c: "340828", n: "岳西县" }, { c: "340881", n: "桐城市" }, { c: "340882", n: "潜山市" }, { c: "340801", n: "市辖区" }, { c: "340871", n: "安徽安庆经济开发区" }] }, { c: "341000", n: "黄山市", d: [{ c: "341002", n: "屯溪区" }, { c: "341003", n: "黄山区" }, { c: "341004", n: "徽州区" }, { c: "341021", n: "歙县" }, { c: "341022", n: "休宁县" }, { c: "341023", n: "黟县" }, { c: "341024", n: "祁门县" }, { c: "341001", n: "市辖区" }] }, { c: "341100", n: "滁州市", d: [{ c: "341102", n: "琅琊区" }, { c: "341103", n: "南谯区" }, { c: "341122", n: "来安县" }, { c: "341124", n: "全椒县" }, { c: "341125", n: "定远县" }, { c: "341126", n: "凤阳县" }, { c: "341181", n: "天长市" }, { c: "341182", n: "明光市" }, { c: "341101", n: "市辖区" }, { c: "341171", n: "中新苏滁高新技术产业开发区" }, { c: "341172", n: "滁州经济技术开发区" }] }, { c: "341200", n: "阜阳市", d: [{ c: "341202", n: "颍州区" }, { c: "341203", n: "颍东区" }, { c: "341204", n: "颍泉区" }, { c: "341221", n: "临泉县" }, { c: "341222", n: "太和县" }, { c: "341225", n: "阜南县" }, { c: "341226", n: "颍上县" }, { c: "341282", n: "界首市" }, { c: "341201", n: "市辖区" }, { c: "341271", n: "阜阳合肥现代产业园区" }, { c: "341272", n: "阜阳经济技术开发区" }] }, { c: "341300", n: "宿州市", d: [{ c: "341302", n: "埇桥区" }, { c: "341321", n: "砀山县" }, { c: "341322", n: "萧县" }, { c: "341323", n: "灵璧县" }, { c: "341324", n: "泗县" }, { c: "341301", n: "市辖区" }, { c: "341371", n: "宿州马鞍山现代产业园区" }, { c: "341372", n: "宿州经济技术开发区" }] }, { c: "341500", n: "六安市", d: [{ c: "341502", n: "金安区" }, { c: "341503", n: "裕安区" }, { c: "341504", n: "叶集区" }, { c: "341522", n: "霍邱县" }, { c: "341523", n: "舒城县" }, { c: "341524", n: "金寨县" }, { c: "341525", n: "霍山县" }, { c: "341501", n: "市辖区" }] }, { c: "341600", n: "亳州市", d: [{ c: "341602", n: "谯城区" }, { c: "341621", n: "涡阳县" }, { c: "341622", n: "蒙城县" }, { c: "341623", n: "利辛县" }, { c: "341601", n: "市辖区" }] }, { c: "341700", n: "池州市", d: [{ c: "341702", n: "贵池区" }, { c: "341721", n: "东至县" }, { c: "341722", n: "石台县" }, { c: "341723", n: "青阳县" }, { c: "341701", n: "市辖区" }] }, { c: "341800", n: "宣城市", d: [{ c: "341802", n: "宣州区" }, { c: "341821", n: "郎溪县" }, { c: "341823", n: "泾县" }, { c: "341824", n: "绩溪县" }, { c: "341825", n: "旌德县" }, { c: "341881", n: "宁国市" }, { c: "341882", n: "广德市" }, { c: "341801", n: "市辖区" }, { c: "341871", n: "宣城市经济开发区" }] }] }, { c: "350000", n: "福建省", d: [{ c: "350100", n: "福州市", d: [{ c: "350102", n: "鼓楼区" }, { c: "350103", n: "台江区" }, { c: "350104", n: "仓山区" }, { c: "350105", n: "马尾区" }, { c: "350111", n: "晋安区" }, { c: "350112", n: "长乐区" }, { c: "350121", n: "闽侯县" }, { c: "350122", n: "连江县" }, { c: "350123", n: "罗源县" }, { c: "350124", n: "闽清县" }, { c: "350125", n: "永泰县" }, { c: "350128", n: "平潭县" }, { c: "350181", n: "福清市" }, { c: "350101", n: "市辖区" }] }, { c: "350200", n: "厦门市", d: [{ c: "350203", n: "思明区" }, { c: "350205", n: "海沧区" }, { c: "350206", n: "湖里区" }, { c: "350211", n: "集美区" }, { c: "350212", n: "同安区" }, { c: "350213", n: "翔安区" }, { c: "350201", n: "市辖区" }] }, { c: "350300", n: "莆田市", d: [{ c: "350302", n: "城厢区" }, { c: "350303", n: "涵江区" }, { c: "350304", n: "荔城区" }, { c: "350305", n: "秀屿区" }, { c: "350322", n: "仙游县" }, { c: "350301", n: "市辖区" }] }, { c: "350400", n: "三明市", d: [{ c: "350402", n: "梅列区" }, { c: "350403", n: "三元区" }, { c: "350421", n: "明溪县" }, { c: "350423", n: "清流县" }, { c: "350424", n: "宁化县" }, { c: "350425", n: "大田县" }, { c: "350426", n: "尤溪县" }, { c: "350427", n: "沙县" }, { c: "350428", n: "将乐县" }, { c: "350429", n: "泰宁县" }, { c: "350430", n: "建宁县" }, { c: "350481", n: "永安市" }, { c: "350401", n: "市辖区" }, { c: "350404", n: "三元区" }, { c: "350405", n: "沙县区" }] }, { c: "350500", n: "泉州市", d: [{ c: "350502", n: "鲤城区" }, { c: "350503", n: "丰泽区" }, { c: "350504", n: "洛江区" }, { c: "350505", n: "泉港区" }, { c: "350521", n: "惠安县" }, { c: "350524", n: "安溪县" }, { c: "350525", n: "永春县" }, { c: "350526", n: "德化县" }, { c: "350527", n: "金门县" }, { c: "350581", n: "石狮市" }, { c: "350582", n: "晋江市" }, { c: "350583", n: "南安市" }, { c: "350501", n: "市辖区" }] }, { c: "350600", n: "漳州市", d: [{ c: "350602", n: "芗城区" }, { c: "350603", n: "龙文区" }, { c: "350622", n: "云霄县" }, { c: "350623", n: "漳浦县" }, { c: "350624", n: "诏安县" }, { c: "350625", n: "长泰县" }, { c: "350626", n: "东山县" }, { c: "350627", n: "南靖县" }, { c: "350628", n: "平和县" }, { c: "350629", n: "华安县" }, { c: "350681", n: "龙海市" }, { c: "350601", n: "市辖区" }, { c: "350604", n: "龙海区" }, { c: "350605", n: "长泰区" }] }, { c: "350700", n: "南平市", d: [{ c: "350702", n: "延平区" }, { c: "350703", n: "建阳区" }, { c: "350721", n: "顺昌县" }, { c: "350722", n: "浦城县" }, { c: "350723", n: "光泽县" }, { c: "350724", n: "松溪县" }, { c: "350725", n: "政和县" }, { c: "350781", n: "邵武市" }, { c: "350782", n: "武夷山市" }, { c: "350783", n: "建瓯市" }, { c: "350701", n: "市辖区" }] }, { c: "350800", n: "龙岩市", d: [{ c: "350802", n: "新罗区" }, { c: "350803", n: "永定区" }, { c: "350821", n: "长汀县" }, { c: "350823", n: "上杭县" }, { c: "350824", n: "武平县" }, { c: "350825", n: "连城县" }, { c: "350881", n: "漳平市" }, { c: "350801", n: "市辖区" }] }, { c: "350900", n: "宁德市", d: [{ c: "350902", n: "蕉城区" }, { c: "350921", n: "霞浦县" }, { c: "350922", n: "古田县" }, { c: "350923", n: "屏南县" }, { c: "350924", n: "寿宁县" }, { c: "350925", n: "周宁县" }, { c: "350926", n: "柘荣县" }, { c: "350981", n: "福安市" }, { c: "350982", n: "福鼎市" }, { c: "350901", n: "市辖区" }] }] }, { c: "360000", n: "江西省", d: [{ c: "360100", n: "南昌市", d: [{ c: "360102", n: "东湖区" }, { c: "360103", n: "西湖区" }, { c: "360104", n: "青云谱区" }, { c: "360111", n: "青山湖区" }, { c: "360112", n: "新建区" }, { c: "360113", n: "红谷滩区" }, { c: "360121", n: "南昌县" }, { c: "360123", n: "安义县" }, { c: "360124", n: "进贤县" }, { c: "360101", n: "市辖区" }] }, { c: "360200", n: "景德镇市", d: [{ c: "360202", n: "昌江区" }, { c: "360203", n: "珠山区" }, { c: "360222", n: "浮梁县" }, { c: "360281", n: "乐平市" }, { c: "360201", n: "市辖区" }] }, { c: "360300", n: "萍乡市", d: [{ c: "360302", n: "安源区" }, { c: "360313", n: "湘东区" }, { c: "360321", n: "莲花县" }, { c: "360322", n: "上栗县" }, { c: "360323", n: "芦溪县" }, { c: "360301", n: "市辖区" }] }, { c: "360400", n: "九江市", d: [{ c: "360402", n: "濂溪区" }, { c: "360403", n: "浔阳区" }, { c: "360404", n: "柴桑区" }, { c: "360423", n: "武宁县" }, { c: "360424", n: "修水县" }, { c: "360425", n: "永修县" }, { c: "360426", n: "德安县" }, { c: "360428", n: "都昌县" }, { c: "360429", n: "湖口县" }, { c: "360430", n: "彭泽县" }, { c: "360481", n: "瑞昌市" }, { c: "360482", n: "共青城市" }, { c: "360483", n: "庐山市" }, { c: "360401", n: "市辖区" }] }, { c: "360500", n: "新余市", d: [{ c: "360502", n: "渝水区" }, { c: "360521", n: "分宜县" }, { c: "360501", n: "市辖区" }] }, { c: "360600", n: "鹰潭市", d: [{ c: "360602", n: "月湖区" }, { c: "360603", n: "余江区" }, { c: "360681", n: "贵溪市" }, { c: "360601", n: "市辖区" }] }, { c: "360700", n: "赣州市", d: [{ c: "360702", n: "章贡区" }, { c: "360703", n: "南康区" }, { c: "360704", n: "赣县区" }, { c: "360722", n: "信丰县" }, { c: "360723", n: "大余县" }, { c: "360724", n: "上犹县" }, { c: "360725", n: "崇义县" }, { c: "360726", n: "安远县" }, { c: "360728", n: "定南县" }, { c: "360729", n: "全南县" }, { c: "360730", n: "宁都县" }, { c: "360731", n: "于都县" }, { c: "360732", n: "兴国县" }, { c: "360733", n: "会昌县" }, { c: "360734", n: "寻乌县" }, { c: "360735", n: "石城县" }, { c: "360781", n: "瑞金市" }, { c: "360783", n: "龙南市" }, { c: "360701", n: "市辖区" }] }, { c: "360800", n: "吉安市", d: [{ c: "360802", n: "吉州区" }, { c: "360803", n: "青原区" }, { c: "360821", n: "吉安县" }, { c: "360822", n: "吉水县" }, { c: "360823", n: "峡江县" }, { c: "360824", n: "新干县" }, { c: "360825", n: "永丰县" }, { c: "360826", n: "泰和县" }, { c: "360827", n: "遂川县" }, { c: "360828", n: "万安县" }, { c: "360829", n: "安福县" }, { c: "360830", n: "永新县" }, { c: "360881", n: "井冈山市" }, { c: "360801", n: "市辖区" }] }, { c: "360900", n: "宜春市", d: [{ c: "360902", n: "袁州区" }, { c: "360921", n: "奉新县" }, { c: "360922", n: "万载县" }, { c: "360923", n: "上高县" }, { c: "360924", n: "宜丰县" }, { c: "360925", n: "靖安县" }, { c: "360926", n: "铜鼓县" }, { c: "360981", n: "丰城市" }, { c: "360982", n: "樟树市" }, { c: "360983", n: "高安市" }, { c: "360901", n: "市辖区" }] }, { c: "361000", n: "抚州市", d: [{ c: "361002", n: "临川区" }, { c: "361003", n: "东乡区" }, { c: "361021", n: "南城县" }, { c: "361022", n: "黎川县" }, { c: "361023", n: "南丰县" }, { c: "361024", n: "崇仁县" }, { c: "361025", n: "乐安县" }, { c: "361026", n: "宜黄县" }, { c: "361027", n: "金溪县" }, { c: "361028", n: "资溪县" }, { c: "361030", n: "广昌县" }, { c: "361001", n: "市辖区" }] }, { c: "361100", n: "上饶市", d: [{ c: "361102", n: "信州区" }, { c: "361103", n: "广丰区" }, { c: "361104", n: "广信区" }, { c: "361123", n: "玉山县" }, { c: "361124", n: "铅山县" }, { c: "361125", n: "横峰县" }, { c: "361126", n: "弋阳县" }, { c: "361127", n: "余干县" }, { c: "361128", n: "鄱阳县" }, { c: "361129", n: "万年县" }, { c: "361130", n: "婺源县" }, { c: "361181", n: "德兴市" }, { c: "361101", n: "市辖区" }] }] }, { c: "370000", n: "山东省", d: [{ c: "370100", n: "济南市", d: [{ c: "370102", n: "历下区" }, { c: "370103", n: "市中区" }, { c: "370104", n: "槐荫区" }, { c: "370105", n: "天桥区" }, { c: "370112", n: "历城区" }, { c: "370113", n: "长清区" }, { c: "370114", n: "章丘区" }, { c: "370115", n: "济阳区" }, { c: "370116", n: "莱芜区" }, { c: "370117", n: "钢城区" }, { c: "370124", n: "平阴县" }, { c: "370126", n: "商河县" }, { c: "370101", n: "市辖区" }, { c: "370171", n: "济南高新技术产业开发区" }] }, { c: "370200", n: "青岛市", d: [{ c: "370202", n: "市南区" }, { c: "370203", n: "市北区" }, { c: "370211", n: "黄岛区" }, { c: "370212", n: "崂山区" }, { c: "370213", n: "李沧区" }, { c: "370214", n: "城阳区" }, { c: "370215", n: "即墨区" }, { c: "370281", n: "胶州市" }, { c: "370283", n: "平度市" }, { c: "370285", n: "莱西市" }, { c: "370201", n: "市辖区" }, { c: "370271", n: "青岛高新技术产业开发区" }] }, { c: "370300", n: "淄博市", d: [{ c: "370302", n: "淄川区" }, { c: "370303", n: "张店区" }, { c: "370304", n: "博山区" }, { c: "370305", n: "临淄区" }, { c: "370306", n: "周村区" }, { c: "370321", n: "桓台县" }, { c: "370322", n: "高青县" }, { c: "370323", n: "沂源县" }, { c: "370301", n: "市辖区" }] }, { c: "370400", n: "枣庄市", d: [{ c: "370402", n: "市中区" }, { c: "370403", n: "薛城区" }, { c: "370404", n: "峄城区" }, { c: "370405", n: "台儿庄区" }, { c: "370406", n: "山亭区" }, { c: "370481", n: "滕州市" }, { c: "370401", n: "市辖区" }] }, { c: "370500", n: "东营市", d: [{ c: "370502", n: "东营区" }, { c: "370503", n: "河口区" }, { c: "370505", n: "垦利区" }, { c: "370522", n: "利津县" }, { c: "370523", n: "广饶县" }, { c: "370501", n: "市辖区" }, { c: "370571", n: "东营经济技术开发区" }, { c: "370572", n: "东营港经济开发区" }] }, { c: "370600", n: "烟台市", d: [{ c: "370602", n: "芝罘区" }, { c: "370611", n: "福山区" }, { c: "370612", n: "牟平区" }, { c: "370613", n: "莱山区" }, { c: "370614", n: "蓬莱区" }, { c: "370681", n: "龙口市" }, { c: "370682", n: "莱阳市" }, { c: "370683", n: "莱州市" }, { c: "370685", n: "招远市" }, { c: "370686", n: "栖霞市" }, { c: "370687", n: "海阳市" }, { c: "370601", n: "市辖区" }, { c: "370671", n: "烟台高新技术产业开发区" }, { c: "370672", n: "烟台经济技术开发区" }] }, { c: "370700", n: "潍坊市", d: [{ c: "370702", n: "潍城区" }, { c: "370703", n: "寒亭区" }, { c: "370704", n: "坊子区" }, { c: "370705", n: "奎文区" }, { c: "370724", n: "临朐县" }, { c: "370725", n: "昌乐县" }, { c: "370781", n: "青州市" }, { c: "370782", n: "诸城市" }, { c: "370783", n: "寿光市" }, { c: "370784", n: "安丘市" }, { c: "370785", n: "高密市" }, { c: "370786", n: "昌邑市" }, { c: "370701", n: "市辖区" }, { c: "370772", n: "潍坊滨海经济技术开发区" }] }, { c: "370800", n: "济宁市", d: [{ c: "370811", n: "任城区" }, { c: "370812", n: "兖州区" }, { c: "370826", n: "微山县" }, { c: "370827", n: "鱼台县" }, { c: "370828", n: "金乡县" }, { c: "370829", n: "嘉祥县" }, { c: "370830", n: "汶上县" }, { c: "370831", n: "泗水县" }, { c: "370832", n: "梁山县" }, { c: "370881", n: "曲阜市" }, { c: "370883", n: "邹城市" }, { c: "370801", n: "市辖区" }, { c: "370871", n: "济宁高新技术产业开发区" }] }, { c: "370900", n: "泰安市", d: [{ c: "370902", n: "泰山区" }, { c: "370911", n: "岱岳区" }, { c: "370921", n: "宁阳县" }, { c: "370923", n: "东平县" }, { c: "370982", n: "新泰市" }, { c: "370983", n: "肥城市" }, { c: "370901", n: "市辖区" }] }, { c: "371000", n: "威海市", d: [{ c: "371002", n: "环翠区" }, { c: "371003", n: "文登区" }, { c: "371082", n: "荣成市" }, { c: "371083", n: "乳山市" }, { c: "371001", n: "市辖区" }, { c: "371071", n: "威海火炬高技术产业开发区" }, { c: "371072", n: "威海经济技术开发区" }, { c: "371073", n: "威海临港经济技术开发区" }] }, { c: "371100", n: "日照市", d: [{ c: "371102", n: "东港区" }, { c: "371103", n: "岚山区" }, { c: "371121", n: "五莲县" }, { c: "371122", n: "莒县" }, { c: "371101", n: "市辖区" }, { c: "371171", n: "日照经济技术开发区" }] }, { c: "371300", n: "临沂市", d: [{ c: "371302", n: "兰山区" }, { c: "371311", n: "罗庄区" }, { c: "371312", n: "河东区" }, { c: "371321", n: "沂南县" }, { c: "371322", n: "郯城县" }, { c: "371323", n: "沂水县" }, { c: "371324", n: "兰陵县" }, { c: "371325", n: "费县" }, { c: "371326", n: "平邑县" }, { c: "371327", n: "莒南县" }, { c: "371328", n: "蒙阴县" }, { c: "371329", n: "临沭县" }, { c: "371301", n: "市辖区" }, { c: "371371", n: "临沂高新技术产业开发区" }] }, { c: "371400", n: "德州市", d: [{ c: "371402", n: "德城区" }, { c: "371403", n: "陵城区" }, { c: "371422", n: "宁津县" }, { c: "371423", n: "庆云县" }, { c: "371424", n: "临邑县" }, { c: "371425", n: "齐河县" }, { c: "371426", n: "平原县" }, { c: "371427", n: "夏津县" }, { c: "371428", n: "武城县" }, { c: "371481", n: "乐陵市" }, { c: "371482", n: "禹城市" }, { c: "371401", n: "市辖区" }, { c: "371471", n: "德州经济技术开发区" }, { c: "371472", n: "德州运河经济开发区" }] }, { c: "371500", n: "聊城市", d: [{ c: "371502", n: "东昌府区" }, { c: "371503", n: "茌平区" }, { c: "371521", n: "阳谷县" }, { c: "371522", n: "莘县" }, { c: "371524", n: "东阿县" }, { c: "371525", n: "冠县" }, { c: "371526", n: "高唐县" }, { c: "371581", n: "临清市" }, { c: "371501", n: "市辖区" }] }, { c: "371600", n: "滨州市", d: [{ c: "371602", n: "滨城区" }, { c: "371603", n: "沾化区" }, { c: "371621", n: "惠民县" }, { c: "371622", n: "阳信县" }, { c: "371623", n: "无棣县" }, { c: "371625", n: "博兴县" }, { c: "371681", n: "邹平市" }, { c: "371601", n: "市辖区" }] }, { c: "371700", n: "菏泽市", d: [{ c: "371702", n: "牡丹区" }, { c: "371703", n: "定陶区" }, { c: "371721", n: "曹县" }, { c: "371722", n: "单县" }, { c: "371723", n: "成武县" }, { c: "371724", n: "巨野县" }, { c: "371725", n: "郓城县" }, { c: "371726", n: "鄄城县" }, { c: "371728", n: "东明县" }, { c: "371701", n: "市辖区" }, { c: "371771", n: "菏泽经济技术开发区" }, { c: "371772", n: "菏泽高新技术开发区" }] }] }, { c: "410000", n: "河南省", d: [{ c: "410100", n: "郑州市", d: [{ c: "410102", n: "中原区" }, { c: "410103", n: "二七区" }, { c: "410104", n: "管城回族区" }, { c: "410105", n: "金水区" }, { c: "410106", n: "上街区" }, { c: "410108", n: "惠济区" }, { c: "410122", n: "中牟县" }, { c: "410181", n: "巩义市" }, { c: "410182", n: "荥阳市" }, { c: "410183", n: "新密市" }, { c: "410184", n: "新郑市" }, { c: "410185", n: "登封市" }, { c: "410101", n: "市辖区" }, { c: "410171", n: "郑州经济技术开发区" }, { c: "410172", n: "郑州高新技术产业开发区" }, { c: "410173", n: "郑州航空港经济综合实验区" }] }, { c: "410200", n: "开封市", d: [{ c: "410202", n: "龙亭区" }, { c: "410203", n: "顺河回族区" }, { c: "410204", n: "鼓楼区" }, { c: "410205", n: "禹王台区" }, { c: "410212", n: "祥符区" }, { c: "410221", n: "杞县" }, { c: "410222", n: "通许县" }, { c: "410223", n: "尉氏县" }, { c: "410225", n: "兰考县" }, { c: "410201", n: "市辖区" }] }, { c: "410300", n: "洛阳市", d: [{ c: "410302", n: "老城区" }, { c: "410303", n: "西工区" }, { c: "410304", n: "瀍河回族区" }, { c: "410305", n: "涧西区" }, { c: "410306", n: "吉利区" }, { c: "410311", n: "洛龙区" }, { c: "410322", n: "孟津县" }, { c: "410323", n: "新安县" }, { c: "410324", n: "栾川县" }, { c: "410325", n: "嵩县" }, { c: "410326", n: "汝阳县" }, { c: "410327", n: "宜阳县" }, { c: "410328", n: "洛宁县" }, { c: "410329", n: "伊川县" }, { c: "410381", n: "偃师市" }, { c: "410301", n: "市辖区" }, { c: "410307", n: "偃师区" }, { c: "410308", n: "孟津区" }, { c: "410371", n: "洛阳高新技术产业开发区" }] }, { c: "410400", n: "平顶山市", d: [{ c: "410402", n: "新华区" }, { c: "410403", n: "卫东区" }, { c: "410404", n: "石龙区" }, { c: "410411", n: "湛河区" }, { c: "410421", n: "宝丰县" }, { c: "410422", n: "叶县" }, { c: "410423", n: "鲁山县" }, { c: "410425", n: "郏县" }, { c: "410481", n: "舞钢市" }, { c: "410482", n: "汝州市" }, { c: "410401", n: "市辖区" }, { c: "410471", n: "平顶山高新技术产业开发区" }, { c: "410472", n: "平顶山市城乡一体化示范区" }] }, { c: "410500", n: "安阳市", d: [{ c: "410502", n: "文峰区" }, { c: "410503", n: "北关区" }, { c: "410505", n: "殷都区" }, { c: "410506", n: "龙安区" }, { c: "410522", n: "安阳县" }, { c: "410523", n: "汤阴县" }, { c: "410526", n: "滑县" }, { c: "410527", n: "内黄县" }, { c: "410581", n: "林州市" }, { c: "410501", n: "市辖区" }, { c: "410571", n: "安阳高新技术产业开发区" }] }, { c: "410600", n: "鹤壁市", d: [{ c: "410602", n: "鹤山区" }, { c: "410603", n: "山城区" }, { c: "410611", n: "淇滨区" }, { c: "410621", n: "浚县" }, { c: "410622", n: "淇县" }, { c: "410601", n: "市辖区" }, { c: "410671", n: "鹤壁经济技术开发区" }] }, { c: "410700", n: "新乡市", d: [{ c: "410702", n: "红旗区" }, { c: "410703", n: "卫滨区" }, { c: "410704", n: "凤泉区" }, { c: "410711", n: "牧野区" }, { c: "410721", n: "新乡县" }, { c: "410724", n: "获嘉县" }, { c: "410725", n: "原阳县" }, { c: "410726", n: "延津县" }, { c: "410727", n: "封丘县" }, { c: "410781", n: "卫辉市" }, { c: "410782", n: "辉县市" }, { c: "410783", n: "长垣市" }, { c: "410701", n: "市辖区" }, { c: "410771", n: "新乡高新技术产业开发区" }, { c: "410772", n: "新乡经济技术开发区" }, { c: "410773", n: "新乡市平原城乡一体化示范区" }] }, { c: "410800", n: "焦作市", d: [{ c: "410802", n: "解放区" }, { c: "410803", n: "中站区" }, { c: "410804", n: "马村区" }, { c: "410811", n: "山阳区" }, { c: "410821", n: "修武县" }, { c: "410822", n: "博爱县" }, { c: "410823", n: "武陟县" }, { c: "410825", n: "温县" }, { c: "410882", n: "沁阳市" }, { c: "410883", n: "孟州市" }, { c: "410801", n: "市辖区" }, { c: "410871", n: "焦作城乡一体化示范区" }] }, { c: "410900", n: "濮阳市", d: [{ c: "410902", n: "华龙区" }, { c: "410922", n: "清丰县" }, { c: "410923", n: "南乐县" }, { c: "410926", n: "范县" }, { c: "410927", n: "台前县" }, { c: "410928", n: "濮阳县" }, { c: "410901", n: "市辖区" }, { c: "410971", n: "河南濮阳工业园区" }, { c: "410972", n: "濮阳经济技术开发区" }] }, { c: "411000", n: "许昌市", d: [{ c: "411002", n: "魏都区" }, { c: "411003", n: "建安区" }, { c: "411024", n: "鄢陵县" }, { c: "411025", n: "襄城县" }, { c: "411081", n: "禹州市" }, { c: "411082", n: "长葛市" }, { c: "411001", n: "市辖区" }, { c: "411071", n: "许昌经济技术开发区" }] }, { c: "411100", n: "漯河市", d: [{ c: "411102", n: "源汇区" }, { c: "411103", n: "郾城区" }, { c: "411104", n: "召陵区" }, { c: "411121", n: "舞阳县" }, { c: "411122", n: "临颍县" }, { c: "411101", n: "市辖区" }, { c: "411171", n: "漯河经济技术开发区" }] }, { c: "411200", n: "三门峡市", d: [{ c: "411202", n: "湖滨区" }, { c: "411203", n: "陕州区" }, { c: "411221", n: "渑池县" }, { c: "411224", n: "卢氏县" }, { c: "411281", n: "义马市" }, { c: "411282", n: "灵宝市" }, { c: "411201", n: "市辖区" }, { c: "411271", n: "河南三门峡经济开发区" }] }, { c: "411300", n: "南阳市", d: [{ c: "411302", n: "宛城区" }, { c: "411303", n: "卧龙区" }, { c: "411321", n: "南召县" }, { c: "411322", n: "方城县" }, { c: "411323", n: "西峡县" }, { c: "411324", n: "镇平县" }, { c: "411325", n: "内乡县" }, { c: "411326", n: "淅川县" }, { c: "411327", n: "社旗县" }, { c: "411328", n: "唐河县" }, { c: "411329", n: "新野县" }, { c: "411330", n: "桐柏县" }, { c: "411381", n: "邓州市" }, { c: "411301", n: "市辖区" }, { c: "411371", n: "南阳高新技术产业开发区" }, { c: "411372", n: "南阳市城乡一体化示范区" }] }, { c: "411400", n: "商丘市", d: [{ c: "411402", n: "梁园区" }, { c: "411403", n: "睢阳区" }, { c: "411421", n: "民权县" }, { c: "411422", n: "睢县" }, { c: "411423", n: "宁陵县" }, { c: "411424", n: "柘城县" }, { c: "411425", n: "虞城县" }, { c: "411426", n: "夏邑县" }, { c: "411481", n: "永城市" }, { c: "411401", n: "市辖区" }, { c: "411471", n: "豫东综合物流产业聚集区" }, { c: "411472", n: "河南商丘经济开发区" }] }, { c: "411500", n: "信阳市", d: [{ c: "411502", n: "浉河区" }, { c: "411503", n: "平桥区" }, { c: "411521", n: "罗山县" }, { c: "411522", n: "光山县" }, { c: "411523", n: "新县" }, { c: "411524", n: "商城县" }, { c: "411525", n: "固始县" }, { c: "411526", n: "潢川县" }, { c: "411527", n: "淮滨县" }, { c: "411528", n: "息县" }, { c: "411501", n: "市辖区" }, { c: "411571", n: "信阳高新技术产业开发区" }] }, { c: "411600", n: "周口市", d: [{ c: "411602", n: "川汇区" }, { c: "411603", n: "淮阳区" }, { c: "411621", n: "扶沟县" }, { c: "411622", n: "西华县" }, { c: "411623", n: "商水县" }, { c: "411624", n: "沈丘县" }, { c: "411625", n: "郸城县" }, { c: "411627", n: "太康县" }, { c: "411628", n: "鹿邑县" }, { c: "411681", n: "项城市" }, { c: "411601", n: "市辖区" }, { c: "411671", n: "河南周口经济开发区" }] }, { c: "411700", n: "驻马店市", d: [{ c: "411702", n: "驿城区" }, { c: "411721", n: "西平县" }, { c: "411722", n: "上蔡县" }, { c: "411723", n: "平舆县" }, { c: "411724", n: "正阳县" }, { c: "411725", n: "确山县" }, { c: "411726", n: "泌阳县" }, { c: "411727", n: "汝南县" }, { c: "411728", n: "遂平县" }, { c: "411729", n: "新蔡县" }, { c: "411701", n: "市辖区" }, { c: "411771", n: "河南驻马店经济开发区" }] }, { c: "419000", n: "河南省-省直辖县级行政区划", d: [{ c: "419001", n: "济源市" }] }] }, { c: "420000", n: "湖北省", d: [{ c: "420100", n: "武汉市", d: [{ c: "420102", n: "江岸区" }, { c: "420103", n: "江汉区" }, { c: "420104", n: "硚口区" }, { c: "420105", n: "汉阳区" }, { c: "420106", n: "武昌区" }, { c: "420107", n: "青山区" }, { c: "420111", n: "洪山区" }, { c: "420112", n: "东西湖区" }, { c: "420113", n: "汉南区" }, { c: "420114", n: "蔡甸区" }, { c: "420115", n: "江夏区" }, { c: "420116", n: "黄陂区" }, { c: "420117", n: "新洲区" }, { c: "420101", n: "市辖区" }] }, { c: "420200", n: "黄石市", d: [{ c: "420202", n: "黄石港区" }, { c: "420203", n: "西塞山区" }, { c: "420204", n: "下陆区" }, { c: "420205", n: "铁山区" }, { c: "420222", n: "阳新县" }, { c: "420281", n: "大冶市" }, { c: "420201", n: "市辖区" }] }, { c: "420300", n: "十堰市", d: [{ c: "420302", n: "茅箭区" }, { c: "420303", n: "张湾区" }, { c: "420304", n: "郧阳区" }, { c: "420322", n: "郧西县" }, { c: "420323", n: "竹山县" }, { c: "420324", n: "竹溪县" }, { c: "420325", n: "房县" }, { c: "420381", n: "丹江口市" }, { c: "420301", n: "市辖区" }] }, { c: "420500", n: "宜昌市", d: [{ c: "420502", n: "西陵区" }, { c: "420503", n: "伍家岗区" }, { c: "420504", n: "点军区" }, { c: "420505", n: "猇亭区" }, { c: "420506", n: "夷陵区" }, { c: "420525", n: "远安县" }, { c: "420526", n: "兴山县" }, { c: "420527", n: "秭归县" }, { c: "420528", n: "长阳土家族自治县" }, { c: "420529", n: "五峰土家族自治县" }, { c: "420581", n: "宜都市" }, { c: "420582", n: "当阳市" }, { c: "420583", n: "枝江市" }, { c: "420501", n: "市辖区" }] }, { c: "420600", n: "襄阳市", d: [{ c: "420602", n: "襄城区" }, { c: "420606", n: "樊城区" }, { c: "420607", n: "襄州区" }, { c: "420624", n: "南漳县" }, { c: "420625", n: "谷城县" }, { c: "420626", n: "保康县" }, { c: "420682", n: "老河口市" }, { c: "420683", n: "枣阳市" }, { c: "420684", n: "宜城市" }, { c: "420601", n: "市辖区" }] }, { c: "420700", n: "鄂州市", d: [{ c: "420702", n: "梁子湖区" }, { c: "420703", n: "华容区" }, { c: "420704", n: "鄂城区" }, { c: "420701", n: "市辖区" }] }, { c: "420800", n: "荆门市", d: [{ c: "420802", n: "东宝区" }, { c: "420804", n: "掇刀区" }, { c: "420822", n: "沙洋县" }, { c: "420881", n: "钟祥市" }, { c: "420882", n: "京山市" }, { c: "420801", n: "市辖区" }] }, { c: "420900", n: "孝感市", d: [{ c: "420902", n: "孝南区" }, { c: "420921", n: "孝昌县" }, { c: "420922", n: "大悟县" }, { c: "420923", n: "云梦县" }, { c: "420981", n: "应城市" }, { c: "420982", n: "安陆市" }, { c: "420984", n: "汉川市" }, { c: "420901", n: "市辖区" }] }, { c: "421000", n: "荆州市", d: [{ c: "421002", n: "沙市区" }, { c: "421003", n: "荆州区" }, { c: "421022", n: "公安县" }, { c: "421024", n: "江陵县" }, { c: "421081", n: "石首市" }, { c: "421083", n: "洪湖市" }, { c: "421087", n: "松滋市" }, { c: "421088", n: "监利市" }, { c: "421001", n: "市辖区" }, { c: "421071", n: "荆州经济技术开发区" }] }, { c: "421100", n: "黄冈市", d: [{ c: "421102", n: "黄州区" }, { c: "421121", n: "团风县" }, { c: "421122", n: "红安县" }, { c: "421123", n: "罗田县" }, { c: "421124", n: "英山县" }, { c: "421125", n: "浠水县" }, { c: "421126", n: "蕲春县" }, { c: "421127", n: "黄梅县" }, { c: "421181", n: "麻城市" }, { c: "421182", n: "武穴市" }, { c: "421101", n: "市辖区" }, { c: "421171", n: "龙感湖管理区" }] }, { c: "421200", n: "咸宁市", d: [{ c: "421202", n: "咸安区" }, { c: "421221", n: "嘉鱼县" }, { c: "421222", n: "通城县" }, { c: "421223", n: "崇阳县" }, { c: "421224", n: "通山县" }, { c: "421281", n: "赤壁市" }, { c: "421201", n: "市辖区" }] }, { c: "421300", n: "随州市", d: [{ c: "421303", n: "曾都区" }, { c: "421321", n: "随县" }, { c: "421381", n: "广水市" }, { c: "421301", n: "市辖区" }] }, { c: "422800", n: "恩施土家族苗族自治州", d: [{ c: "422801", n: "恩施市" }, { c: "422802", n: "利川市" }, { c: "422822", n: "建始县" }, { c: "422823", n: "巴东县" }, { c: "422825", n: "宣恩县" }, { c: "422826", n: "咸丰县" }, { c: "422827", n: "来凤县" }, { c: "422828", n: "鹤峰县" }] }, { c: "429000", n: "湖北省-自治区直辖县级行政区划", d: [{ c: "429004", n: "仙桃市" }, { c: "429005", n: "潜江市" }, { c: "429006", n: "天门市" }, { c: "429021", n: "神农架林区" }] }] }, { c: "430000", n: "湖南省", d: [{ c: "430100", n: "长沙市", d: [{ c: "430102", n: "芙蓉区" }, { c: "430103", n: "天心区" }, { c: "430104", n: "岳麓区" }, { c: "430105", n: "开福区" }, { c: "430111", n: "雨花区" }, { c: "430112", n: "望城区" }, { c: "430121", n: "长沙县" }, { c: "430181", n: "浏阳市" }, { c: "430182", n: "宁乡市" }, { c: "430101", n: "市辖区" }] }, { c: "430200", n: "株洲市", d: [{ c: "430202", n: "荷塘区" }, { c: "430203", n: "芦淞区" }, { c: "430204", n: "石峰区" }, { c: "430211", n: "天元区" }, { c: "430212", n: "渌口区" }, { c: "430223", n: "攸县" }, { c: "430224", n: "茶陵县" }, { c: "430225", n: "炎陵县" }, { c: "430281", n: "醴陵市" }, { c: "430201", n: "市辖区" }, { c: "430271", n: "云龙示范区" }] }, { c: "430300", n: "湘潭市", d: [{ c: "430302", n: "雨湖区" }, { c: "430304", n: "岳塘区" }, { c: "430321", n: "湘潭县" }, { c: "430381", n: "湘乡市" }, { c: "430382", n: "韶山市" }, { c: "430301", n: "市辖区" }, { c: "430371", n: "湖南湘潭高新技术产业园区" }, { c: "430372", n: "湘潭昭山示范区" }, { c: "430373", n: "湘潭九华示范区" }] }, { c: "430400", n: "衡阳市", d: [{ c: "430405", n: "珠晖区" }, { c: "430406", n: "雁峰区" }, { c: "430407", n: "石鼓区" }, { c: "430408", n: "蒸湘区" }, { c: "430412", n: "南岳区" }, { c: "430421", n: "衡阳县" }, { c: "430422", n: "衡南县" }, { c: "430423", n: "衡山县" }, { c: "430424", n: "衡东县" }, { c: "430426", n: "祁东县" }, { c: "430481", n: "耒阳市" }, { c: "430482", n: "常宁市" }, { c: "430401", n: "市辖区" }, { c: "430471", n: "衡阳综合保税区" }, { c: "430472", n: "湖南衡阳高新技术产业园区" }, { c: "430473", n: "湖南衡阳松木经济开发区" }] }, { c: "430500", n: "邵阳市", d: [{ c: "430502", n: "双清区" }, { c: "430503", n: "大祥区" }, { c: "430511", n: "北塔区" }, { c: "430522", n: "新邵县" }, { c: "430523", n: "邵阳县" }, { c: "430524", n: "隆回县" }, { c: "430525", n: "洞口县" }, { c: "430527", n: "绥宁县" }, { c: "430528", n: "新宁县" }, { c: "430529", n: "城步苗族自治县" }, { c: "430581", n: "武冈市" }, { c: "430582", n: "邵东市" }, { c: "430501", n: "市辖区" }] }, { c: "430600", n: "岳阳市", d: [{ c: "430602", n: "岳阳楼区" }, { c: "430603", n: "云溪区" }, { c: "430611", n: "君山区" }, { c: "430621", n: "岳阳县" }, { c: "430623", n: "华容县" }, { c: "430624", n: "湘阴县" }, { c: "430626", n: "平江县" }, { c: "430681", n: "汨罗市" }, { c: "430682", n: "临湘市" }, { c: "430601", n: "市辖区" }, { c: "430671", n: "岳阳市屈原管理区" }] }, { c: "430700", n: "常德市", d: [{ c: "430702", n: "武陵区" }, { c: "430703", n: "鼎城区" }, { c: "430721", n: "安乡县" }, { c: "430722", n: "汉寿县" }, { c: "430723", n: "澧县" }, { c: "430724", n: "临澧县" }, { c: "430725", n: "桃源县" }, { c: "430726", n: "石门县" }, { c: "430781", n: "津市市" }, { c: "430701", n: "市辖区" }, { c: "430771", n: "常德市西洞庭管理区" }] }, { c: "430800", n: "张家界市", d: [{ c: "430802", n: "永定区" }, { c: "430811", n: "武陵源区" }, { c: "430821", n: "慈利县" }, { c: "430822", n: "桑植县" }, { c: "430801", n: "市辖区" }] }, { c: "430900", n: "益阳市", d: [{ c: "430902", n: "资阳区" }, { c: "430903", n: "赫山区" }, { c: "430921", n: "南县" }, { c: "430922", n: "桃江县" }, { c: "430923", n: "安化县" }, { c: "430981", n: "沅江市" }, { c: "430901", n: "市辖区" }, { c: "430971", n: "益阳市大通湖管理区" }, { c: "430972", n: "湖南益阳高新技术产业园区" }] }, { c: "431000", n: "郴州市", d: [{ c: "431002", n: "北湖区" }, { c: "431003", n: "苏仙区" }, { c: "431021", n: "桂阳县" }, { c: "431022", n: "宜章县" }, { c: "431023", n: "永兴县" }, { c: "431024", n: "嘉禾县" }, { c: "431025", n: "临武县" }, { c: "431026", n: "汝城县" }, { c: "431027", n: "桂东县" }, { c: "431028", n: "安仁县" }, { c: "431081", n: "资兴市" }, { c: "431001", n: "市辖区" }] }, { c: "431100", n: "永州市", d: [{ c: "431102", n: "零陵区" }, { c: "431103", n: "冷水滩区" }, { c: "431121", n: "祁阳县" }, { c: "431122", n: "东安县" }, { c: "431123", n: "双牌县" }, { c: "431124", n: "道县" }, { c: "431125", n: "江永县" }, { c: "431126", n: "宁远县" }, { c: "431127", n: "蓝山县" }, { c: "431128", n: "新田县" }, { c: "431129", n: "江华瑶族自治县" }, { c: "431101", n: "市辖区" }, { c: "431171", n: "永州经济技术开发区" }, { c: "431173", n: "永州市回龙圩管理区" }, { c: "431181", n: "祁阳市" }] }, { c: "431200", n: "怀化市", d: [{ c: "431202", n: "鹤城区" }, { c: "431221", n: "中方县" }, { c: "431222", n: "沅陵县" }, { c: "431223", n: "辰溪县" }, { c: "431224", n: "溆浦县" }, { c: "431225", n: "会同县" }, { c: "431226", n: "麻阳苗族自治县" }, { c: "431227", n: "新晃侗族自治县" }, { c: "431228", n: "芷江侗族自治县" }, { c: "431229", n: "靖州苗族侗族自治县" }, { c: "431230", n: "通道侗族自治县" }, { c: "431281", n: "洪江市" }, { c: "431201", n: "市辖区" }, { c: "431271", n: "怀化市洪江管理区" }] }, { c: "431300", n: "娄底市", d: [{ c: "431302", n: "娄星区" }, { c: "431321", n: "双峰县" }, { c: "431322", n: "新化县" }, { c: "431381", n: "冷水江市" }, { c: "431382", n: "涟源市" }, { c: "431301", n: "市辖区" }] }, { c: "433100", n: "湘西土家族苗族自治州", d: [{ c: "433101", n: "吉首市" }, { c: "433122", n: "泸溪县" }, { c: "433123", n: "凤凰县" }, { c: "433124", n: "花垣县" }, { c: "433125", n: "保靖县" }, { c: "433126", n: "古丈县" }, { c: "433127", n: "永顺县" }, { c: "433130", n: "龙山县" }] }] }, { c: "440000", n: "广东省", d: [{ c: "440100", n: "广州市", d: [{ c: "440103", n: "荔湾区" }, { c: "440104", n: "越秀区" }, { c: "440105", n: "海珠区" }, { c: "440106", n: "天河区" }, { c: "440111", n: "白云区" }, { c: "440112", n: "黄埔区" }, { c: "440113", n: "番禺区" }, { c: "440114", n: "花都区" }, { c: "440115", n: "南沙区" }, { c: "440117", n: "从化区" }, { c: "440118", n: "增城区" }, { c: "440101", n: "市辖区" }] }, { c: "440200", n: "韶关市", d: [{ c: "440203", n: "武江区" }, { c: "440204", n: "浈江区" }, { c: "440205", n: "曲江区" }, { c: "440222", n: "始兴县" }, { c: "440224", n: "仁化县" }, { c: "440229", n: "翁源县" }, { c: "440232", n: "乳源瑶族自治县" }, { c: "440233", n: "新丰县" }, { c: "440281", n: "乐昌市" }, { c: "440282", n: "南雄市" }, { c: "440201", n: "市辖区" }] }, { c: "440300", n: "深圳市", d: [{ c: "440303", n: "罗湖区" }, { c: "440304", n: "福田区" }, { c: "440305", n: "南山区" }, { c: "440306", n: "宝安区" }, { c: "440307", n: "龙岗区" }, { c: "440308", n: "盐田区" }, { c: "440309", n: "龙华区" }, { c: "440310", n: "坪山区" }, { c: "440311", n: "光明区" }, { c: "440301", n: "市辖区" }] }, { c: "440400", n: "珠海市", d: [{ c: "440402", n: "香洲区" }, { c: "440403", n: "斗门区" }, { c: "440404", n: "金湾区" }, { c: "440401", n: "市辖区" }] }, { c: "440500", n: "汕头市", d: [{ c: "440507", n: "龙湖区" }, { c: "440511", n: "金平区" }, { c: "440512", n: "濠江区" }, { c: "440513", n: "潮阳区" }, { c: "440514", n: "潮南区" }, { c: "440515", n: "澄海区" }, { c: "440523", n: "南澳县" }, { c: "440501", n: "市辖区" }] }, { c: "440600", n: "佛山市", d: [{ c: "440604", n: "禅城区" }, { c: "440605", n: "南海区" }, { c: "440606", n: "顺德区" }, { c: "440607", n: "三水区" }, { c: "440608", n: "高明区" }, { c: "440601", n: "市辖区" }] }, { c: "440700", n: "江门市", d: [{ c: "440703", n: "蓬江区" }, { c: "440704", n: "江海区" }, { c: "440705", n: "新会区" }, { c: "440781", n: "台山市" }, { c: "440783", n: "开平市" }, { c: "440784", n: "鹤山市" }, { c: "440785", n: "恩平市" }, { c: "440701", n: "市辖区" }] }, { c: "440800", n: "湛江市", d: [{ c: "440802", n: "赤坎区" }, { c: "440803", n: "霞山区" }, { c: "440804", n: "坡头区" }, { c: "440811", n: "麻章区" }, { c: "440823", n: "遂溪县" }, { c: "440825", n: "徐闻县" }, { c: "440881", n: "廉江市" }, { c: "440882", n: "雷州市" }, { c: "440883", n: "吴川市" }, { c: "440801", n: "市辖区" }] }, { c: "440900", n: "茂名市", d: [{ c: "440902", n: "茂南区" }, { c: "440904", n: "电白区" }, { c: "440981", n: "高州市" }, { c: "440982", n: "化州市" }, { c: "440983", n: "信宜市" }, { c: "440901", n: "市辖区" }] }, { c: "441200", n: "肇庆市", d: [{ c: "441202", n: "端州区" }, { c: "441203", n: "鼎湖区" }, { c: "441204", n: "高要区" }, { c: "441223", n: "广宁县" }, { c: "441224", n: "怀集县" }, { c: "441225", n: "封开县" }, { c: "441226", n: "德庆县" }, { c: "441284", n: "四会市" }, { c: "441201", n: "市辖区" }] }, { c: "441300", n: "惠州市", d: [{ c: "441302", n: "惠城区" }, { c: "441303", n: "惠阳区" }, { c: "441322", n: "博罗县" }, { c: "441323", n: "惠东县" }, { c: "441324", n: "龙门县" }, { c: "441301", n: "市辖区" }] }, { c: "441400", n: "梅州市", d: [{ c: "441402", n: "梅江区" }, { c: "441403", n: "梅县区" }, { c: "441422", n: "大埔县" }, { c: "441423", n: "丰顺县" }, { c: "441424", n: "五华县" }, { c: "441426", n: "平远县" }, { c: "441427", n: "蕉岭县" }, { c: "441481", n: "兴宁市" }, { c: "441401", n: "市辖区" }] }, { c: "441500", n: "汕尾市", d: [{ c: "441502", n: "城区" }, { c: "441521", n: "海丰县" }, { c: "441523", n: "陆河县" }, { c: "441581", n: "陆丰市" }, { c: "441501", n: "市辖区" }] }, { c: "441600", n: "河源市", d: [{ c: "441602", n: "源城区" }, { c: "441621", n: "紫金县" }, { c: "441622", n: "龙川县" }, { c: "441623", n: "连平县" }, { c: "441624", n: "和平县" }, { c: "441625", n: "东源县" }, { c: "441601", n: "市辖区" }] }, { c: "441700", n: "阳江市", d: [{ c: "441702", n: "江城区" }, { c: "441704", n: "阳东区" }, { c: "441721", n: "阳西县" }, { c: "441781", n: "阳春市" }, { c: "441701", n: "市辖区" }] }, { c: "441800", n: "清远市", d: [{ c: "441802", n: "清城区" }, { c: "441803", n: "清新区" }, { c: "441821", n: "佛冈县" }, { c: "441823", n: "阳山县" }, { c: "441825", n: "连山壮族瑶族自治县" }, { c: "441826", n: "连南瑶族自治县" }, { c: "441881", n: "英德市" }, { c: "441882", n: "连州市" }, { c: "441801", n: "市辖区" }] }, { c: "441900", n: "东莞市", d: [] }, { c: "442000", n: "中山市", d: [] }, { c: "445100", n: "潮州市", d: [{ c: "445102", n: "湘桥区" }, { c: "445103", n: "潮安区" }, { c: "445122", n: "饶平县" }, { c: "445101", n: "市辖区" }] }, { c: "445200", n: "揭阳市", d: [{ c: "445202", n: "榕城区" }, { c: "445203", n: "揭东区" }, { c: "445222", n: "揭西县" }, { c: "445224", n: "惠来县" }, { c: "445281", n: "普宁市" }, { c: "445201", n: "市辖区" }] }, { c: "445300", n: "云浮市", d: [{ c: "445302", n: "云城区" }, { c: "445303", n: "云安区" }, { c: "445321", n: "新兴县" }, { c: "445322", n: "郁南县" }, { c: "445381", n: "罗定市" }, { c: "445301", n: "市辖区" }] }] }, { c: "450000", n: "广西壮族自治区", d: [{ c: "450100", n: "南宁市", d: [{ c: "450102", n: "兴宁区" }, { c: "450103", n: "青秀区" }, { c: "450105", n: "江南区" }, { c: "450107", n: "西乡塘区" }, { c: "450108", n: "良庆区" }, { c: "450109", n: "邕宁区" }, { c: "450110", n: "武鸣区" }, { c: "450123", n: "隆安县" }, { c: "450124", n: "马山县" }, { c: "450125", n: "上林县" }, { c: "450126", n: "宾阳县" }, { c: "450127", n: "横县" }, { c: "450101", n: "市辖区" }, { c: "450181", n: "横州市" }] }, { c: "450200", n: "柳州市", d: [{ c: "450202", n: "城中区" }, { c: "450203", n: "鱼峰区" }, { c: "450204", n: "柳南区" }, { c: "450205", n: "柳北区" }, { c: "450206", n: "柳江区" }, { c: "450222", n: "柳城县" }, { c: "450223", n: "鹿寨县" }, { c: "450224", n: "融安县" }, { c: "450225", n: "融水苗族自治县" }, { c: "450226", n: "三江侗族自治县" }, { c: "450201", n: "市辖区" }] }, { c: "450300", n: "桂林市", d: [{ c: "450302", n: "秀峰区" }, { c: "450303", n: "叠彩区" }, { c: "450304", n: "象山区" }, { c: "450305", n: "七星区" }, { c: "450311", n: "雁山区" }, { c: "450312", n: "临桂区" }, { c: "450321", n: "阳朔县" }, { c: "450323", n: "灵川县" }, { c: "450324", n: "全州县" }, { c: "450325", n: "兴安县" }, { c: "450326", n: "永福县" }, { c: "450327", n: "灌阳县" }, { c: "450328", n: "龙胜各族自治县" }, { c: "450329", n: "资源县" }, { c: "450330", n: "平乐县" }, { c: "450332", n: "恭城瑶族自治县" }, { c: "450381", n: "荔浦市" }, { c: "450301", n: "市辖区" }] }, { c: "450400", n: "梧州市", d: [{ c: "450403", n: "万秀区" }, { c: "450405", n: "长洲区" }, { c: "450406", n: "龙圩区" }, { c: "450421", n: "苍梧县" }, { c: "450422", n: "藤县" }, { c: "450423", n: "蒙山县" }, { c: "450481", n: "岑溪市" }, { c: "450401", n: "市辖区" }] }, { c: "450500", n: "北海市", d: [{ c: "450502", n: "海城区" }, { c: "450503", n: "银海区" }, { c: "450512", n: "铁山港区" }, { c: "450521", n: "合浦县" }, { c: "450501", n: "市辖区" }] }, { c: "450600", n: "防城港市", d: [{ c: "450602", n: "港口区" }, { c: "450603", n: "防城区" }, { c: "450621", n: "上思县" }, { c: "450681", n: "东兴市" }, { c: "450601", n: "市辖区" }] }, { c: "450700", n: "钦州市", d: [{ c: "450702", n: "钦南区" }, { c: "450703", n: "钦北区" }, { c: "450721", n: "灵山县" }, { c: "450722", n: "浦北县" }, { c: "450701", n: "市辖区" }] }, { c: "450800", n: "贵港市", d: [{ c: "450802", n: "港北区" }, { c: "450803", n: "港南区" }, { c: "450804", n: "覃塘区" }, { c: "450821", n: "平南县" }, { c: "450881", n: "桂平市" }, { c: "450801", n: "市辖区" }] }, { c: "450900", n: "玉林市", d: [{ c: "450902", n: "玉州区" }, { c: "450903", n: "福绵区" }, { c: "450921", n: "容县" }, { c: "450922", n: "陆川县" }, { c: "450923", n: "博白县" }, { c: "450924", n: "兴业县" }, { c: "450981", n: "北流市" }, { c: "450901", n: "市辖区" }] }, { c: "451000", n: "百色市", d: [{ c: "451002", n: "右江区" }, { c: "451003", n: "田阳区" }, { c: "451022", n: "田东县" }, { c: "451024", n: "德保县" }, { c: "451026", n: "那坡县" }, { c: "451027", n: "凌云县" }, { c: "451028", n: "乐业县" }, { c: "451029", n: "田林县" }, { c: "451030", n: "西林县" }, { c: "451031", n: "隆林各族自治县" }, { c: "451081", n: "靖西市" }, { c: "451082", n: "平果市" }, { c: "451001", n: "市辖区" }] }, { c: "451100", n: "贺州市", d: [{ c: "451102", n: "八步区" }, { c: "451103", n: "平桂区" }, { c: "451121", n: "昭平县" }, { c: "451122", n: "钟山县" }, { c: "451123", n: "富川瑶族自治县" }, { c: "451101", n: "市辖区" }] }, { c: "451200", n: "河池市", d: [{ c: "451202", n: "金城江区" }, { c: "451203", n: "宜州区" }, { c: "451221", n: "南丹县" }, { c: "451222", n: "天峨县" }, { c: "451223", n: "凤山县" }, { c: "451224", n: "东兰县" }, { c: "451225", n: "罗城仫佬族自治县" }, { c: "451226", n: "环江毛南族自治县" }, { c: "451227", n: "巴马瑶族自治县" }, { c: "451228", n: "都安瑶族自治县" }, { c: "451229", n: "大化瑶族自治县" }, { c: "451201", n: "市辖区" }] }, { c: "451300", n: "来宾市", d: [{ c: "451302", n: "兴宾区" }, { c: "451321", n: "忻城县" }, { c: "451322", n: "象州县" }, { c: "451323", n: "武宣县" }, { c: "451324", n: "金秀瑶族自治县" }, { c: "451381", n: "合山市" }, { c: "451301", n: "市辖区" }] }, { c: "451400", n: "崇左市", d: [{ c: "451402", n: "江州区" }, { c: "451421", n: "扶绥县" }, { c: "451422", n: "宁明县" }, { c: "451423", n: "龙州县" }, { c: "451424", n: "大新县" }, { c: "451425", n: "天等县" }, { c: "451481", n: "凭祥市" }, { c: "451401", n: "市辖区" }] }] }, { c: "460000", n: "海南省", d: [{ c: "460100", n: "海口市", d: [{ c: "460105", n: "秀英区" }, { c: "460106", n: "龙华区" }, { c: "460107", n: "琼山区" }, { c: "460108", n: "美兰区" }, { c: "460101", n: "市辖区" }] }, { c: "460200", n: "三亚市", d: [{ c: "460202", n: "海棠区" }, { c: "460203", n: "吉阳区" }, { c: "460204", n: "天涯区" }, { c: "460205", n: "崖州区" }, { c: "460201", n: "市辖区" }] }, { c: "460300", n: "三沙市", d: [{ c: "460321", n: "西沙群岛" }, { c: "460322", n: "南沙群岛" }, { c: "460323", n: "中沙群岛的岛礁及其海域" }] }, { c: "460400", n: "儋州市", d: [] }, { c: "469000", n: "海南省-自治区直辖县级行政区划", d: [{ c: "469001", n: "五指山市" }, { c: "469002", n: "琼海市" }, { c: "469005", n: "文昌市" }, { c: "469006", n: "万宁市" }, { c: "469007", n: "东方市" }, { c: "469021", n: "定安县" }, { c: "469022", n: "屯昌县" }, { c: "469023", n: "澄迈县" }, { c: "469024", n: "临高县" }, { c: "469025", n: "白沙黎族自治县" }, { c: "469026", n: "昌江黎族自治县" }, { c: "469027", n: "乐东黎族自治县" }, { c: "469028", n: "陵水黎族自治县" }, { c: "469029", n: "保亭黎族苗族自治县" }, { c: "469030", n: "琼中黎族苗族自治县" }] }] }, { c: "500000", n: "重庆市", d: [{ c: "500101", n: "万州区" }, { c: "500102", n: "涪陵区" }, { c: "500103", n: "渝中区" }, { c: "500104", n: "大渡口区" }, { c: "500105", n: "江北区" }, { c: "500106", n: "沙坪坝区" }, { c: "500107", n: "九龙坡区" }, { c: "500108", n: "南岸区" }, { c: "500109", n: "北碚区" }, { c: "500110", n: "綦江区" }, { c: "500111", n: "大足区" }, { c: "500112", n: "渝北区" }, { c: "500113", n: "巴南区" }, { c: "500114", n: "黔江区" }, { c: "500115", n: "长寿区" }, { c: "500116", n: "江津区" }, { c: "500117", n: "合川区" }, { c: "500118", n: "永川区" }, { c: "500119", n: "南川区" }, { c: "500120", n: "璧山区" }, { c: "500151", n: "铜梁区" }, { c: "500152", n: "潼南区" }, { c: "500153", n: "荣昌区" }, { c: "500154", n: "开州区" }, { c: "500155", n: "梁平区" }, { c: "500156", n: "武隆区" }, { c: "500229", n: "城口县" }, { c: "500230", n: "丰都县" }, { c: "500231", n: "垫江县" }, { c: "500233", n: "忠县" }, { c: "500235", n: "云阳县" }, { c: "500236", n: "奉节县" }, { c: "500237", n: "巫山县" }, { c: "500238", n: "巫溪县" }, { c: "500240", n: "石柱土家族自治县" }, { c: "500241", n: "秀山土家族苗族自治县" }, { c: "500242", n: "酉阳土家族苗族自治县" }, { c: "500243", n: "彭水苗族土家族自治县" }] }, { c: "510000", n: "四川省", d: [{ c: "510100", n: "成都市", d: [{ c: "510104", n: "锦江区" }, { c: "510105", n: "青羊区" }, { c: "510106", n: "金牛区" }, { c: "510107", n: "武侯区" }, { c: "510108", n: "成华区" }, { c: "510112", n: "龙泉驿区" }, { c: "510113", n: "青白江区" }, { c: "510114", n: "新都区" }, { c: "510115", n: "温江区" }, { c: "510116", n: "双流区" }, { c: "510117", n: "郫都区" }, { c: "510118", n: "新津区" }, { c: "510121", n: "金堂县" }, { c: "510129", n: "大邑县" }, { c: "510131", n: "蒲江县" }, { c: "510181", n: "都江堰市" }, { c: "510182", n: "彭州市" }, { c: "510183", n: "邛崃市" }, { c: "510184", n: "崇州市" }, { c: "510185", n: "简阳市" }, { c: "510101", n: "市辖区" }] }, { c: "510300", n: "自贡市", d: [{ c: "510302", n: "自流井区" }, { c: "510303", n: "贡井区" }, { c: "510304", n: "大安区" }, { c: "510311", n: "沿滩区" }, { c: "510321", n: "荣县" }, { c: "510322", n: "富顺县" }, { c: "510301", n: "市辖区" }] }, { c: "510400", n: "攀枝花市", d: [{ c: "510402", n: "东区" }, { c: "510403", n: "西区" }, { c: "510411", n: "仁和区" }, { c: "510421", n: "米易县" }, { c: "510422", n: "盐边县" }, { c: "510401", n: "市辖区" }] }, { c: "510500", n: "泸州市", d: [{ c: "510502", n: "江阳区" }, { c: "510503", n: "纳溪区" }, { c: "510504", n: "龙马潭区" }, { c: "510521", n: "泸县" }, { c: "510522", n: "合江县" }, { c: "510524", n: "叙永县" }, { c: "510525", n: "古蔺县" }, { c: "510501", n: "市辖区" }] }, { c: "510600", n: "德阳市", d: [{ c: "510603", n: "旌阳区" }, { c: "510604", n: "罗江区" }, { c: "510623", n: "中江县" }, { c: "510681", n: "广汉市" }, { c: "510682", n: "什邡市" }, { c: "510683", n: "绵竹市" }, { c: "510601", n: "市辖区" }] }, { c: "510700", n: "绵阳市", d: [{ c: "510703", n: "涪城区" }, { c: "510704", n: "游仙区" }, { c: "510705", n: "安州区" }, { c: "510722", n: "三台县" }, { c: "510723", n: "盐亭县" }, { c: "510725", n: "梓潼县" }, { c: "510726", n: "北川羌族自治县" }, { c: "510727", n: "平武县" }, { c: "510781", n: "江油市" }, { c: "510701", n: "市辖区" }] }, { c: "510800", n: "广元市", d: [{ c: "510802", n: "利州区" }, { c: "510811", n: "昭化区" }, { c: "510812", n: "朝天区" }, { c: "510821", n: "旺苍县" }, { c: "510822", n: "青川县" }, { c: "510823", n: "剑阁县" }, { c: "510824", n: "苍溪县" }, { c: "510801", n: "市辖区" }] }, { c: "510900", n: "遂宁市", d: [{ c: "510903", n: "船山区" }, { c: "510904", n: "安居区" }, { c: "510921", n: "蓬溪县" }, { c: "510923", n: "大英县" }, { c: "510981", n: "射洪市" }, { c: "510901", n: "市辖区" }] }, { c: "511000", n: "内江市", d: [{ c: "511002", n: "市中区" }, { c: "511011", n: "东兴区" }, { c: "511024", n: "威远县" }, { c: "511025", n: "资中县" }, { c: "511083", n: "隆昌市" }, { c: "511001", n: "市辖区" }, { c: "511071", n: "内江经济开发区" }] }, { c: "511100", n: "乐山市", d: [{ c: "511102", n: "市中区" }, { c: "511111", n: "沙湾区" }, { c: "511112", n: "五通桥区" }, { c: "511113", n: "金口河区" }, { c: "511123", n: "犍为县" }, { c: "511124", n: "井研县" }, { c: "511126", n: "夹江县" }, { c: "511129", n: "沐川县" }, { c: "511132", n: "峨边彝族自治县" }, { c: "511133", n: "马边彝族自治县" }, { c: "511181", n: "峨眉山市" }, { c: "511101", n: "市辖区" }] }, { c: "511300", n: "南充市", d: [{ c: "511302", n: "顺庆区" }, { c: "511303", n: "高坪区" }, { c: "511304", n: "嘉陵区" }, { c: "511321", n: "南部县" }, { c: "511322", n: "营山县" }, { c: "511323", n: "蓬安县" }, { c: "511324", n: "仪陇县" }, { c: "511325", n: "西充县" }, { c: "511381", n: "阆中市" }, { c: "511301", n: "市辖区" }] }, { c: "511400", n: "眉山市", d: [{ c: "511402", n: "东坡区" }, { c: "511403", n: "彭山区" }, { c: "511421", n: "仁寿县" }, { c: "511423", n: "洪雅县" }, { c: "511424", n: "丹棱县" }, { c: "511425", n: "青神县" }, { c: "511401", n: "市辖区" }] }, { c: "511500", n: "宜宾市", d: [{ c: "511502", n: "翠屏区" }, { c: "511503", n: "南溪区" }, { c: "511504", n: "叙州区" }, { c: "511523", n: "江安县" }, { c: "511524", n: "长宁县" }, { c: "511525", n: "高县" }, { c: "511526", n: "珙县" }, { c: "511527", n: "筠连县" }, { c: "511528", n: "兴文县" }, { c: "511529", n: "屏山县" }, { c: "511501", n: "市辖区" }] }, { c: "511600", n: "广安市", d: [{ c: "511602", n: "广安区" }, { c: "511603", n: "前锋区" }, { c: "511621", n: "岳池县" }, { c: "511622", n: "武胜县" }, { c: "511623", n: "邻水县" }, { c: "511681", n: "华蓥市" }, { c: "511601", n: "市辖区" }] }, { c: "511700", n: "达州市", d: [{ c: "511702", n: "通川区" }, { c: "511703", n: "达川区" }, { c: "511722", n: "宣汉县" }, { c: "511723", n: "开江县" }, { c: "511724", n: "大竹县" }, { c: "511725", n: "渠县" }, { c: "511781", n: "万源市" }, { c: "511701", n: "市辖区" }, { c: "511771", n: "达州经济开发区" }] }, { c: "511800", n: "雅安市", d: [{ c: "511802", n: "雨城区" }, { c: "511803", n: "名山区" }, { c: "511822", n: "荥经县" }, { c: "511823", n: "汉源县" }, { c: "511824", n: "石棉县" }, { c: "511825", n: "天全县" }, { c: "511826", n: "芦山县" }, { c: "511827", n: "宝兴县" }, { c: "511801", n: "市辖区" }] }, { c: "511900", n: "巴中市", d: [{ c: "511902", n: "巴州区" }, { c: "511903", n: "恩阳区" }, { c: "511921", n: "通江县" }, { c: "511922", n: "南江县" }, { c: "511923", n: "平昌县" }, { c: "511901", n: "市辖区" }, { c: "511971", n: "巴中经济开发区" }] }, { c: "512000", n: "资阳市", d: [{ c: "512002", n: "雁江区" }, { c: "512021", n: "安岳县" }, { c: "512022", n: "乐至县" }, { c: "512001", n: "市辖区" }] }, { c: "513200", n: "阿坝藏族羌族自治州", d: [{ c: "513201", n: "马尔康市" }, { c: "513221", n: "汶川县" }, { c: "513222", n: "理县" }, { c: "513223", n: "茂县" }, { c: "513224", n: "松潘县" }, { c: "513225", n: "九寨沟县" }, { c: "513226", n: "金川县" }, { c: "513227", n: "小金县" }, { c: "513228", n: "黑水县" }, { c: "513230", n: "壤塘县" }, { c: "513231", n: "阿坝县" }, { c: "513232", n: "若尔盖县" }, { c: "513233", n: "红原县" }] }, { c: "513300", n: "甘孜藏族自治州", d: [{ c: "513301", n: "康定市" }, { c: "513322", n: "泸定县" }, { c: "513323", n: "丹巴县" }, { c: "513324", n: "九龙县" }, { c: "513325", n: "雅江县" }, { c: "513326", n: "道孚县" }, { c: "513327", n: "炉霍县" }, { c: "513328", n: "甘孜县" }, { c: "513329", n: "新龙县" }, { c: "513330", n: "德格县" }, { c: "513331", n: "白玉县" }, { c: "513332", n: "石渠县" }, { c: "513333", n: "色达县" }, { c: "513334", n: "理塘县" }, { c: "513335", n: "巴塘县" }, { c: "513336", n: "乡城县" }, { c: "513337", n: "稻城县" }, { c: "513338", n: "得荣县" }] }, { c: "513400", n: "凉山彝族自治州", d: [{ c: "513401", n: "西昌市" }, { c: "513422", n: "木里藏族自治县" }, { c: "513423", n: "盐源县" }, { c: "513424", n: "德昌县" }, { c: "513425", n: "会理县" }, { c: "513426", n: "会东县" }, { c: "513427", n: "宁南县" }, { c: "513428", n: "普格县" }, { c: "513429", n: "布拖县" }, { c: "513430", n: "金阳县" }, { c: "513431", n: "昭觉县" }, { c: "513432", n: "喜德县" }, { c: "513433", n: "冕宁县" }, { c: "513434", n: "越西县" }, { c: "513435", n: "甘洛县" }, { c: "513436", n: "美姑县" }, { c: "513437", n: "雷波县" }, { c: "513402", n: "会理市" }] }] }, { c: "520000", n: "贵州省", d: [{ c: "520100", n: "贵阳市", d: [{ c: "520102", n: "南明区" }, { c: "520103", n: "云岩区" }, { c: "520111", n: "花溪区" }, { c: "520112", n: "乌当区" }, { c: "520113", n: "白云区" }, { c: "520115", n: "观山湖区" }, { c: "520121", n: "开阳县" }, { c: "520122", n: "息烽县" }, { c: "520123", n: "修文县" }, { c: "520181", n: "清镇市" }, { c: "520101", n: "市辖区" }] }, { c: "520200", n: "六盘水市", d: [{ c: "520201", n: "钟山区" }, { c: "520203", n: "六枝特区" }, { c: "520204", n: "水城区" }, { c: "520281", n: "盘州市" }] }, { c: "520300", n: "遵义市", d: [{ c: "520302", n: "红花岗区" }, { c: "520303", n: "汇川区" }, { c: "520304", n: "播州区" }, { c: "520322", n: "桐梓县" }, { c: "520323", n: "绥阳县" }, { c: "520324", n: "正安县" }, { c: "520325", n: "道真仡佬族苗族自治县" }, { c: "520326", n: "务川仡佬族苗族自治县" }, { c: "520327", n: "凤冈县" }, { c: "520328", n: "湄潭县" }, { c: "520329", n: "余庆县" }, { c: "520330", n: "习水县" }, { c: "520381", n: "赤水市" }, { c: "520382", n: "仁怀市" }, { c: "520301", n: "市辖区" }] }, { c: "520400", n: "安顺市", d: [{ c: "520402", n: "西秀区" }, { c: "520403", n: "平坝区" }, { c: "520422", n: "普定县" }, { c: "520423", n: "镇宁布依族苗族自治县" }, { c: "520424", n: "关岭布依族苗族自治县" }, { c: "520425", n: "紫云苗族布依族自治县" }, { c: "520401", n: "市辖区" }] }, { c: "520500", n: "毕节市", d: [{ c: "520502", n: "七星关区" }, { c: "520521", n: "大方县" }, { c: "520522", n: "黔西县" }, { c: "520523", n: "金沙县" }, { c: "520524", n: "织金县" }, { c: "520525", n: "纳雍县" }, { c: "520526", n: "威宁彝族回族苗族自治县" }, { c: "520527", n: "赫章县" }, { c: "520501", n: "市辖区" }, { c: "520581", n: "黔西市" }] }, { c: "520600", n: "铜仁市", d: [{ c: "520602", n: "碧江区" }, { c: "520603", n: "万山区" }, { c: "520621", n: "江口县" }, { c: "520622", n: "玉屏侗族自治县" }, { c: "520623", n: "石阡县" }, { c: "520624", n: "思南县" }, { c: "520625", n: "印江土家族苗族自治县" }, { c: "520626", n: "德江县" }, { c: "520627", n: "沿河土家族自治县" }, { c: "520628", n: "松桃苗族自治县" }, { c: "520601", n: "市辖区" }] }, { c: "522300", n: "黔西南布依族苗族自治州", d: [{ c: "522301", n: "兴义市" }, { c: "522302", n: "兴仁市" }, { c: "522323", n: "普安县" }, { c: "522324", n: "晴隆县" }, { c: "522325", n: "贞丰县" }, { c: "522326", n: "望谟县" }, { c: "522327", n: "册亨县" }, { c: "522328", n: "安龙县" }] }, { c: "522600", n: "黔东南苗族侗族自治州", d: [{ c: "522601", n: "凯里市" }, { c: "522622", n: "黄平县" }, { c: "522623", n: "施秉县" }, { c: "522624", n: "三穗县" }, { c: "522625", n: "镇远县" }, { c: "522626", n: "岑巩县" }, { c: "522627", n: "天柱县" }, { c: "522628", n: "锦屏县" }, { c: "522629", n: "剑河县" }, { c: "522630", n: "台江县" }, { c: "522631", n: "黎平县" }, { c: "522632", n: "榕江县" }, { c: "522633", n: "从江县" }, { c: "522634", n: "雷山县" }, { c: "522635", n: "麻江县" }, { c: "522636", n: "丹寨县" }] }, { c: "522700", n: "黔南布依族苗族自治州", d: [{ c: "522701", n: "都匀市" }, { c: "522702", n: "福泉市" }, { c: "522722", n: "荔波县" }, { c: "522723", n: "贵定县" }, { c: "522725", n: "瓮安县" }, { c: "522726", n: "独山县" }, { c: "522727", n: "平塘县" }, { c: "522728", n: "罗甸县" }, { c: "522729", n: "长顺县" }, { c: "522730", n: "龙里县" }, { c: "522731", n: "惠水县" }, { c: "522732", n: "三都水族自治县" }] }] }, { c: "530000", n: "云南省", d: [{ c: "530100", n: "昆明市", d: [{ c: "530102", n: "五华区" }, { c: "530103", n: "盘龙区" }, { c: "530111", n: "官渡区" }, { c: "530112", n: "西山区" }, { c: "530113", n: "东川区" }, { c: "530114", n: "呈贡区" }, { c: "530115", n: "晋宁区" }, { c: "530124", n: "富民县" }, { c: "530125", n: "宜良县" }, { c: "530126", n: "石林彝族自治县" }, { c: "530127", n: "嵩明县" }, { c: "530128", n: "禄劝彝族苗族自治县" }, { c: "530129", n: "寻甸回族彝族自治县" }, { c: "530181", n: "安宁市" }, { c: "530101", n: "市辖区" }] }, { c: "530300", n: "曲靖市", d: [{ c: "530302", n: "麒麟区" }, { c: "530303", n: "沾益区" }, { c: "530304", n: "马龙区" }, { c: "530322", n: "陆良县" }, { c: "530323", n: "师宗县" }, { c: "530324", n: "罗平县" }, { c: "530325", n: "富源县" }, { c: "530326", n: "会泽县" }, { c: "530381", n: "宣威市" }, { c: "530301", n: "市辖区" }] }, { c: "530400", n: "玉溪市", d: [{ c: "530402", n: "红塔区" }, { c: "530403", n: "江川区" }, { c: "530423", n: "通海县" }, { c: "530424", n: "华宁县" }, { c: "530425", n: "易门县" }, { c: "530426", n: "峨山彝族自治县" }, { c: "530427", n: "新平彝族傣族自治县" }, { c: "530428", n: "元江哈尼族彝族傣族自治县" }, { c: "530481", n: "澄江市" }, { c: "530401", n: "市辖区" }] }, { c: "530500", n: "保山市", d: [{ c: "530502", n: "隆阳区" }, { c: "530521", n: "施甸县" }, { c: "530523", n: "龙陵县" }, { c: "530524", n: "昌宁县" }, { c: "530581", n: "腾冲市" }, { c: "530501", n: "市辖区" }] }, { c: "530600", n: "昭通市", d: [{ c: "530602", n: "昭阳区" }, { c: "530621", n: "鲁甸县" }, { c: "530622", n: "巧家县" }, { c: "530623", n: "盐津县" }, { c: "530624", n: "大关县" }, { c: "530625", n: "永善县" }, { c: "530626", n: "绥江县" }, { c: "530627", n: "镇雄县" }, { c: "530628", n: "彝良县" }, { c: "530629", n: "威信县" }, { c: "530681", n: "水富市" }, { c: "530601", n: "市辖区" }] }, { c: "530700", n: "丽江市", d: [{ c: "530702", n: "古城区" }, { c: "530721", n: "玉龙纳西族自治县" }, { c: "530722", n: "永胜县" }, { c: "530723", n: "华坪县" }, { c: "530724", n: "宁蒗彝族自治县" }, { c: "530701", n: "市辖区" }] }, { c: "530800", n: "普洱市", d: [{ c: "530802", n: "思茅区" }, { c: "530821", n: "宁洱哈尼族彝族自治县" }, { c: "530822", n: "墨江哈尼族自治县" }, { c: "530823", n: "景东彝族自治县" }, { c: "530824", n: "景谷傣族彝族自治县" }, { c: "530825", n: "镇沅彝族哈尼族拉祜族自治县" }, { c: "530826", n: "江城哈尼族彝族自治县" }, { c: "530827", n: "孟连傣族拉祜族佤族自治县" }, { c: "530828", n: "澜沧拉祜族自治县" }, { c: "530829", n: "西盟佤族自治县" }, { c: "530801", n: "市辖区" }] }, { c: "530900", n: "临沧市", d: [{ c: "530902", n: "临翔区" }, { c: "530921", n: "凤庆县" }, { c: "530922", n: "云县" }, { c: "530923", n: "永德县" }, { c: "530924", n: "镇康县" }, { c: "530925", n: "双江拉祜族佤族布朗族傣族自治县" }, { c: "530926", n: "耿马傣族佤族自治县" }, { c: "530927", n: "沧源佤族自治县" }, { c: "530901", n: "市辖区" }] }, { c: "532300", n: "楚雄彝族自治州", d: [{ c: "532301", n: "楚雄市" }, { c: "532322", n: "双柏县" }, { c: "532323", n: "牟定县" }, { c: "532324", n: "南华县" }, { c: "532325", n: "姚安县" }, { c: "532326", n: "大姚县" }, { c: "532327", n: "永仁县" }, { c: "532328", n: "元谋县" }, { c: "532329", n: "武定县" }, { c: "532331", n: "禄丰县" }, { c: "532302", n: "禄丰市" }] }, { c: "532500", n: "红河哈尼族彝族自治州", d: [{ c: "532501", n: "个旧市" }, { c: "532502", n: "开远市" }, { c: "532503", n: "蒙自市" }, { c: "532504", n: "弥勒市" }, { c: "532523", n: "屏边苗族自治县" }, { c: "532524", n: "建水县" }, { c: "532525", n: "石屏县" }, { c: "532527", n: "泸西县" }, { c: "532528", n: "元阳县" }, { c: "532529", n: "红河县" }, { c: "532530", n: "金平苗族瑶族傣族自治县" }, { c: "532531", n: "绿春县" }, { c: "532532", n: "河口瑶族自治县" }] }, { c: "532600", n: "文山壮族苗族自治州", d: [{ c: "532601", n: "文山市" }, { c: "532622", n: "砚山县" }, { c: "532623", n: "西畴县" }, { c: "532624", n: "麻栗坡县" }, { c: "532625", n: "马关县" }, { c: "532626", n: "丘北县" }, { c: "532627", n: "广南县" }, { c: "532628", n: "富宁县" }] }, { c: "532800", n: "西双版纳傣族自治州", d: [{ c: "532801", n: "景洪市" }, { c: "532822", n: "勐海县" }, { c: "532823", n: "勐腊县" }] }, { c: "532900", n: "大理白族自治州", d: [{ c: "532901", n: "大理市" }, { c: "532922", n: "漾濞彝族自治县" }, { c: "532923", n: "祥云县" }, { c: "532924", n: "宾川县" }, { c: "532925", n: "弥渡县" }, { c: "532926", n: "南涧彝族自治县" }, { c: "532927", n: "巍山彝族回族自治县" }, { c: "532928", n: "永平县" }, { c: "532929", n: "云龙县" }, { c: "532930", n: "洱源县" }, { c: "532931", n: "剑川县" }, { c: "532932", n: "鹤庆县" }] }, { c: "533100", n: "德宏傣族景颇族自治州", d: [{ c: "533102", n: "瑞丽市" }, { c: "533103", n: "芒市" }, { c: "533122", n: "梁河县" }, { c: "533123", n: "盈江县" }, { c: "533124", n: "陇川县" }] }, { c: "533300", n: "怒江傈僳族自治州", d: [{ c: "533301", n: "泸水市" }, { c: "533323", n: "福贡县" }, { c: "533324", n: "贡山独龙族怒族自治县" }, { c: "533325", n: "兰坪白族普米族自治县" }] }, { c: "533400", n: "迪庆藏族自治州", d: [{ c: "533401", n: "香格里拉市" }, { c: "533422", n: "德钦县" }, { c: "533423", n: "维西傈僳族自治县" }] }] }, { c: "540000", n: "西藏自治区", d: [{ c: "540100", n: "拉萨市", d: [{ c: "540102", n: "城关区" }, { c: "540103", n: "堆龙德庆区" }, { c: "540104", n: "达孜区" }, { c: "540121", n: "林周县" }, { c: "540122", n: "当雄县" }, { c: "540123", n: "尼木县" }, { c: "540124", n: "曲水县" }, { c: "540127", n: "墨竹工卡县" }, { c: "540101", n: "市辖区" }, { c: "540171", n: "格尔木藏青工业园区" }, { c: "540172", n: "拉萨经济技术开发区" }, { c: "540173", n: "西藏文化旅游创意园区" }, { c: "540174", n: "达孜工业园区" }] }, { c: "540200", n: "日喀则市", d: [{ c: "540202", n: "桑珠孜区" }, { c: "540221", n: "南木林县" }, { c: "540222", n: "江孜县" }, { c: "540223", n: "定日县" }, { c: "540224", n: "萨迦县" }, { c: "540225", n: "拉孜县" }, { c: "540226", n: "昂仁县" }, { c: "540227", n: "谢通门县" }, { c: "540228", n: "白朗县" }, { c: "540229", n: "仁布县" }, { c: "540230", n: "康马县" }, { c: "540231", n: "定结县" }, { c: "540232", n: "仲巴县" }, { c: "540233", n: "亚东县" }, { c: "540234", n: "吉隆县" }, { c: "540235", n: "聂拉木县" }, { c: "540236", n: "萨嘎县" }, { c: "540237", n: "岗巴县" }] }, { c: "540300", n: "昌都市", d: [{ c: "540302", n: "卡若区" }, { c: "540321", n: "江达县" }, { c: "540322", n: "贡觉县" }, { c: "540323", n: "类乌齐县" }, { c: "540324", n: "丁青县" }, { c: "540325", n: "察雅县" }, { c: "540326", n: "八宿县" }, { c: "540327", n: "左贡县" }, { c: "540328", n: "芒康县" }, { c: "540329", n: "洛隆县" }, { c: "540330", n: "边坝县" }] }, { c: "540400", n: "林芝市", d: [{ c: "540402", n: "巴宜区" }, { c: "540421", n: "工布江达县" }, { c: "540422", n: "米林县" }, { c: "540423", n: "墨脱县" }, { c: "540424", n: "波密县" }, { c: "540425", n: "察隅县" }, { c: "540426", n: "朗县" }] }, { c: "540500", n: "山南市", d: [{ c: "540502", n: "乃东区" }, { c: "540521", n: "扎囊县" }, { c: "540522", n: "贡嘎县" }, { c: "540523", n: "桑日县" }, { c: "540524", n: "琼结县" }, { c: "540525", n: "曲松县" }, { c: "540526", n: "措美县" }, { c: "540527", n: "洛扎县" }, { c: "540528", n: "加查县" }, { c: "540529", n: "隆子县" }, { c: "540530", n: "错那县" }, { c: "540531", n: "浪卡子县" }, { c: "540501", n: "市辖区" }] }, { c: "540600", n: "那曲市", d: [{ c: "540602", n: "色尼区" }, { c: "540621", n: "嘉黎县" }, { c: "540622", n: "比如县" }, { c: "540623", n: "聂荣县" }, { c: "540624", n: "安多县" }, { c: "540625", n: "申扎县" }, { c: "540626", n: "索县" }, { c: "540627", n: "班戈县" }, { c: "540628", n: "巴青县" }, { c: "540629", n: "尼玛县" }, { c: "540630", n: "双湖县" }] }, { c: "542500", n: "阿里地区", d: [{ c: "542521", n: "普兰县" }, { c: "542522", n: "札达县" }, { c: "542523", n: "噶尔县" }, { c: "542524", n: "日土县" }, { c: "542525", n: "革吉县" }, { c: "542526", n: "改则县" }, { c: "542527", n: "措勤县" }] }] }, { c: "610000", n: "陕西省", d: [{ c: "610100", n: "西安市", d: [{ c: "610102", n: "新城区" }, { c: "610103", n: "碑林区" }, { c: "610104", n: "莲湖区" }, { c: "610111", n: "灞桥区" }, { c: "610112", n: "未央区" }, { c: "610113", n: "雁塔区" }, { c: "610114", n: "阎良区" }, { c: "610115", n: "临潼区" }, { c: "610116", n: "长安区" }, { c: "610117", n: "高陵区" }, { c: "610118", n: "鄠邑区" }, { c: "610122", n: "蓝田县" }, { c: "610124", n: "周至县" }, { c: "610101", n: "市辖区" }] }, { c: "610200", n: "铜川市", d: [{ c: "610202", n: "王益区" }, { c: "610203", n: "印台区" }, { c: "610204", n: "耀州区" }, { c: "610222", n: "宜君县" }, { c: "610201", n: "市辖区" }] }, { c: "610300", n: "宝鸡市", d: [{ c: "610302", n: "渭滨区" }, { c: "610303", n: "金台区" }, { c: "610304", n: "陈仓区" }, { c: "610322", n: "凤翔县" }, { c: "610323", n: "岐山县" }, { c: "610324", n: "扶风县" }, { c: "610326", n: "眉县" }, { c: "610327", n: "陇县" }, { c: "610328", n: "千阳县" }, { c: "610329", n: "麟游县" }, { c: "610330", n: "凤县" }, { c: "610331", n: "太白县" }, { c: "610301", n: "市辖区" }, { c: "610305", n: "凤翔区" }] }, { c: "610400", n: "咸阳市", d: [{ c: "610402", n: "秦都区" }, { c: "610403", n: "杨陵区" }, { c: "610404", n: "渭城区" }, { c: "610422", n: "三原县" }, { c: "610423", n: "泾阳县" }, { c: "610424", n: "乾县" }, { c: "610425", n: "礼泉县" }, { c: "610426", n: "永寿县" }, { c: "610428", n: "长武县" }, { c: "610429", n: "旬邑县" }, { c: "610430", n: "淳化县" }, { c: "610431", n: "武功县" }, { c: "610481", n: "兴平市" }, { c: "610482", n: "彬州市" }, { c: "610401", n: "市辖区" }] }, { c: "610500", n: "渭南市", d: [{ c: "610502", n: "临渭区" }, { c: "610503", n: "华州区" }, { c: "610522", n: "潼关县" }, { c: "610523", n: "大荔县" }, { c: "610524", n: "合阳县" }, { c: "610525", n: "澄城县" }, { c: "610526", n: "蒲城县" }, { c: "610527", n: "白水县" }, { c: "610528", n: "富平县" }, { c: "610581", n: "韩城市" }, { c: "610582", n: "华阴市" }, { c: "610501", n: "市辖区" }] }, { c: "610600", n: "延安市", d: [{ c: "610602", n: "宝塔区" }, { c: "610603", n: "安塞区" }, { c: "610621", n: "延长县" }, { c: "610622", n: "延川县" }, { c: "610625", n: "志丹县" }, { c: "610626", n: "吴起县" }, { c: "610627", n: "甘泉县" }, { c: "610628", n: "富县" }, { c: "610629", n: "洛川县" }, { c: "610630", n: "宜川县" }, { c: "610631", n: "黄龙县" }, { c: "610632", n: "黄陵县" }, { c: "610681", n: "子长市" }, { c: "610601", n: "市辖区" }] }, { c: "610700", n: "汉中市", d: [{ c: "610702", n: "汉台区" }, { c: "610703", n: "南郑区" }, { c: "610722", n: "城固县" }, { c: "610723", n: "洋县" }, { c: "610724", n: "西乡县" }, { c: "610725", n: "勉县" }, { c: "610726", n: "宁强县" }, { c: "610727", n: "略阳县" }, { c: "610728", n: "镇巴县" }, { c: "610729", n: "留坝县" }, { c: "610730", n: "佛坪县" }, { c: "610701", n: "市辖区" }] }, { c: "610800", n: "榆林市", d: [{ c: "610802", n: "榆阳区" }, { c: "610803", n: "横山区" }, { c: "610822", n: "府谷县" }, { c: "610824", n: "靖边县" }, { c: "610825", n: "定边县" }, { c: "610826", n: "绥德县" }, { c: "610827", n: "米脂县" }, { c: "610828", n: "佳县" }, { c: "610829", n: "吴堡县" }, { c: "610830", n: "清涧县" }, { c: "610831", n: "子洲县" }, { c: "610881", n: "神木市" }, { c: "610801", n: "市辖区" }] }, { c: "610900", n: "安康市", d: [{ c: "610902", n: "汉滨区" }, { c: "610921", n: "汉阴县" }, { c: "610922", n: "石泉县" }, { c: "610923", n: "宁陕县" }, { c: "610924", n: "紫阳县" }, { c: "610925", n: "岚皋县" }, { c: "610926", n: "平利县" }, { c: "610927", n: "镇坪县" }, { c: "610928", n: "旬阳县" }, { c: "610929", n: "白河县" }, { c: "610901", n: "市辖区" }, { c: "610981", n: "旬阳市" }] }, { c: "611000", n: "商洛市", d: [{ c: "611002", n: "商州区" }, { c: "611021", n: "洛南县" }, { c: "611022", n: "丹凤县" }, { c: "611023", n: "商南县" }, { c: "611024", n: "山阳县" }, { c: "611025", n: "镇安县" }, { c: "611026", n: "柞水县" }, { c: "611001", n: "市辖区" }] }] }, { c: "620000", n: "甘肃省", d: [{ c: "620100", n: "兰州市", d: [{ c: "620102", n: "城关区" }, { c: "620103", n: "七里河区" }, { c: "620104", n: "西固区" }, { c: "620105", n: "安宁区" }, { c: "620111", n: "红古区" }, { c: "620121", n: "永登县" }, { c: "620122", n: "皋兰县" }, { c: "620123", n: "榆中县" }, { c: "620101", n: "市辖区" }, { c: "620171", n: "兰州新区" }] }, { c: "620200", n: "嘉峪关市", d: [{ c: "620201", n: "市辖区" }] }, { c: "620300", n: "金昌市", d: [{ c: "620302", n: "金川区" }, { c: "620321", n: "永昌县" }, { c: "620301", n: "市辖区" }] }, { c: "620400", n: "白银市", d: [{ c: "620402", n: "白银区" }, { c: "620403", n: "平川区" }, { c: "620421", n: "靖远县" }, { c: "620422", n: "会宁县" }, { c: "620423", n: "景泰县" }, { c: "620401", n: "市辖区" }] }, { c: "620500", n: "天水市", d: [{ c: "620502", n: "秦州区" }, { c: "620503", n: "麦积区" }, { c: "620521", n: "清水县" }, { c: "620522", n: "秦安县" }, { c: "620523", n: "甘谷县" }, { c: "620524", n: "武山县" }, { c: "620525", n: "张家川回族自治县" }, { c: "620501", n: "市辖区" }] }, { c: "620600", n: "武威市", d: [{ c: "620602", n: "凉州区" }, { c: "620621", n: "民勤县" }, { c: "620622", n: "古浪县" }, { c: "620623", n: "天祝藏族自治县" }, { c: "620601", n: "市辖区" }] }, { c: "620700", n: "张掖市", d: [{ c: "620702", n: "甘州区" }, { c: "620721", n: "肃南裕固族自治县" }, { c: "620722", n: "民乐县" }, { c: "620723", n: "临泽县" }, { c: "620724", n: "高台县" }, { c: "620725", n: "山丹县" }, { c: "620701", n: "市辖区" }] }, { c: "620800", n: "平凉市", d: [{ c: "620802", n: "崆峒区" }, { c: "620821", n: "泾川县" }, { c: "620822", n: "灵台县" }, { c: "620823", n: "崇信县" }, { c: "620825", n: "庄浪县" }, { c: "620826", n: "静宁县" }, { c: "620881", n: "华亭市" }, { c: "620801", n: "市辖区" }] }, { c: "620900", n: "酒泉市", d: [{ c: "620902", n: "肃州区" }, { c: "620921", n: "金塔县" }, { c: "620922", n: "瓜州县" }, { c: "620923", n: "肃北蒙古族自治县" }, { c: "620924", n: "阿克塞哈萨克族自治县" }, { c: "620981", n: "玉门市" }, { c: "620982", n: "敦煌市" }, { c: "620901", n: "市辖区" }] }, { c: "621000", n: "庆阳市", d: [{ c: "621002", n: "西峰区" }, { c: "621021", n: "庆城县" }, { c: "621022", n: "环县" }, { c: "621023", n: "华池县" }, { c: "621024", n: "合水县" }, { c: "621025", n: "正宁县" }, { c: "621026", n: "宁县" }, { c: "621027", n: "镇原县" }, { c: "621001", n: "市辖区" }] }, { c: "621100", n: "定西市", d: [{ c: "621102", n: "安定区" }, { c: "621121", n: "通渭县" }, { c: "621122", n: "陇西县" }, { c: "621123", n: "渭源县" }, { c: "621124", n: "临洮县" }, { c: "621125", n: "漳县" }, { c: "621126", n: "岷县" }, { c: "621101", n: "市辖区" }] }, { c: "621200", n: "陇南市", d: [{ c: "621202", n: "武都区" }, { c: "621221", n: "成县" }, { c: "621222", n: "文县" }, { c: "621223", n: "宕昌县" }, { c: "621224", n: "康县" }, { c: "621225", n: "西和县" }, { c: "621226", n: "礼县" }, { c: "621227", n: "徽县" }, { c: "621228", n: "两当县" }, { c: "621201", n: "市辖区" }] }, { c: "622900", n: "临夏回族自治州", d: [{ c: "622901", n: "临夏市" }, { c: "622921", n: "临夏县" }, { c: "622922", n: "康乐县" }, { c: "622923", n: "永靖县" }, { c: "622924", n: "广河县" }, { c: "622925", n: "和政县" }, { c: "622926", n: "东乡族自治县" }, { c: "622927", n: "积石山保安族东乡族撒拉族自治县" }] }, { c: "623000", n: "甘南藏族自治州", d: [{ c: "623001", n: "合作市" }, { c: "623021", n: "临潭县" }, { c: "623022", n: "卓尼县" }, { c: "623023", n: "舟曲县" }, { c: "623024", n: "迭部县" }, { c: "623025", n: "玛曲县" }, { c: "623026", n: "碌曲县" }, { c: "623027", n: "夏河县" }] }] }, { c: "630000", n: "青海省", d: [{ c: "630100", n: "西宁市", d: [{ c: "630102", n: "城东区" }, { c: "630103", n: "城中区" }, { c: "630104", n: "城西区" }, { c: "630105", n: "城北区" }, { c: "630106", n: "湟中区" }, { c: "630121", n: "大通回族土族自治县" }, { c: "630123", n: "湟源县" }, { c: "630101", n: "市辖区" }] }, { c: "630200", n: "海东市", d: [{ c: "630202", n: "乐都区" }, { c: "630203", n: "平安区" }, { c: "630222", n: "民和回族土族自治县" }, { c: "630223", n: "互助土族自治县" }, { c: "630224", n: "化隆回族自治县" }, { c: "630225", n: "循化撒拉族自治县" }] }, { c: "632200", n: "海北藏族自治州", d: [{ c: "632221", n: "门源回族自治县" }, { c: "632222", n: "祁连县" }, { c: "632223", n: "海晏县" }, { c: "632224", n: "刚察县" }] }, { c: "632300", n: "黄南藏族自治州", d: [{ c: "632301", n: "同仁市" }, { c: "632322", n: "尖扎县" }, { c: "632323", n: "泽库县" }, { c: "632324", n: "河南蒙古族自治县" }] }, { c: "632500", n: "海南藏族自治州", d: [{ c: "632521", n: "共和县" }, { c: "632522", n: "同德县" }, { c: "632523", n: "贵德县" }, { c: "632524", n: "兴海县" }, { c: "632525", n: "贵南县" }] }, { c: "632600", n: "果洛藏族自治州", d: [{ c: "632621", n: "玛沁县" }, { c: "632622", n: "班玛县" }, { c: "632623", n: "甘德县" }, { c: "632624", n: "达日县" }, { c: "632625", n: "久治县" }, { c: "632626", n: "玛多县" }] }, { c: "632700", n: "玉树藏族自治州", d: [{ c: "632701", n: "玉树市" }, { c: "632722", n: "杂多县" }, { c: "632723", n: "称多县" }, { c: "632724", n: "治多县" }, { c: "632725", n: "囊谦县" }, { c: "632726", n: "曲麻莱县" }] }, { c: "632800", n: "海西蒙古族藏族自治州", d: [{ c: "632801", n: "格尔木市" }, { c: "632802", n: "德令哈市" }, { c: "632803", n: "茫崖市" }, { c: "632821", n: "乌兰县" }, { c: "632822", n: "都兰县" }, { c: "632823", n: "天峻县" }, { c: "632857", n: "大柴旦行政委员会" }] }] }, { c: "640000", n: "宁夏回族自治区", d: [{ c: "640100", n: "银川市", d: [{ c: "640104", n: "兴庆区" }, { c: "640105", n: "西夏区" }, { c: "640106", n: "金凤区" }, { c: "640121", n: "永宁县" }, { c: "640122", n: "贺兰县" }, { c: "640181", n: "灵武市" }, { c: "640101", n: "市辖区" }] }, { c: "640200", n: "石嘴山市", d: [{ c: "640202", n: "大武口区" }, { c: "640205", n: "惠农区" }, { c: "640221", n: "平罗县" }, { c: "640201", n: "市辖区" }] }, { c: "640300", n: "吴忠市", d: [{ c: "640302", n: "利通区" }, { c: "640303", n: "红寺堡区" }, { c: "640323", n: "盐池县" }, { c: "640324", n: "同心县" }, { c: "640381", n: "青铜峡市" }, { c: "640301", n: "市辖区" }] }, { c: "640400", n: "固原市", d: [{ c: "640402", n: "原州区" }, { c: "640422", n: "西吉县" }, { c: "640423", n: "隆德县" }, { c: "640424", n: "泾源县" }, { c: "640425", n: "彭阳县" }, { c: "640401", n: "市辖区" }] }, { c: "640500", n: "中卫市", d: [{ c: "640502", n: "沙坡头区" }, { c: "640521", n: "中宁县" }, { c: "640522", n: "海原县" }, { c: "640501", n: "市辖区" }] }] }, { c: "650000", n: "新疆维吾尔自治区", d: [{ c: "650100", n: "乌鲁木齐市", d: [{ c: "650102", n: "天山区" }, { c: "650103", n: "沙依巴克区" }, { c: "650104", n: "新市区" }, { c: "650105", n: "水磨沟区" }, { c: "650106", n: "头屯河区" }, { c: "650107", n: "达坂城区" }, { c: "650109", n: "米东区" }, { c: "650121", n: "乌鲁木齐县" }, { c: "650101", n: "市辖区" }] }, { c: "650200", n: "克拉玛依市", d: [{ c: "650202", n: "独山子区" }, { c: "650203", n: "克拉玛依区" }, { c: "650204", n: "白碱滩区" }, { c: "650205", n: "乌尔禾区" }, { c: "650201", n: "市辖区" }] }, { c: "650400", n: "吐鲁番市", d: [{ c: "650402", n: "高昌区" }, { c: "650421", n: "鄯善县" }, { c: "650422", n: "托克逊县" }] }, { c: "650500", n: "哈密市", d: [{ c: "650502", n: "伊州区" }, { c: "650521", n: "巴里坤哈萨克自治县" }, { c: "650522", n: "伊吾县" }] }, { c: "652300", n: "昌吉回族自治州", d: [{ c: "652301", n: "昌吉市" }, { c: "652302", n: "阜康市" }, { c: "652323", n: "呼图壁县" }, { c: "652324", n: "玛纳斯县" }, { c: "652325", n: "奇台县" }, { c: "652327", n: "吉木萨尔县" }, { c: "652328", n: "木垒哈萨克自治县" }] }, { c: "652700", n: "博尔塔拉蒙古自治州", d: [{ c: "652701", n: "博乐市" }, { c: "652702", n: "阿拉山口市" }, { c: "652722", n: "精河县" }, { c: "652723", n: "温泉县" }] }, { c: "652800", n: "巴音郭楞蒙古自治州", d: [{ c: "652801", n: "库尔勒市" }, { c: "652822", n: "轮台县" }, { c: "652823", n: "尉犁县" }, { c: "652824", n: "若羌县" }, { c: "652825", n: "且末县" }, { c: "652826", n: "焉耆回族自治县" }, { c: "652827", n: "和静县" }, { c: "652828", n: "和硕县" }, { c: "652829", n: "博湖县" }, { c: "652871", n: "库尔勒经济技术开发区" }] }, { c: "652900", n: "阿克苏地区", d: [{ c: "652901", n: "阿克苏市" }, { c: "652902", n: "库车市" }, { c: "652922", n: "温宿县" }, { c: "652924", n: "沙雅县" }, { c: "652925", n: "新和县" }, { c: "652926", n: "拜城县" }, { c: "652927", n: "乌什县" }, { c: "652928", n: "阿瓦提县" }, { c: "652929", n: "柯坪县" }] }, { c: "653000", n: "克孜勒苏柯尔克孜自治州", d: [{ c: "653001", n: "阿图什市" }, { c: "653022", n: "阿克陶县" }, { c: "653023", n: "阿合奇县" }, { c: "653024", n: "乌恰县" }] }, { c: "653100", n: "喀什地区", d: [{ c: "653101", n: "喀什市" }, { c: "653121", n: "疏附县" }, { c: "653122", n: "疏勒县" }, { c: "653123", n: "英吉沙县" }, { c: "653124", n: "泽普县" }, { c: "653125", n: "莎车县" }, { c: "653126", n: "叶城县" }, { c: "653127", n: "麦盖提县" }, { c: "653128", n: "岳普湖县" }, { c: "653129", n: "伽师县" }, { c: "653130", n: "巴楚县" }, { c: "653131", n: "塔什库尔干塔吉克自治县" }] }, { c: "653200", n: "和田地区", d: [{ c: "653201", n: "和田市" }, { c: "653221", n: "和田县" }, { c: "653222", n: "墨玉县" }, { c: "653223", n: "皮山县" }, { c: "653224", n: "洛浦县" }, { c: "653225", n: "策勒县" }, { c: "653226", n: "于田县" }, { c: "653227", n: "民丰县" }] }, { c: "654000", n: "伊犁哈萨克自治州", d: [{ c: "654002", n: "伊宁市" }, { c: "654003", n: "奎屯市" }, { c: "654004", n: "霍尔果斯市" }, { c: "654021", n: "伊宁县" }, { c: "654022", n: "察布查尔锡伯自治县" }, { c: "654023", n: "霍城县" }, { c: "654024", n: "巩留县" }, { c: "654025", n: "新源县" }, { c: "654026", n: "昭苏县" }, { c: "654027", n: "特克斯县" }, { c: "654028", n: "尼勒克县" }] }, { c: "654200", n: "塔城地区", d: [{ c: "654201", n: "塔城市" }, { c: "654202", n: "乌苏市" }, { c: "654221", n: "额敏县" }, { c: "654223", n: "沙湾县" }, { c: "654224", n: "托里县" }, { c: "654225", n: "裕民县" }, { c: "654226", n: "和布克赛尔蒙古自治县" }, { c: "654203", n: "沙湾市" }] }, { c: "654300", n: "阿勒泰地区", d: [{ c: "654301", n: "阿勒泰市" }, { c: "654321", n: "布尔津县" }, { c: "654322", n: "富蕴县" }, { c: "654323", n: "福海县" }, { c: "654324", n: "哈巴河县" }, { c: "654325", n: "青河县" }, { c: "654326", n: "吉木乃县" }] }, { c: "659000", n: "新疆维吾尔自治区-自治区直辖县级行政区划", d: [{ c: "659001", n: "石河子市" }, { c: "659002", n: "阿拉尔市" }, { c: "659003", n: "图木舒克市" }, { c: "659004", n: "五家渠市" }, { c: "659005", n: "北屯市" }, { c: "659006", n: "铁门关市" }, { c: "659007", n: "双河市" }, { c: "659008", n: "可克达拉市" }, { c: "659009", n: "昆玉市" }, { c: "659010", n: "胡杨河市" }, { c: "659011", n: "新星市" }] }] }, { c: "710000", n: "台湾省", d: [] }, { c: "810000", n: "香港特别行政区", d: [{ c: "810001", n: "中西区" }, { c: "810002", n: "湾仔区" }, { c: "810003", n: "东区" }, { c: "810004", n: "南区" }, { c: "810005", n: "油尖旺区" }, { c: "810006", n: "深水埗区" }, { c: "810007", n: "九龙城区" }, { c: "810008", n: "黄大仙区" }, { c: "810009", n: "观塘区" }, { c: "810010", n: "荃湾区" }, { c: "810011", n: "屯门区" }, { c: "810012", n: "元朗区" }, { c: "810013", n: "北区" }, { c: "810014", n: "大埔区" }, { c: "810015", n: "西贡区" }, { c: "810016", n: "沙田区" }, { c: "810017", n: "葵青区" }, { c: "810018", n: "离岛区" }] }, { c: "820000", n: "澳门特别行政区", d: [{ c: "820001", n: "花地玛堂区" }, { c: "820002", n: "花王堂区" }, { c: "820003", n: "望德堂区" }, { c: "820004", n: "大堂区" }, { c: "820005", n: "风顺堂区" }, { c: "820006", n: "嘉模堂区" }, { c: "820007", n: "路凼填海区" }, { c: "820008", n: "圣方济各堂区" }] }];
  const _sfc_main$3 = {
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
        let data = this.data && this.isCoustomData ? this.data : addresData;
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
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return $props.visible ? (vue.openBlock(), vue.createElementBlock(
      "view",
      {
        key: 0,
        class: "picker-container",
        style: vue.normalizeStyle({ "zIndex": $props.zIndex })
      },
      [
        vue.createElementVNode("view", { class: "toolbar" }, [
          vue.createElementVNode("text", {
            class: "toolbar-btn toolbar-cancel",
            onClick: _cache[0] || (_cache[0] = (...args) => $options.cancel && $options.cancel(...args))
          }, "取消"),
          $props.title ? (vue.openBlock(), vue.createElementBlock(
            "text",
            {
              key: 0,
              class: "toolbar-title"
            },
            vue.toDisplayString($props.title),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          vue.createElementVNode("text", {
            class: "toolbar-btn toolbar-sure",
            onClick: _cache[1] || (_cache[1] = (...args) => $options.sure && $options.sure(...args))
          }, "确认")
        ]),
        vue.createElementVNode("picker-view", {
          "indicator-style": $data.indicatorStyle,
          value: $data.valuIn,
          onChange: _cache[2] || (_cache[2] = (...args) => $options.bindChange && $options.bindChange(...args)),
          class: "picker-view"
        }, [
          vue.createElementVNode("picker-view-column", null, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.provinces, (item, index2) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    class: "item",
                    key: index2
                  },
                  vue.toDisplayString(item[$options.nameKey]),
                  1
                  /* TEXT */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          vue.createElementVNode("picker-view-column", null, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($data.citys, (item, index2) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    class: "item",
                    key: index2
                  },
                  vue.toDisplayString(item[$options.nameKey]),
                  1
                  /* TEXT */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          vue.withDirectives(vue.createElementVNode(
            "picker-view-column",
            null,
            [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($data.areas, (item, index2) => {
                  return vue.openBlock(), vue.createElementBlock(
                    "view",
                    {
                      class: "item",
                      key: index2
                    },
                    vue.toDisplayString(item[$options.nameKey]),
                    1
                    /* TEXT */
                  );
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ],
            512
            /* NEED_PATCH */
          ), [
            [vue.vShow, $data.areas.length > 0]
          ])
        ], 40, ["indicator-style", "value"])
      ],
      4
      /* STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const __easycom_1 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-fc6c6c0b"], ["__file", "D:/HBuilder/raise-cattle-smartly/uni_modules/hbxw-address-picker/components/hbxw-address-picker/hbxw-address-picker.vue"]]);
  const _sfc_main$2 = {
    __name: "estrus",
    setup(__props, { expose: __expose }) {
      __expose();
      const keyboard = vue.ref(null);
      const addressPickerVisible = vue.ref(false);
      const date2 = vue.ref(null);
      const address = vue.ref(["广东省", "珠海市", "香洲区"]);
      const HerdsmanInformation = vue.ref([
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
      const cattleInformation = vue.ref([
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
        formatAppLog("log", "at pages/manage/breeding/estrus/estrus.vue:104", HerdsmanInformation.value[1].information);
      };
      const confirm = () => {
        const phone = HerdsmanInformation.value[1].information;
        const phoneRegex = /^1[3-9]\d{9}$/;
        if (!phone) {
          formatAppLog("log", "at pages/manage/breeding/estrus/estrus.vue:115", "电话号码不能为空");
          HerdsmanInformation.value[1].information = "未填写";
          return;
        }
        if (!phoneRegex.test(phone)) {
          formatAppLog("log", "at pages/manage/breeding/estrus/estrus.vue:122", "请输入有效的手机号码");
          HerdsmanInformation.value[1].information = "未填写";
          return;
        }
        formatAppLog("log", "at pages/manage/breeding/estrus/estrus.vue:127", "电话号码验证通过:", phone);
      };
      const backspace = () => {
        HerdsmanInformation.value[1].information = HerdsmanInformation.value[1].information.slice(0, -1);
      };
      const selectAddress = () => {
        addressPickerVisible.value = true;
      };
      const cancel = () => {
        formatAppLog("log", "at pages/manage/breeding/estrus/estrus.vue:142", "---- cancel ----");
        addressPickerVisible.value = false;
      };
      const sure = (res) => {
        formatAppLog("log", "at pages/manage/breeding/estrus/estrus.vue:148", "---- sure ----:", res);
        date2.value = res;
        if (res && res.simple && res.simple.length === 3) {
          const formattedAddress = `${res.simple[0]}-${res.simple[1]}-${res.simple[2]}`;
          HerdsmanInformation.value[2].information = formattedAddress;
        }
        addressPickerVisible.value = false;
      };
      const addressChange = (res) => {
        formatAppLog("log", "at pages/manage/breeding/estrus/estrus.vue:159", "---- change ----:", res);
        date2.value = res;
      };
      const bindDateChange = (e, fieldIndex) => {
        const selectedDate = e.detail.value;
        if (fieldIndex !== void 0 && cattleInformation.value[fieldIndex]) {
          cattleInformation.value[fieldIndex].information = selectedDate;
        }
      };
      vue.onMounted(() => {
      });
      const submit = () => {
        uni.navigateBack({
          delta: 1
        });
      };
      const __returned__ = { keyboard, addressPickerVisible, date: date2, address, HerdsmanInformation, cattleInformation, open, change, confirm, backspace, selectAddress, cancel, sure, addressChange, bindDateChange, submit, ref: vue.ref, onMounted: vue.onMounted };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_keyboard = resolveEasycom(vue.resolveDynamicComponent("uv-keyboard"), __easycom_0);
    const _component_hbxw_address_picker = resolveEasycom(vue.resolveDynamicComponent("hbxw-address-picker"), __easycom_1);
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "box" }, [
      vue.createElementVNode("view", { class: "title" }, " 发情记录 "),
      vue.createElementVNode("view", { class: "content" }, [
        vue.createElementVNode("p", null, "牧民信息（操作员）"),
        vue.createElementVNode("view", { class: "herdsman" }, [
          vue.createElementVNode("label", null, "牧民"),
          vue.createElementVNode(
            "view",
            null,
            vue.toDisplayString($setup.HerdsmanInformation[0].information),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", {
          class: "herdsman",
          onClick: _cache[0] || (_cache[0] = (...args) => _ctx.handleShowKeyboard && _ctx.handleShowKeyboard(...args))
        }, [
          vue.createElementVNode("label", null, "电话"),
          vue.createElementVNode(
            "view",
            { onClick: $setup.open },
            vue.toDisplayString($setup.HerdsmanInformation[1].information),
            1
            /* TEXT */
          ),
          vue.createVNode(
            _component_uv_keyboard,
            {
              ref: "keyboard",
              mode: "number",
              onChange: $setup.change,
              onConfirm: $setup.confirm,
              onBackspace: $setup.backspace
            },
            null,
            512
            /* NEED_PATCH */
          )
        ]),
        vue.createElementVNode("view", {
          class: "herdsman",
          onClick: $setup.selectAddress
        }, [
          vue.createElementVNode("label", null, "地址"),
          vue.createElementVNode(
            "view",
            null,
            vue.toDisplayString($setup.HerdsmanInformation[2].information),
            1
            /* TEXT */
          )
        ]),
        vue.createVNode(_component_hbxw_address_picker, {
          title: "选择地址",
          visible: $setup.addressPickerVisible,
          value: $setup.address,
          onCancel: $setup.cancel,
          onSure: $setup.sure,
          onChange: $setup.addressChange
        }, null, 8, ["visible", "value"]),
        vue.createElementVNode("p", null, "添加牲畜"),
        vue.createCommentVNode(" 使用 v-for 循环生成表单元素 "),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.cattleInformation, (item, index2) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "cattle",
              key: index2
            }, [
              vue.createElementVNode(
                "label",
                null,
                vue.toDisplayString(item.title),
                1
                /* TEXT */
              ),
              item.title === "选择牲畜" ? (vue.openBlock(), vue.createElementBlock("view", { key: 0 }, [
                vue.createTextVNode(
                  " IMEI " + vue.toDisplayString(item.information) + " ",
                  1
                  /* TEXT */
                ),
                vue.createVNode(_component_uni_icons, {
                  type: "right",
                  size: "30",
                  color: "#dedede"
                })
              ])) : item.title.includes("发情时间") ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "uni-list-cell-db"
              }, [
                vue.createElementVNode("picker", {
                  mode: "date",
                  value: $setup.date,
                  onChange: (e) => $setup.bindDateChange(e, index2)
                }, [
                  vue.createElementVNode(
                    "view",
                    { class: "uni-input" },
                    vue.toDisplayString(item.information),
                    1
                    /* TEXT */
                  )
                ], 40, ["value", "onChange"])
              ])) : (vue.openBlock(), vue.createElementBlock(
                "view",
                { key: 2 },
                vue.toDisplayString(item.information),
                1
                /* TEXT */
              ))
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("view", {
        class: "add",
        onClick: $setup.submit
      }, " 提交 ")
    ]);
  }
  const PagesManageBreedingEstrusEstrus = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-913b73af"], ["__file", "D:/HBuilder/raise-cattle-smartly/pages/manage/breeding/estrus/estrus.vue"]]);
  const _sfc_main$1 = {
    __name: "control",
    setup(__props, { expose: __expose }) {
      __expose();
      const keyboard = vue.ref(null);
      const addressPickerVisible = vue.ref(false);
      const date2 = vue.ref(null);
      const address = vue.ref(["广东省", "珠海市", "香洲区"]);
      const HerdsmanInformation = vue.ref([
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
      const cattleInformation = vue.ref([
        {
          title: "选择牲畜",
          information: "12456789111"
        },
        {
          title: "节育时间",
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
        formatAppLog("log", "at pages/manage/breeding/control/control.vue:100", HerdsmanInformation.value[1].information);
      };
      const confirm = () => {
        const phone = HerdsmanInformation.value[1].information;
        const phoneRegex = /^1[3-9]\d{9}$/;
        if (!phone) {
          formatAppLog("log", "at pages/manage/breeding/control/control.vue:111", "电话号码不能为空");
          HerdsmanInformation.value[1].information = "未填写";
          return;
        }
        if (!phoneRegex.test(phone)) {
          formatAppLog("log", "at pages/manage/breeding/control/control.vue:118", "请输入有效的手机号码");
          HerdsmanInformation.value[1].information = "未填写";
          return;
        }
        formatAppLog("log", "at pages/manage/breeding/control/control.vue:123", "电话号码验证通过:", phone);
      };
      const backspace = () => {
        HerdsmanInformation.value[1].information = HerdsmanInformation.value[1].information.slice(0, -1);
      };
      const selectAddress = () => {
        addressPickerVisible.value = true;
      };
      const cancel = () => {
        formatAppLog("log", "at pages/manage/breeding/control/control.vue:138", "---- cancel ----");
        addressPickerVisible.value = false;
      };
      const sure = (res) => {
        formatAppLog("log", "at pages/manage/breeding/control/control.vue:144", "---- sure ----:", res);
        date2.value = res;
        if (res && res.simple && res.simple.length === 3) {
          const formattedAddress = `${res.simple[0]}-${res.simple[1]}-${res.simple[2]}`;
          HerdsmanInformation.value[2].information = formattedAddress;
        }
        addressPickerVisible.value = false;
      };
      const addressChange = (res) => {
        formatAppLog("log", "at pages/manage/breeding/control/control.vue:155", "---- change ----:", res);
        date2.value = res;
      };
      const bindDateChange = (e, fieldIndex) => {
        const selectedDate = e.detail.value;
        if (fieldIndex !== void 0 && cattleInformation.value[fieldIndex]) {
          cattleInformation.value[fieldIndex].information = selectedDate;
        }
      };
      vue.onMounted(() => {
      });
      const submit = () => {
        uni.navigateBack({
          delta: 1
        });
      };
      const __returned__ = { keyboard, addressPickerVisible, date: date2, address, HerdsmanInformation, cattleInformation, open, change, confirm, backspace, selectAddress, cancel, sure, addressChange, bindDateChange, submit, ref: vue.ref, onMounted: vue.onMounted };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_uv_keyboard = resolveEasycom(vue.resolveDynamicComponent("uv-keyboard"), __easycom_0);
    const _component_hbxw_address_picker = resolveEasycom(vue.resolveDynamicComponent("hbxw-address-picker"), __easycom_1);
    const _component_uni_icons = resolveEasycom(vue.resolveDynamicComponent("uni-icons"), __easycom_2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "box" }, [
      vue.createElementVNode("view", { class: "title" }, " 发情记录 "),
      vue.createElementVNode("view", { class: "content" }, [
        vue.createElementVNode("p", null, "牧民信息（操作员）"),
        vue.createElementVNode("view", { class: "herdsman" }, [
          vue.createElementVNode("label", null, "牧民"),
          vue.createElementVNode(
            "view",
            null,
            vue.toDisplayString($setup.HerdsmanInformation[0].information),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", {
          class: "herdsman",
          onClick: _cache[0] || (_cache[0] = (...args) => _ctx.handleShowKeyboard && _ctx.handleShowKeyboard(...args))
        }, [
          vue.createElementVNode("label", null, "电话"),
          vue.createElementVNode(
            "view",
            { onClick: $setup.open },
            vue.toDisplayString($setup.HerdsmanInformation[1].information),
            1
            /* TEXT */
          ),
          vue.createVNode(
            _component_uv_keyboard,
            {
              ref: "keyboard",
              mode: "number",
              onChange: $setup.change,
              onConfirm: $setup.confirm,
              onBackspace: $setup.backspace
            },
            null,
            512
            /* NEED_PATCH */
          )
        ]),
        vue.createElementVNode("view", {
          class: "herdsman",
          onClick: $setup.selectAddress
        }, [
          vue.createElementVNode("label", null, "地址"),
          vue.createElementVNode(
            "view",
            null,
            vue.toDisplayString($setup.HerdsmanInformation[2].information),
            1
            /* TEXT */
          )
        ]),
        vue.createVNode(_component_hbxw_address_picker, {
          title: "选择地址",
          visible: $setup.addressPickerVisible,
          value: $setup.address,
          onCancel: $setup.cancel,
          onSure: $setup.sure,
          onChange: $setup.addressChange
        }, null, 8, ["visible", "value"]),
        vue.createElementVNode("p", null, "添加牲畜"),
        vue.createCommentVNode(" 使用 v-for 循环生成表单元素 "),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.cattleInformation, (item, index2) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "cattle",
              key: index2
            }, [
              vue.createElementVNode(
                "label",
                null,
                vue.toDisplayString(item.title),
                1
                /* TEXT */
              ),
              item.title === "选择牲畜" ? (vue.openBlock(), vue.createElementBlock("view", { key: 0 }, [
                vue.createTextVNode(
                  " IMEI " + vue.toDisplayString(item.information) + " ",
                  1
                  /* TEXT */
                ),
                vue.createVNode(_component_uni_icons, {
                  type: "right",
                  size: "30",
                  color: "#dedede"
                })
              ])) : item.title.includes("发情时间") ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "uni-list-cell-db"
              }, [
                vue.createElementVNode("picker", {
                  mode: "date",
                  value: $setup.date,
                  onChange: (e) => $setup.bindDateChange(e, index2)
                }, [
                  vue.createElementVNode(
                    "view",
                    { class: "uni-input" },
                    vue.toDisplayString(item.information),
                    1
                    /* TEXT */
                  )
                ], 40, ["value", "onChange"])
              ])) : (vue.openBlock(), vue.createElementBlock(
                "view",
                { key: 2 },
                vue.toDisplayString(item.information),
                1
                /* TEXT */
              ))
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("view", {
        class: "add",
        onClick: $setup.submit
      }, " 提交 ")
    ]);
  }
  const PagesManageBreedingControlControl = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-269e2276"], ["__file", "D:/HBuilder/raise-cattle-smartly/pages/manage/breeding/control/control.vue"]]);
  __definePage("pages/main/index", PagesMainIndex);
  __definePage("pages/map/index", PagesMapIndex);
  __definePage("pages/livestock/index", PagesLivestockIndex);
  __definePage("pages/manage/index", PagesManageIndex);
  __definePage("pages/manage/mating/mating-management", PagesManageMatingMatingManagement);
  __definePage("pages/manage/breeding/breeding-management", PagesManageBreedingBreedingManagement);
  __definePage("pages/manage/breeding/estrus/estrus", PagesManageBreedingEstrusEstrus);
  __definePage("pages/manage/breeding/control/control", PagesManageBreedingControlControl);
  const _sfc_main = {
    __name: "App",
    setup(__props, { expose: __expose }) {
      __expose();
      onLaunch(() => {
        formatAppLog("log", "at App.vue:5", "App Launch");
      });
      onShow(() => {
        formatAppLog("log", "at App.vue:18", "App Show");
      });
      onHide(() => {
        formatAppLog("log", "at App.vue:22", "App Hide");
      });
      const __returned__ = { get onLaunch() {
        return onLaunch;
      }, get onShow() {
        return onShow;
      }, get onHide() {
        return onHide;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "D:/HBuilder/raise-cattle-smartly/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
