<template>
    <div>
        <el-card style="height: 80px;">
            <el-form :inline="true" class="form">
                <el-form-item label="用户名">
                    <el-input v-model="username" placeholder="请输入用户名"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" size="default" @click="search">搜索</el-button>
                    <el-button type="primary" size="default" @click="reset">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>

        <el-card style="margin: 15px 0;">
            <el-button type="primary" size="default" @click="addUSer">添加用户</el-button>
            <el-button type="primary" size="default" :disabled="selectIdArr.length ? false : true"
                @click="RemoveUserList">批量删除</el-button>

            <el-table @selection-change="selectChange" style="margin: 10px 0;" border :data="UserData">
                <el-table-column type="selection" align="center"></el-table-column>
                <el-table-column label="#" align="center" type="index"></el-table-column>
                <el-table-column label="用户名字" align="center" prop="username" show-overflow-tooltip></el-table-column>
                <el-table-column label="用户名称" align="center" prop="name" show-overflow-tooltip></el-table-column>
                <el-table-column label="用户角色" align="center" prop="roleName" show-overflow-tooltip></el-table-column>
                <el-table-column label="创建时间" align="center" prop="createTime" show-overflow-tooltip></el-table-column>
                <el-table-column label="更新时间" align="center" prop="updateTime" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="300px">
                    <template #="{ row, index }">
                        <el-button type="primary" size="small" icon="User" @click="setRole(row)">分配角色</el-button>
                        <el-button type="primary" size="small" icon="Edit" @click="updareUser(row)">编辑</el-button>
                        <el-popconfirm :title="`你确定要删除?`" width="260px" @confirm="deleteUser(row)">
                            <template #reference>
                                <el-button type="primary" size="small" icon="Delete">删除</el-button>
                            </template>
                        </el-popconfirm>
                    </template>
                </el-table-column>
            </el-table>

            <!-- 分页器 -->
            <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[5, 7, 9]"
                :background="true" layout="prev, pager, next, jumper,->,sizes,total" :total="total"
                @current-change="getUserList" @size-change="handler" />

            <!-- 新增 -->
            <el-drawer v-model="IsDrawer">
                <!-- 头部标题:将来文字内容应该动态的 -->
                <template #header>
                    <h4>添加用户</h4>
                </template>

                <template #default>
                    <el-form :model="AddUpdateData" ref="formRef" :rules="rules">
                        <el-form-item label="用户账号" prop="username">
                            <el-input v-model="AddUpdateData.username" placeholder="请输入用户账号"></el-input>
                        </el-form-item>
                        <el-form-item prop="name" label="用户昵称">
                            <el-input v-model="AddUpdateData.name" placeholder="请输入用户昵称"></el-input>
                        </el-form-item>
                        <el-form-item v-if="!AddUpdateData.id" prop="password" label="用户密码">
                            <el-input v-model="AddUpdateData.password" placeholder="请输入用户密码"></el-input>
                        </el-form-item>
                    </el-form>
                </template>

                <template #footer>
                    <div style="flex: auto">
                        <el-button @click="cancel">取消</el-button>
                        <el-button type="primary" @click="save">确定</el-button>
                    </div>
                </template>
            </el-drawer>

            <!-- 职位 -->
            <el-drawer v-model="IsRole">
                <template #header>
                    <h4>分配角色(职位)</h4>
                </template>

                <template #default>
                    <el-form>
                        <el-form-item label="账户">
                            <el-input v-model="AddUpdateData.username" :disabled="true"></el-input>
                        </el-form-item>
                        <el-form-item label="职位列表">
                            <el-checkbox @change="handleCheckAllChange" :isIndeterminate="isIndeterminate"
                                v-model="checkAll">全选</el-checkbox>
                            <!-- 显示出来的复选框 -->
                            <el-checkbox-group v-model="userRole" @change="handleCheckedCitiesChange">
                                <el-checkbox v-for="item in allRole" :key="item.id" :label="item">{{
                                    item.roleName }}</el-checkbox>
                            </el-checkbox-group>
                        </el-form-item>
                    </el-form>
                </template>

                <template #footer>
                    <div style="flex: auto">
                        <el-button @click="IsRole = false">取消</el-button>
                        <el-button type="primary" @click="confirm">确定</el-button>
                    </div>
                </template>
            </el-drawer>
        </el-card>
    </div>
</template>

<script setup lang="ts" name="User">
import { ref, onMounted, nextTick } from 'vue'
import { reqAddUser, reqAllRole, reqDelUser, reqSetUserRole, reqUserAll } from '@/api/acl/user'
import type { AllRole, Records, SetRoleData, User } from '@/api/acl/user/type'
import { ElMessage } from 'element-plus'
let pageNo = ref<number>(1)
let pageSize = ref<number>(5)
let total = ref<number>(20)
let username = ref<string>('')
let UserData = ref<Records>([])
let IsDrawer = ref<boolean>(false) // 控制新增和添加
let IsRole = ref<boolean>(false) // 控制职位显示与隐藏
//存储全部职位的数据
let allRole = ref<AllRole>([]);
// 存储已选的职位数据
let userRole = ref<AllRole>([])

let AddUpdateData = ref<User>({ // 新增上传数据
    username: '',
    name: '',
    password: ''
})

let formRef = ref() //表单实例
//校验用户名字回调函数
const validatorUsername = (rule: any, value: any, callBack: any) => {
    //用户名字|昵称,长度至少五位
    if (value.trim().length >= 5) {
        callBack();
    } else {
        callBack(new Error('用户名字至少五位'))
    }
}
//校验用户名字回调函数
const validatorname = (rule: any, value: any, callBack: any) => {
    //用户名字|昵称,长度至少五位
    if (value.trim().length >= 5) {
        callBack();
    } else {
        callBack(new Error('用户昵称至少五位'))
    }
}

