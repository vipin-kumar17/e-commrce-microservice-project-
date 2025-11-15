const User = require('../models/userModel');
const { generateTokens } = require('../utils/tokenGenerator');

exports.register = async (req, res) => {
  try {
    await User.create(req.body);

    return res.status(201).json({
      message: "User Registered Successfully ✅"
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User Not Found ❌" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid Credentials ❌" });

    const accessToken = generateTokens(user._id);

    const cookieOptions = {
        httpOnly: process.env.NODE_ENV !== "test",
        secure: process.env.NODE_ENV !== "test",
        sameSite: "lax"
      };
      
      res.cookie("accessToken", accessToken , cookieOptions);
      
    return res.status(200).json({
      message: "Login Successful ✅",
      userId: user._id
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


exports.logout = async (req, res) => {
    try {
      res.clearCookie("accessToken", {
        httpOnly: true,
        sameSite: "strict",
      });
  
      return res.status(200).json({
        message: "Logged out successfully ✅"
      });
    } catch (error) {
      return res.status(500).json({ message: "Logout failed ❌" });
    }
  };
  

exports.getProfile = async (req, res) => {
  try {
    const userId = req.user?.id;
    return res.status(200).json({
      message: "Protected Profile ✅",
      userId,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
