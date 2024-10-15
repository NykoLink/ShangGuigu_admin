<template>
    <div class="layout_container">
        <div class="layout_slider">
            <Logo></Logo>
            <!-- 展示菜单 -->
            <el-scrollbar class="scrllbar">
                <!-- 滚动组件 -->
                <el-menu 
                background-color="#001529" 
                text-color="white" 
                active-text-color="#409eff"
                :default-active="$router.path"
                >
                    <Menu :menuList="userStore.MenuRouter"></Menu>
                </el-menu>
            </el-scrollbar>
        </div>
        <div class="layout_tabbar"><TabBar></TabBar></div>
        <div class="layout_main">
            <Main></Main>
        </div>
    </div>
</template>

<script setup lang="ts">
import Logo from './login/Logo.vue'
import Menu from './menu/index.vue'
import Main from './main/index.vue'
import { useRoute } from 'vue-router';
import TabBar from './tabbar/index.vue'
// 获取用户相关的小仓库
import useUserStore from '../store/modules/user';
let userStore= useUserStore();
let $router=useRoute()
</script>

<style scoped lang="scss">
    .layout_container{
        width: 100%;
        height: 100vh;
        .layout_slider{
            // 左侧内容
            width: $base-menu-width;
            height: 100vh;
            background: $base-menu-BgColor;

            .scrllbar{
                width: 100%;
                height: calc(100vh - $base-menu-logo-height);
                color: white;
                .el-menu{
                    border-right: none;
                }
            }   
        }
        .layout_tabbar{
            width: calc(100% - $base-menu-width);
            height: $base-tabbar-height;
            position: fixed;
            top: 0;
            left:$base-menu-width;
        }
        .layout_main{
            position: absolute;
            height: calc(100vh - $base-tabbar-height);
            width: calc(100% - $base-menu-width);
            background: pink;
            top:$base-tabbar-height;
            left:$base-menu-width;
            padding: 20px;
            overflow: auto;

        }
    }
    
</style>