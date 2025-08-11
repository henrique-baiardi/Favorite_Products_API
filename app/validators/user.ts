import vine from '@vinejs/vine'

export const createUseValidation = vine.compile(
  vine.object({
    fullName: vine.string().minLength(2).maxLength(255),
    email: vine
      .string()
      .email()
      .normalizeEmail()
      .unique(async (db, value) => {
        const match = await db.from('users').select('id').where('email', value).first()
        return !match
      }),
    password: vine.string().minLength(6).maxLength(255),
    token: vine.string().maxLength(255).optional(),
  })
)

export const updateUserValidator = vine.compile(
  vine.object({
    fullName: vine.string().minLength(2).maxLength(255).optional(),
    email: vine
      .string()
      .email()
      .normalizeEmail()
      .unique(async (db, value) => {
        const match = await db.from('users').select('id').where('email', value).first()
        return !match
      })
      .optional(),
    password: vine.string().minLength(6).maxLength(255).optional(),
  })
)
