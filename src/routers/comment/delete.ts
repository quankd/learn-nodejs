import { Router, Request, Response, NextFunction } from "express";
import Post from "../../models/post";
import Comment from "../../models/comment";
import { BadRequestError } from "../../../common";
const router = Router();

router.delete(
  "/api/comment/:commentId/delete/:postId",
  async (req: Request, res: Response, next: NextFunction) => {
    const { postId, commentId } = req.params;

    if (!commentId || !postId) {
      return next(new BadRequestError("comment id and post id are required!"));
    }
    const deletedComment = await Comment.findOneAndDelete({ _id: commentId });

    if (deletedComment?.author?.toString() !== req.currentUser?.userId) {
      return next(new BadRequestError("Bạn không có quyền xóa comment này!"));
    }

    const post = await Post.findOneAndUpdate(
      { _id: postId },
      { $pull: { comments: commentId } },
      { new: true },
    );
    if (!post) return next(new Error());

    res.status(200).json({ success: true, post });
  },
);

export { router as deleteCommentRouter };
