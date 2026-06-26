import express from "express"
import { DatabaseConnection, databaseSync } from "./databse/connection.js"
import "./databse/model/users.model.js"
import userRouter from "./module/user/user.controller.js"
import postRouter from "./module/posts/posts.controller.js"
import commentRouter from "./module/comments/comments.controller.js"
import dotenv from "dotenv"


dotenv.config({ path: "./config/.env" })

export const bootstrap = () => {

    const app = express()
    DatabaseConnection()
    databaseSync()

    app.use(express.json())

    app.use(userRouter)
    app.use(postRouter)
    app.use(commentRouter)
    app.listen(process.env.PORT, () => {
        console.log("server is running")
    })
}