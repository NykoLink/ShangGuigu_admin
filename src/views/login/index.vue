<template>
    <div class="login_contaier">
        <el-row>
            <el-col :span="12" :xs="0"></el-col>
            <el-col :span="12" :xs="24">
                <el-form class="login_from">
                    <h1>Hello</h1>
                    <h2>欢迎来到硅谷甄选</h2>
                    <el-form-item >
                        <el-input type="text" value="admin" :prefix-icon="User" v-model="loginForm.username"></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-input type="password" value="111111" :prefix-icon="Lock" v-model="loginForm.password" show-password=""></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button class="Login_btn" type="primary">Primary</el-button>
                    </el-form-item>
                </el-form>
            </el-col>
        </el-row>
    </div>
</template>

<script setup>
import {User,Lock} from '@element-plus/icons-vue'
// 收集账号与密码数据
import {reactive} from 'vue'
    let  loginForm=reactive({
        username:'admin',
        password:'111111'
    })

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
            top: 30vh;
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