import { Request, Response, NextFunction, Router } from "express";
import Post from "../../models/post";
import { BadRequestError, currentUser } from "../../../common";
const router = Router();

router.post(
  "/api/post/update/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params as {id: string} ;

    const { title, content } = req.body;

    const post = await Post.findById(id);
    if (!post) {
      return next(new BadRequestError("post not found!"));
    }

    if (post.author.toString() !== req.currentUser?.userId) {
      return next(
        new BadRequestError("Ban khong co quyen update bai dang nay!"),
      );
    }
    const updatedPost = await Post.findOneAndUpdate(
      { _id: id},
      { $set: { title, content } },
      { new: true },
    );

    res.status(200).send(updatedPost);
  },
);

export { router as updatePostRouter };
