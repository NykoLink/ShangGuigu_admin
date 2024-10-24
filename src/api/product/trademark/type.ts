export interface ResponseData{
    code:number,
    message:string,
    ok:boolean
}

// 已有品牌的ts数据类型
export interface TradeMark{
    id?:string,
    tmName:string,
    logoUrl:string
}

// 包含全部品牌数据的ts的类型
export type Records = TradeMark[]

export interface TradeMarkResposeData extends TradeMark{
    data:{
        routes: string[]
    buttons: string[]
    roles: string[]
    name: string
    avatar: string
    }
}