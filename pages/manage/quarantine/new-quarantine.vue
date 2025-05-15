<template>
	<view class="box">
		<view class="title">
			检疫管理
		</view>
		<view class="content">
			<p>检疫信息</p>
			<view class="herdsman">
				<label>{{quarantineInformation[0].title}}</label>
				<view>
					{{quarantineInformation[0].information}}
				</view>
			</view>
			<view class="herdsman">
				<label>{{quarantineInformation[1].title}}</label>
				<view>
					{{quarantineInformation[1].information}}
				</view>
			</view>
			<view class="herdsman">
				<label>{{quarantineInformation[2].title}}</label>
				<view @click="open">
					{{quarantineInformation[2].information}}
				</view>
				<uv-keyboard ref="keyboard" mode="number" @change="change" @confirm="confirm"
					@backspace="backspace"></uv-keyboard>
			</view>
			<view class="herdsman" @click="selectAddress">
				<label>{{quarantineInformation[3].title}}</label>
				<view>
					{{quarantineInformation[3].information}}
				</view>
			</view>
			<hbxw-address-picker title="选择地址" :visible="addressPickerVisible" :value="address" @cancel="cancel"
				@sure="sure" @change="addressChange" />
			<view class="herdsman">
				<label>{{quarantineInformation[4].title}}</label>
				<view>
					{{quarantineInformation[4].information}}
				</view>
			</view>
			<view class="herdsman">
				<label>{{quarantineInformation[5].title}}</label>
				<view>
					{{quarantineInformation[5].information}}
				</view>
			</view>
			<view class="herdsman">
				<label>{{quarantineInformation[6].title}}</label>
				<view>
					{{quarantineInformation[6].information}}
				</view>
			</view>
			<view class="herdsman">
				<label>{{quarantineInformation[7].title}}</label>
				<view class="uni-list-cell-db">
					<picker mode="date" :value="date" @change="(e) => bindDateChange(e, 7)">
						<view class="uni-input">{{quarantineInformation[7].information}}</view>
					</picker>
				</view>
			</view>
			<p>添加牲畜</p>
			<!-- 使用 v-for 循环生成表单元素 -->
			<view class="cattle" v-for="(item, index) in cattleInformation" :key="index">
				<label>{{item.title}}</label>
				<view v-if="item.title === '选择牲畜'">
					IMEI {{item.information}}
					<uni-icons type="right" size="30" color="#dedede"></uni-icons>
				</view>
				<view v-else-if="item.title.includes('发情时间')" class="uni-list-cell-db">
					<picker mode="date" :value="date" @change="(e) => bindDateChange(e, index)">
						<view class="uni-input">{{item.information}}</view>
					</picker>
				</view>
				<view v-else>
					{{item.information}}
				</view>
			</view>
		</view>
		<view class="add" @click="submit">
			确定提交
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		onMounted
	} from 'vue';

	// 创建键盘组件引用
	const keyboard = ref(null);
	const addressPickerVisible = ref(false);
	const date = ref(null);
	const address = ref(['广东省', '珠海市', '香洲区']);
	const quarantineInformation = ref([{
			title: '检疫单位',
			information: '雷山县动物卫生监督所'
		},
		{
			title: '检疫人员',
			information: '未填写'
		},
		{
			title: '联系电话',
			information: '未选择'
		},
		{
			title: '检疫地址',
			information: '未填写'
		},
		{
			title: '检疫类型',
			information: '未选择'
		},
		{
			title: '检疫结果',
			information: '未选择'
		},
		{
			title: '检疫证明上传',
			information: ''
		},
		{
			title: '检疫时间',
			information: '未选择'
		},
	]);
	const cattleInformation = ref([{
			title: '选择牲畜',
			information: '12456789111'
		},
		{
			title: '备注',
			information: ''
		}
	])

	// 打开键盘的方法
	const open = () => {
		keyboard.value?.open();
		quarantineInformation.value[2].information = ''; // 修改：使用quarantineInformation，索引2对应联系电话
	};

	// 处理值变化的方法
	const change = (e) => {
		quarantineInformation.value[2].information += e; // 修改：使用quarantineInformation，索引2对应联系电话
		console.log(quarantineInformation.value[2].information);
	};

	// 处理确认操作的方法
	const confirm = () => {
		const phone = quarantineInformation.value[2].information; // 修改：使用quarantineInformation，索引2对应联系电话

		// 电话号码验证正则表达式（支持中国大陆手机号）
		const phoneRegex = /^1[3-9]\d{9}$/;

		if (!phone) {
			console.log('电话号码不能为空');
			quarantineInformation.value[2].information = '未填写'; // 修改：使用quarantineInformation，索引2对应联系电话
			return;
		}

		if (!phoneRegex.test(phone)) {
			console.log('请输入有效的手机号码');
			quarantineInformation.value[2].information = '未填写'; // 修改：使用quarantineInformation，索引2对应联系电话
			return;
		}

		console.log('电话号码验证通过:', phone);
		// 验证通过后可以执行后续操作，例如提交表单等
	};

	const backspace = () => {
		quarantineInformation.value[2].information = quarantineInformation.value[2].information.slice(0, -
		1); // 修改：使用quarantineInformation，索引2对应联系电话
	};

	// 选择地址的函数
	const selectAddress = () => {
		addressPickerVisible.value = true;
	};

	// 取消的函数
	const cancel = () => {
		console.log('---- cancel ----');
		addressPickerVisible.value = false; // 关闭选择器
	};

	// 确认的函数 - 更新地址信息
	const sure = (res) => {
		console.log('---- sure ----:', res);
		date.value = res;
		if (res && res.simple && res.simple.length === 3) {
			const formattedAddress = `${res.simple[0]}-${res.simple[1]}-${res.simple[2]}`;
			quarantineInformation.value[3].information = formattedAddress; // 修改：使用quarantineInformation，索引3对应检疫地址
		}
		addressPickerVisible.value = false; // 关闭选择器
	};

	// 改变的函数
	const addressChange = (res) => {
		console.log('---- change ----:', res);
		date.value = res;
	};

	const bindDateChange = (e, fieldIndex) => {
		// 获取选择的日期值
		const selectedDate = e.detail.value;

		// 根据索引更新对应的数据项
		if (fieldIndex !== undefined && quarantineInformation.value[fieldIndex]) {
			quarantineInformation.value[fieldIndex].information = selectedDate;
		}
	}
	onMounted(() => {
		// 可以在这里添加初始化逻辑
	});
	const submit = () => {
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

		p {
			color: #666;
		}

		.herdsman,
		.cattle {
			background: #fff;
			width: 100%;
			height: 90rpx;
			margin: 1rpx 0;
			display: flex;
			align-items: center;

			label {
				color: #333;
				margin-left: 35rpx;
			}

			view {
				color: #999;
				flex: 1;
				margin-right: 35rpx;
				display: flex;
				align-items: center;
				justify-content: flex-end;
			}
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