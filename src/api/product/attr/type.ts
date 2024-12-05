export interface ResponseData{
    code:number,
    message:string,
    ok:boolean
}
export interface CrateGoryObj{
    id:number|string,
    name:string,
    category1Id?:number,
    category2Id?:number
}

export interface CategoryResponseData extends ResponseData{
    data:CrateGoryObj[]
}

export interface AttrValue{
    id?:number,
    valueName:string|number,
    attrId:number
}

export type AttrValueList = AttrValue[]

export interface Attr {
    id?:number,
    attrName:string,
    categoryId:number|string,
    categoryLevel:number,
    attrValueList:AttrValueList,
    
}
// 储存每一个属性对象的数组ts类型
export interface AttrResponseData extends ResponseData {
    data:Attr[]
}