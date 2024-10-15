<template>
    <div class="tabbar">
        <div class="tabbar_left">
            <breadcrumb></breadcrumb>
        </div> 
        <div class="tabbar_right">
           <Setting></Setting>
        </div>
    </div>
</template>

<script setup lang="ts" name="TabBar">
import breadcrumb from './breadcrumb/index.vue'
import Setting from './Setting/index.vue';
</script>

<style scoped lang="scss">
    .tabbar{
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: space-between;
        padding: 10px;
        .tabbar_left{
            display: flex;
            align-items: center;
            
        }
        .tabbar_right{
            display: flex;
            img{
                width: 30px;
                height: 30px;
            }
        }
    }
</style>