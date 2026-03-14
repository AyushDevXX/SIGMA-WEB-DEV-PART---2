const express = require('express')
const app = express()
const port = 3000
const fs = require("fs")
const blog = require('./routes/blog')




app.use('/blog', blog)

// middlewares are used to modify the requests

// app.use(express.static("public"))    //this is a built in middleware in express js

// middleware 1 - logger for our application.
const m1 = function (req, res, next) {
    console.log(req.headers);
    req.harry = "hello i am harry bhai !!!!!"
    fs.appendFileSync("logs.txt",`${Date.now()} is a ${req.method}`)
    console.log(`${Date.now()} is a ${req.method}`)
    // console.log('this is middleware 1')
    // we can send the response here also but we don't do this ideally. if we are sending the response here,then we do not give control to the next() middleware because this will cause errors.
    // res.send("hacked by the middleware one!!!!!!")
    next()
  }
app.use(m1)

// middleware 2
const m2 = function (req, res, next) {
    console.log('this is middleware 2')
    next()
  }
app.use(m2)

app.get('/', (req, res) => {  
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
    res.send('Hello about! ' + req.harry)
})

app.get('/contact', (req, res) => {
  res.send('Hello contact!')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})