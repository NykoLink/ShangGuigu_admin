import request from "@/utils/request";

enum API{
 //获取已有的商品的数据-SKU
  SKU_URL = '/admin/product/list/',
  // sku上架
  SALE_URL = '/admin/product/onSale/',
  // sku下架
  CANCELSALE_URL = '/admin/product/cancelSale/',
    //获取商品详情的接口
    SKUINFO_URL = '/admin/product/getSkuInfo/',
  // 删除sku商品
  DELETESKU_URL = '/admin/product/deleteSku/',
}

// 获取已有的商品数据
export const reqSKuList=(page:number,limit:number)=>{
    return  request.get(API.SKU_URL+`${page}/${limit}`) //路径参数
}
// 商品上架
export const reqIsSale=(skuId:number)=>{
  return request.get<any,any>(API.SALE_URL+`${skuId}`) //路径参数
}
// sku下架
export const reqCanleSale=(skuId:number)=>{
  return request.get(API.CANCELSALE_URL+`${skuId}`)
}
// 商品详情
export const reqSKuInfo=(skuId:number)=>{
  return request.get(API.SKUINFO_URL+skuId)
}

export const reqDleSku=(skuId:number)=>{
  return request.post<any,any>(API.DELETESKU_URL+skuId)
}