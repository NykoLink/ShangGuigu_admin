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
                    <el-table-column label="操作">
                        <template #="{ row, $index }">
                            <!-- 修改已有属性的按钮 -->
                            <el-button @click="UpdateAttr(row)" type="primary" size="small" icon="Edit"></el-button>
                            <el-popconfirm :title="`你确定删除${row.attrName}?`" width="200px" @confirm="DeleteAttr(row.id)">
                                <template #reference>
                                    <el-button type="primary" size="small" icon="Delete"></el-button>
                                </template>
                            </el-popconfirm>
                        </template>
                    </el-table-column>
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
                <el-button type="primary" size="default">取消</el-button>
                <el-table border style="margin: 10px 0;" :data="attrParams.attrValueList">
                    <el-table-column label="序号" type="index" width="100px"></el-table-column>
                    <el-table-column label="属性值名称">
                        <template #="{ row, $index }">
                            <el-input :ref="(vc: any) => inputArr[$index] = vc" @blur="toLook(row, $index)"
                                v-if="row.flag" placeholder="请输入属性值名称" v-model="row.valueName">
                            </el-input>
                            <div v-else @click="toEdit(row, $index)">
                                {{ row.valueName }}
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column label="属性值操作">
                        <template #="{ row, $index }">
                            <!-- 修改已有属性的按钮 -->
                            <el-button type="primary" size="small" @click="deleteAttrValue(row, $index)" icon="Delete">
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-button type="primary" size="default" @click="save"
                    :disabled="attrParams.attrValueList.length > 0 ? false : true">保存</el-button>
                <el-button type="primary" size="default" @click="cancel">取消</el-button>
            </div>
        </el-card>

    </div>
</template>

<script setup lang="ts" name="User">
import { reqAddOrUpdateAttr } from '@/api/product/attr'
import useCategoryStore from '@/store/modules/category'
import { onMounted, reactive, ref, watch, nextTick, onBeforeUnmount } from 'vue';
import { reqAttr, reqRemoveAttr } from '../../../api/product/attr';
import type { Attr, AttrResponseData, AttrValue } from '../../../api/product/attr/type';
import { ElMessage } from 'element-plus';
// import {}
const useCategory = useCategoryStore()
let AttrArr = ref<Attr[]>([])
// 定义card组件内容切换变量
let scene = ref<number>(0)
let inputArr = ref<any>([])
let toLook = (row: AttrValue, $index: number) => {
    if (row.valueName.trim() == '') {
        attrParams.attrValueList.splice($index, 1)
        ElMessage({
            type: 'error',
            message: '属性值不能为空'
        })
        return;
    }
    let repeat = attrParams.attrValueList.find((itme) => {
        if (itme != row) {
            return itme.valueName == row.valueName
        }
    })
    if (repeat) {
        attrParams.attrValueList.splice($index, 1)
        ElMessage({
            type: 'error',
            message: '属性值不能重复'
        })
        return;
    }

    row.flag = false
}
let toEdit = (row: AttrValue, $index: number) => {

    row.flag = true
    // nextTick 是响应式数据发生变化，获取更新的dom
    nextTick(() => {
        inputArr.value[$index].focus()
    })
}

// 删除编辑状态的属性值
const deleteAttrValue = (row: AttrValue, $index: number) => {
    attrParams.attrValueList.splice($index, 1)
}

// 修改属性值内容
const UpdateAttr = (row: AttrValue) => {
    scene.value = 1
    Object.assign(attrParams, JSON.parse(JSON.stringify(row)))
}
const DeleteAttr = async (attrId: number) => {
    let reslut = await reqRemoveAttr(attrId)
    if (reslut.code == 1) {
        ElMessage({
            type: 'success',
            message: '删除成功'
        })
        getArrt()
    } else {
        ElMessage({
            type: 'error',
            message: '删除失败'
        })
    }


}


watch(() => useCategory.C3Id, () => {
    AttrArr.value = []
    if (!useCategory.C3Id) return
    getArrt()
})
// 获取已有的属性与属性值方法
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
    Object.assign(attrParams, {
        attrName: '',
        attrValueList: [],
        categoryId: '', // 三级分类的ID
        categoryLevel: 3 // 代表的是三级分类
    })
}

const cancel = () => {
    scene.value = 0
}

// 添加属性值
const addAttrValue = () => {
    attrParams.attrValueList.push({ valueName: '', flag: true })
    nextTick(() => {
        inputArr.value[attrParams.attrValueList.length - 1].focus()
    })
}
// 保存按钮的回调
const save = async () => {
    attrParams.categoryId = useCategory.C3Id
    const reslut = await reqAddOrUpdateAttr(attrParams)
    if (reslut.code == 200) {
        // 切换场景
        scene.value = 0
        // 提示消息
        ElMessage({
            type: 'success',
            message: attrParams.id ? '修改成功' : '添加成功'
        })
        getArrt()
    } else {
        ElMessage({
            type: 'error',
            message: attrParams.id ? '修改失败' : '添加失败'
        })
    }

}
onMounted(() => {
})
onBeforeUnmount(() => {
    useCategory.$reset()
})
</script>

<style scoped></style>