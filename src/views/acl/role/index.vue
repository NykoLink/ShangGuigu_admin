<template>
    <div>
        <el-card>
            <el-form :inline="true" class="form">
                <el-form-item label="用户名">
                    <el-input v-model="roleName" placeholder="请输入用户名"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" size="default" @click="seach">搜索</el-button>
                    <el-button type="primary" size="default" @click="roleName = ''">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>

        <el-card style="margin: 20px 0;">
            <el-button type="primary" @click="addRole" icon="Plus">添加职位</el-button>
            <el-table style="margin: 10px 0;" border :data="roleDataList">
                <el-table-column label="#" align="center" type="index"></el-table-column>
                <el-table-column label="用户名字" align="center" prop="roleName" show-overflow-tooltip></el-table-column>
                <el-table-column label="创建时间" align="center" prop="createTime" show-overflow-tooltip></el-table-column>
                <el-table-column label="更新时间" align="center" prop="updateTime" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="300px">
                    <template #="{ row, index }">
                        <el-button type="primary" size="small" icon="User" @click="getMuenuList(row)">分配角色</el-button>
                        <el-button type="primary" size="small" icon="Edit" @click="updateRoleName(row)">编辑</el-button>
                        <el-popconfirm :title="`你确定要删除?`" width="260px" @confirm="DelRole(row)">
                            <template #reference>
                                <el-button type="primary" size="small" icon="Delete">删除</el-button>
                            </template>
                        </el-popconfirm>
                    </template>
                </el-table-column>
            </el-table>

            <!--  分页器 -->
            <el-pagination v-model:current-page="page" v-model:page-size="limit" :page-sizes="[5, 7, 10]"
                :background="true" layout="prev, pager, next, jumper,->,sizes,total" :total="total"
                @current-change="getRoleData" @size-change="getRoleData" />
        </el-card>
        <el-dialog v-model="IsDialog" :title="RoleParams.id ? '修改职位' : '新增职位'">
            <el-form :model="RoleParams" :rules="rules" ref="form">
                <el-form-item label="职位名称" prop="roleName">
                    <el-input placeholder="请你输入职位名称" v-model="RoleParams.roleName"></el-input>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="IsDialog = false">取消</el-button>
                <el-button type="primary" @click="save">确定</el-button>
            </template>
        </el-dialog>

        <!-- 抽屉 -->
        <el-drawer v-model="IsDrawer">
            <template #header>
                <h4>分配菜单与按钮的权限</h4>
            </template>
            <template #default>
                <el-tree ref="treeRef" style="max-width: 600px" :data="MuenuData" show-checkbox
                    :default-checked-keys="selectMuent" node-key="id" highlight-current :props="defaultProps" />
            </template>
            <template #footer>
                <el-button @click="IsDrawer = false">取消</el-button>
                <el-button type="primary" @click="MuenuSave">保存</el-button>
            </template>
        </el-drawer>
    </div>
</template>

<script setup lang="ts" name="Avter">
import { reqAddRole, reqAllMenuList, reqAllRoleList, reqDelRole, reqSetPermisstion } from '@/api/acl/role';
import type { RoleData } from '@/api/acl/role/type.ts'
import { ElMessage } from 'element-plus';
import { ref, onMounted, nextTick } from 'vue'
let roleName = ref<string>('')
let page = ref<number>(1)
let limit = ref<number>(5)
let total = ref<number>(0)
let IsDialog = ref<boolean>(false)
let form = ref() // form表单实例
let roleDataList = ref<any>([]) // 表数据
let IsDrawer = ref<boolean>(false) // 控制抽屉

let treeRef = ref() //树形结构的实例
// 定义权限菜单数据
let MuenuData = ref<any>()
// 准备一个数组:用于存储勾选的阶段ID（四级的）
let selectMuent = ref<number[]>([])

let RoleParams = ref<RoleData>({
    roleName: ''
})

const getRoleData = async (pager: number = 1) => {
    page.value = pager
    const result = await reqAllRoleList(page.value, limit.value, roleName.value)
    roleDataList.value = result.data.records
    total.value = result.data.total
}
let rules = {
    roleName: [{ required: true, trigger: 'blur', min: '3', max: '7', message: '大于3个字符小于7字符' }]
}

// 新增职位
const addRole = () => {
    IsDialog.value = true

    Object.assign(RoleParams.value, {
        id: '',
        createTime: '',
        updateTime: '',
        roleName: '',
        remark: ''
    })
    nextTick(() => {
        form.value.clearValidate('roleName');
    })
}
// 修改职位名称
const updateRoleName = (row: RoleData) => {
    Object.assign(RoleParams.value, row)
    IsDialog.value = true
    nextTick(() => {
        form.value.clearValidate('roleName');
    })
}

//保存新增职位
const save = async () => {
    await form.value.validate()
    const result = await reqAddRole(RoleParams.value)
    if (result.code == 200) {
        ElMessage({
            type: "success",
            message: RoleParams.value.id ? "修改成功" : "新增成功"
        })
        IsDialog.value = false
        getRoleData(page.value)
    } else {
        ElMessage({
            type: "error",
            message: RoleParams.value.id ? "修改失败" : "新增失败"
        })
        IsDialog.value = false
    }
}

const getMuenuList = async (row: any) => {
    const result = await reqAllMenuList(row.id)
    Object.assign(RoleParams.value, row)
    MuenuData.value = result.data
    selectMuent.value = filterSelectArr(MuenuData.value, [])
    console.log(selectMuent.value);

    IsDrawer.value = true
}
// 显示已选择的权限
const filterSelectArr = (allData: any, initArr: any) => {
    allData.forEach((item: any) => {
        if (item.select && item.level == 4) {
            initArr.push(item.id);
        }
        if (item.children && item.children.length > 0) {
            filterSelectArr(item.children, initArr);
        }
    })

    return initArr;
}
//树形控件的测试数据
const defaultProps = {
    children: 'children',
    label: 'name',
}

const MuenuSave = async () => {
    let roleId: number = (RoleParams.value.id as number)
    // 选中节点的ID
    let arr = treeRef.value.getCheckedKeys()
    // 半选的ID
    let arr1 = treeRef.value.getHalfCheckedKeys()
    // 连接两个数组
    let permissionId = arr.concat(arr1)
    const result = await reqSetPermisstion(roleId, permissionId)
    if (result.code == 200) {
        IsDrawer.value = false
        ElMessage({
            type: 'success',
            message: "权限分配成功"
        })
        getRoleData(page.value)
    } else {
        ElMessage({
            type: 'error',
            message: "权限分配失败,服务器爆炸"
        })
        // getRoleData(page.value)
        IsDrawer.value = false
    }
}

// 删除
const DelRole = async (row: any) => {
    const result = await reqDelRole(row.id)
    if (result.code == 200) {
        ElMessage({
            type: 'success',
            message: '删除成功'
        })
        getRoleData(page.value)
    } else {
        getRoleData(page.value)
        ElMessage({
            type: 'error',
            message: '删除失败,服务器爆炸'
        })
    }
}

const seach = () => {
    getRoleData()
}




onMounted(() => {
    getRoleData()
})

</script>

<style scoped></style>