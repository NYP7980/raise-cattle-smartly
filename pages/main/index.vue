<template>
	<view class="main">
		<view class="container">
			<view class="header">
				<view class="msg-box">
					<uv-icon class="uv-icon-bell" color="white" name="bell" size="28">
					</uv-icon>
					<view class="badge-box">
						<uv-badge type="error" max="99" :value="100"></uv-badge>
					</view>
				</view>
				<p class="page-title">首页</p>
			</view>
			<!-- 内容区域 -->
			<scroll-view class="content" scroll-y>

				<!-- 牲畜报道 -->
				<view class="report-section">
					<view class="section-header">
						<text class="title green">牲畜报道</text>
					</view>
					<view>
						<view class="time-picker">
							<uv-icon name="jinggao" custom-prefix="custom-icon"></uv-icon>
							<text class="timestamp" @click="setStartTime">{{ timeData.start}}</text>
							<p>~</p>
							<text class="timestamp" @click="setEndTime">{{ timeData.end }}</text>
						</view>
					</view>
					<view class="stats-row">
						<view class="stat-item">
							<text class="large-number">62</text>
							<text>应到</text>
						</view>
						<view class="stat-item">
							<text class="large-number">61</text>
							<text>已到</text>
						</view>
						<view class="stat-item">
							<text class="large-number warning">1</text>
							<text>未到</text>
						</view>
					</view>
				</view>

				<!-- 设备状态 -->
				<view class="device-section">
					<uv-icon name="jinggao" custom-prefix="custom-icon"></uv-icon>
					<text class="device-text">异常设备</text>
					<text class="count">34</text>
				</view>
				<view class="device-section">
					<uv-icon name="jiankong" custom-prefix="custom-icon"></uv-icon>
					<text class="device-text">监控设备</text>
					<text class="count">34</text>
				</view>
				<!-- 环境监控 -->
				<view class="monitor-section">
					<text class="section-title">养殖棚环境监控</text>
					<view class="monitor-list">
						<view class="monitor-item">
							<view class="shed-tab-title">
								<text 
								  @click="change_tab(1)" 
								  :class="['shed-tab', { 'shed-tab-active': active_tab === 1 }]"
								>养殖棚一号</text>
								
								<text 
								  @click="change_tab(2)" 
								  :class="['shed-tab', { 'shed-tab-active': active_tab === 2 }]"
								>养殖棚二号</text>
							</view>
							<view class="sensor-detail">
								<view v-if="active_tab==1" class="env-item" v-for="(item) in sensor_data" :key="item">
									<view class="item-left">
										<text>{{item.title}}</text>
										<view>
											<text class="large-number">{{item.data}}</text>
											<text class="timestamp unit">{{item.unit}}</text>
										</view>
										<text class="timestamp">{{dayjs().format('MM-DD HH:mm')}}</text>
									</view>
									<view class="ball"></view>
								</view>
								<view v-if="active_tab==2" class="env-item" v-for="(item) in sensor_data_1" :key="item">
									<view class="item-left">
										<text>{{item.title}}</text>
										<view>
											<text class="large-number">{{item.data}}</text>
											<text class="timestamp unit">{{item.unit}}</text>
										</view>
										<text class="timestamp">{{dayjs().format('MM-DD HH:mm')}}</text>
									</view>
									<view class="ball"></view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
	</view>
	<uv-datetime-picker ref="startPicker" :model-value="timeData.start" mode="time"
		@confirm="handleConfirm('start', $event)" />

	<uv-datetime-picker ref="endPicker" :model-value="timeData.end" mode="time"
		@confirm="handleConfirm('end', $event)" />
</template>

