const express = require("express")
const cors = require("cors")
const crypto = require("crypto")

const app = express()
app.use(express.json())
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

const users = new Map()
const sessions = new Map()

function sanitizeUser(user) {
  return {
    name: user.name,
    email: user.email
  }
}

function auth(req, res, next) {
  const sessionId = req.header("x-session-id")

  if (!sessionId) {
    return res.status(401).json({ message: "Session not provided" })
  }

  const sessionUser = sessions.get(sessionId)

  if (!sessionUser) {
    return res.status(401).json({ message: "Session expired" })
  }

  req.sessionId = sessionId
  req.user = sessionUser
  return next()
}

app.post("/signup", (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" })
  }

  if (users.has(email)) {
    return res.status(409).json({ message: "User already exists" })
  }

  const user = { name, email, password }
  users.set(email, user)

  return res.status(201).json({
    message: "Account created successfully",
    user: sanitizeUser(user)
  })
})

app.post("/login", (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" })
  }

  const existingUser = users.get(email)

  if (!existingUser || existingUser.password !== password) {
    return res.status(401).json({ message: "Invalid email or password" })
  }

  const sessionId = crypto.randomUUID()
  sessions.set(sessionId, sanitizeUser(existingUser))

  return res.json({
    message: "Login successful",
    sessionId,
    user: sanitizeUser(existingUser)
  })
})

app.post("/logout", auth, (req, res) => {
  sessions.delete(req.sessionId)
  return res.json({ message: "Logged out successfully" })
})

app.get("/session", auth, (req, res) => {
  return res.json({ user: req.user })
})

app.get("/user", auth, (req, res) => {
  return res.json({
    message: "User dashboard",
    user: req.user
  })
})

app.listen(8080, () => {
  console.log("server is running....")
})

