// 定义用户相关数据的ts类型
// 用户登录接口携带参数的ts类型

// 定义用户相关数据ts类型
export interface loginFormDate{
    username:string,
    password:string
}

// 定义全部接口返回数据都拥有的ts类型
export interface ResponseData{
    code:number,
    message:string,
    ok:boolean
}

export interface loginResponeseDate extends ResponseData{
    data:string
}

export interface userinFoRespon extends ResponseData{
    data:{
        routes:string[],
        button:string[],
        name:string,
        avatar:string,
        roles: string[]
    }
}