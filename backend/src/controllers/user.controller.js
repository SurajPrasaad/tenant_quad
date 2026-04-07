import jwt from "jsonwebtoken";
import userModel from "../models/User.model.js";

const createToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

const sendUserResponse = (response, statusCode, message, user, token) => {
  const userData = user.toObject ? user.toObject() : user;
  delete userData.password;

  return response.status(statusCode).json({
    message,
    data: userData,
    token,
  });
};

export const userRegister = async (request, response) => {
  /*             logic
    Step01: validation     ==> username, email and password
    Step02: check          ==> email already store in database
    Step03: hash password  ==> auto ho raha hai schema mai
    Step04: save           ==> save user
    Step05: response       ==> send response
  */
  try {
    const { username, email, password } = request.body;

    if (!username || !email || !password) {
      return response.status(400).json({
        message: "All fields are required..",
      });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return response.status(400).json({
        message: "Email already exits..",
      });
    }

    const user = await userModel.create({
      username,
      email,
      password,
    });

    const token = createToken(user._id);

    return sendUserResponse(
      response,
      201,
      "User registerd Sucessfully",
      user,
      token
    );
  } catch (error) {
    response.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const userLogin = async (request, response) => {
  try {
    const { email, password } = request.body;

    if (!email || !password) {
      return response.status(400).json({
        message: "Email and password are required..",
      });
    }

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      return response.status(400).json({
        message: "Invalid email or password..",
      });
    }

    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return response.status(400).json({
        message: "Invalid email or password..",
      });
    }

    const token = createToken(user._id);

    return sendUserResponse(response, 200, "Login successful", user, token);
  } catch (error) {
    return response.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};
