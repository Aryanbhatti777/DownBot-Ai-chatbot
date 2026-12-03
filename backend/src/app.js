import { config } from "./config/env.js";
import cookieParser from "cookie-parser";
import express from "express";
import morgan from "morgan";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { notFoundMiddleware } from "./middleware/notFound.middleware.js";
import routes from "./routes/index.routes.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// cors

const corsOptions = {
    origin: "https://down-bot-ai-chatbot-i2k6.vercel.app", 
    credentials: true,
    methods: ['GET', 'POST', 'DELETE']
}

app.use(cors(corsOptions));

app.use(cookieParser());
app.use(morgan(config.nodeEnv === "production" ? "combined" : "dev"));
app.use("/api/v1", routes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
