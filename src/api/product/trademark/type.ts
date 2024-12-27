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
    code: number
    data: {
        records: Records
        total: number
        size: number
        current: number
        searchCount: boolean
        pages: number
      }
}