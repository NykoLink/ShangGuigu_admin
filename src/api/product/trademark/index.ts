// 品牌管理接口模块
import request from "../../../utils/request";

import {TradeMark, TradeMarkResposeData} from './type'

//品牌管理模块接口地址
enum API{
    // 获取已有品牌接口
    TRADEMARK_URL = '/admin/product/baseTrademark/',
    // 添加品牌
    ADDTRADEMARK_URL = '/admin/product/baseTrademark/save',
    // 修改已有的品牌
    UPDATETRADEMARK_URL = '/admin/product/baseTrademark/update',
     //删除已有品牌
    DELETE_URL = '/admin/product/baseTrademark/remove/',
}

export const reqHasTrademark = (page:number,limit:number)=>
    request.get<any,TradeMarkResposeData>(API.TRADEMARK_URL+`${page}/${limit}`)

export const reqAddOeUpdateTrademark = (data:TradeMark)=>{
   //修改已有品牌的数据
  if (data.id) {
    return request.put<any, any>(API.UPDATETRADEMARK_URL, data)
  } else {
    //新增品牌
    return request.post<any, any>(API.ADDTRADEMARK_URL, data)
  }
  
}

// 删除某一个已有品牌
export const reqDeleteTrademack = (id:number) => request.delete<any,any>(API.DELETE_URL+id)