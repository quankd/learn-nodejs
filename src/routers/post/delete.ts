import { Router, Request, Response, NextFunction } from "express";
import Post from "../../models/post";
import { BadRequestError, currentUser } from "../../../common";
import User, { UserDoc } from "../../models/user";
const router = Router();

router.delete(
  "/api/post/delete/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    if (!id) {
      return next(new BadRequestError("post id is required!"));
    }
    const existPost = await Post.findById(id);
    if (!existPost) {
      return next(new BadRequestError("post does not exist!"));
    }
    if (existPost?.author?.toString() !== req.currentUser?.userId) {
      return next(new BadRequestError("Bạn không có quyền!"));
    }
    try {
      await Post.findOneAndDelete({ _id: id });
    } catch (err) {
      next(new Error("post cannot be deleted! "));
    }
    const user = await User.findOneAndDelete(
      { _id: req.currentUser!.userId },
      { $pull: { posts: id } },
    );
    if (!user) return next(new Error());

    res.status(200).json({ user });
  },
);

export { router as deletePostRouter };
