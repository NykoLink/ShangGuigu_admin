export interface ResponseData {
    code: number,
    message: string,
    ok: boolean
}
export interface CrateGoryObj {
    id: number | string,
    name: string,
    category1Id?: number,
    category2Id?: number
}

export interface CategoryResponseData extends ResponseData {
    data: CrateGoryObj[]
}

// 属性值字段
export interface AttrValue {
    id?: number,
    valueName?: string | number,
    attrId?: number,
    flag?: boolean
}

export type AttrValueList = AttrValue[]

export interface Attr extends ResponseData {
    id?: number,
    attrName: string,
    categoryId: number | string,
    categoryLevel: number,
    attrValueList: AttrValueList,

}
// 储存每一个属性对象的数组ts类型
export interface AttrResponseData extends ResponseData {
    data: Attr[]
}