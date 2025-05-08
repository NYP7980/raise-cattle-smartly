<script setup>
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'

onLaunch(() => {
  console.log('App Launch')
  // setTimeout(() => {
  //   uni.setTabBarBadge({
  //     index: 1,
  //     text: '31'
  //   })
  //   uni.showTabBarRedDot({
  //     index: 3
  //   })
  // }, 1000)
})

onShow(() => {
  console.log('App Show')
})

onHide(() => {
  console.log('App Hide')
})
</script>

<style>
	@import "./static/fonts/iconfont.css"
.main {
  width: 100%;
  height: 100%;
}
.page-title{
	color:#fff;
}
</style>