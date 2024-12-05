<template>
    <div>
        <Category :scene="scene"></Category>
        <el-card style="margin-top: 20px">
            <div v-show="scene === 0">
                <el-button type="primary" @click="addAttr" :disabled="useCategory.C3Id ? false : true">+添加属性</el-button>
                <el-table style="margin: 10px 0" border :data="AttrArr">
                    <el-table-column label="序号" width="80px" align="center" type="index"></el-table-column>
                    <el-table-column label="属性名称" width="120px" prop="attrName"></el-table-column>
                    <el-table-column label="属性值名称">
                        <template #="{ row, $inex }">
                            <el-tag style="margin: 5px;" v-for="(item, index) in row.attrValueList">{{ item.valueName
                                }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作"></el-table-column>
                </el-table>
            </div>

            <div v-show="scene === 1">
                <!-- 展示添加属性与修改数据的结构 -->
                <el-form :inline="true">
                    <el-form-item label="属性名称">
                        <el-input placeholder="请你输入属性的名称:" v-model="attrParams.attrName"></el-input>
                    </el-form-item>
                </el-form>
                <el-button @click="addAttrValue" :disabled="attrParams.attrName ? false : true" type="primary"
                    size="default" icon="Plus">添加属性值</el-button>
                <el-button type="primary" size="default">删除属性</el-button>
                <el-table border style="margin: 10px 0;" :data="attrParams.attrValueList">
                    <el-table-column label="序号" type="index" width="100px"></el-table-column>
                    <el-table-column label="属性值名称">
                        <template #="{ row, $index }">
                            <el-input placeholder="请输入属性值名称" v-model="row.valueName"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label="属性值操作"></el-table-column>
                </el-table>
                <el-button type="primary" size="default" @click="save">保存</el-button>
                <el-button type="primary" size="default" @click="cancel">取消</el-button>
            </div>
        </el-card>

    </div>
</template>

<script setup lang="ts" name="User">
import { reqAddOrUpdateAttr } from '@/api/product/attr'
import useCategoryStore from '@/store/modules/category'
import { reactive, ref, watch } from 'vue';
import { reqAttr } from '../../../api/product/attr';
import { Attr, AttrResponseData } from '../../../api/product/attr/type';
// import {}
const useCategory = useCategoryStore()
let AttrArr = ref<Attr[]>([])
// 定义card组件内容切换变量
let scene = ref<number>(0)

watch(() => useCategory.C3Id, () => {
    AttrArr.value = []
    if (!useCategory.C3Id) return
    getArrt()
})
const getArrt = async () => {
    const { C1Id, C2Id, C3Id } = useCategory
    let reslut: AttrResponseData = await reqAttr(C1Id, C2Id, C3Id)
    if (reslut.code === 200) {
        AttrArr.value = reslut.data
    }

}


// 收集新增的属性的数据
let attrParams = reactive<Attr>({
    attrName: '',
    attrValueList: [],
    categoryId: '', // 三级分类的ID
    categoryLevel: 3 // 代表的是三级分类
})
const addAttr = () => {
    scene.value = 1
}

const cancel = () => {
    scene.value = 0
}

// 添加属性值
const addAttrValue = () => {
    attrParams.attrValueList.push({ valueName: '' })
}

const save = async () => {
    scene.value = 1

    attrParams.categoryId = useCategory.C3Id
    const reslut = reqAddOrUpdateAttr(attrParams)
    console.log(reslut);

}

</script>

<style scoped></style>