<template>
	<view class="box">
		<view class="title">
			配种
		</view>
		<view class="content">
			<!-- 使用 v-for 循环生成 cow-IMEI 区块 -->
			<view class="cow-IMEI" v-for="(item, index) in com" :key="index">
				<!-- 使用 v-for 循环生成每个 cow-IMEI 中的 item -->
				<view class="item" v-for="i in 2" :key="'item-' + index + '-' + i">
					<image src="/static/map/cow.png" mode=""></image>
					<view class="IMEI-content">
						<p>{{item.gender}}：牲畜编号</p>
						<p style="color: #999;">IMEI：{{item.IMEI}}</p>
					</view>
					<uni-icons type="right" size="30" color="#999" @click="viewDetails(msg)"></uni-icons>
				</view>
				<view class="operator">
					<view>操作员: {{ item.operatorName }}</view>
					<view style="margin-right: 30rpx;">{{ item.predictedEstrusTime }}</view>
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
		IMEI: "866452264124",
		gender: '公',
		operatorName: '韩梅梅',
		predictedEstrusTime: '2024-01-23'
	}]);
	const viewDetails = ()=>{
		router.value='new-mating'
		uni.navigateTo({
			url: router.value
		});
		
	}
	const submit = () => {
	    uni.navigateBack({
	        delta: 1
	    });
	}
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
	.content{
		flex: 1;
	}

	.cow-IMEI {
		width: 690rpx;
		height: 340rpx;
		background: #fff;
		border-radius: 20rpx;
		display: flex;
		flex-direction: column;
		margin: 30rpx 0;

		.item {
			height: 135rpx;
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