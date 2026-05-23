import { Router } from "express";
import { createComment, findAllComments, getComment, updateCommentById } from "../controllers/commentController";
import { protect, restrictTo } from "../controllers/authController";

const router = Router({ mergeParams: true });

router
    .route('/')
    .post(
        protect,
        restrictTo('manager', 'user'),
        createComment
    )
    .get(protect, findAllComments)

router
    .route('/:id')
    .get(protect, getComment)
    .patch(protect, updateCommentById)

module.exports = router;