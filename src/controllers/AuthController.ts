import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { loginSchema } from "../schemas/auth.schema";
import { BadRequestError } from "../errors/AppError";
import { jwtSecret, UserRole } from "../middlewares/authMiddleware";

const users = [
  {
    id: "5db3cbf0-7d6e-42db-b227-e7ce0d967a1f",
    email: "admin@shopflow.com",
    password: "admin123",
    role: "admin" as UserRole
  },
  {
    id: "4d536e2e-b904-4d09-9c4d-164d30163879",
    email: "user@shopflow.com",
    password: "user123",
    role: "customer" as UserRole
  }
];

export class AuthController {
  login = async (req: Request, res: Response) => {
    const { email, password } = loginSchema.parse(req.body);
    const user = users.find((item) => item.email === email && item.password === password);

    if (!user) {
      throw new BadRequestError("Invalid credentials");
    }

    const token = jwt.sign(
      {
        email: user.email,
        role: user.role
      },
      jwtSecret,
      {
        subject: user.id,
        expiresIn: "1h"
      }
    );

    return res.status(200).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    });
  };
}
