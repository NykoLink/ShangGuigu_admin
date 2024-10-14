<template>
    <div class="logo">
        <img :src="setting.logo" alt="">
        <p>{{ setting.title }}</p>
    </div>
</template>

<script setup lang="ts" name="login">
 import setting from '../../setting';
</script>

<style scoped lang="scss">
    .logo{
        width: 100%;
        height: $base-menu-logo-height;
        color: white;
        display: flex;
        align-items: center;
        font-size: $base-menu-title-fontsize;
        padding: 20px;

        img{
            width: 40px;
            height: 40px;
        }
        p{
            font-size: $base-menu-title-fontsize;
            margin-left: 10px;
        }
    }
</style>