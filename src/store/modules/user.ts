// 创建用户相关的小仓库
import { defineStore } from 'pinia'
// 引入登录接口
import { reqLogin, reqUserInfo, reqLogout } from '../../api/user/index';
//引入ts数据类型
import { UserState } from './types/types'
// 引入menu路由
import { constantRouter, asyncRouter, anyRouter } from '../../router/routes';
import { userinFoRespon, loginFormDate } from '../../api/user/type'

// 引入深拷贝方法
//@ts-expect-error 忽略js报错
import cloneDeep from 'lodash/cloneDeep'
import router from '@/router';
// 路由权限判断
let filterAsnycROuter = (asyncRouter: any, routes: any) => {
    return asyncRouter.filter((item: any) => {
        if (routes.includes(item.name)) {
            if (item.children && item.children.length > 0) {
                item.children = filterAsnycROuter(item.children, routes)
            }
            return true
        }
    })
}

//引入操作本地存储的工具文件
import { SET_TOKEN, GET_TOKEN, OUT_TOKEN } from '@/utils/token'
// 创建小仓库
let useUserStore = defineStore('User', {
    state: (): UserState => {
        return {
            token: GET_TOKEN(), //用户的唯一标识token
            MenuRouter: constantRouter,
            username: '',
            avatar: '',
            buttons: []
        }
    },

    // 异步|逻辑的地方
    actions: {
        async userLogin(data: loginFormDate) {
            const result: any = await reqLogin(data)
            // 请求成功：成功200 -》token
            // 请求失败：失败201 ->登录失败错误信息
            if (result.code == 200) {
                //登录成功
                this.token = result.data as string
                SET_TOKEN((result.data as string))
                return 'ok'
            } else {
                return Promise.reject(new Error(result.data))
            }

        },
        // 获取用户信息的方法
        async userInfo() {
            //获取用户信息进行存储仓库当中【用户头像，名字】
            const result: userinFoRespon = await reqUserInfo()
            if (result.code == 200) {
                this.username = result.data.name;
                this.avatar = result.data.avatar;
                this.buttons = result.data.button
                let userAsyncRouter = filterAsnycROuter(cloneDeep(asyncRouter), result.data.routes)

                this.MenuRouter = [...constantRouter, ...userAsyncRouter, anyRouter];

                // 目前路由器管理的只有常量路由，还要注册真实路由
                [...userAsyncRouter, anyRouter].forEach((item: any) => {
                    router.addRoute(item)
                })
                return 'ok'
            } else {
                return Promise.reject(new Error(result.message))
            }

        },
        async logoOut() {
            const result: any = await reqLogout()

            if (result.code == 200) {
                //目前没有mock接口:退出登录接口(通知服务器本地用户唯一标识失效)
                this.token = ''
                this.username = ''
                this.avatar = ''
                console.log(this.token, "logoOut执行了");
                OUT_TOKEN()
                return 'ok'
            } else {
                return Promise.reject(new Error(result.message))
            }
        }
    },
    getters: {

    }
})

export default useUserStore;