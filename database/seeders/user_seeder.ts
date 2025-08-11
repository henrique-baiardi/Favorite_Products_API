import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    await User.createMany([
      {
        fullName: 'Admin User',
        email: 'Adimin@user.com',
        password: 'admin',
        token: null,
      },
      {
        fullName: 'User One',
        email: 'test@user.com',
        password: 'test',
        token: null,
      },
    ])
  }
}
