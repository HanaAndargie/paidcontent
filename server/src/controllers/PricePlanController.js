import PricePlanModel from "../models/Priceplan.js";
import dotenv from "dotenv"
import Stripe from "stripe"

dotenv.config()
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const PLAN_PRICES = {
    basic:'price_1SHqaGIwgu32YJUxc2jssPQy',
    pro: 'price_1SHqWnIwgu32YJUxWEtQMFdR',
    premium: 'price_1SHqX9Iwgu32YJUxogxoJPtA',
}

const Payforplan = async (req, res) => {
  try {
    const creator_id = req.userId;
    const { plan } = req.body;

    if (!plan) {
      return res.status(400).json({ message: "Plan type is required" });
    }

    const existingPlan = await PricePlanModel.findOne({ creator: creator_id });

    if (existingPlan && existingPlan.plan === plan) {
      return res
        .status(410)
        .json({ message: "This plan already exists. Consider updating instead." });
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
        success_url: `https://paid.johnzee.site/plan/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `https://paid.johnzee.site/subscription/cancel`,            
        metadata: {
          creatorID: creator_id,
          plan,
        },
      })

    return res.status(200).json({ url: session.url })

  } catch (error) {
    console.error("Error in Payforplan:", error);
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const PaymentSuccessfull = async (req,res)=> {
    try {
        const { session_id } = req.query

        if (!session_id) return res.status(400).json({ message: "No session ID provided" })

            const session = await stripe.checkout.sessions.retrieve(session_id)
            if (!session || session.payment_status !== 'paid') {
              return res.status(400).json({ message: "Payment not completed" })
            }
            const {creatorID, plan } = session.metadata
            
        // upgrading the plan
        const existingPlan = await PricePlanModel.findOne({ creator: creatorID });
    
        if (existingPlan) {
            existingPlan.plan = plan;
            await existingPlan.save();
            return res.status(200).json({
            message: "Plan updated successfully",
            plan: existingPlan,
            });
        }
    
        const newPlan = await PricePlanModel.create({
            plan,
            creator: creatorID,
        });
    
        return res.status(201).json({
            message: "Plan created successfully",
            plan: newPlan,
        });
    } catch (error) {
        
    }
}

export {Payforplan, PaymentSuccessfull};
