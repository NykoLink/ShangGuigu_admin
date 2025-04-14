<template>
    <div>
        <el-table border row-key="id" :data="PermisstionArr">
            <el-table-column label="名称" prop="name"></el-table-column>
            <el-table-column label="权限值" prop="code"></el-table-column>
            <el-table-column label="修改时间" prop="updateTime"></el-table-column>
            <el-table-column label="操作">
                <!-- row:即为已有的菜单对象|按钮的对象的数据 -->
                <template #="{ row, $index }">
                    <el-button type="primary" @click="addmenu(row)" size="small"
                        :disabled="row.level == 4 ? true : false">{{
                            row.level == 3 ? '添加功能'
                                : '添加菜单' }}</el-button>
                    <el-button type="primary" @click="updateMenu(row)" size="small"
                        :disabled="row.level == 1 ? true : false">编辑</el-button>
                    <el-popconfirm :title="`你确定要删除${row.name}?`" width="260px" @confirm="delMenu(row)">
                        <template #reference>
                            <el-button type="primary" size="small"
                                :disabled="row.level == 1 ? true : false">删除</el-button>
                        </template>
                    </el-popconfirm>

                </template>
            </el-table-column>
        </el-table>
        <el-dialog v-model="IsDialog" :title="menuData.id ? '修改菜单' : '添加菜单'">
            <!-- 表单组件:收集新增与已有的菜单的数据 -->
            <el-form :model="menuData" :rules="rules" ref="forms">
                <el-form-item label="名称" prop="name">
                    <el-input placeholder="请你输入菜单名称" v-model="menuData.name"></el-input>
                </el-form-item>
                <el-form-item label="权限" prop="code">
                    <el-input placeholder="请你输入权限数值" v-model="menuData.code"></el-input>
                </el-form-item>
            </el-form>
            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="IsDialog = false">取消</el-button>
                    <el-button type="primary" @click="save">
                        确定
                    </el-button>
                </span>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts" name="MenuGuanli">
import { reqAddOrUpdateMenu, reqAllPermisstion, reqDelMenu } from '@/api/acl/menu';
import { MenuParams, Permisstion, PermisstionList } from '@/api/acl/menu/type';
import { ElMessage } from 'element-plus';
import { ref, onMounted, reactive } from 'vue'

let forms = ref()// 表单实例
let IsDialog = ref<boolean>(false) // 控制弹窗
let PermisstionArr = ref<PermisstionList>([]) // 接收菜单数据
// 携带的参数:用来告诉后台添加或修改哪一级菜单
let menuData = reactive<MenuParams>({
    "code": "",
    "level": 0,
    "name": "",
    "pid": 0,
})

const getAllPermisstion = async () => {
    const result = await reqAllPermisstion()
    PermisstionArr.value = result.data
}
// 添加菜单
const addmenu = (row: Permisstion) => {
    Object.assign(menuData, {
        id: 0,
        code: "",
        leve: 0,
        name: "",
        pid: 0,
    })
    IsDialog.value = true
    // 收集新增菜单的level的值
    menuData.level = row.level + 1
    menuData.pid = row.id as number
    forms.value.clearValidate('name')
    forms.value.clearValidate('code')
}
// 修改菜单
const updateMenu = (row: Permisstion) => {
    IsDialog.value = true
    Object.assign(menuData, row)
}
// 保存提交修改
const save = async () => {
    await forms.value.validate()

    const result = await reqAddOrUpdateMenu(menuData)
    if (result.code == 200) {
        ElMessage({
            type: "success",
            message: menuData.id ? "修改成功" : "添加成功"
        })
        IsDialog.value = false
        getAllPermisstion()
    } else {
        getAllPermisstion()
        IsDialog.value = false
        ElMessage({
            type: 'error',
            message: '失败服务器爆炸'
        })
    }

}

const delMenu = async (row: any) => {
    const result = await reqDelMenu(row.id)
    if (result.code == 200) {
        ElMessage({
            type: "success",
            message: '删除成功'
        })
        getAllPermisstion()
    } else {
        ElMessage({
            type: "error",
            message: '删除失败,服务器爆炸'
        })
        getAllPermisstion()
    }
}

let rules = {
    name: [{ required: true, trigger: 'blur', min: 3, max: 6, message: '字符不少于3,不超过6' }],
    code: [{ required: true, trigger: 'blur', min: 3, max: 6, message: '字符不少于3,不超过6' }]
}
onMounted(() => {
    getAllPermisstion()
})
</script>

<style scoped></style>