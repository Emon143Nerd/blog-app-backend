import express from 'express';
import { getController } from './get.controller';

const router = express.Router();

//* create router for get

router.get("/", getController.getPosts);

export const  getRouter = router;