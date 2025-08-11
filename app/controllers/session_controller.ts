import User from '#models/user'
import { createSessionValidation } from '#validators/session'
import type { HttpContext } from '@adonisjs/core/http'

export default class SessionController {
  //
  async store({ request }: HttpContext) {
    const data = request.all()
    const payload = await createSessionValidation.validate(data)
    const user = await User.verifyCredentials(payload.email, payload.password)
    return User.accessTokens.create(user)
  }

  async show({ auth }: HttpContext) {
    await auth.check()
    return auth.user
  }

  async destroy({ auth, response }: HttpContext) {
    const user = auth.user!
    await User.accessTokens.delete(user, user.currentAccessToken.identifier)
    return response.status(203).json({ message: 'Logged out successfully' })
  }
}
