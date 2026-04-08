import express, { Router } from 'express';
import { postController } from './post.controller';
import auth, { UserRole } from '../../middlewares/auth';

const router = express.Router();

//* see all posts
router.get("/", 
    postController.getAllPost
)

//* see all post by one user
router.get(
    "/my-posts",
    auth(UserRole.USER, UserRole.ADMIN),
    postController.getMyPosts,
)

//* stats

router.get(
    "/stats",
    auth(UserRole.ADMIN),
    postController.getStats
)

//* see post by id
router.get(
    "/:postId",
    postController.getPostById
)

//* create post
router.post(
    "/",
    auth(UserRole.USER, UserRole.ADMIN),
    postController.createPost
)

//* update post
router.patch(
    "/:postId",
    auth(UserRole.USER, UserRole.ADMIN),
    postController.updatePost
)

//* deleting a post
router.delete(
    "/:postId",
    auth(UserRole.USER, UserRole.ADMIN),
    postController.deletePost
)



export const postRouter:Router = router;