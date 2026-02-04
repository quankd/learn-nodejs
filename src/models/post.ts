import mongoose from "mongoose";
import {CommentDoc} from "./comment";

export interface PostDoc extends mongoose.Document{
    title: string,
    content: string,
    images: Array<{ src: string }>,
    comments: mongoose.Types.ObjectId[]; //Array<CommentDoc>
    author: mongoose.Types.ObjectId;
}

export interface CreatePostDto{
    title: string,
    content: string
    images: Array<{ src: string }>
    author: string;    
}

export interface PostModel extends mongoose.Model<PostDoc>{
    build(dto: CreatePostDto): PostDoc
}

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    images: [
        {
            src: { type: String , required: false}
        }
    ],
    comments: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Comment'

        }
    ],
    author: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

postSchema.statics.build = (createPostDto: CreatePostDto) => new Post(createPostDto)


const Post = (mongoose.models.Post as PostModel) ||
  mongoose.model<PostDoc, PostModel>('Post', postSchema);


export default Post;