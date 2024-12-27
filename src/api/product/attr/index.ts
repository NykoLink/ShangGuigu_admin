import request from "@/utils/request";
import {CategoryResponseData,AttrResponseData,Attr} from './type'
enum API  {
    // 获取一级分类属性
    C1_URL='/admin/product/getCategory1',
    // 获取二级分类接口地址
    C2_URL='/admin/product/getCategory2/',
    // 获取三级分类的接口方法
    C3_URL='/admin/product/getCategory3/',
    // 获取分类下已有的属性和属性值
    ATTR_URL="/admin/product/attrInfoList/",
    ADDORUPDATEATTR_URL='/admin/product/saveAttrInfo',
    DELETEATTR_URL = '/admin/product/deleteAttr/',

}

export const reqC1 =()=>request.get<any,CategoryResponseData>(API.C1_URL);

export const reqC2 =(category1Id:any)=>request.get<any,CategoryResponseData>(API.C2_URL+category1Id);

export const reqC3 = (category2Id:any)=>request.get<any,CategoryResponseData>(API.C3_URL+category2Id)
export const reqAttr =(category1Id:string|number,category2Id:string|number,categor3Id:string|number)=> {
    return request.get<any,AttrResponseData>(API.ATTR_URL+`${category1Id}/${category2Id}/${categor3Id}`)}

export const reqAddOrUpdateAttr = (data:Attr)=> request.post<any,Attr>(API.ADDORUPDATEATTR_URL,data)
//删除某一个已有的属性业务
export const reqRemoveAttr = (attrId: number) =>
    request.delete<any, any>(API.DELETEATTR_URL + attrId)
  