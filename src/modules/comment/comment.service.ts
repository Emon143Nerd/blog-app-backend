import { CommentStatus } from "../../../generated/prisma/enums"
import { prisma } from "../../lib/prisma"

const createComment = async (payload:{
  content: string,
  authorId: string,
  postId: string,
  parentId?: string   
})=>{
    await prisma.post.findUniqueOrThrow({
        where:{
            id: payload.postId
        }
    })

    if(payload.parentId){
        await prisma.comment.findUniqueOrThrow({
            where: {
                id: payload.parentId
            }
        })
    }
    return await prisma.comment.create({
        data: payload
    })
}

const getCommentById = async (id:string)=>{
    return await prisma.comment.findUniqueOrThrow({
        where:{
            id
        },
        include:{
            post:{
                select:{
                    id: true,
                    title:true
                }
            }
        }
    })
}

const getCommentsByAuthor = async (authorId:string)=>{
    console.log(authorId)
    return await prisma.comment.findMany({
        where:{
            authorId
        },
        orderBy:{createdAt:"desc"},
        include:{
            post:{
                select:{
                    id:true,
                    title:true
                }
            }
        }
    })
}


//* delete own comment only -> login, check comment own or not, 
const deleteComment = async (commentId: string, authorId:string) =>{
    const commentData = await prisma.comment.findFirst({
        where:{
            id: commentId,
            authorId
        },
        select:{
            id:true
        }
    })
    if(!commentData){
        throw new Error("Your provided input is invalid!")
    }

    return await prisma.comment.delete({
        where:{
            id: commentData.id
        }
    })
}

//* update comment
// require authId, commentId, updatedData
const updateComment = async (commentId:string, data:{content?:string, status?:CommentStatus}, authorId:string)=>{
    const commentData = await prisma.comment.findFirst({
        where:{
            id: commentId,
            authorId
        },
        select:{
            id:true
        }
    })
    if(!commentData){
        throw new Error("Your provided input is invalid!")
    }

    return await prisma.comment.update({
        where:{
            id: commentId,
            authorId
        },
        data
    })
}

//* Admin control on comment
const moderateComment = async(id:string, data:{status:CommentStatus})=>{
    const commentData = await prisma.comment.findUniqueOrThrow({
        where:{
            id
        }
    })

    if(commentData.status === data.status){
        throw new Error(`Your provided status is (${data.status}) is already up to date`)
    }

    return await prisma.comment.update({
        where:{
            id
        },
        data
    })
}


export const CommentService ={
    createComment,
    getCommentById,
    getCommentsByAuthor,
    deleteComment,
    updateComment,
    moderateComment
}