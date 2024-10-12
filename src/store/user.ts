// 创建用户相关的小仓库
import {defineStore} from 'pinia'
// 引入登录接口
import { reqLogin } from '../api/user/index';
import type{loginFormData} from '../api/user/type'
// 创建小仓库
let useUserStore= defineStore('User',{
    state: ()=>{
        return {
            token:localStorage.getItem('TOKEN')
        }
    },

     // 异步|逻辑的地方
    actions: {
       async userLogin(data:loginFormData){
            const result:any = await reqLogin(data)
            // 请求成功：成功200 -》token
            // 请求失败：失败201 ->登录失败错误信息
            console.log(result.code);
            if(result.code==200){
                //登录成功
                this.token=result.data.token
                localStorage.setItem('TOKEN',result.data.token)
                return 'ok'
            }else{
                return Promise.reject(new Error(result.data.message))
            }
            
        }
    },
    getters: {
        
    }
})

export default useUserStore;