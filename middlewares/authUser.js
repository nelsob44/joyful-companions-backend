import jwt from "jsonwebtoken";

//user authentication middleware
const authUser = async (req, res, next) => {
  try {
    const { token } = req.headers;
    if (!token) {
      return res.json({
        success: false,
        message: "Not Authorized Login again",
      });
    }

    const decoded_token = jwt.verify(token, process.env.JWT_SECRET);
    if (!req.body) {
      req.body = decoded_token.id;
    } else {
      req.body.userId = decoded_token.id;
    }

    next();
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export default authUser;
