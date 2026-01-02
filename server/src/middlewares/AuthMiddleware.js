import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET

const authMiddleware = (req ,res ,next)=>{
    const token = req.cookies.accessToken;

    if (!token) {
      return res.status(401).json({ message: "Access denied: the token is not sent correctly" });
    }

    jwt.verify(token, JWT_SECRET, (err , decoded)=>{
        if(err){
            return res.status(400).json('Invalid token')
        }
        req.userId = decoded.id
        req.userRole = decoded.role
        next()
    })
    return token
}

export default authMiddleware;