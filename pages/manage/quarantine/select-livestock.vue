<template>
	<view class="box">
		<view class="title">
			<uni-icons type="left" size="30" color="#999" @click="back"></uni-icons>
		</view>
		<view class="content">
			<view class="search">
				<uv-search placeholder="输入牲畜名称或IMEI查询" v-model="keyword" shape="square" :showAction="false" bgColor="#fff"
				height="70rpx"></uv-search>
			</view>
			<view v-for="(msg, index) in com" :key="index" class="vaccine-information">
				<view class="livestockId">
					<view class="icon">
						<image :src="msg.img" mode="aspectFit"></image>
					</view>
					<view class="info">
						<view>牲畜编号</view>
						<view style="color: #999;">IMEI: {{ msg.IMEI }}</view>
					</view>
				</view>
			</view>
		</view>
		<view class="add" @click="submit">
			确定注射
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		onMounted
	} from 'vue';
	const com = ref([{
		id: 1,
		img: '/static/map/cow.png',
		IMEI: "866452264124",
	},
	{
		id: 1,
		img: '/static/map/cow.png',
		IMEI: "866452264124",
	},
	{
		id: 1,
		img: '/static/map/cow.png',
		IMEI: "866452264124",
	}
	]);
	onMounted(() => {
		// 可以在这里添加初始化逻辑
	});
	const submit = () => {
		uni.navigateBack({
			delta: 1
		});
	}
	const back = () => {
		uni.navigateBack({
			delta: 1
		});
	}
</script>


<style scoped lang="scss">
	.box {
		width: 100%;
		height: 100vh;
		background: #f3f5f8;
		display: flex;
		flex-direction: column;
	}

	.title {
		width: 690rpx;
		display: flex;
		flex-direction: row;
		margin-top: 130rpx;
	}

	.content {
		background: #efefef;
		flex: 1;

		.search {
			margin: 20rpx 30rpx 0 30rpx;
		}
		.vaccine-information {
			width: 690rpx;
			height: 120rpx;
			background: #fff;
			margin: 30rpx 0 0 30rpx;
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
			height: 100rpx;
			margin-top: 10rpx;
		}
		
		.icon {
			width: 80rpx;
			height: 80rpx;
			margin-right: 25rpx;
		}
		
		image {
			width: 80rpx;
			height: 80rpx;
		}
		
		.info {
			display: flex;
			flex-direction: column;
			justify-content: center;
			flex: 1;
		}
		
	}

	.add {
		width: 100%;
		height: 90rpx;
		background: #0bcb75;
		color: #fff;
		text-align: center;
		line-height: 90rpx;
		font-size: 30rpx;
	}
</style>