<template>
    <el-button @click="changerefsh" icon="Refresh" circle />
    <el-button @click="fullSCreen" icon="FullScreen" circle />

    <el-popover placement="bottom" title="主题设置" :width="270" trigger="click">
        <el-form>
            <el-form-item label="主题颜色">
                <el-color-picker @change="setColor" :teleported="false" v-model="color" show-alpha
                    :predefine="predefineColors" />
            </el-form-item>
            <el-form-item label="暗黑模式">
                <el-switch @change="changeDuck" v-model="Duckvalue" :active-action-icon="MoonNight"
                    :inactive-action-icon="Sunny" />
            </el-form-item>
        </el-form>
        <template #reference>
            <el-button icon="Setting" circle />
        </template>
    </el-popover>

    <img :src="useStore.avatar" style="margin: 0 7px; width: 33px; height: 33px; border-radius: 50%;">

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
import { Hide, View, Sunny, MoonNight } from '@element-plus/icons-vue'
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
// 拿到用户仓库的数据
let useStore = useUserStore()

let layoutsetin = userLayoutSettingStore()

let $router = useRouter()
let $route = useRoute()
//刷新按钮点击效果
let changerefsh = () => {
    layoutsetin.refsh = !layoutsetin.refsh
    console.log(layoutsetin.refsh);
}
// 全屏按钮点击事件
let fullSCreen = () => {
    let full = document.fullscreenElement; // dom对象的一个属性：可以盘当前是否全屏
    // 切换全屏
    if (!full) {
        document.documentElement.requestFullscreen()
    } else {
        // 退出全屏
        document.exitFullscreen()
    }
}
// 退出登录按钮
let logout = async () => {
    await useStore.logoOut()
    $router.push({ path: '/login', query: { redirect: $route.path } })
}

// 颜色选择器
const color = ref('rgba(255, 69, 0, 0.68)')
const predefineColors = ref([
    '#ff4500',
    '#ff8c00',
    '#ffd700',
    '#90ee90',
    '#00ced1',
    '#1e90ff',
    '#c71585',
    'rgba(255, 69, 0, 0.68)',
    'rgb(255, 120, 0)',
    'hsv(51, 100, 98)',
    'hsva(120, 40, 94, 0.5)',
    'hsl(181, 100%, 37%)',
    'hsla(209, 100%, 56%, 0.73)',
    '#c7158577',
])

let Duckvalue = ref<boolean>(false) // 收集开关的数据
let changeDuck = () => {
    // 暗黑模式切换
    let html = document.documentElement;
    Duckvalue.value ? html.classList.add('dark') : html.classList.remove('dark')
}
// 主题颜色
const setColor = () => {
    const html = document.documentElement
    html.style.setProperty('--el-color-primary', color.value)

}

</script>

<style lang="scss" scoped></style>