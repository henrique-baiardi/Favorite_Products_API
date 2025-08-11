import axios from 'axios'

export class StoreService {
  //private baseUrl = 'https://fakestoreapi.com'

  async getAllProducts() {
    try {
      const response = await axios.get('https://fakestoreapi.com/products')
      return response.data
    } catch (error) {
      return [{ message: 'Products not found' }]
    }
  }

  async getProductById(productId: number) {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${productId}`)
      return response.data
    } catch (error) {
      return [{ message: 'Product not found' }]
    }
  }
}
