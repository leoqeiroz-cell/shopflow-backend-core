import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { UnauthorizedError } from "../errors/AppError";

export type UserRole = "admin" | "customer";

type TokenPayload = {
  sub: string;
  email: string;
  role: UserRole;
};

export const jwtSecret = process.env.JWT_SECRET ?? "shopflow-development-secret";

export const authMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new UnauthorizedError();
  }

  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new UnauthorizedError("Invalid authentication format");
  }

  try {
    const payload = jwt.verify(token, jwtSecret) as TokenPayload;

    req.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role
    };

    return next();
  } catch {
    throw new UnauthorizedError("Invalid or expired authentication token");
  }
};
