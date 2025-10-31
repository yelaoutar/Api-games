import express from "express";

import redis from "../controllers/redis.js";
const router=express.Router();

router.delete("/logout",async(req,res)=>{
    const resfreshToken=req.body.token;

    await redis.del(resfreshToken)
    res.sendStatus(204);

})
export default router;