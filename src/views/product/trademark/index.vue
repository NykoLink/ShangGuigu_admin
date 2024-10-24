<template>
    <el-card class="card-box">
        <!-- 卡片顶部添加品牌按钮 -->
        <el-button type="primary" @click="addTrademark">+添加品牌</el-button>
        <!-- 表格组件，用于展示已有的平台数据 -->
        <el-table  style="margin: 10px 0;" border :data="trademarkArr">
            <el-table-column align="center" width="80px" type="index" label="序号" >
            </el-table-column>
            <!-- el-table-column 默认展示数据用的是div -->
            <el-table-column  label="品牌管理" >
                <template #="{row}">
                        <h1>{{ row.tmName }}</h1>
                </template>
            </el-table-column>
            <el-table-column  label="品牌LOGO" >
                <template #="{row}">
                        <img :src="row.logoUrl" alt="图片消失" style="width: 100px; height: 100px">
                </template>
            </el-table-column>
            <el-table-column  label="品牌操作" >
                <template #="{row}">
                    <el-button type="primary" icon="Edit" @click="updateTrmark">修改</el-button>
                    <el-button type="primary" icon="DeleteFilled" @click="delTrmark">删除</el-button>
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
        <el-pagination
            @current-change="getHasTrademar"
            @size-change="sizeChange"
            :pager-count="9"
            v-model:current-page="pageNo"
            v-model:page-size="pageSize"
            :page-sizes="[3, 5, 7, 9]"
            :background="true"
            layout="prev, pager, next, jumper,->,sizes,total"
            :total="total"
        />

        <!-- 对话框 -->
         <!-- v-model：属性控制对话框的显示与隐藏 -->
        <el-dialog v-model="dialogFormVisible" title="添加品牌" width="800px">
            <el-form style="width: 80%;">
                <el-form-item label-width="110px" label="品牌名称：">
                    <el-input placeholder="请输入品牌名称"> 

                    </el-input>
                </el-form-item>
                <el-form-item label-width="110px" label="上传LOGO：" >
                    <el-upload
                        class="avatar-uploader"
                        action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
                        :show-file-list="false"
                        :on-success="handleAvatarSuccess"
                        :before-upload="beforeAvatarUpload"
                    >
                        <img v-if="imageUrl" :src="imageUrl" class="avatar" />
                        <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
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
import {onMounted, ref } from 'vue'; 
import { reqHasTrademark } from '@/api/product/trademark';
import {ResponseData,TradeMarkResposeData} from '@api/user/type'
    // 当前页码
    let pageNo = ref<number>(1);
    // 当前展示多少条数据
    let pageSize =ref<number>(3)
    // 存储已有品牌的总数
    let total = ref<number>(0)
    // 存储已有品牌的数据
    let trademarkArr = ref<ResponseData>([])
    //获取已有品牌的接口封装未一个函数：在任何去情况下获取数据，调用此函数即可

    // 对话框显示与隐藏
    let dialogFormVisible =ref(false)
    const addTrademark = ()=>{
        dialogFormVisible.value=!dialogFormVisible.value
    }
    //修改已有品牌的
    let updateTrmark= ()=>{
        dialogFormVisible.value=!dialogFormVisible.value
    }
    let delTrmark= ()=>{
        dialogFormVisible.value=!dialogFormVisible.value
    }

    // 对话框按钮
    const cancel = ()=>{
        dialogFormVisible.value=false
    }
    const confirm=()=>{
        dialogFormVisible.value=false
    }





    const getHasTrademar = async(pager = 1)=>{
        pageNo.value=pager
        let result:TradeMarkResposeData = await reqHasTrademark(pageNo.value,pageSize.value)
        if(result.code == 200){
            total.value=result.data.total
            trademarkArr.value=result.data.records
        }
    }

    onMounted(()=>{
        getHasTrademar()
    })

    // 当下拉菜单发生变化时触发
    const sizeChange =()=>{
        getHasTrademar()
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