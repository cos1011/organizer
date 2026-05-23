import { Router } from "express";
import { createUser, updateUser, findAllUsers, findUser, deleteUser, getMe } from "../controllers/usersController";
import {restrictTo, protect, login, forgotPassword, resetPassword, changeCurPassowordLoggedIn, updateUserData } from "../controllers/authController";
import { createComment } from "../controllers/commentController";

const commentRouter = require('../routes/commentRouter');

const router = Router();


router
    .use("/:userid/comments", commentRouter)

router
    .route("/me")
    .get(protect, getMe, findUser)

router
    .route('/')
    .post(createUser)
    .get(protect, restrictTo('admin'), findAllUsers)

router
    .route('/:id')
    .get(protect, findUser)
    .patch(updateUser)

router
    .route('/login')
    .post(login)

router
    .route('/security/reset-token')
    .post(forgotPassword)

router
    .route('/security/reset-password/:token')
    .patch(resetPassword)

router
    .route('/security/reset-cur-login-password')
    .patch(protect, changeCurPassowordLoggedIn)

router
    .route('/security/update-user-data/:id')
    .patch(protect, updateUserData)

router
    .route('/security/delete-user/:id')
    .patch(protect, deleteUser)

module.exports = router;