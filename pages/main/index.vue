<template>
	<view class="main">
		<view class="container">
		    <!-- 状态栏 -->
		    <view class="status-bar">
		      <text class="time">4:21 PM</text>
		      <view class="battery">
		        <text>95%</text>
		        <view class="battery-icon"></view>
		      </view>
		    </view>
		
		    <!-- 内容区域 -->
		    <scroll-view class="content" scroll-y>
		      <!-- 标题 -->
		      <view class="header">
		        <text class="title">首页</text>
		      </view>
		
		      <!-- 牲畜报道 -->
		      <view class="report-section">
		        <view class="section-header">
		          <text>牲畜报道</text>
		          <text class="time-range">00:00~15:30</text>
		        </view>
		        <view class="stats-row">
		          <view class="stat-item">
		            <text class="number">62</text>
		            <text>应到</text>
		          </view>
		          <view class="stat-item">
		            <text class="number green">61</text>
		            <text>已到</text>
		          </view>
		          <view class="stat-item">
		            <text class="number red">1</text>
		            <text>未到</text>
		          </view>
		        </view>
		      </view>
		
		      <!-- 设备状态 -->
		      <view class="device-section">
		        <view class="device-card">
		          <text>异常设备</text>
		          <text class="count">34</text>
		        </view>
		        <view class="device-card">
		          <text>监控设备</text>
		          <text class="count">34</text>
		        </view>
		      </view>
		
		      <!-- 环境监控 -->
		      <view class="monitor-section">
		        <text class="section-title">养殖棚环境监控</text>
		        <view class="monitor-list">
		          <view class="monitor-item">
		            <text>养殖棚一号</text>
		            <view class="sensor-data">
		              <view>
		                <text>空气温度</text>
		                <text class="value">99.2%RH</text>
		              </view>
		              <view>
		                <text>空气湿度</text>
		                <text class="value">99.2%RH</text>
		              </view>
		            </view>
		            <text class="timestamp">2024-01-18 15:00</text>
		          </view>
		          <!-- 重复第二个监控项 -->
		        </view>
		      </view>
		    </scroll-view>
		</view>
	</view>
</template>

<script setup>

</script>

<style scoped>
page {
  height: 100%;
  background-color: #f5f5f5;
}

.container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 状态栏 */
.status-bar {
  padding: 20rpx 30rpx;
  display: flex;
  justify-content: space-between;
  background-color: #fff;
}

/* 内容区域 */
.content {
  flex: 1;
  padding: 20rpx;
}

/* 公共卡片样式 */
.report-section, .device-section, .monitor-section {
  background: #fff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  padding: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.05);
}
.green { color: #09bb07; }
.red { color: #e64340; }
.value { color: #666; }
.timestamp { color: #999; }

/* 详细布局样式（根据实际尺寸调整） */
.stats-row {
  display: flex;
  justify-content: space-around;
  margin-top: 30rpx;
}

.device-section {
  display: flex;
  justify-content: space-between;

}
  .device-card {
    width: 48%;
    padding: 20rpx;
  }
.monitor-item {
  padding: 20rpx;
  border-bottom: 1rpx solid #eee;
}
</style>