import request from "@/utils/request";
import { MenuResponseData, RoleData } from "./type";

enum API {
    //获取全部的职位接口
    ALLROLE_URL = '/admin/acl/role/',
    //新增岗位的接口地址
    ADDROLE_URL = '/admin/acl/role/save',
    //更新已有的职位
    UPDATEROLE_URL = '/admin/acl/role/update',
    //获取全部的菜单与按钮的数据
    ALLPERMISSTION = '/admin/acl/permission/toAssign/',
    //给相应的职位分配权限
    SETPERMISTION_URL = '/admin/acl/permission/doAssign/?',
    //删除已有的职位
    REMOVEROLE_URL = '/admin/acl/role/remove/',
}

export const reqAllRoleList = (page: number, limit: number, roleName: string) => {
    return request.get(API.ALLROLE_URL + `${page}/${limit}/?roleName=${roleName}`)
}

export const reqAddRole = (data: RoleData) => {
    if (data.id) {
        return request.put(API.UPDATEROLE_URL, data)
    } else {
        return request.post<any, any>(API.ADDROLE_URL, data)
    }
}

export const reqAllMenuList = (roleId: number) => {
    return request.get<any, any>(API.ALLPERMISSTION + roleId)
}

// 分配权限
export const reqSetPermisstion = (roleId: number, permissionId: number[]) => {
    return request.post<any, any>(API.SETPERMISTION_URL + `roleId=${roleId}&permissionId=${permissionId}`)
}

export const reqDelRole = (roleId: number) => {
    return request.delete<any, any>(API.REMOVEROLE_URL + roleId)
}