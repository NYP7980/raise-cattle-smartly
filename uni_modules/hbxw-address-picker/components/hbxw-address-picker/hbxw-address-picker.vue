<template>
	<view class="picker-container" v-if="visible" :style="{'zIndex': zIndex}">
		<view class="toolbar">
			<text class="toolbar-btn toolbar-cancel" @click="cancel">取消</text>
			<text class="toolbar-title" v-if="title">{{title}}</text>
			<text class="toolbar-btn toolbar-sure" @click="sure">确认</text>
		</view>
		<picker-view  
			:indicator-style="indicatorStyle" 
			:value="valuIn" 
			@change="bindChange" 
			class="picker-view"
		>
				<picker-view-column>
					<view class="item" v-for="(item,index) in provinces" :key="index">{{item[nameKey]}}</view>
				</picker-view-column>
				<picker-view-column>
					<view class="item" v-for="(item,index) in citys" :key="index">{{item[nameKey]}}</view>
				</picker-view-column>
				<picker-view-column v-show="areas.length > 0">
					<view class="item" v-for="(item,index) in areas" :key="index">{{item[nameKey]}}</view>
				</picker-view-column>
		</picker-view>
</view>
</template>
<script>
	import addresData from './data.js';
	export default {
		props: {
			value: {
				type: Array,
				default() {
					return null;
				}
			},
			// 选择器标题
			title: {
				type: String,
				default: '地址选择'
			},
			// 控制picker显示/隐藏
			visible:{
				type: Boolean,
				default: false
			},
			// 时间选择器层级
			zIndex: {
				type: Number,
				default: 9999
			},
			// 省市区数据 
			data: {
				type: Array,
				default() {
					return null;
				}
			},
			isCoustomData: {
				type: Boolean,
				default: false
			},
			nameFieldName: {
				type: String,
				default: 'name'
			},
			childrenFieldName: {
				type: String,
				default: 'children'
			},
			codeFieldName: {
				type: String,
				default: 'code'
			}
		},
		data() {
			return {
				valuIn: [],
				provinces: [],
				citys: [],
				areas: [],
				province: '',
				city: '',
				area: '',
				indicatorStyle: `height: 50px;`
			}
		},
    computed: {
      // 优化省市区数据体积,如果不用外部数据，会使用简化的key
      nameKey() {
        if (this.isCoustomData) {
          return this.nameFieldName;
        }
        return 'n';
      },
      childrenKey() {
        if (this.isCoustomData) {
          return this.childrenFieldName;
        }
        return 'd';
      },
      codeKey() {
        if (this.isCoustomData) {
          return this.codeFieldName;
        }
        return 'c';
      }
    },
		mounted() {
			if (!this.isCoustomData) {
				this.init();
			}
		},
		watch: {
			province(newVal) {
				this.citys = newVal[this.childrenKey];
				this.areas = newVal[this.childrenKey][0][this.childrenKey] ? newVal[this.childrenKey][0][this.childrenKey] : [];
			},
			city(newVal) {
				this.areas = newVal[this.childrenKey] ? newVal[this.childrenKey] : [];
			},
			data: {
				handler(newVal) {
					if (newVal) {
						this.init();
					}
				},
				immediate: true
			}
		},
		methods: {
			init() {
				let proviceIndex = 0, cityIndex = 0, areaIndex = 0;
				let data = this.data && this.isCoustomData ? this.data : addresData;
				if (!this.value || this.value.length == 0) {
					this.provinces = data;
					this.citys = data[proviceIndex][this.childrenKey];
					this.areas = data[proviceIndex][this.childrenKey][cityIndex][this.childrenKey] ? data[proviceIndex][this.childrenKey][cityIndex][this.childrenKey] : [];
					this.valuIn = [proviceIndex, cityIndex, areaIndex];
					this.setResult(proviceIndex, cityIndex, areaIndex);
					return;
				}
				const provice = this.value[0];
				const city = this.value[1];
				const area = this.value[2] ? this.value[2] : '';
				this.provinces = data;
				proviceIndex = this.provinces.findIndex((item) => {
					return item[this.nameKey] === provice;
				})
				if (proviceIndex === -1) {
					proviceIndex = 0;
				}
				this.citys = data[proviceIndex][this.childrenKey];
				cityIndex = this.citys.findIndex((item) => {
					return item[this.nameKey] === city;
				})
				if (cityIndex === -1) {
					cityIndex = 0;
				}
				this.areas = this.citys[cityIndex] && this.citys[cityIndex][this.childrenKey] ? this.citys[cityIndex][this.childrenKey] : null;
				if (this.areas) {
					areaIndex = this.areas.findIndex((item) => {
						return item[this.nameKey] === area;
					})
				}
				this.valuIn = [proviceIndex , cityIndex, areaIndex];
				this.setResult(proviceIndex, cityIndex, areaIndex);
			},
			cancel() {
				this.$emit('cancel');
			},
			sure() {
				this.$emit('sure', this.result);
			},
			setResult(provinceIndex, cityIndex = 0, areaIndex = 0) {
				let provinceIndexTemp = provinceIndex, cityIndexTemp = cityIndex, areaIndexTemp = areaIndex;
				this.province = provinceIndex !== undefined ? this.provinces[provinceIndex] : null;
				if (this.province[this.childrenKey].length <= cityIndex) {
					cityIndexTemp = 0;
				}
				this.city = cityIndex !== undefined ? this.province[this.childrenKey][cityIndexTemp] : null;
				if (this.city[this.childrenKey].length <= areaIndex) {
					areaIndexTemp = 0;
				}
				this.area = areaIndex !== undefined ? (this.city[this.childrenKey] ? this.city[this.childrenKey][areaIndexTemp] : null) : null;
				const province = this.province && this.province[this.nameKey] ? this.province[this.nameKey] : '';
				const city = this.city && this.city[this.nameKey] ? this.city[this.nameKey] : '';
				const area = this.area && this.area[this.nameKey] ? this.area[this.nameKey] : '';
				this.valuIn = [provinceIndex , cityIndexTemp, areaIndexTemp];
				this.result = {
					simple: [province, city, area ],
					full: [{
						name: province,
						code: this.province[this.codeKey]
					}, {
						name: city,
						code: this.city[this.codeKey]
					}, this.area ? {
						name: area,
						code: this.area[this.codeKey]
					} : null]
				}
			},
			bindChange(e) {
				const [provinceIndex = 0, cityIndex = 0, areaIndex = 0] = e.detail.value;
				this.setResult(provinceIndex, cityIndex, areaIndex);
				this.$emit('change', this.result)
			}
		}
	}
</script>
<style lang="scss" scoped>
	.picker-container{
		position: fixed;
		bottom: 0;
		left: 0;
		display: flex;
		flex-direction: column;
		border-radius: 24rpx 24rpx 0 0;
		overflow: hidden;
		border-top: 1px solid #E8E8E8;
		box-shadow: 0 0 15rpx rgba(0,0,0,.1);
		background-color: #fff;
	}
	.toolbar{
		display: flex;
		justify-content: space-between;
		align-items: center;
		.toolbar-btn{
			padding:36rpx 32rpx;
			line-height: 44rpx;
			font-size: 32rpx;
		}
		.toolbar-cancel{
			color: rgba(0, 0, 0, 0.6);
		}
		.toolbar-sure{
			color: rgba(40, 126, 255, 1);
		}
		.toolbar-title{
			flex:1;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
			font-size: 36rpx;
			text-align: center;
			font-weight: 700;
			color: rgba(0, 0, 0, 0.9);
		}
	}
	.picker-view {
		width: 750rpx;
		padding:0 32rpx;
		box-sizing: border-box;
		height: 400rpx;
	}
	.item {
		line-height: 80rpx;
		font-size: 32rpx;
		text-align: center;
		color: rgba(0, 0, 0, 0.9);
	}
</style>
