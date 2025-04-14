<template>
    <el-card class="card-box">
        <!-- 卡片顶部添加品牌按钮 -->
        <el-button type="primary" @click="addTrademark" v-has="`btn.Trademark.add`">+添加品牌</el-button>
        <!-- 表格组件，用于展示已有的平台数据 -->
        <el-table style="margin: 10px 0;" border :data="trademarkArr">
            <el-table-column align="center" width="80px" type="index" label="序号">
            </el-table-column>
            <!-- el-table-column 默认展示数据用的是div -->
            <el-table-column label="品牌管理">
                <template #="{ row }">
                    <h1>{{ row.tmName }}</h1>
                </template>
            </el-table-column>
            <el-table-column label="品牌LOGO">
                <template #="{ row }">
                    <img :src="row.logoUrl" alt="图片消失" style="width: 100px; height: 100px">
                </template>
            </el-table-column>
            <el-table-column label="品牌操作">
                <template #="{ row }">
                    <el-button type="primary" icon="Edit" @click="updateTrmark(row)">修改</el-button>
                    <el-popconfirm @confirm="removeTrademak(row.id)" width="250px" icon="Delete"
                        :title="`您确定要删除${row.tmName}吗?`">
                        <template #reference>
                            <el-button icon="Delete"></el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页器组件 
            v-model:current-page:设置分页器当前页码
            v-model:page-size：设置每一个展示数据条数
            :page-sizes:设置下拉菜单数据
            :disabled是否禁用分页
            layout:组件布局，子组件名用逗号分隔
        -->
        <el-pagination @current-change="getHasTrademar" @size-change="sizeChange" :pager-count="9"
            v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[3, 5, 7, 9]" :background="true"
            layout="prev, pager, next, jumper,->,sizes,total" :total="total" />

        <!-- 对话框 -->
        <!-- v-model：属性控制对话框的显示与隐藏 -->
        <el-dialog v-model="dialogFormVisible" :title="trademarckParams.id ? '修改品牌' : '添加品牌'" width="800px">
            <el-form style="width: 80%;" :model="trademarckParams" ref="formRef" :rules="rules">
                <el-form-item label-width="110px" prop="tmName" label="品牌名称：">
                    <el-input placeholder="请输入品牌名称" v-model="trademarckParams.tmName" />

                </el-form-item>
                <el-form-item label-width="110px" prop="logoUrl" label="上传LOGO：">
                    <!-- upload组件     
                    -->
                    <el-upload class="avatar-uploader" action="/api/admin/product/fileUpload" :show-file-list="true"
                        :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload">
                        <img v-if="trademarckParams.logoUrl" :src="trademarckParams.logoUrl" class="avatar" />
                        <el-icon v-else class="avatar-uploader-icon">
                            <Plus />
                        </el-icon>
                    </el-upload>
                </el-form-item>
            </el-form>

            <!-- 具名插槽 -->
            <template #footer>
                <el-button type="primary" @click="cancel">取消</el-button>
                <el-button type="primary" @click="confirm">确定</el-button>
            </template>
        </el-dialog>
    </el-card>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { reqHasTrademark, reqAddOeUpdateTrademark, reqDeleteTrademack } from '@/api/product/trademark';
import type { Records, ResponseData, TradeMarkResposeData } from '@/api/product/trademark/type';
import type { UploadProps } from 'element-plus'
import { ElMessage } from 'element-plus'
import { TradeMark } from '@/api/product/trademark/type';

