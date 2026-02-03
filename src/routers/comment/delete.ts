import { Router, Request, Response, NextFunction } from "express"
import Post from "../../models/post"
import Comment from "../../models/comment"
import { BadRequestError } from "../../../common"
const router = Router()

router.delete('/api/comment/:commentId/delete/:postId', async(req: Request, res: Response, next: NextFunction)=> {
    const { postId, commentId } = req.params
    if(!commentId || !postId){
        return next(new BadRequestError('comment id and post id are required! '))
    }
    try {
        await Comment.findOneAndDelete({_id: commentId})
    } catch(err){
        return next(new Error('comment cannot be deleted! '))
    }

    const post = await Post.findOneAndUpdate({_id: postId}, { $pull: {comments: commentId} }, {new: true})
    if (!post) return next(new Error());

    res.status(200).json({ success: true, post })
})

export { router as deleteCommentRouter }