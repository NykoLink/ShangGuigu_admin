<template>
    <div class="Four">
        <img src="../../assets/images/error_images/404.png" alt="">
        <button @click="goHome">回到首页</button>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
const $router = useRouter()
const goHome = () => {
    $router.push('/')
}
</script>

<style lang="scss" scoped>
.Four {
    width: 100vw;
    height: 100vh;
    // background: url('../../assets/images/error_images/404.png') no-repeat;
    background-size: cover;
    background-position: center;
    position: relative;
    display: flex;
    justify-content: center;

    button {
        width: 100px;
        height: 30px;
        position: absolute;
        left: 70%;
        top: 50%;
        transform: translate(-50%, 50%);
        background: rgb(4, 112, 155);
    }
}
</style>