<script setup>
	import {
		ref,
		reactive,
		computed
	} from 'vue'
	import {
		dayjs
	} from '@/uni_modules/iRainna-dayjs/js_sdk/dayjs.min.js'
	// 时间选择器实例
	const startPicker = ref(null)
	const endPicker = ref(null)
	const active_tab = ref(1)
	const sensor_data = reactive([
		{
			title:'空气温度',
			data:99.2,
			unit:'%RH'
		},{
			title:'空气湿度',
			data:99.2,
			unit:'%RH'
		},{
			title:'甲烷',
			data:99.2,
			unit:'%RH'
		},{
			title:'二氧化碳',
			data:99.2,
			unit:'%RH'
		},{
			title:'空气温度',
			data:99.2,
			unit:'%RH'
		},{
			title:'空气温度',
			data:99.2,
			unit:'%RH'
		},{
			title:'空气温度',
			data:99.2,
			unit:'%RH'
		},
	])
	
	const sensor_data_1 = reactive([
		{
			title:'空气温度',
			data:99.1,
			unit:'%RH'
		},{
			title:'空气湿度',
			data:99.1,
			unit:'%RH'
		},{
			title:'甲烷',
			data:99.1,
			unit:'%RH'
		},{
			title:'二氧化碳',
			data:99.2,
			unit:'%RH'
		},{
			title:'空气温度',
			data:99.2,
			unit:'%RH'
		},{
			title:'空气温度',
			data:99.2,
			unit:'%RH'
		},{
			title:'空气温度',
			data:99.2,
			unit:'%RH'
		},
	])

	// 时间数据
	const timeData = reactive({
		start: dayjs().format('HH:mm'), // 当前时间
		end: dayjs().add(6, 'hour').format('HH:mm') // 12小时后
	})
	// 打开开始时间选择器
	const setStartTime = () => {
		startPicker.value?.open()
	}

	// 打开结束时间选择器
	const setEndTime = () => {
		endPicker.value?.open()
	}

	// 时间确认回调
	const handleConfirm = (type, {
		value: timeStr
	}) => {
		if (type === 'start') {
			timeData.start = timeStr;
			const [startHour, startMinute] = timeStr.split(':').map(Number);
			let endHour = startHour + 6;
			if (endHour >= 24) endHour -= 24;
			// 格式化成 HH:mm 字符串
			const formattedEnd = `${String(endHour).padStart(2, '0')}:${String(startMinute).padStart(2, '0')}`;
			timeData.end = formattedEnd;
			if (endHour < startHour) {
				uni.showToast({
					title: '结束时间已跨越至次日',
					icon: 'none'
				})
			}
		} else {
			timeData.end = timeStr;
		}
		console.log('当前时间段：', timeData);
	}

	// 格式化时间显示
	const formattedTime = computed(() => ({
		start: timeData.start,
		end: timeData.end
	}))
	
	const change_tab=(tab)=>{
		active_tab.value=tab;
	}
</script>

<style lang="scss" scoped>
	@import "../../static/fonts/iconfont.css";

	page,
	.main {
		height: 100%;
		background: url(/static/imgs/headerBg.png) no-repeat;
		background-position: 0rpx -10rpx;
		background-size: 100% auto;
	}

	.header {
		height: 30upx;
		// #ifndef MP-WEIXIN
		display: flex;
		// #endif
		padding: 20upx;
		// #ifdef MP-WEIXIN
		text-align: center;
		line-height: 10upx;
		// #endif
	}

	.msg-box {
		width: auto;
		height: 100upx;
		position: relative;
	}

	.badge-box {
		position: absolute;
		top: 0;
		left: 15upx;
	}

	.uv-icon-bell {
		width: 45%;
	}

	.container {
		height: 100%;
		display: flex;
		flex-direction: column;
	}

	.content {
		width: auto;
		padding: 20rpx;
	}

	/* 公共卡片样式 */
	.report-section,
	.device-section{
		background: #fff;
		border-radius: 16rpx;
		margin-bottom: 20rpx;
		padding: 20rpx;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
	}

	.report-section {
		margin-top: 12%;
		height: 280rpx;
		display: flex;
		flex-direction: column;
		justify-content: flex-start;
		align-items: center;
	}

	.large-number {
		font-size: 60upx;
	}

	.stats-row {
		display: flex;
		width: 100%;
	}

	.stat-item {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.time-picker {
		width: 100%;
		display: flex;
		flex-direction: row;
	}

	.title {
		width: 100%;
		font-weight: 500;
		margin: 20rpx;
	}

	.warning {
		color: $uni-color-warning;
	}

	.green {
		color: $theme-color;
	}

	.red {
		color: #e64340;
	}

	.value {
		color: #666;
	}

	/* 详细布局样式（根据实际尺寸调整） */
	.stats-row {
		display: flex;
		justify-content: space-around;
		margin-top: 30rpx;
	}

	.device-section {
		margin: 30upx;
		display: flex;
		justify-content: space-between;
	}

	.device-text {
		width: 100%;
	}

	.device-card {
		padding: 20rpx;
	}
	
	.monitor-section{
		padding: 20upx;
	}
	
	.section-title{
		border-bottom: 1rpx solid #eee;
	}

	.sensor-detail {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	}
	
	.shed-tab-title{
		padding: 40upx 0upx;
	}
	
	.shed-tab{
		padding-right: 40upx;
	}
	
	.shed-tab-active{
		color: $theme-color;
	}

	.env-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		background: #E7F6F0;
		width: 42%;
		padding: 20upx;
		border-radius: 16upx;
		margin-bottom: 30upx;
	}
	
	.item-left{
		width: 60%;
	}

	.ball {
		width: 90upx;
		height: 90upx;
		border-radius: 50%;
		background: #79E0B2;
		margin-left: 10upx;
	}

	.timestamp {
		color: #999;
	}
	
	.unit{
		width: 100%;
	}
</style>