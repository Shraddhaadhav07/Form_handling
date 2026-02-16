const express = require('express')
const app = express()
//static file serve
app.use(express.static('public/'))
//url-to handle url
var url = require('url')

app.get('/', (req, res) => {
    res.render('home.ejs')
})

app.get('/signup', (req, res) => {
    res.render('signup.ejs')
})
app.get('/saveform',(req,res)=>{
    var urldata=url.parse(req.url,true)
    // res.send(urldata.query)
    // res.send("Form is successfully submitted...")
    const obj={data:urldata.query}
    res.render('dashboard.ejs',obj)
})

//fallback routing
app.use((req, res) => {
    res.send("<h1>404 Page Not Found</h1>")
})

const HOST = '127.0.0.1'
const PORT = 3000
app.listen(PORT, HOST, () => {
    console.log(`server is run on http://${HOST}:${PORT}`);

})