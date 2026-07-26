import { io, Socket } from "socket.io-client";

export const createSocket = (token: string): Socket => {
  return io("http://localhost:4000", {
    auth: {
      token,
    },
    autoConnect: false,
  });
};
