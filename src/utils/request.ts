// 对axios进行二次封装，封装的目的：请求与响应拦截器
import axios from "axios";
// 第一步：利用axios对象的create方法，创建axios实例

// 引入用户相关的仓库
import useUserStore from "@/store/modules/user";
let request = axios.create({
    // 基础路径
    baseURL: import.meta.env.VITE_APP_BASE_API,
    timeout: 5000 // 超时配置
});
import { ElMessage } from 'element-plus'
// 第二部：request 请求拦截器
request.interceptors.request.use((config) => {
    let userStore = useUserStore()
    if (userStore.token) {
        config.headers.token = userStore.token // 当用户登录成功时挂载改用户的信息
    }
    return config
})

// 第三步：响应拦截器
request.interceptors.response.use((response) => {

    return response.data
},
    (error) => {
        let message = '';
        let status = error.response.status
        switch (status) {
            case 400:
                message = '参数有误'
                break;
            case 401:
                message = 'TOKEN过期'
                break;
            case 403:
                message = '无权访问'
                break;
            case 404:
                message = '请求地址错误'
                break;
            case 500:
                message = '服务器出现问题'
                break;
            default:
                message = '网络出现问题'
                break;
        }
        ElMessage({
            type: 'error',
            message
        })

        return Promise.reject(error)
    }
)

// 第四步：对外暴露
export default request;