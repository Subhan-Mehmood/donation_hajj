const express = require("express")
const app = express()

const cors = require('cors')
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:5173', // Vite default
    'http://ckwgk0sos8cks0ckkcow0oc0.65.109.13.90.sslip.io', // Your frontend domain
    // Add any other domains you need
  ],
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// middlewares for post request
app.use(express.json())
app.use(express.urlencoded({extended:true}))

const adminRoutes = require('./routes/admin.routes')
const seekerRoutes = require('./routes/seeker.routes')
const donorRoutes = require('./routes/donor.routes')
const applicationRoutes = require('./routes/application.routes')

app.use('/application',applicationRoutes)
app.use('/admin',adminRoutes)
app.use('/seeker',seekerRoutes)
app.use('/donor', donorRoutes)



// testing purpose
app.get("/",(req,res)=>{
     res.send("hlo world")
})

module.exports = app