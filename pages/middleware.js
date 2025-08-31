import express from "express";
const app = express();


function CheckRoute(req, resp, next) {
    console.log(req.url);
    next();
}

app.use(CheckRoute)

app.get("/",(req, resp)=> {
    resp.send("Homepage")
});

app.get("/Users",(req, resp)=> {
    resp.send("Userspage")
});

app.get("/Products",(req, resp)=> {
    resp.send("Productspage")
});
app.listen(3200)