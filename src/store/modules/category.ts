import {defineStore} from 'pinia'
import { reqC1,reqC2, reqC3 } from '@/api/product/attr'
import { CategoryStore } from './types/types'
const useCategoryStore = defineStore('Category',{
    state:():CategoryStore=> {
        return{
            C1Arr:[],
            C1Id:'',
            C2Arr:[],
            C2Id:'',
            C3Arr:[],
            C3Id:''
        }
    },
    actions: {
            async getC1(){
                const reslut =await reqC1()
                if(reslut.code === 200){
                    this.C1Arr = reslut.data
                } 
            },
            async getC2(){
                const reslut = await reqC2(this.C1Id)
                if(reslut.code == 200){
                    this.C2Arr = reslut.data
                }
            },
            async getC3(){
                const reslut =await reqC3(this.C2Id)
                if(reslut.code == 200){
                    this.C3Arr = reslut.data
                }
            }
    },
    getters: {
        
    }

})

export default useCategoryStore