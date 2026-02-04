import { Router , Request , Response, NextFunction } from "express";
import Comment from '../../models/comment'
import Post from '../../models/post'
import { BadRequestError } from "../../../common";
const router = Router()

router.post('/api/comment/new/:postId', async(req: Request, res: Response, next: NextFunction) =>{
    const { content } = req.body;
    const { postId } = req.params;
    console.log("da nhan dc request");
    if(!content){
        return next(new BadRequestError('content are required'))
    }
    if(!req.currentUser){
        return next(new BadRequestError('Not authenticated'))
    }
    
    const newComment = Comment.build({
        content,
        author: req.currentUser!.userId
    });

    await newComment.save()

    const updatedPost = await Post.findByIdAndUpdate(
        {_id: postId},
        { $push: { comments: newComment._id} },
        { new: true}
    )
    if(!updatedPost){
        return next(new BadRequestError('post not found'))
    }

    res.status(201).send(updatedPost);
})

export { router as newCommentRouter }