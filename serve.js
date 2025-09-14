// 先用npm install express用于把打包的项目部署
const express=require("express")
const app=express()
app.use(express.static("./dist"))
// 在服务端解决跨域问题
// const cors=require("cors")
// app.use(cors())
app.listen(80,"192.168.45.119",()=>{
    console.log("load success...");
})
// 用node serve.js 开始部署
// 用192.168.45.191部署