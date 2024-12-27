<template>
    <el-card>
        <el-table border :data="SKuTableData" style="margin: 10px 0;">
            <el-table-column label="序号" align="center" type="index" width="80px"></el-table-column>
            <el-table-column label="名称" align="center" prop="skuName" width="110px"
                show-overflow-tooltip></el-table-column>
            <el-table-column label="描述" show-overflow-tooltip prop="skuDesc"></el-table-column>
            <el-table-column label="图片">
                <template #="{ row, index }">
                    <el-image style="height: 140px; width: 100%;" :src="row.skuDefaultImg"></el-image>
                </template>
            </el-table-column>
            <el-table-column label="重量" prop="weight"></el-table-column>
            <el-table-column label="价格" prop="price"></el-table-column>
            <el-table-column label="操作" fixed="right" width="250px">
                <template #="{ row, index }">
                    <el-button :type="row.isSale == 1 ? 'danger' : 'success'" autofocus="" size="small"
                        :title="row.isSale == 1 ? '商品下架' : ' 商品上架'" :icon="row.isSale == 1 ? 'Bottom' : 'Top'"
                        @click="updateSlae(row)"></el-button>
                    <el-button type="primary" size="small" icon="Edit" @click=""></el-button>
                    <el-button type="info" size="small" icon="InfoFilled" @click="findSku(row)"></el-button>
                    <el-popconfirm :title="`你确定删除${row.skuName}?`" width="200px" @confirm="getDleSku(row)">
                        <template #reference>
                            <el-button color="red" type="primary" size="small" icon="Delete" title="删除SPU"></el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>

        <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[3, 6, 9]"
            :background="true" layout=" prev, pager, next, jumper,->,total, sizes" :total="total"
            @current-change="getSkuList" @size-change="getSkuList" />

        <!-- 抽屉 -->
        <el-drawer v-model="drawer">
            <template #header>
                <h4>查看商品的详情</h4>
            </template>
            <template #default>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">名称</el-col>
                    <el-col :span="18">{{ skuInfo.skuName }}</el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">描述</el-col>
                    <el-col :span="18">{{ skuInfo.skuDesc }}</el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">价格</el-col>
                    <el-col :span="18">{{ skuInfo.price }}</el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">品牌属性</el-col>
                    <el-col :span="18">
                        <el-tag style="margin: 3px;" v-for="item in skuInfo.skuAttrValueList" :key="item.id">{{
                            item.attrName }}</el-tag>
                    </el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">销售属性</el-col>
                    <el-col :span="18">
                        <el-tag style="margin: 3px;" v-for="item in skuInfo.skuSaleAttrValueList" :key="item.id">
                            {{ item.saleAttrName }}
                        </el-tag>
                    </el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">商品图片</el-col>
                    <el-col :span="18">
                        <el-carousel :interval="4000" type="card" height="200px">
                            <el-carousel-item v-for="item in skuInfo.skuImageList" :key="item.id">
                                <img :src="item.imgUrl" alt="" style="width:100%;height: 100%;" />
                            </el-carousel-item>
                        </el-carousel>
                    </el-col>
                </el-row>
            </template>

        </el-drawer>
    </el-card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { reqSKuList, reqIsSale, reqCanleSale, reqSKuInfo, reqDleSku } from '@/api/product/sku/index'
import { ElMessage } from 'element-plus'

let SKuTableData = ref([]) // sku数据
let pageNo = ref<number>(1)
let pageSize = ref<number>(9)
let total = ref<number>(20)
let drawer = ref<boolean>(false) // 抽屉的显示与隐藏
let skuInfo = ref<any>({})


// 获取已有的sku数据
const getSkuList = async (pager: number = 1) => {
    pageNo.value = pager
    const result = await reqSKuList(pageNo.value, pageSize.value)
    SKuTableData.value = result.data.records
    total.value = result.data.total
}

// 修改商品上架否
const updateSlae = async (row: any) => {
    if (row.isSale == 1) {
        await reqCanleSale(row.id)
        console.log('商品下架了' + row.isSale);
        ElMessage({
            type: 'success',
            message: "下架成功"
        })
        getSkuList(pageNo.value)
    } else {
        await reqIsSale(row.id)
        ElMessage({
            type: 'success',
            message: '上架成功'
        })
        getSkuList(pageNo.value)
        console.log('商品上架了' + row.isSale);
    }

}

// 抽屉sku商品内容
const findSku = async (row: any) => {
    drawer.value = true
    const result = await reqSKuInfo(row.id)
    console.log(result.data);
    skuInfo.value = result.data
}

// 删除某个sku商品
const getDleSku = async (row: any) => {
    const result = await reqDleSku(row.id)
    if (result.code == 200) {
        ElMessage({
            type: 'success',
            message: "删除成功"
        })
    } else {
        ElMessage({
            type: 'error',
            message: '服务器爆炸了'
        })
    }

}

onMounted(() => {
    getSkuList()
})

</script>

<style scoped></style>