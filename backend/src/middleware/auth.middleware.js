const jwt = require('jsonwebtoken')
const { User, AdminUser } = require('../models')

const auth = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = await User.findById(decoded.id).select('-passwordHash')
    if (!req.user) return res.status(401).json({ message: 'User not found' })
    next()
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' })
  }
}

const adminAuth = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (!decoded.isAdmin) return res.status(403).json({ message: 'Admin access required' })
    req.admin = await AdminUser.findById(decoded.id).select('-passwordHash')
    if (!req.admin) return res.status(401).json({ message: 'Admin not found' })
    next()
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' })
  }
}

const optionalAuth = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = await User.findById(decoded.id).select('-passwordHash')
    } catch {}
  }
  next()
}

module.exports = { auth, adminAuth, optionalAuth }
