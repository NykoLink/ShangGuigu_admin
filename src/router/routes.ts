export const constantRouter = [
    {
        path:'/login',
        // 懒加载
        component:()=>import('@/views/login/index.vue'),
        name:'login',
        meta: { 
            title:'登录',
            hideden:true //标题在菜单中是否隐藏
         }
    },
    {
        path:'/',
        component:()=>import('@/layout/index.vue'),
        name:'layout',
        children:[
            {
                path:'/home',
                component:()=>import('@/views/home/index.vue'),
                meta: { 
                    title:'首页'
                 }
            },
            {
                path:'ceshi',
                component:()=>import('@/views/home/index.vue'),
                meta: { 
                    title:'测试'
                 }
            },
            {
                path:'shiyan',
                component:()=>import('@/views/home/index.vue'),
                meta: { 
                    title:'实验'
                 }
            }
        ],
        meta: { 
            title:'layout',
            hideden:false
         }
    },
    {
        path:'/404',
        component:()=>import('@/views/404/index.vue'),
        name:'404',
        meta: { 
            title:'404',
            hideden:true
         }
    },
    {
        path:'/:pathMath(.*)*',
        redirect: '/404',
        name:'Any',
        meta: { 
            title:'任意路由',
            hideden:true
         }
    }
]