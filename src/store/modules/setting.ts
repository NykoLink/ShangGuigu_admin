// 小仓库：layout组件相关配置仓库
import { defineStore } from "pinia";

let userLayoutSettingStore = defineStore('SettingStore',()=>{
    state: {
         return{
            fold:false ,//操控右侧导航栏是否折叠
            refsh:false //刷新效果
         }
    }
    actions: {
        
    }

    getters: {
        
    }
})

export default userLayoutSettingStore