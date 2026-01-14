import express from 'express'
import dotenv from 'dotenv'
import payment from './routes/service.js'


dotenv.config()
const app=express();
app.set('view engine','ejs')
app.use(express.static('views'))
app.use(express.json()); 
app.use(express.urlencoded({extended:false}))


app.use('/',payment)

app.listen(process.env.PORT,(req,res)=>{
    console.log('server runining at',process.env.PORT)
})