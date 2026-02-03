import {Router, Response, Request, NextFunction} from "express";

const router = Router()

router.post('/signout' , (req: Request, res: Response, next: NextFunction) => {
    req.session = null;
    res.send({});
})

export { router as signoutRouter }