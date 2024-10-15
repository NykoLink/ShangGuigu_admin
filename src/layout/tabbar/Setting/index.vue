<template>
     <el-button  icon="Refresh" circle />
            <el-button  icon="FullScreen" circle />
            <el-button  icon="Setting" circle />
            <img src="../../../public/logo.png" alt="">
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

<script setup>

</script>

<style lang="scss" scoped>

</style>