import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import Content from "../models/content.js";
import User from "../models/user.js";


const getAllcontents = async (req,res)=>{
    try {
        const username = req.params.username;
        const creator = await User.findOne({ username });
        if (!creator) return res.status(404).json({ message: "creator not found" });

        const contents = await Content.find({ creator: creator._id }).select('-fileUrl');
        if(contents.length === 0){
            return res.status(404).json("No content found")
        }
        return res.json(contents);

      } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}

const getAcontent = async (req, res) => {
    try {
      const { username, id } = req.params;
  
      const creator = await User.findOne({ username });
      if (!creator) return res.status(404).json({ message: "Creator not found" });
  
      const content = await Content.findOne({ _id: id, creator: creator._id });
      if (!content) return res.status(404).json({ message: "Content not found" });
  
      const match = content.fileUrl.match(/upload\/(?:v\d+\/)?([^\.]+)\.\w+$/);
      const publicId = match ? match[1] : null;
      
      if (!publicId) {
        return res.status(400).json({ message: "Invalid Cloudinary file URL" });
      }

      // Generates a signed URL valid for 60 seconds
      const signedUrl = cloudinary.url(publicId, {
        resource_type: "video",
        type: "upload",
        sign_url: true,
        expires_at: Math.floor(Date.now() / 1000) + 60,
      });     
      res.json({ url: signedUrl });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };
  
const createContent = async (req, res) => {
    try {
      const {title , description , contentType,requiredPlan} = req.body
      const creator = await User.findById(req.userId);
      if(!creator){
        return res.json("No creator found")
      }
      if (!req.file) return res.status(400).json({ message: "No file uploaded" });

      const streamUpload = (req) => {
        return new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "content", resource_type: contentType },
            (error, result) => {
              if (result) resolve(result);
              else reject(error);
            }
          );
          streamifier.createReadStream(req.file.buffer).pipe(stream);
        });
      };
      const result = await streamUpload(req);

      const new_content = new Content({
          creator: creator._id,
          title,
          description,
          contentType,
          requiredPlan,
          fileUrl: result.secure_url,
          publicId: result.public_id,
          thumbnailUrl: result.thumbnail_url || null  //cloudinary.url(result.public_id, { width: 300, height: 200, crop: "fill" })
      });

      await new_content.save()
      return res.status(201).json(new_content);

    } catch (error) {
      return res.status(500).json({ message: "Server error", error: error.message });
    }
  };

const editContent = async (req,res)=>{
      try {
        const {title , description,requiredPlan} = req.body
        const id = req.params.id
        
        const content = await Content.findOneAndUpdate(
          { _id: id, creator: req.userId },
          { title, description, requiredPlan },
          { new: true }
        );
        
        if(!content){
          return res.json("content not found")
        }
        return res.json(content)

      } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
      }
  }

const deleteContent = async (req,res)=>{
    try {
      const id = req.params.id
      const result = await Content.findOneAndDelete({ _id: id, creator: req.userId });
      if (!result) {
        return res.status(404).json({ message: "Content not found" });
      }
      return res.json("deleted sucessfully !!")

    } catch (error) {
      return res.status(500).json({ message: "Server error", error: error.message });
    }
  }

export { getAllcontents , getAcontent , createContent, editContent ,deleteContent};