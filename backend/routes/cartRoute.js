import express from 'express'
import { addToCart, getUserCart, updateCart } from '../controllers/cartController.js'

const cartRoute = express.Router()

cartRoute.post('/get', getUserCart)
cartRoute.post('/add', addToCart)
cartRoute.post('/update', updateCart)

export default cartRoute 