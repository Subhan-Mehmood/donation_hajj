const express = require("express");
const app = express();
const cors = require("cors");

// Routes
const adminRoutes = require("./routes/admin.routes");
const seekerRoutes = require("./routes/seeker.routes");
const donorRoutes = require("./routes/donor.routes");
const applicationRoutes = require("./routes/application.routes");
const donationRoutes = require("./routes/donation.routes");

// Webhook controller
const { handleStripeWebhook } = require("./controllers/donation.controller");

const corsOptions = {
  origin: [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://ckwgk0sos8cks0ckkcow0oc0.65.109.13.90.sslip.io",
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

// Test endpoint
app.get("/", (req, res) => {
  res.send("Hello World - Server Running!");
});

module.exports = app;
