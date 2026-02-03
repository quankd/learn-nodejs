import { Request , Response , NextFunction } from "express";
import jwt from 'jsonwebtoken';

declare global {
    interface JwtPayLoad {
        email: string;
        userId: string
    }
    namespace Express{
        interface Request {
            currentUser?: JwtPayLoad
    }
    }
}
export const currentUser = (req: Request , res: Response , next: NextFunction) => {
    if (!req.session?.jwt) {
        return next();
    }
    try {
        const payLoad = jwt.verify(req.session.jwt , process.env.JWT_KEY!)as JwtPayLoad ;
        req.currentUser = payLoad;
    } catch (err) {
        return next(err)
    }
    
    next();
}