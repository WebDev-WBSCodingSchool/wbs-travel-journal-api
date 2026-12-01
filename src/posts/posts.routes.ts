import { Router } from 'express';
import { validateBody } from '#middleware';
import { createPost, deletePost, getAllPosts, getSinglePost, updatePost } from './posts.controller.ts';
import { postSchema } from './posts.schemas.ts';

export const postRoutes = Router();

postRoutes.route('/').get(getAllPosts).post(validateBody(postSchema), createPost);

postRoutes.route('/:id').get(getSinglePost).put(validateBody(postSchema), updatePost).delete(deletePost);
