import { Request, Response } from "express"
import { postService } from "./post.service"
import { PostStatus } from "../../../generated/prisma/enums"
import paginationSortingHelper from "../../helpers/paginationSortingHelper"
import { UserRole } from "../../middlewares/auth"


const createPost  = async(req:Request,res:Response)=>{
   try{
    const user = req.user
    if(!user){
        return res.status(400).json({
        error: "Unauthorized",
    })
    }
    console.log("BODY:", req.body);
    const result = await postService.createPost(req.body, user.id as string);
    res.status(201).json(result)
   }catch (error: any) {
  console.log("FULL ERROR:", error); // 👈 MUST

  res.status(400).json({
    error: "post creation failed",
    message: error.message,   // 👈 this is key
    meta: error.meta || null  // optional
  });
}
}

//* get posts
const getAllPost = async(req:Request, res: Response)=>{
    try{
        const {search} = req.query

        const searchString = typeof search  === 'string' ? search : undefined

        const tags = req.query.tags ? (req.query.tags as string).split(",") : [];

        const isFeatured = req.query.isFeatured
        ? req.query.isFeatured === 'true'? true :  req.query.isFeatured === 'true'? false : undefined
        : undefined

        const status = req.query.status as PostStatus | undefined

        const authorId = req.query.authorId as string | undefined

        const {page, limit, skip, sortBy, sortOrder} = paginationSortingHelper(req.query)

        const result = await postService.getAllPost({search: searchString, tags, isFeatured, status, authorId, page, limit, skip, sortBy,sortOrder})

        res.status(200).json(result)
    }catch(error){
        res.status(400).json({
            error: "post fetching failed",
            details: error
    })
    }
}

//* get post by id
const getPostById = async(req:Request, res:Response)=>{
    try{
        const {postId} = req.params;

        if(!postId || typeof postId !== 'string'){
            throw new Error("Post id is required")
        }

        const result = await postService.getPostById(postId)
        res.status(200).json(result)

    }catch(e){
        res.status(400).json({
            error: "fetching post failed",
            details: e
        })
    }
}

//* get logged in user's post
const getMyPosts = async(req:Request, res:Response)=>{
    try{
        const user = req.user;
        if(!user){
            throw new Error("You are unauthorized")
        }
        console.log("user data: ",user)
        const result = await postService.getMyPosts(user.id as string)
        res.status(200).json(result)

    }catch(e){
        res.status(400).json({
            error: "fetching post failed",
            details: e
        })
    }
}

//* update a post
const updatePost = async(req:Request, res:Response)=>{
    try{
        const user = req.user;
        if(!user){
            throw new Error("You are unauthorized")
        }
        const {postId} = req.params
        const isAdmin = user.role === UserRole.ADMIN
        console.log(user)
        const result = await postService.updatePost(postId as string, req.body, user.id, isAdmin )
        res.status(200).json(result)

    }catch(e){
        res.status(400).json({
            error: "post update failed",
            details: e
        })
    }
}


//* deleting a post
const deletePost = async(req:Request, res:Response)=>{
    try{
        const user = req.user;
        if(!user){
            throw new Error("You are unauthorized")
        }
        const {postId} = req.params
        const isAdmin = user.role === UserRole.ADMIN
        console.log(user)
        const result = await postService.deletePost(postId as string, user.id, isAdmin )
        res.status(200).json(result)

    }catch(e){
        res.status(400).json({
            error: "post deletion failed",
            details: e
        })
    }
}

const getStats = async(req:Request, res:Response)=>{
    try{
        const user = req.user;
        
        const result = await postService.getStats( )
        res.status(200).json(result)

    }catch(e){
        res.status(400).json({
            error: "stats fetching failed",
            details: e
        })
    }
}

export const postController = {
    createPost,
    getAllPost,
    getPostById,
    getMyPosts,
    updatePost,
    deletePost,
    getStats
}