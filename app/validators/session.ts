import vine from '@vinejs/vine'

export const createSessionValidation = vine.compile(
  vine.object({
    email: vine.string().trim().email().normalizeEmail(),
    password: vine.string().minLength(6).maxLength(255),
  })
)
