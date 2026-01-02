import User from "../models/user.js";
import Content from "../models/content.js";

const AllCreators = async (req, res) => {
    try {
      const creators = await User.find({ role: "creator" }).select("username name bio");
  
      const creatorsWithCounts = await Promise.all(
        creators.map(async (creator) => {
          const contentCount = await Content.countDocuments({ creator: creator._id });
          const creatorObj = creator.toObject();
          creatorObj.contentCount = contentCount;
          return creatorObj;
        })
      );
      res.status(200).json({ success: true, creators: creatorsWithCounts });
    } catch (error) {
      console.error("Error fetching creators:", error);
      res.status(500).json({ success: false, message: "Failed to fetch creators" });
    }
  };
  

const EachCreator = async (req,res) => {
    try {
        const username = req.params.username
        const creator = await User.findOne({username:username}).select("id username")
        if(!creator){
            return res.status(404).json({message:"creator not found"})
        }
        const content = await Content.find({creator:creator._id}).select("title thumbnailUrl requiredPlan description createdAt")
        res.status(200).json({ success: true, content:content ,  creator: creator, });

    } catch (error) {
        console.error("Error fetching the creator data:", error);
        res.status(500).json({ success: false, message: "Failed to fetch the creator data" });
    }
}

export {AllCreators,EachCreator}