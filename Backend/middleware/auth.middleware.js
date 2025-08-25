// import jwt from "jsonwebtoken";
// import { collection } from "../model/auth.model.js";

// export const authMiddleware=async(req,res,next)=>{
//     const token=req.header('Authorization');

//     if(!token){
//         return res.status(201).json({msg:"Unauthorized HTTP, Token not provided"});
//     }

//     const jwtToken=token.replace("Bearer","").trim();
//     console.log('token form auth middleware ',token);

//     try{
//         const isVerified=jwt.verify(jwtToken,'asdf');
//         console.log(isVerified);

//         const userData=await collection.findOne({email:isVerified.email});
//         console.log(userData);

//         req.user=userData;
//         req.token=token;
//         // req.userID=userData._id
//     }
//     catch(error){
//         return res.status(401).json({msg:"Unauthorized. Invalid token"});
//     }
//     next();
// }

export const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ msg: "Unauthorized: Token not provided" });
  }

  const jwtToken = token.replace("Bearer", "").trim();
  console.log("token from auth middleware:", jwtToken);

  try {
    const isVerified = jwt.verify(jwtToken, "asdf");
    console.log("verified data:", isVerified);

    const userData = await collection.findOne({ email: isVerified.email });

    if (!userData) {
      return res.status(401).json({ msg: "Unauthorized: User not found" });
    }

    req.user = userData;
    req.token = jwtToken;
    next();
  } catch (error) {
    return res.status(401).json({ msg: "Unauthorized: Invalid token" });
  }
};
