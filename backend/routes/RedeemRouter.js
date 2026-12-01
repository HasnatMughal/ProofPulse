const express = require('express')
const verifyToken = require('../middlewares/verifyToken')
const { validateRedeem } = require('../Controllers/redeemController')

const RedeemRouter = express.Router()

RedeemRouter.post('/redeem', verifyToken, validateRedeem)


module.exports = RedeemRouter