// ═══════════════════════════════════════════════════
//  AUTH ROUTES  — /api/auth
// ═══════════════════════════════════════════════════
const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { User } = require('../models')
const { auth } = require('../middleware/auth.middleware')

const authRouter = express.Router()

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

authRouter.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' })
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email already registered' })
    const passwordHash = await bcrypt.hash(password, 12)
    const user = await User.create({ name, email, passwordHash })
    res.status(201).json({ token: signToken(user._id), user: { _id: user._id, name: user.name, email: user.email } })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

authRouter.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
      return res.status(401).json({ message: 'Invalid email or password' })
    res.json({ token: signToken(user._id), user: { _id: user._id, name: user.name, email: user.email } })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

authRouter.get('/me', auth, (req, res) => res.json(req.user))
authRouter.post('/logout', (req, res) => res.json({ message: 'Logged out' }))

module.exports = authRouter
