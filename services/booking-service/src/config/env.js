import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: process.env.BOOKING_SERVICE_PORT || 3002
};
