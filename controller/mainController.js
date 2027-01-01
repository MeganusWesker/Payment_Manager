import { catchAsyncErrors } from "../middleware/catchAsyncErrors.js";

export const register = catchAsyncErrors(async (req, res) => {
  return res.status(201).json({ message: "User registered successfully" });
});
