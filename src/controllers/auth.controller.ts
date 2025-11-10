import { Request, Response } from "express";
import crypto from "crypto";

const AUTH_USERNAME = "admin";
const AUTH_PASSWORD = "admin";

export const login = (request: Request, response: Response) => {
  const { username, password } = request.body;

  if (username === AUTH_USERNAME && password === AUTH_PASSWORD) {
    return response.status(200).json({
      code: 200,
      message: "Valid session",
      session: crypto.randomUUID(),
    });
  }

  return response.status(401).json({
    code: 401,
    message: "Invalid session",
  });
};
