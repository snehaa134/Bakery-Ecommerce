const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cookieParser = require("cookie-parser")
const connectDb = require("./config/db");
const userRouter = require("./routes/userRoutes");
const authRouter = require("./routes/authRoutes");
const adminAuthRouter = require("./routes/adminAuthRoutes");
const adminRouter = require("./routes/adminRoutes");
const categoryRouter = require("./routes/categoryRoutes");
const bannerRouter = require("./routes/bannerRoutes");
const productRouter = require("./routes/productRoutes");
const cartRouter = require("./routes/cartRouter");
const orderRouter = require("./routes/orderRoutes");
const themeRouter = require("./routes/festiveThemeRouter")
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: (origin, callback) => {
        const allowedOrigins = [
            process.env.FRONTEND_URL,
            process.env.FRONTEND_LIVE_URL
        ];

        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.log("Blocked by CORS:", origin);
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use("/", userRouter);
app.use("/", authRouter);
app.use("/", adminAuthRouter);
app.use("/", adminRouter);
app.use("/", categoryRouter);
app.use("/", bannerRouter);
app.use("/", productRouter);
app.use("/", cartRouter);
app.use("/", orderRouter);
app.use("/", themeRouter);
app.use("/uploads", express.static("uploads"));


connectDb();


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`server running on PORT ${PORT}`)
})

