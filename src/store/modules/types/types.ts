 import type{ RouteRecordRaw } from 'vue-router'
export interface UserState{
    token?:string|null,
    MenuRouter: RouteRecordRaw[]
    username:string,
    avatar:string,
}