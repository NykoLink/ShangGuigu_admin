<template>
    <div>
        <RouterView v-slot="{ Component }" >
            <transition name="fade" >
                <component :is="Component" v-if="flag"/>
            </transition>
        </RouterView>
    </div>
</template>

<script setup lang="ts" name="Main">
import userLayoutSettingStore from '@/store/modules/setting';
import { ref,watch,nextTick } from 'vue';
let layoutsetin = userLayoutSettingStore()

//监听仓库内部数据是否发生变化，如果fasheng变化，说明用户点击了刷新按钮
let flag = ref(true)
watch(()=> layoutsetin.refsh,()=>{
    flag.value=false

    nextTick(()=>{ //拿到新的实例对象
        flag.value=true
    })
})
</script>

<style scoped>
.fade-enter-from {
    opacity: 0;
    transform: scale(0);
}

.fade-enter-active {
    transition: all .3s;
}

.fade-enter-to {
    opacity: 1;
    transform: scale(1);
}
</style>
