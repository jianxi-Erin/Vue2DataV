import Vue from 'vue'
import App from './App.vue'

//引入echarts 必须用* as
import * as echarts from 'echarts'
// 发送请求或者获取数据
import axios from './assets/axios-0.18.0.js'
// 自动适配屏幕
import flexible from './assets/flexible.js'

import china from "./assets/china.js"
//vue全局注入echarts

Vue.prototype.$china=china
Vue.prototype.$echarts = echarts;
Vue.prototype.$axios=axios;
Vue.prototype.$flexible=flexible;
new Vue({
  render: h => h(App),
}).$mount('#app')
