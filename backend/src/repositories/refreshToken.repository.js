import RefreshToken, {
  hashRefreshToken,
} from "../models/refreshToken.model.js";

export const createRefreshToken = ({ userId, refreshToken, expiresAt }) => {
  return RefreshToken.create({
    user: userId,
    tokenHash: hashRefreshToken(refreshToken),
    expiresAt,
  });
};

export const findActiveRefreshToken = (refreshToken) => {
  return RefreshToken.findOne({
    tokenHash: hashRefreshToken(refreshToken),
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  });
};

export const revokeRefreshToken = (refreshToken) => {
  return RefreshToken.findOneAndUpdate(
    {
      tokenHash: hashRefreshToken(refreshToken),
      revokedAt: null,
    },
    {
      revokedAt: new Date(),
    }
  );
};
