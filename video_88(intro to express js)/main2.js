
const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'))  //app.use is used to use the middlewares and express.static is a built-in middleware(which says that make the given folder public).

// get requests
app.get('/blog', (req, res) => {
  res.send('hello this is blog section')
})
app.get('/about', (req, res) => {
  res.send('hello this is about section')
})
app.get('/contact', (req, res) => {
  res.send('hello this is contact section')
})
app.get('/info', (req, res) => {
  res.send('hello this is info section')
})

// slug is the parameter (a functionality provided by the express js to create the slug variable in the url.)
// here req.params is an object
app.get('/blog/:slug', (req, res) => {
    // logic to fetch {slug} from the db.
    // for URL : http://localhost:3000/blog/intro-to-theswift?mode=dark&regioon=in
    console.log(req.params);  //will output params: { slug: 'intro-to-theswift' }
    console.log(req.query);  //will output query: { mode: 'dark', regioon: 'in' }
    res.send(`hello ${req.params.slug}`)
})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)  
})