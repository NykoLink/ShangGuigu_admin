<template>
    <div>
        <el-card>
            <div class="box">
                <img class="avatar" :src="userStore.avatar" alt="">
                <div class="bottom">
                    <h3 class="title"> {{ getTime() }}{{ userStore.username }}</h3>
                    <p class="text">硅谷甄选运营平台</p>
                </div>
            </div>
        </el-card>
        <div class="bigIcons">
            <svg-icon name="welcome" width="600px" height="300px"></svg-icon>
        </div>
    </div>
</template>

<script setup lang="ts" name="home">
import { ref, onMounted } from 'vue'
import useUserStore from '@/store/modules/user';
import { getTime } from '@/utils/time'; '@/utils/time.ts'
const userStore = useUserStore()

onMounted(() => {
    // userStore.userInfo()
})
</script>

<style lang="scss" scoped>
.box {
    display: flex;
    align-items: center;
}

.bigIcons {
    margin: 20px auto;
    width: 600px;
}

.avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
}

.bottom {
    margin: 0 20px;
}

.title {
    font-size: 30px;
    font-weight: 900;
    margin-bottom: 30px;
}

.text {
    font-style: italic;
    color: skyblue;
}
</style>