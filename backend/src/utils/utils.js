import jwt from "jsonwebtoken";
export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res.cookie("jwt", token, {
    httpOnly: true, //prevents XSS attacks cross-site-scripting attacks
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict", //CSRF Attacks cross-site-request-forgery
    maxAge: 24 * 60 * 60 * 1000, //Mili Seconds
  });
  return token;
};
