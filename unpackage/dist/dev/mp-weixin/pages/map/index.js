"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const num = common_vendor.ref(66);
    const latitude = common_vendor.ref(43.4333);
    const longitude = common_vendor.ref(116);
    const windowHeight = common_vendor.ref(0);
    const screenHeight = common_vendor.ref(0);
    common_vendor.ref(null);
    common_vendor.ref(null);
    common_vendor.ref(null);
    const isMarkerClicked = common_vendor.ref(false);
    const showRollCallBox = common_vendor.ref(false);
    const showCowNew = common_vendor.ref(false);
    const showPolygons = common_vendor.ref(true);
    const showPolyline = common_vendor.ref(false);
    const showCowRange = common_vendor.ref(false);
    let range = common_vendor.ref(0);
    let direction = common_vendor.ref("");
    const getHeight = () => {
      windowHeight.value = common_vendor.index.getSystemInfoSync().windowHeight;
      common_vendor.index.__f__("log", "at pages/map/index.vue:120", windowHeight.value);
      screenHeight.value = common_vendor.index.getSystemInfoSync().screenHeight;
      common_vendor.index.__f__("log", "at pages/map/index.vue:123", screenHeight.value);
    };
    getHeight();
    const com = common_vendor.ref([{
      id: 1,
      IMEI: "866452264124",
      time: "2024-01-15 12:33:22",
      location: "贵州省黔东南雷山县望丰乡",
      distance: "1Km"
    }]);
    const covers = common_vendor.ref([]);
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
    const polygons = common_vendor.ref([{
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
    let polyline = common_vendor.ref([]);
    common_vendor.onMounted(() => {
    });
    const showPoins = (a) => {
      const polygonPoints = a.value[0].points;
      const newMarkers = polygonPoints.map((point, index) => ({
        id: index + 3,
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
      range.value = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(La3 / 2), 2) + Math.cos(La1) * Math.cos(La2) * Math.pow(Math.sin(Lb3 / 2), 2)));
      range.value = range.value * 6378.137;
      range.value = Math.floor(Math.round(range.value * 1e4) / 10);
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
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: windowHeight.value + "px",
        b: common_vendor.o(handleMarkerTap),
        c: latitude.value,
        d: longitude.value,
        e: covers.value,
        f: showPolygons.value ? polygons.value : [],
        g: showPolyline.value ? common_vendor.unref(polyline) : [],
        h: showRollCallBox.value
      }, showRollCallBox.value ? {
        i: common_vendor.o(rollCall)
      } : {}, {
        j: common_vendor.t(num.value),
        k: common_vendor.t(num.value),
        l: isMarkerClicked.value ? "none" : "flex",
        m: common_assets._imports_0$1,
        n: common_assets._imports_1,
        o: isMarkerClicked.value ? "none" : "flex",
        p: isMarkerClicked.value ? "transparent" : "#fff",
        q: showCowNew.value
      }, showCowNew.value ? {
        r: common_assets._imports_0,
        s: common_vendor.t(com.value[0].IMEI),
        t: common_vendor.t(com.value[0].time),
        v: common_vendor.t(com.value[0].location),
        w: common_vendor.t(com.value[0].distance),
        x: common_vendor.o(($event) => algorithm([43.45, 116.01], [43.4333, 116]))
      } : {}, {
        y: showCowRange.value
      }, showCowRange.value ? {
        z: common_vendor.t(common_vendor.unref(direction)),
        A: common_vendor.t(common_vendor.unref(range))
      } : {});
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-a3704cdf"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/map/index.js.map
