import type {
  Request,
  Response,
  NextFunction,
} from "express";

import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import { env } from "../config/env.js";

export const protect = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies?.token;

  if (typeof token !== "string" || !token) {
    res.status(401).json({
      message: "Authentication required",
    });
    return;
  }

  try {
    const decoded = jwt.verify(
      token,
      env.JWT_SECRET,
      {
        algorithms: ["HS256"],
      }
    );

    if (
      typeof decoded === "string" ||
      typeof decoded.userId !== "string" ||
      !mongoose.isValidObjectId(decoded.userId)
    ) {
      throw new Error("Invalid token payload");
    }

    res.locals.userId = decoded.userId;
  } catch {
    res.status(401).json({
      message: "Invalid or expired session",
    });
    return;
  }

  next();
};