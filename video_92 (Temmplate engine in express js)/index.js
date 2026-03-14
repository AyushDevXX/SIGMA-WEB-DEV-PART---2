const express = require('express')
const app = express()
const port = 3000

// https://github.com/mde/ejs/wiki/Using-EJS-with-Express

app.set('view engine', 'ejs');


app.get('/', (req, res) => {
  let sitename = "addidas"
  let searchtext = "search now !!!!"
  let arr = [1,32,54]
  res.render("index",{sitename:sitename,searchtext:searchtext,arr})
})

app.get('/blog/:slug', (req, res) => {
  let blogtitle = "addidas why and when?"
  let blogcontent = "it's a very good brand!!!!"
  res.render("blogpost",{blogtitle:blogtitle,blogcontent:blogcontent})  
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})  