import User from "../models/user.model.js";

export const createUser = (userData) => {
  return User.create(userData);
};

export const findUserByEmail = (email) => {
  return User.findOne({ email });
};

export const findUserByEmailWithPassword = (email) => {
  return User.findOne({ email }).select("+password");
};

export const findUserById = (userId) => {
  return User.findById(userId);
};
