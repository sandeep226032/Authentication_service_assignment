import {
  createUser,
  findUserByEmail,
  findUserByEmailWithPassword,
  findUserById,
} from "../repositories/user.repository.js";
import {
  createRefreshToken,
  findActiveRefreshToken,
  revokeRefreshToken,
} from "../repositories/refreshToken.repository.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";
import jwt from "jsonwebtoken";

const createHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

const getRefreshTokenExpiryDate = () => {
  const days = Number(process.env.JWT_REFRESH_EXPIRES_IN_DAYS || 7);
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
};

const createAuthTokens = async (userId) => {
  const accessToken = generateAccessToken(userId);
  const refreshToken = generateRefreshToken(userId);

  await createRefreshToken({
    userId,
    refreshToken,
    expiresAt: getRefreshTokenExpiryDate(),
  });

  return {
    accessToken,
    refreshToken,
  };
};

export const signupUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw createHttpError("Name, email, and password are required", 400);
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw createHttpError("Email already exists", 409);
  }

  const user = await createUser({ name, email, password });
  const tokens = await createAuthTokens(user._id);

  return {
    ...tokens,
    user: sanitizeUser(user),
  };
};

export const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw createHttpError("Email and password are required", 400);
  }

  const user = await findUserByEmailWithPassword(email);

  if (!user || !(await user.comparePassword(password))) {
    throw createHttpError("Invalid email or password", 401);
  }

  const tokens = await createAuthTokens(user._id);

  return {
    ...tokens,
    user: sanitizeUser(user),
  };
};

export const refreshUserToken = async (refreshToken) => {
  if (!refreshToken) {
    throw createHttpError("Refresh token is required", 400);
  }

  let decoded;

  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch (error) {
    throw createHttpError("Invalid or expired refresh token", 401);
  }

  const storedToken = await findActiveRefreshToken(refreshToken);

  if (!storedToken) {
    throw createHttpError("Invalid or expired refresh token", 401);
  }

  const user = await findUserById(decoded.userId);

  if (!user) {
    throw createHttpError("User no longer exists", 401);
  }

  await revokeRefreshToken(refreshToken);
  const tokens = await createAuthTokens(user._id);

  return {
    ...tokens,
    user: sanitizeUser(user),
  };
};

export const logoutUser = async (refreshToken) => {
  if (!refreshToken) {
    throw createHttpError("Refresh token is required", 400);
  }

  await revokeRefreshToken(refreshToken);
};

export const getCurrentUser = (user) => {
  return sanitizeUser(user);
};
