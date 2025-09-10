require('dotenv').config()
const app = require('./app')
const http = require("http")

// requiring database connection
const ConnectDb = require('./db/db')
// calling the function we exported from db.js
ConnectDb()
const Port = process.env.PORT || 8000

const server = http.createServer(app)


server.listen(Port, () => {
  console.log(`server running on port: ${Port}`)
})

