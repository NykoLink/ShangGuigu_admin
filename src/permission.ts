// 路由鉴权：鉴权，项目当中路由能不能被权限的设置（某一个路由什么条件下可以访问，什么条件下不能访问）
import router from "./router";
import nprogress from 'nprogress'
nprogress.configure({showSpinner:false})
import setting from "./setting";
//获取用户仓库里的token
import useUserStore from "./store/modules/user";
import pinia from './store'
let useStore = useUserStore(pinia)


router.beforeEach(async(to,from,next)=>{
    // to：你将要访问哪个服务器
    //from：你从哪个路由来
    // next：路由放行的函数
    nprogress.start()

    document.title=setting.title+'-'+to.meta.title

    let token = useStore.token
    let username = useStore.username

    if (token) {
        //登录成功,访问login,不能访问,指向首页
          if(to.path=='/login'){ 
            next({path:'/'})
          }else{
            //登录成功访问其余六个路由(登录排除)
            //有用户信息
           
    
            if(username){
              next()
              console.log(token);
            }else{
              // 如果没有用户信息，在守卫这里发请求获取到用户信息
             try{
              await useStore.userInfo()
              next()
             }catch(error){
              // token过期：获取不到用户信息
              // 用户手动修改了用户信息
              // 退出登录

              await useStore.logoOut()
              next({path:'/login',query:{redirect: to.path}})
             }
            }
          }


    }else{
        // 用户未登录判断
        if (to.path == '/login') {
          next()
        } else {
          next({ path: '/login', query: { redirect: to.path } })
        }
    }
})

router.afterEach((to,from)=>{
    nprogress.done()
})

// 第一个问题
// 第二个问题：路由权限（路由组件访问权限的设置）
// 全部路由组件：登录|404|任意路由|首页|数据大屏|权限管理||商品管理

//用户未登录：可以访问login，其余6个路由不能访问
//用户登录成功：不可以一访问login（指向首页），其余路由可以访问。