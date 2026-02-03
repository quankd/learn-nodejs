import * as dotenv from 'dotenv'
dotenv.config();

import express from 'express'
import cors from 'cors'
import cookieSession from 'cookie-session';
import {
    newPostRouter,
    updatePostRouter,
    deletePostRouter,
    showPostRouter,
    addImagesRouter,
    deleteImagesRouter,

    newCommentRouter,
    deleteCommentRouter,
    signupRouter,
    signinRouter,
    currentUserRouter,
    signoutRouter

} from './routers'
import { requireAuth , currentUser, errorHandler , NotFoundError  } from '../common'
import { sign } from 'jsonwebtoken';


const app = express()

app.use(cors({
  origin: true,
  credentials: true,
}));

app.set('trust proxy', true);


app.use(express.json())

app.use(cookieSession({
    signed: false,
    secure: false,
    httpOnly: true,
    sameSite: 'lax',
}))

app.use(signupRouter)
app.use(signinRouter)
app.use(currentUserRouter)
app.use(signoutRouter)

app.use(currentUser);

app.use(requireAuth , newPostRouter)
app.use(requireAuth , updatePostRouter)
app.use(requireAuth , deletePostRouter)
app.use(requireAuth , addImagesRouter)
app.use(requireAuth , deleteImagesRouter)
app.use(showPostRouter)

app.use(requireAuth ,newCommentRouter)
app.use(requireAuth ,deleteCommentRouter)

app.all('*', (req, res, next) => {
    next(new NotFoundError())
})


app.use(errorHandler)

export { app } 