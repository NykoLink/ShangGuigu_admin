<template>
<div>
  <Test></Test>
  <h1>svg测试</h1>
  <!-- svg:图标外层容器节点，内存需要与use标签结合使用 -->
  <Svgicon name="home" color="red" width="300px" height="300px"></Svgicon>
</div>
</template>

<script setup name="App">
import Test from './components/Test.vue';
import Svgicon from '@/components/SvgIcon/index.vue'

</script>

<style lang="scss" scoped>

</style>