const validatorPassword = (rule: any, value: any, callBack: any) => {
    //用户名字|昵称,长度至少五位
    if (value.trim().length >= 6) {
        callBack();
    } else {
        callBack(new Error('用户密码至少六位'))
    }
}
const rules = {
    username: [{ require: true, trigger: 'blur', validator: validatorUsername }],
    name: [{ require: true, trigger: 'blur', validator: validatorname }],
    password: [{ uire: true, trigger: 'blur', validator: validatorPassword }]
}


const getUserList = async (pager: number = 1) => {
    pageNo.value = pager
    const result = await reqUserAll(pageNo.value, pageSize.value, username.value)
    total.value = result.data.total
    UserData.value = result.data.records
}

const handler = () => {
    getUserList();
}

// 新增
const addUSer = () => {
    IsDrawer.value = true
    // 每次点击添加时都清空数据
    Object.assign(AddUpdateData.value, {
        id: null,
        username: '',
        name: '',
        password: ''
    })
    //清除上一次的错误的提示信息
    nextTick(() => {
        formRef.value.clearValidate('username');
        formRef.value.clearValidate('name');
        formRef.value.clearValidate('password');
    });
}
// 保存提交
const save = async () => {
    // 点击保存时务必保存所有输入框校验成功
    await formRef.value.validate()

    const result = await reqAddUser(AddUpdateData.value)
    if (result.code == 200) {
        ElMessage({
            type: 'success',
            message: AddUpdateData.value.id ? "修改成功" : "新增成功"
        })
        getUserList(pageNo.value)
        IsDrawer.value = false
    } else {
        ElMessage({
            type: "error",
            message: AddUpdateData.value.id ? "修改失败,检查是否有中文" : '新增失败,检查是否有中文'
        })
        IsDrawer.value = false
    }
}
// 修改
const updareUser = (row: User) => {
    Object.assign(AddUpdateData.value, row)
    IsDrawer.value = true

    //清除上一次的错误的提示信息
    nextTick(() => {
        formRef.value.clearValidate('username');
        formRef.value.clearValidate('name');
    });
}


// 分配职位
const setRole = async (row: User) => {
    Object.assign(AddUpdateData.value, row)
    const result = await reqAllRole(row.id as number)
    if (result.code == 200) {
        allRole.value = result.data.allRolesList
        userRole.value = result.data.assignRoles
        IsRole.value = true
    }
}
//收集顶部复选框全选数据
const checkAll = ref<boolean>(false);
//控制顶部全选复选框不确定的样式
const isIndeterminate = ref<boolean>(true);

// 顶部全选框change事件
const handleCheckAllChange = (val: boolean) => {
    console.log(val);
    userRole.value = val ? allRole.value : []
    // 不确定的样式
    isIndeterminate.value = false
}
// 顶部复选框样式改变
const handleCheckedCitiesChange = (val: string[]) => {
    //顶部复选框的勾选数据
    //代表:勾选上的职位个数与全部的职位个数相等，顶部的复选框勾选上
    checkAll.value = val.length === allRole.value.length
    //不确定的样式
    isIndeterminate.value = val.length !== allRole.value.length
}

// 确定保存的职位按钮
const confirm = async () => {
    let data: SetRoleData = {
        userId: AddUpdateData.value.id as number,
        roleIdList: userRole.value.map((item) => {
            return item.id as number // 将遍历的每一个选择职位id给返回出去
        })
    }
    const result = await reqSetUserRole(data)
    if (result.code == 200) {
        ElMessage({
            type: 'success',
            message: '职位添加成功'
        })
        IsRole.value = false
        getUserList(pageNo.value)
    } else {
        ElMessage({
            type: "error",
            message: "职位添加失败,服务器爆炸"
        })
        IsRole.value = false
        getUserList(pageNo.value)
    }

}

const deleteUser = async (row: any) => {
    const result = await reqDelUser(row.id)
    if (result.code == 200) {
        getUserList(pageNo.value)
        ElMessage({
            type: 'success',
            message: "删除成功"
        })
    } else {
        getUserList(pageNo.value)
        ElMessage({
            type: "error",
            message: "删除失败,服务器爆炸"
        })
    }
}

//准备一个数组存储批量删除的用户的ID
let selectIdArr = ref<User[]>([]);
// table用户表的选择
const selectChange = (val: any) => {
    // 当用户勾选账户选项框时   
    selectIdArr.value = val
}
// 批量删按钮
const RemoveUserList = async () => {
    let idList = selectIdArr.value.map(item => item.id);

    const result = await reqDelUser(idList as any)
    console.log(result);

    if (result.code == 200) {
        getUserList(UserData.value.length > 1 ? pageNo.value : pageNo.value - 1)
        ElMessage({
            type: "success",
            message: '删除成功'
        })
    } else {
        getUserList(UserData.value.length > 1 ? pageNo.value : pageNo.value - 1)
        ElMessage({
            type: 'error',
            message: "批量删除失败,服务器爆炸"
        })
    }
}

//搜索按钮的回调
const search = () => {
    //根据关键字获取相应的用户数据
    getUserList();
    //清空关键字
    username.value = '';
}
const reset = () => {
    username.value = ''
}

// 用户新增与修改的取消
const cancel = () => {
    IsDrawer.value = false
}

onMounted(() => {
    getUserList()
})

</script>

<style scoped>
.form {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
</style>
