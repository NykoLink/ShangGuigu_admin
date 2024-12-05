<template>
            <el-button @click="changerefsh" icon="Refresh" circle />
            <el-button @click="fullSCreen"  icon="FullScreen" circle />
            <el-button  icon="Setting" circle />
            <img 
            :src="useStore.avatar" 
            style="margin: 0 7px; width: 33px; height: 33px; border-radius: 50%;" >
    
        <el-dropdown style="cursor: pointer;">
        <span class="el-dropdown-link">
            <span>{{ useStore.username }}</span>
        <el-icon class="el-icon--right">
            <arrow-down />
        </el-icon>
        </span>
        <template #dropdown>
            <el-dropdown-menu style="cursor: pointer;">
                <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
        </template>
        </el-dropdown>
</template>

<script setup lang="ts" name="Setting">
    import userLayoutSettingStore from '@/store/modules/setting';
    import useUserStore from '@/store/modules/user';
    import { useRouter,useRoute } from 'vue-router';
    // 拿到用户仓库的数据
    let useStore= useUserStore()

    let layoutsetin=userLayoutSettingStore()

    let $router = useRouter()
    let $route = useRoute()
    //刷新按钮点击效果
    let changerefsh=()=>{
        layoutsetin.refsh=!layoutsetin.refsh
        console.log(layoutsetin.refsh);
        
    }
    
    // 全屏按钮点击事件
    let fullSCreen =()=>{
        let full = document.fullscreenElement; // dom对象的一个属性：可以盘当前是否全屏
        // 切换全屏
        if(!full){
            document.documentElement.requestFullscreen()
        }else{
            // 退出全屏
            document.exitFullscreen()
        }
    }

    // 退出登录按钮
    let logout=async() =>{
         await useStore.logoOut()
        $router.push({path:'/login',query:{redirect:$route.path}})
    }   
</script>

<style lang="scss" scoped>

</style>