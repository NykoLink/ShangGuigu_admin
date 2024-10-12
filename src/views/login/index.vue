<template>
    <div class="login_contaier">
        <el-row>
            <el-col :span="12" :xs="0"></el-col>
            <el-col :span="12" :xs="24">
                <el-form class="login_from">
                    <h1>Hello</h1>
                    <h2>欢迎来到硅谷甄选</h2>
                    <el-form-item >
                        <el-input type="text" :prefix-icon="User" v-model="loginForm.username"></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-input type="password"  :prefix-icon="Lock" v-model="loginForm.password" show-password=""></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button :loading="loading" class="Login_btn" type="primary" @click="login">Primary</el-button>
                    </el-form-item>
                </el-form>
            </el-col>
        </el-row>
    </div>
</template>

<script setup>
import {User,Lock} from '@element-plus/icons-vue'
import {ElNotification} from 'element-plus'
import useUserStore from '@/store/user.ts'
import {reactive, ref} from 'vue'
import {useRouter} from 'vue-router'


// 收集账号与密码数据
    let  loginForm=reactive({
        username:'admin',
        password:'654321'
    })

    let userStore=useUserStore()
    let loading = ref(false)
    let $router=useRouter()

    const login=async ()=>{
        // 调用小仓库里的登录方法
        // 通知仓库发登录请求
        // 请求成功->首页展示数据的地方
        //请求失败->弹出登录失败的信息
        loading.value=true
        try{
             await  userStore.userLogin(loginForm)
             // 编程式导航
            $router.push('/')
            ElNotification({
                type:'success',
                message:'登录成功'
            })
            loading.value=false
        }catch(error){
            ElNotification({
                type:'error',
                message:error.message
            })
            loading.value=false
        }
    }

    

</script>

<style lang="scss" scoped>
    .login_contaier{
        width: 100%;
        height: 100vh;
        background: url(@/assets/images/background.jpg) no-repeat;
        background-size: cover;
        .login_from{
            position: relative;
            width: 80%;
            top: 25vh;
            background: url("@/assets/images/login_form.png") no-repeat;
            background-size: cover;
            padding: 40px;
            h1{
                font-size: 40px;
                color: white;
            }
            h2{
                font-size: 20px;
                color: white;
                margin: 20px 0;
            }
            .Login_btn{
                width: 100%;
            }
        }
    }
</style>