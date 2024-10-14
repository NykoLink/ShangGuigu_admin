export let getTime=()=>{
    let hours=new Date()
    let title=''

    if(hours.getHours()<=9){
        title='早上好'
    }else if(hours.getHours()<=12){
        title='上午好'
    }else if(hours.getHours()<=18){
        title='下午好'
    }else{
        title='晚上好'
    }
    return title
}