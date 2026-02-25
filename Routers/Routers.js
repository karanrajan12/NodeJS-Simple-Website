const express=require('express');
const routers=express.Router();
const path=require('path');
const bodyparser=require('body-parser');
routers.use(bodyparser.urlencoded());
routers.get('/home',(req,res)=>{
    console.log('Home Page')
    res.sendFile(path.join(__dirname,'../','HtmlPages','Home.html'));
});
routers.get('/about',(req,res)=>{
    console.log('About Page')
    res.sendFile(path.join(__dirname,'../','HtmlPages','About.html'));
})
routers.get('/services',(req,res)=>{
    console.log('Service Page')
    res.sendFile(path.join(__dirname,'../','HtmlPages','Services.html'));
})
routers.get('/contact',(req,res)=>{
    console.log('Contact Page')
    res.sendFile(path.join(__dirname,'../','HtmlPages','Contact.html'));
})
routers.post('/contact',(req,res)=>{
    console.log('Contact Page')
    res.sendFile(path.join(__dirname,'../','HtmlPages','Contact.html'));
})
module.exports=routers;