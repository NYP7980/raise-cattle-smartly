<template>
  <view class="box">
    <view class="content">
      <view class="page-body">
        <view class="page-section page-section-gap">
          <!-- #ifdef  MP-->
          <map
            :style="{width: '100%', height: windowHeight + 'px'}"
            @markertap="handleMarkerTap"
            :latitude="latitude"
            :longitude="longitude"
            :markers="covers"
            :polygons="showPolygons? polygons : []"
            :polyline="showPolyline? polyline : []"
          >
          </map>
          <!-- #endif -->
        </view>
      </view>
    </view>
    <view class="statistics" ref="statisticsRef" :style="{ backgroundColor: isMarkerClicked? 'transparent' : '#fff' }">
      <view v-if="showRollCallBox" class="roll-call-box" @click="rollCall">
        手动点名
      </view>
      <view class="statisticsGroup1" ref="statisticsGroup1Ref" :style="{ display: isMarkerClicked? 'none' : 'flex' }">
        <view class="in-fence">
          <view class="text">
            <view class="data">
              <view class="num">{{num}}</view>
              <view class="unit">头</view>
            </view>
            <view class="account">
              栏内
            </view>
          </view>
        </view>
        <view class="out-fence">
          <view class="text">
            <view class="data">
              <view class="num">{{num}}</view>
              <view class="unit">头</view>
            </view>
            <view class="account">
              栏外
            </view>
          </view>
        </view>
      </view>
      <view class="statisticsGroup2" ref="statisticsGroup2Ref" :style="{ display: isMarkerClicked? 'none' : 'flex' }">
        <view class="area">
          <image src="../../static/map/area.jpg" />面积:5000
        </view>
        <view class="perimeter">
          <image src="../../static/map/p.png" />周长:2000
        </view>
      </view>
    </view>
    <view v-if="showCowNew" class="cow-new">
      <view class="cow-IMEI">
        <image src="/static/map/cow.png" mode=""></image>
        <view class="IMEI-content">
          <p>牛的编号</p>
          <p style="color: #999;">IMEI：{{com[0].IMEI}}</p>
        </view>
        <p style="color: #0bcb75;margin-right: 32rpx;">切换</p>
      </view>
      <view class="cow-content">
        <view class="item">
          <label>定位时间：</label>
          <p>{{com[0].time}}</p>
        </view>
        <view class="item">
          <label>定位地点：</label>
          <p>{{com[0].location}}</p>
        </view>
        <view class="item">
          <label>距离：</label>
          <p>{{com[0].distance}}</p>
        </view>
      </view>
      <button class="shine">闪光响铃</button>
      <view class="nav">
        <button>地图导航</button>
        <button @click="algorithm([43.4500,116.0100],[43.4333,116.0000])">直线导航</button>
      </view>
    </view>
	<view v-if="showCowRange"  class="cow-range">
		<view class="cow-distance">
			<p style="font-size: 31rpx;">小黄牛位于您</p>
			<p style="font-size: 31rpx; color: #0bcb75; margin-left: 20rpx; font-weight: 700;" >{{direction}}方向{{range}}米</p>
		</view>
		<p style="font-size: 23rpx; color: #999; margin-top: 18rpx;">请沿着指定方向前进</p>
	</view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';

// 初始化响应式数据
const num = ref(66);
const latitude = ref(43.4333); // 地图中心纬度
const longitude = ref(116.0000); // 地图中心经度
const windowHeight = ref(0);
const screenHeight = ref(0);
const statisticsRef = ref(null);
const statisticsGroup1Ref = ref(null);
const statisticsGroup2Ref = ref(null);
const isMarkerClicked = ref(false);
const showRollCallBox = ref(false);
const showCowNew = ref(false);
const showPolygons = ref(true);
const showPolyline = ref(false);
const showCowRange = ref(false)
let range = ref(0);
let direction = ref('')
const getHeight = () => {
  //可用屏幕高度
  windowHeight.value = uni.getSystemInfoSync().windowHeight;
  console.log(windowHeight.value);
  //屏幕高度
  screenHeight.value = uni.getSystemInfoSync().screenHeight;
  console.log(screenHeight.value);
};

