import { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { createUseValidation, updateUserValidator } from '#validators/user'

export default class UsersController {
  async index() {
    const users = await User.query().preload('favorites')
    return users
  }

  async store({ request }: HttpContext) {
    const data = request.all()
    const payload = await createUseValidation.validate(data)
    const user = await User.create(payload)
    return user
  }

  async show({ params, response }: HttpContext) {
    try {
      const user = await User.query().where('id', params.id).preload('favorites').firstOrFail()
      return user
    } catch (error) {
      return response.status(400).json({ message: 'User not found' })
    }
  }

  async update({ params, request, response }: HttpContext) {
    const payload = await request.validateUsing(updateUserValidator)
    try {
      const user = await User.findOrFail(params.id)

      user.merge(payload)

      await user.save()

      return user
    } catch (error) {
      return response.status(400).json({ message: 'User not found' })
    }
  }

  async destroy({ params, response }: HttpContext) {
    try {
      const user = await User.findOrFail(params.id)
      await user.delete()
      return response.status(204).send({ message: 'User deleted successfully' })
    } catch (error) {
      return response.status(400).json({ message: 'User not found' })
    }
  }
}
