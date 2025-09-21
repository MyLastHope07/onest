import { Redis } from '@upstash/redis'

// Initialize Redis client
let redis = null

try {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  }
} catch (error) {
  console.log('Redis not configured - using fallback memory storage')
}

// Fallback memory storage for development
const memoryStorage = new Map()

// OTP management
export const createOTP = async (identifier) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  const expiryTime = Date.now() + (10 * 60 * 1000) // 10 minutes
  
  if (redis) {
    await redis.set(`otp:${identifier}`, JSON.stringify({ otp, expiryTime }), { ex: 600 })
  } else {
    memoryStorage.set(`otp:${identifier}`, { otp, expiryTime })
  }
  
  return otp
}

export const verifyOTP = async (identifier, otpToVerify) => {
  let storedData
  
  if (redis) {
    const data = await redis.get(`otp:${identifier}`)
    storedData = data ? JSON.parse(data) : null
  } else {
    storedData = memoryStorage.get(`otp:${identifier}`)
  }
  
  if (!storedData || Date.now() > storedData.expiryTime) {
    return false
  }
  
  if (storedData.otp !== otpToVerify) {
    return false
  }
  
  // Delete OTP after successful verification
  if (redis) {
    await redis.del(`otp:${identifier}`)
  } else {
    memoryStorage.delete(`otp:${identifier}`)
  }
  
  return true
}

// Rate limiting for login attempts
export const checkLoginAttempts = async (identifier) => {
  let attempts = 0
  
  if (redis) {
    attempts = await redis.get(`login_attempts:${identifier}`) || 0
  } else {
    const stored = memoryStorage.get(`login_attempts:${identifier}`)
    attempts = stored ? stored.count : 0
  }
  
  return {
    attempts: parseInt(attempts),
    locked: parseInt(attempts) >= 5
  }
}

export const incrementLoginAttempts = async (identifier) => {
  let attempts
  
  if (redis) {
    attempts = await redis.incr(`login_attempts:${identifier}`)
    if (attempts === 1) {
      await redis.expire(`login_attempts:${identifier}`, 900) // 15 minutes
    }
  } else {
    const existing = memoryStorage.get(`login_attempts:${identifier}`) || { count: 0, expiry: Date.now() + 900000 }
    attempts = existing.count + 1
    memoryStorage.set(`login_attempts:${identifier}`, { count: attempts, expiry: Date.now() + 900000 })
  }
  
  return {
    attempts,
    locked: attempts >= 5,
    remainingAttempts: Math.max(0, 5 - attempts)
  }
}

export const resetLoginAttempts = async (identifier) => {
  if (redis) {
    await redis.del(`login_attempts:${identifier}`)
  } else {
    memoryStorage.delete(`login_attempts:${identifier}`)
  }
  return true
}

export default redis