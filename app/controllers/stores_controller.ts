import { StoreService } from '#services/store_service'
import { HttpContext } from '@adonisjs/core/http'

export default class StoresController {
  private storeService = new StoreService()

  async index({ response }: HttpContext) {
    const products = await this.storeService.getAllProducts()
    return response.json(products)
  }

  async show({ params, response }: HttpContext) {
    const product = await this.storeService.getProductById(Number(params.id))
    return response.json(product)
  }
}
