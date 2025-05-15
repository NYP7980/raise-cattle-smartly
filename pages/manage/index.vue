<template>
	<view class="main" @click="breeding" style="margin-top: 150rpx;">
		繁殖
	</view>
	<view class="main" @click="mating">
		配种
	</view>
	<view class="main" @click="quarantine">
		检疫
	</view>
	<view class="main" @click="vaccine">
		疫苗
	</view>
</template>

<script setup>
	const breeding = () =>{
		uni.navigateTo({
			url: 'breeding/breeding-management'
		});
	}
	const mating = () =>{
		uni.navigateTo({
			url: 'mating/mating-management'
		});
	}
	const quarantine = () =>{
		uni.navigateTo({
			url: 'quarantine/quarantine-management'
		});
	}
	const vaccine = () =>{
		uni.navigateTo({
			url: 'quarantine/vaccine-management'
		});
	}
</script>

<style lang="scss" scoped>

</style>
