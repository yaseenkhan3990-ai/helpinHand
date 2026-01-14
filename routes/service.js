import express from 'express'
import Razorpay from 'razorpay'
import dotenv from 'dotenv'
import crypto from 'crypto'

dotenv.config()

const router = express.Router()

const razorpay = new Razorpay(
  {
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
  }
)

router.get('/home', (req, res) => {
  res.render('mainhome')
})

router.post('/create-order', async (req, res) => {
  const amount = Number(req.body.amount)


  try {
    const order = await razorpay.orders.create({
      amount: amount * 100, 
      currency: 'INR',
      receipt: 'donation_rcpt_1'
    })

    res.json(order)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/verify-payment', (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  } = req.body

  const body = razorpay_order_id + '|' + razorpay_payment_id

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex')

  if (expectedSignature === razorpay_signature) {
    res.json({ success: true })
  } else {
    res.status(400).json({ success: false })
  }
})

export default router
