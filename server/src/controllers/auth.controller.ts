import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { User } from "../models/user.models.js";

import {
  registerSchema,
  loginSchema,
} from "../schemas/auth.schema.js";

const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

const createSession = (
  res: Response,
  userId: string
) => {
  const token = jwt.sign(
    { userId },
    env.JWT_SECRET,
    {
      expiresIn: "7d",
      algorithm: "HS256",
    }
  );

  res.cookie("token", token, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const register = async (
  req: Request,
  res: Response
) => {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      message: "Invalid registration details",
      errors: result.error.issues,
    });
    return;
  }

  const { name, email, password } = result.data;

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      res.status(409).json({
        message: "Email already registered",
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(
      password,
      12
    );

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    createSession(res, user.id);

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      res.status(409).json({
        message: "Email already registered",
      });
      return;
    }

    console.error("Registration failed:", error);

    res.status(500).json({
      message: "Registration failed",
    });
  }
};

export const login = async (
  req: Request,
  res: Response
) => {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      message: "Invalid login details",
    });
    return;
  }

  const { email, password } = result.data;

  try {
    const user = await User.findOne({ email })
      .select("+password");

    if (
      !user ||
      !(await bcrypt.compare(password, user.password))
    ) {
      res.status(401).json({
        message: "Invalid email or password",
      });
      return;
    }

    createSession(res, user.id);

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login failed:", error);

    res.status(500).json({
      message: "Login failed",
    });
  }
};

export const logout = (
  _req: Request,
  res: Response
) => {
  res.clearCookie("token", cookieOptions);

  res.status(200).json({
    message: "Logout successful",
  });
};

export const getMe = async (
  _req: Request,
  res: Response
) => {
  try {
    const user = await User.findById(
      res.locals.userId
    );

    if (!user) {
      res.status(401).json({
        message: "User not found",
      });
      return;
    }

    res.status(200).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Failed to retrieve user:", error);

    res.status(500).json({
      message: "Failed to retrieve user",
    });
  }
};