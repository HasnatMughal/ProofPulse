require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const UserRouter = require('./routes/UserRouter')
const ProjectRouter = require('./routes/ProjectRouter')
const TestimonialRouter = require('./routes/TestimonialRouter')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const RedeemRouter = require('./routes/RedeemRouter')


const app = express()

app.use(express.json())
app.use(cookieParser())

app.use(cors({
    origin: "https://proof-pulse-one.vercel.app",
    credentials:true
}))

app.use((req,res,next) => {
    console.log(req.path, req.method)
    next()
})

app.set("trust proxy", 1);

app.use('/api/auth', UserRouter )

app.use('/api/projects', ProjectRouter)

app.use('/api/testimonials', TestimonialRouter)

app.use('/api/redeem-code', RedeemRouter)

function connectDb(){
mongoose.connect(process.env.MONGODB_URL)
.then(() => {
    app.listen(process.env.PORT, () => {
    console.log("DB connected and Listening on Port", process.env.PORT)
})
}).catch((error) => {
    console.log(error.message)
})
}
connectDb()



