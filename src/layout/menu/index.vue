<template>
        <template v-for="(item) in menuList" :key="item.path">
                <!-- 没有子路由 -->
                <template v-if="!item.children">
                    <el-menu-item v-if="!item.meta.hideden"  :index="item.path">
                    <template #title>
                            <span style="color: white;">标 &nbsp;</span>
                            <span style="color: white;">{{ item.meta.title }}</span>
                    </template>
                    </el-menu-item>
                </template>
                <!-- 有子路由但只有一个 -->
               <template v-if="item.children&&item.children.length==1">
                    <el-menu-item v-if="!item.children[0].meta.hideden"  :index="item.children[0].path">
                        <template #title>
                            <span>{{ item.children[0].meta.title }}</span>
                        </template>
                    </el-menu-item>
               </template>
                <!-- 有多个子路由 -->
                <el-sub-menu  :index="item.path" v-if="item.children && item.children.length>1">
                    <template #title>
                        <span style="color: white;">{{ item.meta.title }}</span>
                    </template>
                    <Menu :menuList="item.children"></Menu>
                </el-sub-menu>
        </template>
</template>

<script setup lang="ts" name="Menu">

 defineProps(['menuList'])
</script>


<style scoped>

</style>