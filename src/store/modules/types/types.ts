import type { RouteRecordRaw } from 'vue-router'
import type { CrateGoryObj } from '@/api/product/attr/type'
export interface UserState {
    token?: string | null,
    MenuRouter: RouteRecordRaw[]
    username: string,
    avatar: string,
    buttons: string[]
}
export interface CategoryStore {
    C1Id: string | number,
    C1Arr: [] | CrateGoryObj[],
    C2Arr: CrateGoryObj[] | [],
    C2Id: string | number,
    C3Arr: CrateGoryObj[] | [],
    C3Id: number | string,
}