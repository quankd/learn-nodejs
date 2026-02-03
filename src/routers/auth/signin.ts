import { Router, Request, Response, NextFunction } from "express";

import { User } from "../../models/user";

import { authenticationService, BadRequestError } from "../../../common";
import jwt from "jsonwebtoken";
const router = Router();

router.post(
  "/signin",
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return next(new BadRequestError("wrong credentials!  "));
    const isEqual = await authenticationService.pwdCompare(
      user.password,
      password,
    );
    if (!isEqual) return next(new BadRequestError("wrong credentials!"));
    const token = jwt.sign({ email, userId: user._id }, process.env.JWT_KEY!, {
      expiresIn: "10h",
    });

    req.session = { jwt: token };
    const data = { email: user.email, userId: user._id };
    console.log('data', data);
    res.status(200).send(data);
    console.log("signin successful");
  },
);

export { router as signinRouter };
