const http = require ("http")
const express = require ("express")
const cors = require ("cors")
const bodyParser = require("body-parser")


require ("dotenv").config()
require ("./config/db")


const app = express();
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || localhost;

app.use(express.json());
app.use(cors());
app.use(bodyParser.urlencoded({extended:true})) 


app.get("/",(req,res)=>{
  res.send("hello world")
})

const AuthRoutes = require ("./routes/AuthRoutes")
app.use("/auth",AuthRoutes)
const server = http.createServer(app,{})

server.listen(PORT,HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});

