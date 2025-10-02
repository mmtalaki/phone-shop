import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
       const products = [
        {
            name: 'Iphone 17 Pro Max',
            price: 270000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: '/images/iphone_17pro_max.jpg',
            brand: 'Apple',
            quantity: 10
        },
        {
            name: 'Pixel 10 Pro XL',
            price: 160000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: '/images/pixel_10_pro_xl.jpg',
            brand: 'Google',
            quantity: 3
        },
        {
            name: 'Xiaomi 17 Pro Max',
            price: 130000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: '/images/xiaomi_17_pro_max.jpg',
            brand: 'Xiaomi',
            quantity: 30
        },
        {
            name: 'Samsung ZFold 7',
            price: 350000,
            description: 'The best folding phone',
            long_description: 'The best folding phone',
            image: '/images/samsung_galaxy_zfold_7.jpg',
            brand: 'Samsung',
            quantity: 5
        }
       ]
       const selectedProduct = ref(null)

       return{
           products,
           selectedProduct
       }
   },
   actions:{
       updateSelectedProduct (payload) {
           this.selectedProduct = payload
       },
   },
   persist: true,
})