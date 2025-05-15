<template>
    <view class="cattle">
        <p>添加牲畜</p>
        <view v-for="(item, index) in cattleInfo" :key="index" class="cattle-item">
            <label>{{ item.title}}</label>
            <view>
                <template v-if="index === 0">
                    IMEI {{ item.information }}
                    <uni-icons type="right" size="30" color="#dedede"></uni-icons>
                </template>
                <template v-if="index === 1||index===2">
                    <picker mode="date" :value="date" :start="startDate" :end="endDate" @change="bindDateChange">
                        <view class="uni-input">{{ item.information }}</view>
                    </picker>
                </template>
                <template v-if="index === 2">
                    {{ item.information }}
                </template>
            </view>
        </view>
    </view>
</template>

<script setup>
import { ref, onMounted, defineProps } from 'vue';
// 定义 props
const props = defineProps({
    cattleInfo: {
        type: Array,
        default: () => []
    }
});

const keyboard = ref(null);
const addressPickerVisible = ref(false);
const date = ref(null);

const bindDateChange = (e) => {
    // 获取选择的日期值
    const selectedDate = e.detail.value;
    // 更新数据
    props.cattleInfo[1].information = selectedDate;
}

</script>

<style scoped lang="scss">
.cattle-item {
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