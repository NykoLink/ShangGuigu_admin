<template>
<div>
    <RouterView></RouterView>
</div>
</template>

<script setup name="app">
import Test from './components/Test.vue'; 
import {reqLogin} from './api/user'
import { onMounted } from 'vue';

onMounted(()=>{
  reqLogin({username:'admin',password:'111111'}).then((res)=>{console.log(res);
  })
})

</script>

<style lang="scss" scoped>
  div{
    h1{
      color:$base-color;
    }
  }
</style>