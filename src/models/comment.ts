import mongoose from "mongoose"

export interface CommentDoc extends mongoose.Document{
    content: string,
    author: mongoose.Types.ObjectId;
}

export interface CreateCommentDto{
    content: string,
    author: string;
}

export interface CommentModel extends mongoose.Model<CommentDoc>{
    build(dto: CreateCommentDto ): CommentDoc
}

const commentSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    }
});
commentSchema.statics.build = (createCommentDto: CreateCommentDto) => new Comment(createCommentDto)

const Comment = (mongoose.models.Comment as CommentModel) || mongoose.model<CommentDoc, CommentModel>('Comment', commentSchema)

export default Comment;