import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/User.js";

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.user!.sub).select("-passwordHash");
  res.json(user);
});

export const updateMe = asyncHandler(async (req: Request, res: Response) => {
  const { name, phone } = req.body;
  const user = await User.findByIdAndUpdate(req.user!.sub, { name, phone }, { new: true }).select("-passwordHash");
  res.json(user);
});

export const getUser = asyncHandler(async (req: Request, res: Response) => {
  const u = await User.findById(req.params.id).select("-passwordHash");
  if (!u) return res.status(StatusCodes.NOT_FOUND).json({ message: "Not found" });
  res.json(u);
});

export const listUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await User.find().select("-passwordHash").limit(100);
  res.json(users);
});

export const updateUserRole = asyncHandler(async (req: Request, res: Response) => {
  const { role } = req.body;
  const u = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select("-passwordHash");
  res.json(u);
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(StatusCodes.NO_CONTENT).send();
});
