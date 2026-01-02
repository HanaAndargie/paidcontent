import Subscription from "../models/subscription.js"
import User from "../models/user.js"
import Content from "../models/content.js"

const SubscriptionMiddleware = async (req,res,next)=>{
    try {
        const userId = req.userId
        const { username, id } = req.params;

        const creator = await User.findOne({ username });
        if (!creator) return res.status(404).json({ message: "creator not found" });

        const isfree = await Content.findOne({
            creator:creator._id,
            _id:id,
            requiredPlan:"free"
        })
        if(isfree){
            return next();
        }
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({ message: "User not found" })

        }
        if (user.role === "creator" && creator._id == req.userId){
            return next();
        } 

        const activeplan = await Subscription.findOne({
            subscriber:user._id,
            creator:creator._id,
            status:"active",
        })

        if(!activeplan){
            return res.status(403).json({ message: "Subscribe to access this content" });
        }        
        // If the user has active subscription skip check
        next();

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}

export default SubscriptionMiddleware;