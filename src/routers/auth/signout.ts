import {Router, Response, Request, NextFunction} from "express";

const router = Router()

router.post('/signout' , (req: Request, res: Response, next: NextFunction) => {
    req.session = null;
    res.send('signout successfully ');
    console.log("signout successfully! ")
})

export { router as signoutRouter }