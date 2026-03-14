const express = require('express')
const blog = require('./routes/blog')
const shop = require('./routes/shop')


const app = express()
const port = 3000

app.use(express.static("public"))
app.use('/blog', blog)
app.use('/shop', shop)

app.get('/', (req, res) => {
  console.log("hey its a get request");
  res.send('Hello World2!')
})

app.post('/', (req, res) => {
  console.log("hehy its a post request");
  res.send('Hello world post!!!!!')
})    

app.put('/', (req, res) => {
  console.log("hehy its a put request");
  res.send('Hello world put!!!!!')
})    

// serving the html file
app.get("/index",(req,res)=>{
  console.log("hey its index!!!!");
  res.sendFile("templates/index.html", {root:__dirname}) 
})

app.get("/api",(req,res)=>{
  // console.log("hey its index!!!!");
  res.json({"a":1, "b":2, "c":3,"d":4})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)   
})