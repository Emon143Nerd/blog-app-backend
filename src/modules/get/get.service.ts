import { prisma } from "../../lib/prisma"

const getPosts = async()=>{
    const result = await prisma.post.findMany()
}

export const getService={
    getPosts
}