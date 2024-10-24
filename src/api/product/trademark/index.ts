// 品牌管理接口模块
import request from "../../../utils/request";

import {TradeMarkResposeData} from './type'

//品牌管理模块接口地址
enum API{
    // 获取已有品牌接口
    TRADEMARK_URL = '/admin/product/baseTrademark/',
}

export const reqHasTrademark = (page:number,limit:number)=>
    request.get<any,TradeMarkResposeData>(API.TRADEMARK_URL+`${page}/${limit}`)