getHeight();
const com = ref([{
  id: 1,
  IMEI: "866452264124",
  time: "2024-01-15 12:33:22",
  location: "贵州省黔东南雷山县望丰乡",
  distance: "1Km"
}]);
const covers = ref([]);
const baseCovers = [{
    id: 1,
    latitude: 43.4333,
    longitude: 116.0000,
    iconPath: '/static/map/cow.png',
    width: 40,
    height: 40,
  },
  {
    id: 2,
    latitude: 43.5000,
    longitude: 116.0050,
    iconPath: '/static/map/cow.png',
    width: 40,
    height: 40
  }
];
// 多边形区域
const polygons = ref([{
  points: [{
      latitude: 43.4200,
      longitude: 115.9900
    },
    {
      latitude: 43.4400,
      longitude: 115.9800
    },
    {
      latitude: 43.4500,
      longitude: 116.0100
    },
    {
      latitude: 43.4300,
      longitude: 116.0200
    },
    {
      latitude: 43.4100,
      longitude: 116.0000
    }
  ],
  strokeWidth: 4,
  strokeColor: '#0bcb75',
  fillColor: '#b1e5bb',
}]);
let polyline = ref([]);

// 生命周期钩子：组件挂载后执行
onMounted(() => {

});

const showPoins = (a) => {
  const polygonPoints = a.value[0].points;
  const newMarkers = polygonPoints.map((point, index) => ({
    id: index + 3, // 给新的标记点设置不同的id
    latitude: point.latitude,
    longitude: point.longitude,
    iconPath: '/static/map/seat.png', // 这里使用你想要的图标路径
    width: 40,
    height: 40
  }));
  if (showPolygons.value) {
    covers.value = [...baseCovers, ...newMarkers];
  } else {
    covers.value = [...baseCovers]
  }

};

showPoins(polygons);

// 标记点点击事件处理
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
  var La1 = la1 * Math.PI / 180.0;
  var La2 = la2 * Math.PI / 180.0;
  var La3 = La1 - La2;
  var Lb3 = lo1 * Math.PI / 180.0 - lo2 * Math.PI / 180.0;
  range.value = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(La3 / 2), 2) + Math.cos(La1) * Math.cos(La2) * Math.pow(Math.sin(Lb3 / 2), 2)));
  range.value = range.value * 6378.137; //地球半径    
  range.value = Math.floor(Math.round(range.value * 10000) / 10);

  // 计算方向
  const y = Math.sin(Lb3) * Math.cos(La2);
  const x = Math.cos(La1) * Math.sin(La2) - Math.sin(La1) * Math.cos(La2) * Math.cos(Lb3);
  let bearing = Math.atan2(y, x);
  bearing = (bearing * 180 / Math.PI + 360) % 360;

  // 根据方向计算大致的方位（东南西北等）
   if (bearing >= 337.5 || bearing < 22.5) {
      direction.value = '正北';
    } else if (bearing >= 22.5 && bearing < 67.5) {
      direction.value = '东北';
    } else if (bearing >= 67.5 && bearing < 112.5) {
      direction.value = '正东';
    } else if (bearing >= 112.5 && bearing < 157.5) {
      direction.value = '东南';
    } else if (bearing >= 157.5 && bearing < 202.5) {
      direction.value = '正南';
    } else if (bearing >= 202.5 && bearing < 247.5) {
      direction.value = '西南';
    } else if (bearing >= 247.5 && bearing < 292.5) {
      direction.value = '正西';
    } else if (bearing >= 292.5 && bearing < 337.5) {
      direction.value = '西北';
    }

  polyline.value = [{
    points: [{
        latitude: la1,
        longitude: lo1
      },
      {
        latitude: la2,
        longitude: lo2
      }
    ],
    width: 4,
    color: '#0bcb75'
  }];
  showPolyline.value = true; // 设置为true以显示线段
  showPoins(polyline); // 调用showPoins更新标记点
  const point = [{
    id: 3,
    latitude: la1,
    longitude: lo1,
    iconPath: '/static/map/seat.png',
    width: 40,
    height: 40,  
  }]
  covers.value = [...baseCovers,...point];
  showCowRange.value = true;
  showCowNew.value = false;

  // 更新显示方向的变量
  showCowRange.value = true;
  showCowNew.value = false;
  
};
</script>

