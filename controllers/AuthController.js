const crypto = require("crypto")
const { User } = require("../models/User")

const hashPassword = (password, salt = crypto.randomBytes(16).toString("hex")) => {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex")
  return `${salt}:${hash}`
}

const verifyPassword = (password, storedHash) => {
  const [salt, hash] = storedHash.split(":")
  const candidate = hashPassword(password, salt).split(":")[1]
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(candidate, "hex"))
}

const createToken = (user) => {
  const payload = Buffer.from(JSON.stringify({ sub: user._id.toString(), exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7 })).toString("base64url")
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url")
  const signature = crypto.createHmac("sha256", process.env.JWT_SECRET).update(`${header}.${payload}`).digest("base64url")
  return `${header}.${payload}.${signature}`
}

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" })
    }
    if (password.length < 8) return res.status(400).json({ message: "Password must contain at least 8 characters" })
    if (!process.env.JWT_SECRET) return res.status(500).json({ message: "JWT_SECRET is not configured" })

    const normalizedEmail = email.trim().toLowerCase()
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: "An account with this email already exists" })

    const user = await User.create({ name: name.trim(), email: normalizedEmail, passwordHash: hashPassword(password) })
    return res.status(201).json({ message: "Account created", token: createToken(user), user: { id: user._id, name: user.name, email: user.email } })
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "An account with this email already exists" })
    return res.status(500).json({ message: "Internal server error" })
  }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body
    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
      return res.status(400).json({ message: "Email and password are required" })
    }
    if (!process.env.JWT_SECRET) return res.status(500).json({ message: "JWT_SECRET is not configured" })

    const user = await User.findOne({ email: email.trim().toLowerCase() })
    if (!user || !verifyPassword(password, user.passwordHash)) return res.status(401).json({ message: "Invalid email or password" })
    return res.json({ message: "Login successful", token: createToken(user), user: { id: user._id, name: user.name, email: user.email } })
  } catch {
    return res.status(500).json({ message: "Internal server error" })
  }
}

module.exports = { register, login }
