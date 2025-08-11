import vine from '@vinejs/vine'

export const createFavoriteProductValidation = vine.compile(
  vine.object({
    userId: vine.number(),
    productId: vine.number().unique(async (db, value, field) => {
      const { userId } = field.parent
      const match = await db
        .from('favorite_products')
        .select('id')
        .where('user_id', userId)
        .where('product_id', value)
        .first()
      return !match
    }),
  })
)
