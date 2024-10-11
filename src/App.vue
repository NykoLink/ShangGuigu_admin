<template>
<div>
  <Test></Test>
  <h1>svg测试</h1>
  <!-- svg:图标外层容器节点，内存需要与use标签结合使用 -->
  <svg>
    <!--  -->
    <use xlink-href="#icon-phone"></use>
  </svg>
</div>
</template>

<script setup name="App">
import Test from './components/Test.vue';

</script>

<style lang="scss" scoped>

</style>