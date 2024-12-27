<template>
    <div>
        <category :scene="scene"></category>
        <el-card style="margin: 10px 0;">
            <div v-show="scene == 0">
                <el-button @click="addSPu" type="primary" icon="Plus" :disabled="categoryStore.C3Id ? false : true">
                    添加SPU</el-button>
                <el-table border :data="records">
                    <el-table-column type="index" label="序号" width="80px"></el-table-column>
                    <el-table-column label="SPU名称" prop="spuName"></el-table-column>
                    <el-table-column label="SPU描述" prop="description" show-overflow-tooltip></el-table-column>
                    <el-table-column label="SPU操作">
                        <!-- row:即为已有的SPU对象 -->
                        <template #="{ row, $index }">
                            <el-button type="primary" size="small" icon="Plus" title="添加SKU"
                                @click="addSku(row)"></el-button>
                            <el-button type="primary" size="small" icon="Edit" title="修改SPU"
                                @click="updateSpu(row)"></el-button>
                            <el-button type="primary" size="small" icon="View" title="查看SKU列表"
                                @click="findsku(row)"></el-button>
                            <el-popconfirm :title="`你确定删除${row.spuName}?`" width="200px" @confirm="DelSpu(row)">
                                <template #reference>
                                    <el-button type="primary" size="small" icon="Delete" title="删除SPU"></el-button>
                                </template>
                            </el-popconfirm>

                        </template>
                    </el-table-column>

                </el-table>
                <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[3, 6, 9]"
                    :background="true" layout=" prev, pager, next, jumper,->,total, sizes" :total="total"
                    @current-change="getHasSpu" @size-change="changeSize" />
            </div>
            <!-- 添加spu|修改spu组件 -->
            <spuForm ref="spuData" v-show="scene == 1" @changeScene="changeScene"></spuForm>
            <!-- 显示sku表单 -->
            <skuForm ref="SkuData" @changeScene="changeScene" v-show="scene == 2"></skuForm>

            <el-dialog v-model="dialogVisible" title="Tips" width="800">
                <el-table border :data="ShowSkuData">
                    <el-table-column prop="skuName" label="sku名字"></el-table-column>
                    <el-table-column prop="price" label="sku价格"></el-table-column>
                    <el-table-column prop="weight" label="sku重量"></el-table-column>
                    <el-table-column label="sku图片">
                        <template #="{ row, index }">
                            <el-image :src="row.skuDefaultImg"></el-image>
                        </template>
                    </el-table-column>
                </el-table>
            </el-dialog>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { ref, watch, onBeforeUnmount, onMounted } from 'vue'
import { reqHaseSpu, reqSkuList, reqRemoveSpu } from '@/api/product/spu';
import type { Records, SpuData, } from '@/api/product/spu/type';
import useCategoryStore from '@/store/modules/category';
import spuForm from './spuForm.vue';
import skuForm from './skuForm.vue';
import { ElMessage } from 'element-plus';

let categoryStore = useCategoryStore()
let pageNo = ref<number>(1)
let pageSize = ref<number>(3)
let scene = ref<number>(0)
let records = ref<Records>([])
let total = ref<number>(0)
let spuData = ref<any>()
let dialogVisible = ref<boolean>(false) // 显示sku
let ShowSkuData = ref<any>([])

watch(() => categoryStore.C3Id, () => {
    if (!categoryStore.C3Id) return;
    getHasSpu()

},
)

onMounted(() => {
})

const getHasSpu = async (pager = 1) => {
    pageNo.value = pager;
    let reslut = await reqHaseSpu(pageNo.value, pageSize.value, categoryStore.C3Id)
    if (reslut.code == 200) {
        records.value = reslut.data.records
        total.value = reslut.data.total
    }
}

// 分页器发生变化时
const changeSize = () => {
    getHasSpu()
}

onBeforeUnmount(() => {
    categoryStore.$reset()
})

//添加新的spu按钮回调
const addSPu = () => {
    scene.value = 1
    spuData.value.initAddSpu(categoryStore.C3Id)
}
// 修改已有的数据按钮
const updateSpu = (row: SpuData) => {
    scene.value = 1
    spuData.value.inithasSpuData(row)
}

// 添加SKU
const SkuData = ref()
const addSku = (row: any) => {
    scene.value = 2
    SkuData.value.initSkuData(categoryStore.C1Id, categoryStore.C2Id, row)
}

//子组件通知spuFOrm绑定的自定义事件
const changeScene = (obj: any) => {
    //子组件Spuform点击取消变为场景0:展示已有的SPU
    scene.value = obj.flag;
    if (obj.params == 'update') {
        //更新留在当前页
        getHasSpu(pageNo.value);
    } else {
        //添加留在第一页
        getHasSpu();
    }
}

// 查看sku下售卖的商品
const findsku = async (row: any) => {
    const reslut = await reqSkuList(row.id)
    if (reslut.code == 200) {
        dialogVisible.value = true
        ShowSkuData.value = reslut.data
        console.log(ShowSkuData.value);

    }
}

// 删除Spu
const DelSpu = async (row: any) => {
    const result = await reqRemoveSpu(row.id)
    if (result.code == 200) {
        ElMessage({
            type: 'success',
            message: '删除成功'
        })
        getHasSpu(pageNo.value)
    } else {
        ElMessage({
            type: 'error',
            message: '删除失败,服务器已崩溃'
        })
    }

}

</script>

<style scoped></style>