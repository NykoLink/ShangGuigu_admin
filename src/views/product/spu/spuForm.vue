<template>
    <el-form label-width="100px">
        <el-form-item label="SPU名称">
            <el-input placeholder="请你输入SPU名称" v-model="Spuparams.spuName"></el-input>
        </el-form-item>
        <el-form-item label="SPU品牌">
            <el-select v-model="Spuparams.tmId" style="width: 120px;">
                <el-option v-for="item in AllTradeMarkData" :key="item.id" :value="item.id"
                    :label="item.tmName"></el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="SPU描述">
            <el-input type="textarea" v-model="Spuparams.description" placeholder="请输入SPU描述"></el-input>
        </el-form-item>
        <el-form-item label="SPU图标">
            <el-upload v-model:file-list="imageList" :before-upload="handlerUpload"
                action="/api/admin/product/fileUpload" list-type="picture-card" :on-preview="handlePictureCardPreview"
                :on-remove="handleRemove">
                <el-icon>
                    <Plus />
                </el-icon>
            </el-upload>
            <el-dialog v-model="dialogVisible">
                <img w-full :src="dialogImageUrl" alt="Preview Image" style="width:100%;height: 100%;" />
            </el-dialog>
        </el-form-item>
        <el-form-item label="SPU销售属性">
            <el-select v-model="saleAttrIdAndValueName" style="width: 200px;"
                :placeholder="unSelectSaleAttr.length ? `还未选择${unSelectSaleAttr.length}个` : '无'">
                <el-option v-for="item in unSelectSaleAttr" :key="item.id" :label="item.name"
                    :value="`${item.id}:${item.name}`"></el-option>
            </el-select>
            <el-button @click="addSaleAttr" :disabled="saleAttrIdAndValueName ? false : true" style="margin-left: 10px;"
                type="primary" icon="Plus">添加属性</el-button>

            <el-table border style="margin-top: 10px;" :data="salaAttr">
                <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
                <el-table-column label="销售属性名字" prop="saleAttrName" width="130px"></el-table-column>
                <el-table-column label="销售属性值">
                    <!-- row:即为当前spu已有的销售属性对象 -->
                    <template #="{ row, $index }">
                        <el-tag style="margin: 0 3px;" @close="row.spuSaleAttrValueList.splice($index, 1)"
                            :disable-transitions="false" v-for="item in row.spuSaleAttrValueList" :key="item.id"
                            closable>
                            {{ item.saleAttrValueName }}
                        </el-tag>
                        <el-input @blur="toLook(row)" v-model="row.saleAttrValue" v-if="row.flag == true"
                            placeholder="请你输入属性值" size="small" style="width:100px"></el-input>
                        <el-button @click="toEdit(row)" v-else type="primary" size="small" icon="Plus"></el-button>
                    </template>
                </el-table-column>
                <el-table-column label="操作">
                    <template #="{ row, $index }">
                        <el-button @click="salaAttr.splice($index, 1)" type="primary" size="small"
                            icon="Delete">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-form-item>
        <el-form-item>
            <el-button type="primary" @click="save" :disabled="salaAttr.length > 0 ? false : true">保存</el-button>
            <el-button type="primary" @click="cancel">取消</el-button>
        </el-form-item>

    </el-form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { SaleAttrValue, SpuData } from '@/api/product/spu/type';
import type { AllTradeMark, HasSaleAttr, HasSaleAttrResponseData, SaleAttr, SaleAttrResponseData, SpuHasImg, SpuImg, SpuSaleAttrValueList } from '@/api/product/spu/type';
import { reqAllSaleAttr, reqSpuImageList, reqSpuHasSaleAttr, reqAllTradeMark, reqAddOrUpdateSpu } from '@/api/product/spu';
import type { UploadProps, UploadUserFile } from 'element-plus'
import { ElMessage } from 'element-plus'
const dialogImageUrl = ref('')
const dialogVisible = ref(false)

// 存储已有的spu这些数据
let AllTradeMarkData = ref<any[]>([])
let imageList = ref<SpuImg[]>([])
let salaAttr = ref<SaleAttrValue[]>([])
let AllSaleAttr = ref<HasSaleAttr[]>([])
let saleAttrIdAndValueName = ref<string>('')


let $emit = defineEmits(['changeScene'])
const cancel = () => {
    $emit('changeScene', { flag: 0, params: 'update' })
}

