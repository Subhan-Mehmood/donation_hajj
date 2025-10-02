const Stripe = require("stripe");
const getRawBody = require("raw-body"); // ✅ new package
const Donation = require("../models/donation.model");
const Application = require("../models/application.model");
const donorModel = require("../models/donor.model");
const applicationModel = require("../models/application.model");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const MONTHLY_PRICE_IDS = {
  10: process.env.PRICE_ID_10,
  20: process.env.PRICE_ID_20,
  30: process.env.PRICE_ID_30,
};

// ---------------------------
// Create Checkout Session
// ---------------------------
const createCheckoutSession = async (req, res) => {
  try {
    // checking origin of request
    const origin = req.headers.origin || process.env.CLIENT_URL;
     console.log("Request Origin:", origin);

    const { applicationId, donorId, amount, recurring } = req.body;
  
    const application = await Application.findById(applicationId);
    const donorData = await donorModel.findById(donorId);

    console.log(donorData)
    
    if (!application || application.status !== "approved")
      return res.status(404).json({ message: "Approved application not found" });

    let line_items;
    if (recurring === "monthly") {
      const priceId = MONTHLY_PRICE_IDS[amount];
      if (!priceId)
        return res.status(400).json({ message: "Invalid subscription amount" });
      line_items = [{ price: priceId, quantity: 1 }];
    } else {
      line_items = [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: application.fullName || "Donation Case",
              description: `Donation for ${application.fullName}

              Travel Type:${application.travelType}
               
              Total Requested Amount:${application.requestedAmount}`
              
              ,
            },
            unit_amount: parseInt(amount) * 100,
          },
          quantity: 1,
        },
      ];
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: recurring === "monthly" ? "subscription" : "payment",
      line_items,
      metadata: {
        donorId,
        applicationId,
        donorName: donorData.fullname,
        applicantName: application.fullName,
        recurring: recurring || "one_time",
        amount: amount.toString(),
      },
     success_url: `${origin}/donor/success?session_id={CHECKOUT_SESSION_ID}`,
     cancel_url: `${origin}/donor/cancel`,
    });

   
    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("❌ Error in createCheckoutSession:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ---------------------------
// Stripe Webhook Handler
// ---------------------------
const handleStripeWebhook = async (req, res) => {
  try {
   
    const rawBody = await getRawBody(req); // ✅ Get raw body buffer
    
    const sig = req.headers["stripe-signature"];
   
    let event;
    try {
      event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
      
    } catch (err) {
      console.error("❌ Webhook signature verification failed:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle checkout completed
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
    
     //  const existingDonation = await Donation.findOne({ stripeSessionId: session.id });
     // if (existingDonation) return res.status(200).send();
      console.log(session.metadata)

      const donation = new Donation({
        donorId: session.metadata.donorId,
        donorName: session.metadata.donorName,
        applicationId: session.metadata.applicationId,
        applicantName: session.metadata.applicantName,
        amount: session.amount_total / 100,
        currency: session.currency || "usd",
        stripeSessionId: session.id,
        stripePaymentId: session.payment_intent || null,
        subscriptionId: session.subscription || null,
        recurring: session.metadata.recurring,
        status: "completed",
      });

      await donation.save();

      if (session.metadata.recurring === "one_time" || session.subscription) {
        await Donation.findByIdAndUpdate(session.metadata.applicationId, {
          $inc: { collectedAmount: donation.amount, donorCount: 1 },
        });
      }
      if (session.metadata.recurring === "one_time" || session.subscription) {
        await applicationModel.findByIdAndUpdate(session.metadata.applicationId, {
          $inc: { collectedAmount: donation.amount, donorCount: 1 },
        });
      }

      
    }

    // Handle recurring subscription payment
    if (event.type === "invoice.payment_succeeded") {
      const invoice = event.data.object;
      const subscriptionId = invoice.subscription;
      

      const existingDonation = await Donation.findOne({ subscriptionId });
      if (!existingDonation) return res.status(200).send();

      const existingInvoice = await Donation.findOne({
        stripePaymentId: invoice.payment_intent,
        subscriptionId,
      });
      if (existingInvoice) return res.status(200).send();

      const newDonation = new Donation({
        donorId: existingDonation.donorId,
        donorName: existingDonation.donorName,
        applicationId: existingDonation.applicationId,
        applicantName: existingDonation.applicantName,
        amount: invoice.amount_paid / 100,
        currency: invoice.currency,
        stripePaymentId: invoice.payment_intent,
        subscriptionId,
        recurring: "monthly",
        status: "completed",
      });

      await newDonation.save();

      const updateData = { $inc: { collectedAmount: invoice.amount_paid / 100 } };
      if (invoice.billing_reason === "subscription_create")
        updateData.$inc.donorCount = 1;

      await Application.findByIdAndUpdate(existingDonation.applicationId, updateData);
      await Donation.findByIdAndUpdate(existingDonation.applicationId, updateData);
      
    }

    // Subscription cancelled
    if (event.type === "customer.subscription.deleted") {
      console.log("❌ Subscription cancelled:", event.data.object.id);
    }

    res.status(200).send();
  } catch (err) {
    console.error("❌ Error in webhook handler:", err);
    res.status(500).send("Webhook handler failed");
  }
};

// ---------------------------
// Verify Session
// ---------------------------
const verifySession = async (req, res) => {
  const { session_id } = req.query;
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
   
    if (session.payment_status === "paid") {
      const donation = await Donation.findOne({ stripeSessionId: session_id });
      if (!donation)
        return res.status(404).json({ success: false, message: "Donation not found" });
      return res.json({ success: true, donation });
    } else {
      return res.json({ success: false, message: "Payment not completed" });
    }
  } catch (err) {
    console.error("❌ Error verifying session:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const GetHistory = async (req , res) =>{
  const {donorId} = req.params
 
  if(!donorId) {
    console.log('Donor Id is missing')
  }
  const history = await Donation.find({donorId:donorId})
  
   if(!history) {
    console.log('donations is missing or donor  Id is wrong')
  }
  return res.status(200).json({
    history,
    Message:"success"
  })
}
const getDonations = async (req,res)=>{
  try {
    const Donations = await Donation.find();
    res.status(200).json(Donations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
}
module.exports = {
  createCheckoutSession,
  handleStripeWebhook,
  verifySession,
  GetHistory,
  getDonations
};
