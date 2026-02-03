import { Router, Request, Response, NextFunction } from "express"
import Post from "../../models/post"

const router = Router()

router.get('/api/post/show/:id', async(req: Request, res: Response, next: NextFunction)=> {
    const { id } = req.params
    console.log("id:", id);
    if(!id){
        const allPosts = await Post.find();
        return res.status(200).send(allPosts)
    }

    const post = await Post.findOne({ _id: id}).populate('comments')

    console.log("post found:", post);
    res.status(200).send(post)

})

export { router as showPostRouter }