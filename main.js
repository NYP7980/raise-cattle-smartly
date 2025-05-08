import App from './App.vue'
// #ifdef H5
// H5 端使用 link 标签引入
document.addEventListener('DOMContentLoaded', () => {
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = '/static/fonts/iconfont.css'
  document.head.appendChild(link)
})
// #endif
// #ifndef H5
// 非 H5 平台保持原引入方式
import "./static/fonts/iconfont.css"
// #endif
// #ifndef VUE3
import Vue from 'vue'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
	...App
})
app.$mount()
// #endif

// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
export function createApp() {
	const app = createSSRApp(App)
	return {
		app
	}
}
// #endif
