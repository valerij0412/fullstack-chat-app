"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Socket } from "socket.io-client";
import { apiClient } from "../../lib/api-client";
import { createSocket } from "../../lib/socket";

interface User {
  id: number;
  name: string;
  email: string;
}

interface Message {
  id?: number;
  senderId: number;
  receiverId: number;
  text: string;
}

export function HomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
  
  if (!selectedUser) return;

  const fetchHistory = async () => {
    try {
      
      const myId = 1; 
      const contactId = selectedUser.id;

      
      const response = await fetch(`http://localhost:3000/chat/history?userId=${myId}&contactId=${contactId}`);
      
      if (response.ok) {
        const historyData = await response.json();
        
        setMessages(historyData); 
      }
    } catch (error) {
      console.error("Помилка завантаження історії:", error);
    }
  };

  fetchHistory();
}, [selectedUser]);
  
  
  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      router.push("/login");
      return;
    }

    const fetchUsers = async () => {
      try {
        const response = await apiClient.get("/users");
        setUsers(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();

    const newSocket = createSocket(token);
    newSocket.connect();

    newSocket.on("newMessage", (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [router]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedUser || !socket) return;

    const messageData = {
      receiverId: selectedUser.id,
      text: inputText,
    };

    socket.emit("sendMessage", messageData);
    setMessages((prev) => [
      ...prev,
      { senderId: 0, receiverId: selectedUser.id, text: inputText },
    ]);
    setInputText("");
  };

  if (isLoading) {
    return null;
  }

  return (
    <main
      style={{ padding: "2rem", display: "flex", gap: "2rem", height: "100vh" }}
    >
      <aside
        style={{
          width: "250px",
          borderRight: "1px solid #ccc",
          paddingRight: "1rem",
        }}
      >
        <h2>Контакти</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {users.map((user) => (
            <li
              key={user.id}
              onClick={() => setSelectedUser(user)}
              style={{
                padding: "0.75rem",
                borderBottom: "1px solid #eee",
                cursor: "pointer",
                borderRadius: "4px",
                backgroundColor:
                  selectedUser?.id === user.id ? "#e6f7ff" : "transparent",
                transition: "background-color 0.2s",
              }}
            >
              <strong>{user.name}</strong>
              <div style={{ fontSize: "0.8rem", color: "#666" }}>
                {user.email}
              </div>
            </li>
          ))}
        </ul>
      </aside>

      <section style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #ccc",
            paddingBottom: "1rem",
          }}
        >
          <h1>
            {selectedUser ? `Чат з ${selectedUser.name}` : "Оберіть контакт"}
          </h1>
          <button
            onClick={() => {
              localStorage.removeItem("access_token");
              router.push("/login");
            }}
            style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
          >
            Вийти
          </button>
        </div>

        {selectedUser ? (
          <>
            <div
              style={{
                flex: 1,
                padding: "1rem",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {messages.map((msg, index) => (
                <div
                  key={index}
                  style={{
                    alignSelf:
                      msg.receiverId === selectedUser.id
                        ? "flex-end"
                        : "flex-start",
                    backgroundColor:
                      msg.receiverId === selectedUser.id
                        ? "#0084ff"
                        : "#e4e6eb",
                    color: msg.receiverId === selectedUser.id ? "#fff" : "#000",
                    padding: "0.5rem 1rem",
                    borderRadius: "12px",
                    maxWidth: "60%",
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSendMessage}
              style={{ display: "flex", gap: "0.5rem", paddingTop: "1rem" }}
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Введіть повідомлення..."
                style={{ flex: 1, padding: "0.5rem" }}
              />
              <button
                type="submit"
                style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
              >
                Надіслати
              </button>
            </form>
          </>
        ) : (
          <div
            style={{
              flex: 1,
              padding: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#999",
            }}
          >
            Обери контакт для початку спілкування
          </div>
        )}
      </section>
    </main>
  );
}
