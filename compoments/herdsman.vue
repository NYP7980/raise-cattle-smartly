<template>
    <view class="herdsman">
        <p>牧民信息（操作员）</p>
        <view v-for="(item, index) in herdsmanInfo" :key="index" class="herdsman-item"
              @click="getClickHandler(index)">
            <label>{{ item.title}}</label>
            <view @click="index === 1 ? open : null">
                {{ item.information }}
            </view>
            <template v-if="index === 1">
                <uv-keyboard ref="keyboard" mode="number" @change="change" @confirm="confirm"></uv-keyboard>
            </template>
        </view>
        <hbxw-address-picker title="选择地址" :visible="addressPickerVisible" :value="address" @cancel="cancel"
        @sure="sure" @change="addressChange" />
    </view>
</template>

<script setup>
import { ref, onMounted, defineProps } from 'vue';
// 定义 props
const props = defineProps({
    herdsmanInfo: {
        type: Array,
        default: () => []
    }
});

const keyboard = ref(null);
const addressPickerVisible = ref(false);
const date = ref(null);
const address = ref(['广东省', '珠海市', '香洲区']);

// 打开键盘的方法
const open = () => {
    keyboard.value?.open();
    props.herdsmanInfo[1].information = '';
};

// 处理值变化的方法
const change = (e) => {
    props.herdsmanInfo[1].information += e; // 将键盘输入的值存入 HerdsmanInformation[1].information
};

// 处理确认操作的方法
const confirm = () => {
    const phone = props.herdsmanInfo[1].information;

    // 电话号码验证正则表达式（支持中国大陆手机号）
    const phoneRegex = /^1[3-9]\d{9}$/;

    if (!phone) {
        console.log('电话号码不能为空');
        // 这里可以添加提示用户的逻辑
        props.herdsmanInfo[1].information = '未填写';
        return;
    }

    if (!phoneRegex.test(phone)) {
        console.log('请输入有效的手机号码');
        props.herdsmanInfo[1].information = '未填写';
        return;
    }

    console.log('电话号码验证通过:', phone);
    // 验证通过后可以执行后续操作，例如提交表单等
};


// 根据索引获取点击处理函数
const getClickHandler = (index) => {
    if (index === 2) {
        return selectAddress;
    }
    return null;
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
        props.herdsmanInfo[2].information = formattedAddress; // 更新地址信息
    }
    addressPickerVisible.value = false; // 关闭选择器
};

// 改变的函数
const addressChange = (res) => {
    console.log('---- change ----:', res);
    date.value = res;
};

const bindDateChange = (e) => {
    // 获取选择的日期值
    const selectedDate = e.detail.value;
    // 更新数据
    cattleInformation.value[1].information = selectedDate;
}
</script>

<style scoped lang="scss">
.herdsman{
	width: 100%;
}	
.herdsman-item {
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
</style>