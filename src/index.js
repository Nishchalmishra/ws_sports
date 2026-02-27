import express from "express"
import dotenv from "dotenv"
import matchRouter from "./routes/match.route.js"
import http from "http"
import { attachWebSocketServer } from "./ws/server.js"


dotenv.config()
const app = express()
const server = http.createServer(app)

app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello World")
})

app.use("/matches", matchRouter)

const { broadCastMatchCreated } = attachWebSocketServer(server)
app.locals.broadCastMatchCreated = broadCastMatchCreated   

server.listen(process.env.PORT,process.env.HOST, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
})