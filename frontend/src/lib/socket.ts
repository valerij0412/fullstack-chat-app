import { io, Socket } from "socket.io-client";

export const createSocket = (token: string): Socket => {
  return io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000",{
    auth: {
      token,
    },
    autoConnect: false,
  });
};
