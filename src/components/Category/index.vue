<template>
    <div>
        <el-card>
            <el-form :inline="true">
                <el-form-item label="一级分类:" >
                    <el-select :disabled="scene===0?false:true" placeholder="请选择"
                    v-model="useCategory.C1Id"
                    @change="handler"
                    style="width: 100px">
                        <el-option v-for="(itme,index) in useCategory.C1Arr" :key="index" :label="itme.name" :value="itme.id"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="二级分类:">
                    <el-select placeholder="请选择"
                    :disabled="scene===0?false:true"
                    v-model="useCategory.C2Id"
                    @change="handler2"
                    style="width: 100px">
                        <el-option v-for="C2 in useCategory.C2Arr" :label="C2.name" :value="C2.id"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="三级分类:">
                    <el-select placeholder="请选择"
                    v-model="useCategory.C3Id"
                    :disabled="scene===0?false:true"
                    style="width: 100px">
                        <el-option v-for="C3 in useCategory.C3Arr"  :label="C3.name" :value="C3.id"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>

<script setup>
import useCategoryStore from '../../store/modules/category'
import { onMounted } from 'vue';
const useCategory = useCategoryStore()
onMounted(()=>{
    useCategory.getC1()
})

// 一级选择改变时触发
const handler = ()=>{
    useCategory.C2Id=''
    useCategory.C3Id=''
    useCategory.C3Arr = []
    useCategory.getC2()
}
// 二级选择改变时触发
const handler2 =()=>{   
    useCategory.C3Id = ''
    useCategory.getC3()
}

defineProps(['scene'])
</script>

<style lang="scss" scoped>

</style>