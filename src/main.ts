import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'

//配置element-plus国际化
//@ts-ignore
import zhCn from 'element-plus/es/locale/lang/zh-cn'
//svg插件需要配置的文件

const app = createApp(App)
// 挂载在整个app的实例对象
app.use(ElementPlus)
import 'virtual:svg-icons-register'
app.mount('#app')

