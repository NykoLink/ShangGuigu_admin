<template>
     <!-- 左侧静态 -->
     <el-icon style="margin-right: 10px;" @click="changeFlod">
                <component :is="Layout.fold ? 'Fold' : 'Expand'"></component>
     </el-icon>
    <!-- 右侧静态 -->
    <el-breadcrumb separator-icon="ArrowRight" >
        <el-breadcrumb-item 
        v-for="(item,index) in useRoute().matched" 
        v-show="item.meta.title"
        :key="index"
        style="cursor: pointer;"
        :to="item.path"
        >
            <el-icon >
                <component :is="item.meta.icon"></component>
            </el-icon>
            <span style="margin:0 5px;">{{ item.meta.title }}</span>
        </el-breadcrumb-item>
    </el-breadcrumb>
</template>

<script setup lang="ts" name="Breadcurmd">
    import userLayoutSettingStore from '@/store/modules/setting';
    import { useRoute } from 'vue-router';

    let Layout = userLayoutSettingStore()

    // 点击图标缩小侧边导航栏
    let changeFlod=()=>{
            Layout.fold=!Layout.fold
    }
</script>

<style scoped>

</style>