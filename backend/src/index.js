require('dotenv').config()
const express = require('express')
const {DBconnect} = require('../src/config/DBconnect') 
const app = express()
const cookieParser = require('cookie-parser')
const authRoute = require('../src/routes/Auth')
const issuRouter = require('./routes/issu')
const adminRoute = require('./routes/adminIssue')

const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(cookieParser())


app.use('/api', authRoute)
app.use('/api', issuRouter)
app.use('/api', adminRoute)

DBconnect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`App is Listening at the PORT ${PORT}`)
    })
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed:", err.message)
    process.exit(1)  // Stop the server if DB didn't connect
  })
