import express from "express";
import { postRouter } from "./modules/post/post.router";
import { getRouter } from "./modules/get/get.router";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";
import cors from 'cors';
import { commentRouter } from "./modules/comment/comment.router";
import errorHandler from "./middlewares/globalErrorHandler";
import { notFound } from "./middlewares/notFound";

const app = express();

app.use(cors({
    origin: process.env.APP_URL || "http://localhost:4000", //* client side URL
    credentials: true
}))

// 🔥 FIRST parse JSON
app.use(express.json());

// 🔥 THEN auth
app.use('/api/auth', toNodeHandler(auth));

app.use("/posts", postRouter);
app.use("/comments", commentRouter);

app.use("/", getRouter);

app.use(notFound)

app.use(errorHandler)

export default app;