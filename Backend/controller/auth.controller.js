import express from "express";
import { collection, existEmail, generateToken, getPass, hashPassword, insertData } from "../model/auth.model.js";
import bcrypt from "bcrypt";
import { ObjectId } from "mongodb";

// import { authMiddleware } from "../middleware/auth.middleware.js";
const router = express.Router();

router.post("/done", async (req, res) => {
  try {
    const { firstname, lastname, email, mobileno, password } = req.body;

    const checkEmail = await existEmail(email);

    if (checkEmail) {
      return res.status(400).json({ msg: "Email already exists" }); // 👈 send response
    }

    const hashOne=await hashPassword(password);
    await insertData(firstname, lastname, email, mobileno, hashOne);

    return res.status(201).json({ msg: "Data inserted successfully" });
  } catch (error) {
    console.error("❌ Error in /done route:", error.message);
    return res.status(500).json({ msg: "Server error" });
  }
});

router.post('/data',async(req,res)=>{
    console.log(req.body);
    const{email,password}=req.body;

    const checkEmail = await existEmail(email);

    if(checkEmail){
        const checkPassword=await getPass(email);

        const valid=await bcrypt.compare(password,checkPassword);

        if(valid){
            res.status(201).json({
              msg:"login successfully",
              token:await generateToken({email,password}),
            });
        }
        else{
            return res.status(404).json({msg:"invalid password"});
        }

    }
    else{
        return res.status(404).json({msg:"invalid credentials"});
    }

        // console.log(checkPassword);


    }
)

// router.get('/user',authMiddleware,async(req,res)=>{
//   try{
//     const userData=await req.user;
//     console.log(userData);
//     res.status(201).json({msg:userData});
//   }
//   catch(error){
//     console.log("error from the user route");
//   }
// })

// export const authFetch=router;

// router.get('/getData',async(req,res)=>{
//   const data=collection.find();

//   if(data){
//     res.status(201).json(data);
//   }
//   else{
//     res.status(404).json({msg:"data is not present"});
//   }
// });

router.get('/getData',async (req, res) => {


  try {
    const data = await collection.find().toArray(); // ✅ get documents

    if (data.length > 0) {
      res.status(200).json(data);
    } else {
      res.status(404).json({ msg: "data is not present" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "server error" });
  }
});


router.delete('/:id',async(req,res)=>{
  const id=req.params.id;
  await collection.deleteOne({ _id: new ObjectId(id) });
  return res.json({msg:"id deleted successfully"});
})



// router.get('/:id',async(req,res)=>{
//   const id=req.params.id;
//   const data=await collection.findOne({_id:new ObjectId(id)});
//   return res.status(200).json({msg:data});
// })

// backend route
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    console.log("Looking for user with id:", id);

    let data;
    try {
      data = await collection.findOne({ _id: new ObjectId(id) });
    } catch (err) {
      // fallback if ID is not a valid ObjectId
      data = await collection.findOne({ _id: id });
    }

    if (!data) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.status(200).json({ msg: data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.patch('/:id',async(req,res)=>{
  const id=req.params.id;
  const data=req.body;

  const result = await collection.updateOne(
      { _id: new ObjectId(id) },      
      { $set: data }                      
    );

  if(result){
    res.status(200).json({msg:"data updated successfully"});
  }
  else{
    res.status(404).json({msg:"data not get updated"});
  }
})

export const authUpdate=router;
export const authEdit=router;
export const authDelete=router;
export const authAllData=router;
export const authRegister = router;
export const authLogin=router;
