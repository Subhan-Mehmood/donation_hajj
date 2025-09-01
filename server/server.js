require('dotenv').config()
const app = require('./app')
const http = require("http")
console.log('Hetzner Endpoint:', process.env.HETZNER_ENDPOINT)
console.log('Access Key:', process.env.HETZNER_ACCESS_KEY )
console.log('Secret Key:', process.env.HETZNER_SECRET_KEY)

// requiring database connection
const ConnectDb = require('./db/db')
// calling the function we exported from db.js
ConnectDb()
const Port = process.env.PORT || 8000

const server = http.createServer(app)


server.listen(Port, () => {
  console.log(`server running on port: ${Port}`)
})

