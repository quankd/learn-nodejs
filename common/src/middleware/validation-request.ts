import { Request , Response , NextFunction } from "express";
import { validationResult } from "express-validator";
import { RequestValidationError } from "../errors/request-validation-error"
export const validationRequest = (req: Request , res: Response , next: NextFunction) => {
    const errors = validationResult(req);
    console.log("asdads", errors.array())
    if(!errors.isEmpty()){
        return next(new RequestValidationError(errors.array()))
    }
    next();
}