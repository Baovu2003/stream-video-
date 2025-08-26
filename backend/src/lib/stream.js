import { StreamChat } from "stream-chat";
import "dotenv/config";

const apiKey = process.env.STEAM_API_KEY;
const apiSecret = process.env.STEAM_API_SECRET;

if (!apiKey || !apiSecret) {
  console.error("Stream API key or Secret is missing");
}

const streamClient = StreamChat.getInstance(apiKey, apiSecret);

// upsertUsers là hàm của Stream SDK để tạo mới hoặc cập nhật user.
// userData có thể chứa: { id, name, image, ... }
// Dùng để đảm bảo user đã tồn tại trên Stream server.

export const upsertStreamUser = async (userData) => {
  try {
    await streamClient.upsertUsers([userData]);
    return userData;
  } catch (error) {
    console.error("Error upserting Stream user:", error);
  }
};

// createToken(userId) tạo JWT token cho user tương ứng.
// Token này sẽ được frontend dùng để đăng nhập vào Stream chat, cho phép họ chat, nhận tin nhắn,...
export const generateStreamToken = (userId) => {
  try {
    // ensure userId is a string
    const userIdStr = userId.toString();
    return streamClient.createToken(userIdStr);
  } catch (error) {
    console.error("Error generating Stream token:", error);
  }
};
