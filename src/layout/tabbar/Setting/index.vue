<template>
            <el-button @click="changerefsh" icon="Refresh" circle />
            <el-button @click="fullSCreen"  icon="FullScreen" circle />
            <el-button  icon="Setting" circle />
            <img src="../../../../public/logo.png" style="margin: 0 5px;" alt="">
    <el-dropdown style="cursor: pointer;">
        <span class="el-dropdown-link">
            admin
        <el-icon class="el-icon--right">
            <arrow-down />
        </el-icon>
        </span>
        <template #dropdown>
            <el-dropdown-menu style="cursor: pointer;">
                <el-dropdown-item>退出登录</el-dropdown-item>
                <el-dropdown-item>登录</el-dropdown-item>
            </el-dropdown-menu>
        </template>
    </el-dropdown>
</template>

<script setup lang="ts" name="Setting">
    import userLayoutSettingStore from '@/store/modules/setting';
    let layoutsetin=userLayoutSettingStore()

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
</script>

<style lang="scss" scoped>

</style>