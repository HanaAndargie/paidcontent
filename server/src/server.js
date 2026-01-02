import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import helmet from "helmet"
import mongoose from "mongoose"
import cookieParser from "cookie-parser"
import ratelimit from "express-rate-limit"
import Authroute from "./routes/AuthRoutes.js"
import CreatorRoute from "./routes/CreatorRoutes.js"
import ContentRoute from "./routes/ContentRoutes.js"
import SubscriptionRoute from "./routes/SubscriptionRoutes.js"
import PricePlanRoute from "./routes/PricePlanRoutes.js"
import { subscriptionWebhook } from "./controllers/SubscriptionController.js"
import bodyParser from "body-parser"
 
dotenv.config()
const PORT = process.env.PORT || 5001
const DB_URL = process.env.DB_URL

const globalLimiter = ratelimit({
  windowMs: 60 * 1000, 
  max: 100,
  message: "Too many requests, please try again later."
});
const corsOptions = {
  origin: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true, 
};

const app = express();

// Middlewares
app.use(cors(corsOptions))
app.use(helmet())
app.use(cookieParser())
app.use(globalLimiter)

app.post(
  "/api/subscription/webhook",
  bodyParser.raw({ type: "application/json" }),
  subscriptionWebhook
);

app.use(express.json())



// Routes
app.use("/api/auth/", Authroute)
app.use("/api/content/",ContentRoute )
app.use("/api/subscription/",SubscriptionRoute)
app.use("/api/creators",CreatorRoute)
app.use("/api/plan/",PricePlanRoute)


mongoose
  .connect(DB_URL)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
