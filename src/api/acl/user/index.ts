import request from "@/utils/request";
import { SetRoleData, User, UserResponseData } from "./type";

enum API {
    // 获取全部已有的账号
    ALLUSER_URL = '/admin/acl/user/',
    // 添加一个新账户
    ADDUSER_URL = '/admin/acl/user/save',
    //更新已有的用户账号
    UPDATEUSER_URL = '/admin/acl/user/update',
    //获取全部职位,当前账号拥有的职位接口
    ALLROLEURL = '/admin/acl/user/toAssign/',
    //给已有的用户分配角色接口
    SETROLE_URL = '/admin/acl/user/doAssignRole',
    //删除某一个账号
    DELETEUSER_URL = '/admin/acl/user/remove/',
    //批量删除的接口
    DELETEALLUSER_URL = '/admin/acl/user/batchRemove',
}

export const reqUserAll = (page: number, limit: number, username: string) => {
    return request.get<any, UserResponseData>(API.ALLUSER_URL + `${page}/${limit}/?username=${username}`)
}

export const reqAddUser = (data: User) => {
    if (data.id) {
        // 更新
        return request.put<any, any>(API.UPDATEUSER_URL, data)
    } else {
        // 新增
        return request.post<any, any>(API.ADDUSER_URL, data)
    }
}

// 获取全部职位信息
export const reqAllRole = (userId: number) => {
    return request.get<any, any>(API.ALLROLEURL + userId)
}

// 添加新职位
export const reqSetUserRole = (data: SetRoleData) => {
    return request.post<any, any>(API.SETROLE_URL, data)
}

// 批量删除
export const reqDelUser = (idList: number[]) => {
    return request.delete<any, any>(API.DELETEALLUSER_URL, { data: idList })
}