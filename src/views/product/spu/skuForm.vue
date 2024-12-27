<template>
    <div>
        <el-form label-width="100px">
            <el-form-item label="SKU名称">
                <el-input placeholder="SKU名称" v-model="skuParams.skuName"></el-input>
            </el-form-item>
            <el-form-item label="价格(元)">
                <el-input placeholder="价格(元)" type="number" v-model="skuParams.price"></el-input>
            </el-form-item>
            <el-form-item label="重量(g)">
                <el-input placeholder="重量(g)" type="number" v-model="skuParams.weight"></el-input>
            </el-form-item>
            <el-form-item label="SKU描述">
                <el-input placeholder="SKU描述" type="textarea" v-model="skuParams.skuDesc"></el-input>
            </el-form-item>
            <el-form-item label="平台属性">
                <el-form :inline="true">
                    <el-form-item v-for="item in attrArr" :label="item.attrName" :key="item.id">
                        <el-select v-model="item.attrIdAndValueId" style="width: 110px;">
                            <el-option v-for="(saleAttrVlaue, index) in item.attrValueList" :key="saleAttrVlaue.id"
                                :label="saleAttrVlaue.valueName" :value="`${item.id}:${saleAttrVlaue.id}`"></el-option>
                        </el-select>
                    </el-form-item>
                </el-form>
            </el-form-item>
            <el-form-item label="销售属性">
                <el-form-item v-for="item in saleArr" :key="item.id" :label="item.saleAttrName">

                    <el-select style="width: 100px;" v-model="item.saleIdAndValueId">
                        <el-option v-for="saleAttrValue in item.spuSaleAttrValueList" :key="saleAttrValue.id"
                            :value="`${item.id}:${saleAttrValue.id}`"
                            :label="saleAttrValue.saleAttrValueName"></el-option>
                    </el-select>

                </el-form-item>
            </el-form-item>
            <el-form-item label="图片名称">
                <el-table ref="table" border :data="imgArr">
                    <el-table-column type="selection" width="80px" align="center"></el-table-column>
                    <el-table-column label="图片">
                        <template #="{ row, $index }">
                            <img :src="row.imgUrl" alt="">
                        </template>
                    </el-table-column>
                    <el-table-column label="名称">
                        <template #="{ row, $index }">
                            <span>{{ row.imgName }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作">
                        <template #="{ row, $index }">
                            <el-button type="primary" @click="handler(row)">设置默认</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" size="default" @click="save">保存</el-button>
                <el-button type="primary" size="default" @click="cancel">取消</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<script setup lang="ts">
import { reqAttr } from '@/api/product/attr';
import { reqSpuImageList, reqAllSaleAttr, reqAddSku, reqSpuHasSaleAttr } from '@/api/product/spu';
import { SkuData } from '@/api/product/spu/type';
import { ElMessage } from 'element-plus';
import { reactive, ref } from 'vue';
let $emit = defineEmits(['changeScene'])

// 取消
const cancel = () => {
    $emit('changeScene', { flag: 0, params: '' })
}
//平台属性
let attrArr = ref<any>([]);
//销售属性
let saleArr = ref<any>([]);
//照片的数据
let imgArr = ref<any>([]);
// 手机SKU的参数
let skuParams = reactive<SkuData>({
    //父组件传递过来的数据
    "category3Id": "",//三级分类的ID
    "spuId": "",//已有的SPU的ID
    "tmId": "",//SPU品牌的ID
    //v-model收集
    "skuName": "",//sku名字
    "price": "",//sku价格
    "weight": "",//sku重量
    "skuDesc": "",//sku的描述

    "skuAttrValueList": [//平台属性的收集
    ],
    "skuSaleAttrValueList": [//销售属性
    ],
    "skuDefaultImg": "",//sku图片地址
})

// 当前子组件的方法对外暴露
const initSkuData = async (C1Id: number, C2Id: number, row: any) => {
    skuParams.category3Id = row.category3Id
    skuParams.spuId = row.id
    skuParams.tmId = row.tmId
    // 获取平台属性
    const reslut = await reqAttr(C1Id, C2Id, row.category3Id)
    // 获取销售属性
    const reslut2 = await reqSpuHasSaleAttr(row.id)
    // 获取对应的图片
    const reslut3 = await reqSpuImageList(row.id)

    attrArr.value = reslut.data

    saleArr.value = reslut2.data
    imgArr.value = reslut3.data
}
const table = ref()
// 设置图片方法
const handler = (row: any) => {
    imgArr.value.forEach((itme: any) => {
        table.value.toggleRowSelection(itme, false)
    });
    table.value.toggleRowSelection(row, true)
    skuParams.skuDefaultImg = row.imgUrl
}

// 保存按钮的方法
const save = async () => {
    skuParams.skuAttrValueList = attrArr.value.reduce((prve: any, next: any) => {
        if (next.attrIdAndValueId) {
            let [attrId, valueId] = next.attrIdAndValueId.split(':')
            prve.push({
                attrId,
                valueId
            })
        }
        return prve
    }, [])
    skuParams.skuSaleAttrValueList = saleArr.value.reduce((prev: any, next: any) => {
        if (next.saleIdAndValueId) {
            let [saleAttrId, saleAttrValueId] = next.saleIdAndValueId.split(':');
            prev.push({
                saleAttrId, saleAttrValueId
            })
        }
        return prev;
    }, []);
    console.log(skuParams);


    // 发送添加sku请求
    const reslut = await reqAddSku(skuParams)
    if (reslut.code == 200) {
        ElMessage({
            type: "success",
            message: '上传SKU成功'
        })
        $emit('changeScene', { flag: 0, params: '' })
    } else {
        ElMessage({
            type: 'error',
            message: '添加失败,服务器错误!'
        })
    }

}




// 对外暴露
defineExpose({ initSkuData })
</script>

<style scoped></style>