import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/apiError.js";
import { User } from "../models/user.model.js";
import uploadToCloudinary from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler(async (req, res) => {
  //get user detais from frontend
  //validation
  //check if user already exists
  //check for images, avatar
  //upload them to cloudinary, check avatar
  //create user object - create entry in db
  //remove pw and refresh token field from response
  //check for user creation success and send response to frontend

  const { fullName, email, password, username } = req.body;
  console.log("User details received:", {
    fullName,
    email,
    password,
    username,
  });

  if (
    [fullName, email, password, username].some((field) => field?.trim() === "")
  ) {
    throw new ApiError(400, "All fields are required");
  }

  const existingUser = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (existingUser) {
    throw new ApiError(409, "User with email or username already exists");
  }
  let avatarLocalPath;

  if (req.files && req.files.avatar && req.files.avatar.length > 0) {
    avatarLocalPath = req.files.avatar[0].path;
  } else {
    throw new ApiError(400, "Avatar image is required");
  }

  let coverImageLocalPath;

  if (req.files && req.files.coverImage && req.files.coverImage.length > 0) {
    coverImageLocalPath = req.files.coverImage[0].path;
  } else {
    coverImageLocalPath = null;
  }

  if (!avatarLocalPath) throw new ApiError(400, "Avatar image is required");
  const avatar = await uploadToCloudinary(avatarLocalPath, "avatars");
  const coverImage = await uploadToCloudinary(
    coverImageLocalPath,
    "coverImages"
  );

  if (!avatar) throw new ApiError(500, "Failed to upload avatar image");

  const user = await User.create({
    fullName,
    avatar: avatar.url,
    coverImage: coverImage?.url || null,
    email,
    password,
    username: username.toLowerCase(),
  });

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  if (!createdUser) throw new ApiError(500, "Failed to create user");
  return res
    .status(201)
    .json(new ApiResponse(200, createdUser, "User registered successfully"));
});

export default registerUser;
