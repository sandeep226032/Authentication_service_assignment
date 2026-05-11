import {
  getCurrentUser,
  loginUser,
  logoutUser,
  refreshUserToken,
  signupUser,
} from "../services/auth.service.js";

export const signup = async (req, res, next) => {
  try {
    const result = await signupUser(req.body);

    return res.status(201).json({
      success: true,
      message: "Signup successful",
      ...result,
    });
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      ...result,
    });
  } catch (error) {
    return next(error);
  }
};

export const refreshToken = async (req, res, next) => {
  try {
    const result = await refreshUserToken(req.body.refreshToken);

    return res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
      ...result,
    });
  } catch (error) {
    return next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    await logoutUser(req.body.refreshToken);

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    return next(error);
  }
};

export const getMe = (req, res) => {
  res.status(200).json({
    success: true,
    user: getCurrentUser(req.user),
  });
};
