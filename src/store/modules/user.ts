// 创建用户相关的小仓库
import {defineStore} from 'pinia'
// 引入登录接口
import { reqLogin } from '../../api/user/index';
//引入ts数据类型
import type{loginFormData,loginResponseData} from '../../api/user/type'
import {UserState} from './types/types'
// 引入menu路由
import { constantRouter } from '../../router/routes';

//引入操作本地存储的工具文件
import {SET_TOKEN,GET_TOKEN} from '../../utils/token'
// 创建小仓库
let useUserStore= defineStore('User',{
    state: ():UserState=>{
        return {
            token:GET_TOKEN(), //用户的唯一标识token
            MenuRouter:constantRouter
        }
    },

     // 异步|逻辑的地方
    actions: {
       async userLogin(data:loginFormData){
            const result:loginResponseData= await reqLogin(data)
            // 请求成功：成功200 -》token
            // 请求失败：失败201 ->登录失败错误信息
            if(result.code==200){
                //登录成功
                this.token=result.data.token
                SET_TOKEN((result.data.token as string))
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