import { Request, Response } from "express";
import { error } from "node:console";
import { getService } from "./get.service";


const getPosts = async(req:Request, res:Response)=>{
    try{
        const result  =await getService.getPosts();
        res.status(201).json(result);
    }catch(error){
        res.status(400).json({
            error: "getting posts failed",
            details: error
        })
    }
}

export const getController ={
    getPosts
}