// 当前页码
let pageNo = ref<number>(1);
// 当前展示多少条数据
let pageSize = ref<number>(3)
// 存储已有品牌的总数
let total = ref<number>(0)
// 存储已有品牌的数据
let trademarkArr = ref<Records>([])
//获取已有品牌的接口封装未一个函数：在任何去情况下获取数据，调用此函数即可
let trademarckParams: any = reactive({
    tmName: '',
    logoUrl: ''
})
let formRef = ref()
const getHasTrademar = async (pager = 1) => {
    pageNo.value = pager
    let result: TradeMarkResposeData = await reqHasTrademark(pageNo.value, pageSize.value)
    if (result.code == 200) {
        total.value = result.data.total
        trademarkArr.value = result.data.records
    }
}
// 对话框显示与隐藏
let dialogFormVisible = ref(false)
const addTrademark = () => {
    dialogFormVisible.value = !dialogFormVisible.value
    trademarckParams.id = 0
    trademarckParams.tmName = ''
    trademarckParams.logoUrl = ''

    formRef.value?.clearValidate('tmName')
    formRef.value?.clearValidate('logoUrl')

}
//修改已有品牌的
let updateTrmark = (row: TradeMark) => {
    dialogFormVisible.value = !dialogFormVisible.value
    // 展示已有品牌的数据
    // trademarckParams.tmName = row.tmName
    // trademarckParams.logoUrl = row.logoUrl
    // trademarckParams.id = row.id
    formRef.value?.clearValidate('tmName')
    formRef.value?.clearValidate('logoUrl')

    Object.assign(trademarckParams, row)
}
let delTrmark = () => {
    dialogFormVisible.value = !dialogFormVisible.value
}

// 对话框按钮
const cancel = () => {
    dialogFormVisible.value = false
}
const confirm = async () => {
    await formRef.value.validate()

    let result: any = await reqAddOeUpdateTrademark(trademarckParams)
    // 添加品牌成功
    if (result.code = 200) {
        dialogFormVisible.value = false
        ElMessage({
            type: 'success',
            message: trademarckParams.id ? '修改成功' : '添加成功'
        })
        getHasTrademar(trademarckParams.id ? pageNo.value : 1)
    } else {
        ElMessage({
            // 添加失败
            type: 'error',
            message: trademarckParams.id ? '修改失败' : '添加失败'
        })
        dialogFormVisible.value = false
    }
}

// 图片上传成功前的逻辑判断
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
    if (rawFile.type == 'image/jpeg' || rawFile.type == 'image/png' || rawFile.type == 'image/gif') {
        if (rawFile.size / 1024 / 1024 < 4) {
            return true
        } else {
            ElMessage({
                type: 'error',
                message: '文件不能超过4m'
            })
            return false
        }
    } else {
        ElMessage({
            type: 'error',
            message: '上传文件必须是jpeg，png，gif'
        })
        return false
    }
}

// 图片上传成功
const handleAvatarSuccess: UploadProps['onSuccess'] = (response, uploadF) => {
    // response：是当前这次上传这次上传图片post请求
    // 收集上传图片的地址，添加一个新的品牌的时候带给服务器
    trademarckParams.logoUrl = response.data
    formRef.value.clearValidate('logoUrl')
}



onMounted(() => {
    getHasTrademar()
})

// 当下拉菜单发生变化时触发
const sizeChange = () => {
    getHasTrademar()
}

// 自定义表达那校验规则方法
const validatortmName = (rules: any, value: any, callBack: any) => {
    if (value.trim().length >= 2) {
        callBack()
    } else {
        callBack(new Error('品牌名不能少于2个字符'))
    }
}
const validatorlogoImg = (rules: any, value: any, callBack: any) => {
    // 如果图片上传
    if (value) {
        callBack()
    } else {
        callBack(new Error('LOGO图片务必上传'))
    }
}

// 表单校验规则对象
const rules = {
    // requrie:这个字段务必校验，表单项前面出来五角星
    // trigger:代表触发校验规则的时机
    tmName: [{ requrie: true, trigger: blur, validator: validatortmName }],
    logoUrl: [{ require: true, validator: validatorlogoImg, trigger: blur }]
}

const removeTrademak = async (id: number) => {
    const relust = await reqDeleteTrademack(id)
    if (relust.code == 200) {
        ElMessage({
            type: 'success',
            message: '删除成功'
        })
        getHasTrademar(trademarckParams.length > 1 ? pageNo.value : pageNo.value - 1)
    } else {
        ElMessage({
            type: 'error',
            message: '删除失败'
        })
    }

}


</script>

<style>
.avatar-uploader .el-upload {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    text-align: center;
}
</style>

<style>
.avatar-uploader .avatar {
    width: 178px;
    height: 178px;
    display: block;
}
</style>