// 存储已有的SPU对象
let Spuparams = ref<SpuData>({
    category3Id: "",//收集三级分类的ID
    spuName: "",//SPU的名字
    description: "",//SPU的描述
    tmId: '',//品牌的ID
    spuImageList: [],
    spuSaleAttrList: [],
})
const inithasSpuData = async (spu: SpuData) => {
    // 存储已有的对象
    Spuparams.value = spu
    // 获取全部品牌数据
    const reslut1: AllTradeMark = await reqAllTradeMark();
    // 获取某品牌下的图片
    const reslut2: SpuHasImg = await reqSpuImageList(spu.id as number)
    // 获取已有的Spu销售属性对象数据
    const reset3: SaleAttrResponseData = await reqSpuHasSaleAttr(spu.id as number)
    // 获取整个项目全部SPU的销售属性
    let reslut4: HasSaleAttrResponseData = await reqAllSaleAttr()

    //存储全部品牌的数据
    AllTradeMarkData.value = reslut1.data
    imageList.value = reslut2.data.map((item) => {
        return {
            name: item.imgName,
            url: item.imgUrl
        }
    })
    // 存储所有的SPU的销售属性  
    salaAttr.value = reset3.data
    // 存储全部销售框
    AllSaleAttr.value = reslut4.data
}
// 获取未选择的销售属性对象
const unSelectSaleAttr = computed(() => {
    let unSelectArr = AllSaleAttr.value.filter((item) => {
        return salaAttr.value.every((item1) => {
            return item.name != item1.saleAttrName
        })
    })
    return unSelectArr
})
// 获取新增的属性对象
const addSaleAttr = () => {
    const [baseSaleAttrId, saleAttrName] = saleAttrIdAndValueName.value.split(':')
    let newSaleAttr: SaleAttr = {
        baseSaleAttrId,
        saleAttrName,
        spuSaleAttrValueList: []
    }
    // 追加到数组当中
    salaAttr.value.push(newSaleAttr)
    // 清空手机的数组
    saleAttrIdAndValueName.value = ''
}

// 属性值的添加
const toEdit = (row: SaleAttr) => {
    // 点击按钮的时候，input组件出来
    row.saleAttrValue = ''
    row.flag = true
}
// 失去焦点属性时
const toLook = (row: SaleAttr) => {
    // 手机整理的属性的ID与属性的名字
    let { baseSaleAttrId, saleAttrValue } = row
    // 整理服务器需要的属性值形式
    let newSaleAttrValue: SaleAttrValue = {
        baseSaleAttrId,
        saleAttrValueName: (saleAttrValue as string)
    }
    //非法情况判断
    if (saleAttrValue?.trim() == '') {
        ElMessage({
            type: 'error',
            message: '属性值不能为空的'
        })
        return;
    }
    const repeat = row.spuSaleAttrValueList.find(item => {
        return item.saleAttrValueName == saleAttrValue
    })
    if (repeat) {
        ElMessage({
            type: 'error',
            message: '不能有相同的属性值'
        })
        return;
    };
    row.spuSaleAttrValueList.push(newSaleAttrValue)
    row.flag = false
}
const save = async () => {
    // 整理参数
    // 发送请求：添加SPU|更新全已有的SPU
    Spuparams.value.spuImageList = imageList.value.map((item: any) => {
        return {
            imgName: item.name,
            imgUrl: (item.response && item.response.data) || item.url
        }
    })
    Spuparams.value.spuSaleAttrList = salaAttr.value
    const reslut = await reqAddOrUpdateSpu(Spuparams.value)
    if (reslut.code == 200) {
        ElMessage({
            type: 'success',
            message: Spuparams.value.id ? '修改成功' : '新增成功'
        })
        $emit('changeScene', {
            flag: 0,
            params: Spuparams.value.id ? 'update' : 'add'
        })
    } else {
        ElMessage({
            type: "error",
            message: Spuparams.value.id ? '修改失败' : '添加失败'
        })
    }

}

const initAddSpu = async (c3Id: number | string) => {

    Object.assign(Spuparams.value, {
        category3Id: "",//收集三级分类的ID
        spuName: "",//SPU的名字
        description: "",//SPU的描述
        tmId: '',//品牌的ID
        spuImageList: [],
        spuSaleAttrList: []
    })
    imageList.value = []
    salaAttr.value = []
    Spuparams.value.category3Id = c3Id
    // 获取全部品牌数据
    const reslut1: AllTradeMark = await reqAllTradeMark();
    // 获取整个项目全部SPU的销售属性
    let reslut4: HasSaleAttrResponseData = await reqAllSaleAttr()
    //存储全部品牌的数据
    AllTradeMarkData.value = reslut1.data
    // 存储全部销售框
    AllSaleAttr.value = reslut4.data


}



defineExpose({ inithasSpuData, initAddSpu })


const handleRemove: UploadProps['onRemove'] = (uploadFile, uploadFiles) => {
    console.log(uploadFile, uploadFiles)
}

const handlePictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
    dialogImageUrl.value = uploadFile.url!
    dialogVisible.value = true
}

//照片钱上传成功之前的钩子约束文件的大小与类型
const handlerUpload = (file: any) => {
    if (file.type == 'image/png' || file.type == 'image/jpeg' || file.type == 'image/gif') {
        if (file.size / 1024 / 1024 < 3) {
            return true;
        } else {
            ElMessage({
                type: 'error',
                message: '上传文件务必小于3M'
            })
            return false;
        }
    } else {
        ElMessage({
            type: 'error',
            message: '上传文件务必PNG|JPG|GIF'
        })
        return false;
    }
}
</script>

<style lang="scss" scoped></style>