<style scoped lang="scss">
.box {
  width: 100%;
  height: 100%;
  display: flex;
}

.content {
  flex: 1;
  background-color: aqua;
}

.statistics {
  width: 696rpx;
  height: 224rpx;
  background: #fff;
  margin: 0 auto;
  border-radius: 20rpx;
  position: absolute;
  left: 50%;
  top: 90%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
 .statisticsGroup1,
 .statisticsGroup2 {
    display: flex;
    flex-direction: row;
  }
 .roll-call-box {
    width: 126rpx;
    height: 126rpx;
    background-color: #0bcb75;
    border: 2rpx solid #05b868;
    border-radius: 50%;
    font-size: 30rpx;
    color: #fff;
    font-weight: 700;
    text-align: center;
    line-height: 126rpx;
    padding: 0;
    margin-bottom: 10rpx;
  }
}

.in-fence {
  width: 304rpx;
  height: 100%;
 .num,
 .unit {
    color: #0bcb75;
  }
}

.text {
  width: 100%;
  height: 140rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-bottom: 2rpx solid #dedede;
}

.data {
  display: flex;
  flex-direction: row;
  height: 80rpx;
 .num,
 .unit {
    font-weight: 700;
    font-family: "黑体", sans-serif;
  }
 .num {
    font-size: 60rpx;
    letter-spacing: 6rpx;
  }
 .unit {
    height: 100%;
    font-size: 32rpx;
    line-height: 80rpx;
  }
}

.account {
  color: #0bcb75;
  font-size: 18rpx;
  width: 60rpx;
  background: #dcfef0;
  border: 2rpx solid #0bcb75;
  text-align: center;
  margin-left: -30rpx;
}

.out-fence {
  width: 304rpx;
  height: 100%;
 .num,
 .unit {
    color: #ffb21a;
  }
 .account {
    color: #ffb21a;
    background: #f3ecdb;
    border: 2rpx solid #ffb21a;
  }
}

.area,
.perimeter {
  width: 304rpx;
  height: 80rpx;
  color: #666;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  line-height: 80rpx;
  font-size: 20rpx;
  image {
    width: 20rpx;
    height: 20rpx;
    margin-right: 20rpx;
  }
}

.cow-new {
  width: 690rpx;
  height: 510rpx;
  background: #fff;
  margin: 0 auto;
  border-radius: 20rpx;
  position: absolute;
  left: 50%;
  top: 80%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
 .cow-IMEI {
    width: 100%;
    height: 136rpx;
    display: flex;
    align-items: center;
    image {
      width: 74rpx;
      height: 74rpx;
      margin: 0 32rpx;
    }
   .IMEI-content {
      flex: 1;
    }
  }
 .cow-content {
    width: 100%;
    height: 172rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }
 .item {
    display: flex;
    flex-direction: row;
    align-items: center;
    label {
      margin-right: 10rpx;
      margin-left: 56rpx;
      text-align: justify;
      text-align-last: justify;
    }
  }
 .shine {
    width: 629rpx;
    height: 75rpx;
    background: #fff;
    color: #0bcb75;
    border: 1rpx solid #0bcb75;
    border-radius: 50rpx;
    line-height: 75rpx;
  }
 .nav {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    margin-top: 20rpx;
    button {
      width: 300rpx;
      background: #0bcb75;
      color: #fff;
      height: 75rpx;
      border-radius: 50rpx;
      text-align: center;
    }
  }
}
.cow-range{
	 width: 690rpx;
	  height: 140rpx;
	  background: #fff;
	  margin: 0 auto;
	  border-radius: 20rpx;
	  position: absolute;
	  left: 50%;
	  top: 90%;
	  transform: translate(-50%, -50%);
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  justify-content: center;
	  .cow-distance{
		  display: flex;
		  flex-direction: row;
		  justify-content: center;
	  }
  }
</style>