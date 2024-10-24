<template>
    <el-card class="card-box">
        <!-- 卡片顶部添加品牌按钮 -->
        <el-button type="primary">+添加品牌</el-button>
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
                    <el-button type="primary" icon="Edit">修改</el-button>
                    <el-button type="primary" icon="DeleteFilled">删除</el-button>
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

<style scoped>

</style>