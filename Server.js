const express=require('express');
const app=express();
const port=8080;
const path=require('path');
const routers=require('./Routers/Routers.js');

app.use(routers);
app.use((req,res,next)=>{
    console.log('Invalid Request')
    res.sendFile(path.join(__dirname,'HtmlPages','404page.html'));
    res.status(404);
})
app.listen(port,function(error){
    if(error){
        console.log("Error While Listening to Port : "+port);
    }
    else{
        console.log("Server Started Listening to port : "+port);
    }
});