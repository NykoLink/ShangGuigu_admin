<template>
    <div class="login_contaier">
        <el-row>
            <el-col :span="12" :xs="0"></el-col>
            <el-col :span="12" :xs="24">
                <el-form class="login_from"
                :model="loginForm"
                :rules="rules"
                ref="loginForms"
                >
                    <h1>Hello</h1>
                    <h2>欢迎来到硅谷甄选</h2>
                    <el-form-item prop="username">
                        <el-input type="text" :prefix-icon="User" v-model="loginForm.username"></el-input>
                    </el-form-item>
                    <el-form-item prop="password">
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
import useUserStore from '@/store/modules/user'
import {reactive, ref} from 'vue'
import {useRouter,useRoute} from 'vue-router'
import {getTime} from '@/utils/time'


// 收集账号与密码数据
    let  loginForm=reactive({
        username:'admin',
        password:'654321'
    })

    // 自定义校验规则
    const validateUserName=(rule,value,callback)=>{
        if(value.lenght>=5){
            callback()
        }else{
            callback(new Error('账号长度不能少于5'))
        }
    }
    const validatorPassword=(rule,value,callback)=>{
        if(value.lenght>=6){
            callback()
        }else{
            callback(new Error('账号长度不能少于6'))
        }
    }

    let $route = useRoute()

    // 表表单校验
    const rules =reactive({
        username:[
            {Required:true, min: 5, max: 10, message: '长度大于6小于等于10', trigger: 'blur' },
            // {trigger:'change',validator:validateUserName}
        ],
        password:[
            {Required:true, min: 6, max: 16, message: '长度大于6小于等于16', trigger: 'blur'}
            // {trigger:'change',validator:validatorPassword}
        ]       
    })
    //
    let loginForms=ref()

    let userStore=useUserStore()
    let loading = ref(false)
    let $router=useRouter()

    const login=async ()=>{
        // 调用小仓库里的登录方法
        // 通知仓库发登录请求
        // 请求成功->首页展示数据的地方
        //请求失败->弹出登录失败的信息

        await loginForms.value.validate(); //这里会返回一个promise对象里的一个方法，它会返回true与false
        // 功能：若名字与密码不符合规则不会发送请求，减少服务器的压力。 

        loading.value=true
        try{
             await  userStore.userLogin(loginForm)
             // 编程式导航
             // 判断登录的手，路由是否有query参数，如果有就往query参数跳，没有默认首页
            let redirect = $route.query.redirect
            $router.push({path:redirect || '/'})

            ElNotification({ //通知组件
                type:'success',
                message:'登录成功',
                title:'Hi'+getTime()
            })
            loading.value=false
        }catch(error){
            ElNotification({
                type:'error',
                message:error.message,
                title:'Hi'+getTime()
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
                color: black;
            }
            h2{
                font-size: 20px;
                color: black;
                margin: 20px 0;
            }
            .Login_btn{
                width: 100%;
            }
        }
    }
</style>