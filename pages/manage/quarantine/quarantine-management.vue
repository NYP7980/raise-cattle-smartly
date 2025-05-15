<template>
	<view class="box">
		<view class="title">
			<uni-icons type="left" size="30" color="#999" @click="back()"></uni-icons>
		</view>
		<view class="content">
			<view v-for="(msg, index) in com" :key="index" class="vaccine-information">
				<view class="livestockId">
					<view class="icon">
						<image :src="msg.img" mode="aspectFit"></image>
					</view>
					<view class="info">
						<view>牲畜编号</view>
						<view style="color: #999;">IMEI: {{ msg.IMEI }}</view>
					</view>
					<uni-icons type="right" size="30" color="#999" @click="viewDetails(msg)"></uni-icons>
				</view>
				<view class="vaccine">
					<view class="vaccine-item"><label>检疫单位: </label>{{ msg.unit }}</view>
					<view class="vaccine-item"><label>检疫类型: </label>{{ msg.type}}</view>
					<view class="vaccine-item"><label>检疫人员: </label>{{ msg.personnel }}</view>
				</view>
				<view class="operator">
					<view>操作员: {{ msg.operatorName }}</view>
					<view style="margin-right: 30rpx;">{{ msg.predictedEstrusTime }}</view>
				</view>
			</view>
		</view>
		<view class="add" @click="submit">
			新增
		</view>
	</view>


</template>

<script setup>
	import {
		ref,
		onMounted
	} from 'vue';
	const router = ref('');
	const com = ref([{
		id: 1,
		img: '/static/map/cow.png',
		IMEI: "866452264124",
		unit: '雷山县动物卫生监督所',
		type: '《动物产地检疫合格证明》',
		personnel: 'xxxx',
		operatorName: '韩梅梅',
		predictedEstrusTime: '2024-01-23'
	}]);
	const viewDetails = () => {
		router.value = 'select-livestock'
		uni.navigateTo({
			url: router.value
		});

	}
	const submit = () => {
		router.value = 'new-quarantine'
		uni.navigateTo({
			url: router.value
		});
	}
	const back = () =>{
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
		align-items: center;

	}

	.title {
		width: 690rpx;
		display: flex;
		flex-direction: row;
		margin-top: 130rpx;
	}

	.content {
		flex: 1;
	}

	.vaccine-information {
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
		height: 100rpx;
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

	.vaccine {
		height: 140rpx;
		padding-left: 40rpx;

		.vaccine-item {
			margin-bottom: 20rpx;
		}
	}

	.operator {
		height: 70rpx;
		padding-left: 40rpx;
		border-top: 1rpx solid #efefef;
		color: #666;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between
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