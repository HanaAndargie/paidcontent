import Subscription from "../models/subscription.js";
import User from "../models/user.js";
import Payment from "../models/payment.js"
import dotenv from "dotenv"
import Stripe from "stripe"

dotenv.config()
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const PLAN_PRICES = {
    premium: 'price_1SEQn1Iwgu32YJUxTywfntLN',
}
  
const subscribe = async (req,res)=>{
    try {
        const subID = req.userId
        const {username , plan } = req.body

        const subscriber = await User.findById(subID)
        if(!subscriber){
            return res.status(404).json({ message: "Subscriber not found",subscriber:subID })
        }
        
        const creator = await User.findOne({username:username})
        if(!creator){
            return res.status(404).json({ message: "creator not found" })
        }
        const existing = await Subscription.findOne({
            subscriber: subscriber._id,
            creator: creator._id,
            status: "active"
          });
          
        if (existing) {
            return res.status(430).json({ message: "You already have an active subscription to this creator." });
        }

        const session = await stripe.checkout.sessions.create({
            mode: 'subscription',
            payment_method_types: ['card'],
            line_items: [
              {
                price: PLAN_PRICES[plan],
                quantity: 1,
              },
            ],
            success_url: `https://paid.johnzee.site/subscription/success`,
            cancel_url: `https://paid.johnzee.site/subscription/cancel`,            
            metadata: {
              userId: subID,
              creatorID: creator._id.toString(),
              plan,
            },
          })
        res.status(200).json({ url: session.url })
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    } 
}

const cancelCheckout = async (req,res) => {
    return res.json("checkout cancelled")
}

const subscriptionSuccess = async (req, res) => {
  return res.json({
    message: "Subscription will activate automatically via webhook.",
  });
};

const mySubscription = async (req, res) => {
  try {
      const subID = req.userId;
      const subscriber = await User.findById(subID);
      if (!subscriber) {
          return res.status(404).json({ message: "Subscriber not found", subscriber: subID });
      }
      const subscriptions = await Subscription.find({ subscriber: subscriber._id })
          .populate('creator', 'username');
      const creators = subscriptions.map(sub => sub.creator);
      return res.status(200).json({ creators });

  } catch (error) {
      return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const mymembers = async (req, res) => {
  try {
      const creatorID = req.userId;
      const creator = await User.findById(creatorID);
      if (!creator) {
          return res.status(404).json({ message: "creator not found" });
      }
      const subs = await Subscription.find({
          creator: creator._id
      }).populate('subscriber', 'username email createdAt ');

      const cleaned = subs.map(s => ({
        username: s.subscriber.username,
        email: s.subscriber.email,
        createdAt: s.createdAt,
        plan:s.plan,  
        price : s.price     
      }));
    return res.status(200).json(cleaned);
  } catch (error) {
      return res.status(500).json({ message: "Server error", error: error.message });
  }
};


const cancelSubscription = async (req, res) => {
    try {
      const subscriptionID = req.params.id;
  
      const updatedPlan = await Subscription.findByIdAndUpdate(
        subscriptionID,
        { status: "cancelled" },
        { new: true }
      );
  
      if (!updatedPlan) {
        return res.status(404).json({ message: "Subscription not found" });
      }
  
      return res.json({ message: "You successfully unsubscribed!", subscription: updatedPlan });
    } catch (error) {
      return res.status(500).json({ message: "Server error", error: error.message });
    }
  };
  

const subscriptionWebhook = async (req, res) => {
    const sig = req.headers["stripe-signature"];

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error("Webhook error:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // First subscription completed
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const { userId, creatorID, plan } = session.metadata;
      
      console.log("sucessss")

      await Subscription.create({
        subscriber: userId,
        creator: creatorID,
        plan,
        price: 9.99,
        status: "active",
        stripeSubscriptionId: session.subscription,
        stripeCustomerId: session.customer,
        startDate: new Date(),
      });
    }

    // Monthly renewal paid
    if (event.type === "invoice.paid") {
      const invoice = event.data.object;

      const sub = await Subscription.findOne({
        stripeSubscriptionId: invoice.subscription,
      });

      if (sub) {
        await Payment.create({
          subscriptionId: sub._id,
          userId: sub.subscriber,
          amount: invoice.amount_paid / 100,
        });
      }
    }

    // Subscription cancelled in Stripe dashboard or failed renewal
    if (event.type === "customer.subscription.deleted") {
      const stripeSub = event.data.object;

      await Subscription.findOneAndUpdate(
        { stripeSubscriptionId: stripeSub.id },
        { status: "cancelled", endDate: new Date() }
      );
    }

    res.json({ received: true });
  }


export {subscriptionWebhook, subscribe , mySubscription , mymembers , cancelSubscription ,subscriptionSuccess ,cancelCheckout};