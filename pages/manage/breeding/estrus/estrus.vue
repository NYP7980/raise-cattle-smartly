<template>
    <view class="box">
        <view class="title">
            发情记录
        </view>
        <view class="content">
            <p>牧民信息（操作员）</p>
            <view class="herdsman">
                <label>牧民</label>
                <view>
                    {{HerdsmanInformation[0].information}}
                </view>
            </view>
            <view class="herdsman" @click="handleShowKeyboard">
                <label>电话</label>
                <view @click="open">
                    {{HerdsmanInformation[1].information}}
                </view>
                <uv-keyboard ref="keyboard" mode="number" @change="change" @confirm="confirm" @backspace="backspace"></uv-keyboard>
            </view>
            <view class="herdsman" @click="selectAddress">
                <label>地址</label>
                <view>
                    {{HerdsmanInformation[2].information}}
                </view>
            </view>
            <hbxw-address-picker title="选择地址" :visible="addressPickerVisible" :value="address" @cancel="cancel"
                @sure="sure" @change="addressChange" />
            <p>添加牲畜</p>
            <!-- 使用 v-for 循环生成表单元素 -->
            <view class="cattle" v-for="(item, index) in cattleInformation" :key="index">
                <label>{{item.title}}</label>
                <view v-if="item.title === '选择牲畜'">
                    IMEI {{item.information}}
                    <uni-icons type="right" size="30" color="#dedede"></uni-icons>
                </view>
                <view v-else-if="item.title.includes('发情时间')" class="uni-list-cell-db">
                    <picker mode="date" :value="date" 
                            @change="(e) => bindDateChange(e, index)">
                        <view class="uni-input">{{item.information}}</view>
                    </picker>
                </view>
                <view v-else>
                    {{item.information}}
                </view>
            </view>
        </view>
        <view class="add" @click="submit">
            提交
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
const HerdsmanInformation = ref([{
        title: '牧民',
        information: '韩梅梅'
    },
    {
        title: '电话',
        information: '未填写'
    },
    {
        title: '地址',
        information: '未选择'
    }
]);
const cattleInformation = ref([{
        title: '选择牲畜',
        information: '12456789111'
    },
    {
        title: '实际发情时间',
        information: '未选择'
    },
    {
        title: '预测发情时间',
        information: '未选择'
    },
    {
        title: '备注',
        information: ''
    }
])
// 打开键盘的方法
const open = () => {
    keyboard.value?.open();
    HerdsmanInformation.value[1].information = '';
};

// 处理值变化的方法
const change = (e) => {
    HerdsmanInformation.value[1].information += e; // 将键盘输入的值存入 HerdsmanInformation[1].information
	console.log( HerdsmanInformation.value[1].information);
};

// 处理确认操作的方法
const confirm = () => {
    const phone = HerdsmanInformation.value[1].information;

    // 电话号码验证正则表达式（支持中国大陆手机号）
    const phoneRegex = /^1[3-9]\d{9}$/;

    if (!phone) {
        console.log('电话号码不能为空');
        // 这里可以添加提示用户的逻辑
        HerdsmanInformation.value[1].information = '未填写';
        return;
    }

    if (!phoneRegex.test(phone)) {
        console.log('请输入有效的手机号码');
        HerdsmanInformation.value[1].information = '未填写';
        return;
    }

    console.log('电话号码验证通过:', phone);
    // 验证通过后可以执行后续操作，例如提交表单等
};

const backspace = ()=>{
	 HerdsmanInformation.value[1].information = HerdsmanInformation.value[1].information.slice(0, -1);
}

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
        HerdsmanInformation.value[2].information = formattedAddress; // 更新地址信息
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
    if (fieldIndex !== undefined && cattleInformation.value[fieldIndex]) {
        cattleInformation.value[fieldIndex].information = selectedDate;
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