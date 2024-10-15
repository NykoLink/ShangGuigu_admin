<template>
        <template v-for="(item) in menuList" :key="item.path">
                <!-- 没有子路由 -->
                <template v-if="!item.children">
                    <el-menu-item v-if="!item.meta.hideden" text-color="white"  :index="item.path" @click="goRouter">
                        <el-icon style="color: white;">
                                <component :is="item.meta.icon"></component>
                        </el-icon>
                    <template #title>
                            <span >{{ item.meta.title }}</span>
                    </template>
                    </el-menu-item>
                </template>
                <!-- 有子路由但只有一个 -->
               <template v-if="item.children&&item.children.length==1">
                    <el-menu-item @click="goRouter" v-if="!item.children[0].meta.hideden"  :index="item.children[0].path">
                        <el-icon style="color: white;">
                                <component :is="item.meta.icon"></component>
                        </el-icon>
                        <template #title>
                            <span >{{ item.children[0].meta.title }}</span>
                        </template>
                    </el-menu-item>
               </template>
                <!-- 有多个子路由 -->
                <el-sub-menu :index="item.path" v-if="item.children && item.children.length>1">
                    <template #title>
                        <el-icon style="color: white;">
                                <component :is="item.meta.icon"></component>
                        </el-icon>
                        <span >{{ item.meta.title }}</span>
                    </template>
                    <Menu :menuList="item.children"></Menu>
                </el-sub-menu>
        </template>
</template>

<script setup lang="ts" name="Menu">
 import {useRouter} from 'vue-router'
 defineProps(['menuList'])
 let $router=useRouter()

 const goRouter=(vc:any)=>{
    console.log(vc.index);
    
    $router.push(vc.index)
 }
</script>


<style scoped>
</style>