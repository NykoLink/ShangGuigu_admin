import App from './App.vue'
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import router from './router'
import pinia from './store'
// main.ts
// 如果只想导入css变量
import 'element-plus/theme-chalk/dark/css-vars.css'
// import './styles/dark/css-vars.css'
//配置element-plus国际化
//@ts-ignore
import zhCn from 'element-plus/es/locale/lang/zh-cn'
//svg插件需要配置的文件
import 'virtual:svg-icons-register'
import allGloadlComponent from './components'

import '../node_modules/nprogress/nprogress.css'
// import './permission'
const app = createApp(App)

// 挂载在整个app的实例对象
app.use(ElementPlus, {
  locale: zhCn, //element-plus国际化配置
})
app.use(router)
app.use(pinia)
//注册全局组件Svg
app.use(allGloadlComponent)
//引入模板的全局样式
import '@/styles/index.scss'



app.mount('#app')

