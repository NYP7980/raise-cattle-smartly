<template>
  <view class="box">
    <view class="title">
      <view 
        class="tab-btn" 
        :class="{ active: activeTab === 'heat' }" 
        @click="handleHeat"
      >
        发情
      </view>
      <view 
        class="tab-btn" 
        :class="{ active: activeTab === 'control' }" 
        @click="handleControl"
      >
        节育
      </view>
    </view>
	<view class="content">
		<view v-for="(msg, index) in messages" :key="index" class="livestock-information">
		  <view class="livestockId">
		    <view class="icon">
		      <image :src="msg.img" mode="aspectFit"></image>
		    </view>
		    <view class="info">
		      <view>牲畜编号</view>
		      <view style="color: #999;">IMEI: {{ msg.livestockId }}</view>
		    </view>
		    <uni-icons type="right" size="30" color="#999" @click="viewDetails(msg)"></uni-icons>
		  </view>
		  <view class="time">
		    <view v-if='estrusTime'>
		    	<view style="margin-bottom: 30rpx;">预测发情时间: {{ msg.predictedEstrusTime }}</view>
		    	<view>实际发情时间: {{ msg.actualEstrusTime }}</view>
		    </view>
			<view v-if="contraceptionTime">
				<view>节育时间: {{ msg.contraceptionTime }}</view>
			</view>
		  </view>
		  <view class="operator">
		    <view>操作员: {{ msg.operatorName }}</view>
		    <view style="margin-right: 30rpx;">{{ msg.predictedEstrusTime }}</view>
		  </view>
		</view>
	</view>
    
	<view class="add">
		新增
	</view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';

// 使用ref定义响应式数据
const activeTab = ref('heat'); // 默认选择发情标签
const estrusTime = ref(true);
const contraceptionTime = ref(false);
const messages = ref([
  {
    id: 1,
    img: '/static/map/cow.png',
    livestockId: '866452264124',
    predictedEstrusTime: '2024-01-23',
    actualEstrusTime: '2024-01-24',
	contraceptionTime:'2024-01-23',
    operatorName: '韩梅梅'
  }
]);

const handleHeat = () => {
  activeTab.value = 'heat';
  estrusTime.value = true;
  contraceptionTime.value = false;
}

const handleControl = () => {
  activeTab.value = 'control';
  estrusTime.value = false;
  contraceptionTime.value = true;
}
const router = ref('');
const viewDetails = ()=>{
	if(estrusTime.value){
		router.value='estrus/estrus'
	}else{
		router.value='control/control'
	}
	uni.navigateTo({
		url: router.value
	});
	
}
// 组件挂载时初始化
onMounted(() => {
  // 可以在这里添加初始化逻辑
});
</script>

<style scoped lang="scss">
.box{
  width: 100%;
  height: 100vh;
  background: #f3f5f8;
  display: flex;
  flex-direction: column;
  align-items: center;
  
}
.title {
  width: 690rpx;
  display: flex;
  flex-direction: row;
  margin-top: 130rpx;
}

.tab-btn {
  width: 345rpx;
  text-align: center;
  padding: 10rpx 0;
  font-size: 32rpx;
  color: #333;
  text-decoration: none; /* 确保默认无下划线 */
}

.active {
  color: #0bcb75;
  text-decoration: underline; /* 使用下划线替代边框 */
  text-decoration-color: #0bcb75; /* 指定下划线颜色 */
  text-underline-offset: 15rpx; /* 调整下划线与文字的间距 */
  text-decoration-thickness: 4rpx; /* 调整下划线粗细 */
}
.content{
	flex: 1;
}
.livestock-information{
  width: 690rpx;
  height: 345rpx;
  background: #fff;
  margin: 30rpx 0;
  border-radius: 20rpx;
  padding: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.livestockId {
  display: flex;
  align-items: center;
  flex-direction: row;
}
.icon {
  width: 80rpx;
  height: 80rpx;
  margin-right: 25rpx;
}
image{
  width: 80rpx;
  height: 80rpx;
}
.info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 135rpx;
  flex:1;
}
.time{
  height: 140rpx;
  padding-left: 40rpx;
}
.operator{
  height: 70rpx;
  padding-left: 40rpx;
  border-top: 1rpx solid #efefef;
  color: #666;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between 
}
.add{
	width: 100%;
	height: 90rpx;
	background: #0bcb75;
	color: #fff;
	text-align: center;
	line-height: 90rpx;
	font-size: 30rpx;
}
</style>
    