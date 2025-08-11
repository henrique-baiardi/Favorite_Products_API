import FavoritesController from '#controllers/favorites_controller'
import StoresController from '#controllers/stores_controller'
import UsersController from '#controllers/users_controller'
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
import SessionController from '#controllers/session_controller'

router.post('/session', [SessionController, 'store'])

router.resource('/user', UsersController).apiOnly()

router
  .group(() => {
    router.resource('/favorite', FavoritesController)
    router.resource('/product', StoresController)
  })
  .use(middleware.auth())
