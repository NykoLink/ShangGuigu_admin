// 引入项目中的所有全局组件
import SvgIcon from './SvgIcon/index.vue'
import Pagination from './Pagination/index.vue'
import Category from './Category/index.vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 全局对象
const allGloadlComponent : Record<string,any> = {SvgIcon,Pagination,Category}
export default{
    // 务必叫做install方法
    install(app: any){
        //注册项目全部的全局组件
        Object.keys(allGloadlComponent).forEach(key=>{
            app.component(key,allGloadlComponent[key])
        })
        for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
            app.component(key, component)
          }
    }
}