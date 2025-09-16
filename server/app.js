const express = require("express");
const app = express();
const cors = require("cors");

// Routes
const adminRoutes = require("./routes/admin.routes");
const seekerRoutes = require("./routes/seeker.routes");
const donorRoutes = require("./routes/donor.routes");
const applicationRoutes = require("./routes/application.routes");
const donationRoutes = require("./routes/donation.routes");
const trackingRoutes = require("./routes/tracking.routes")
const storiesRoutes = require("./routes/stories.routes")

// Webhook controller
const { handleStripeWebhook } = require("./controllers/donation.controller");

const corsOptions = {
  origin: [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://app.givewithhaji.com",
    "https://api.givewithhaji.com",
    "https://givewithhaji.com"
  ],
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.post("/api/donations/webhook", handleStripeWebhook);

// ✅ JSON parsing for all other routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Register routes
app.use("/api/donations", donationRoutes);
app.use("/application", applicationRoutes);
app.use("/admin", adminRoutes);
app.use("/seeker", seekerRoutes);
app.use("/donor", donorRoutes);
app.use("/tracking", trackingRoutes);
app.use("/stories", storiesRoutes);

// Test endpoint
app.get("/", (req, res) => {
  res.send("Hello World - Server Running!");
});

module.exports = app;
