import type { HttpContext } from '@adonisjs/core/http'
import Favorite_products from '#models/favorite'
import { createFavoriteProductValidation } from '#validators/favotire_product'
import { StoreService } from '#services/store_service'

export default class FavoritesController {
  private storeService = new StoreService()

  async show({ params, response }: HttpContext) {
    const favorites = await Favorite_products.query().where('userId', params.id)

    const details = await Promise.all(
      favorites.map(async (fav) => {
        const product = await this.storeService.getProductById(fav.productId)
        if (!product) return response.badRequest({ error: 'Invalid product' })
        return {
          id: fav.id,
          title: product.title,
          image: product.image,
          price: product.price,
          review: product.rating?.rate || null,
        }
      })
    )
    return details.filter((p) => p !== null)
  }

  async store({ request, response }: HttpContext) {
    const data = request.all()
    const product = await this.storeService.getProductById(data.productId)
    if (!product) return response.badRequest({ error: 'Invalid product' })

    const payload = await createFavoriteProductValidation.validate(data)
    const favorite = await Favorite_products.create(payload)
    return favorite
  }

  async destroy({ params, response }: HttpContext) {
    try {
      const favorite = await Favorite_products.findOrFail(params.id)
      await favorite.delete()
      return response.status(204).send({ message: 'Favorite product deleted successfully' })
    } catch (error) {
      return response.status(404).send({ message: 'Favorite product not found' })
    }
  }
}
