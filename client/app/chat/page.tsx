"use client";
import { useEffect, useState } from "react";
import {
  Send,
  MessageCircle,
  Search,
  MoreVertical,
  Phone,
  Video,
  Smile,
  Paperclip,
} from "lucide-react";
import { getSocket } from "@/lib/socket";
import { apiFetch } from "@/lib/api";
import { useAuthStore } from "@/store/auth";
interface User {
  _id: string;
  username: string;
  email: string;
}

interface Message {
  _id: string;
  chatId: string;
  sender: User | null; 
  text: string;
  timestamp: string;
}

export default function ChatPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [activeChatUser, setActiveChatUser] = useState<User | null>(null);
  const [text, setText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { user } = useAuthStore();
  const socket = getSocket();

  // fetch first 10 users
  useEffect(() => {
    apiFetch(`/users?limit=10`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setUsers(data.data || []))
      .catch(console.error);
  }, []);

  // socket listeners
  useEffect(() => {
    socket.on("connect", () => {
      console.log("✅ Connected to server:", socket.id);
    });

    socket.on("newMessage", (message) => {
      if (message.chatId === activeChat) {
        setMessages((prev) => [...prev, message]);
      }
    });

    return () => {
      socket.off("connect");
      socket.off("newMessage");
    };
  }, [socket, activeChat]);

  useEffect(() => {
    const el = document.querySelector("#messagesEnd");
    el?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // open chat with user
  const openChat = async (userId: string) => {
    const selectedUser = users.find((u) => u._id === userId) as User | null;
    setActiveChatUser(selectedUser);

    const res = await apiFetch("/chats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ participantId: userId }),
    });
    const chatData = await res.json();
    const chatId = chatData.data._id;
    setActiveChat(chatId);

    // join socket room
    socket.emit("joinChat", chatId);

    // fetch chat messages
    const msgs = await apiFetch(`/messages/${chatId}`, {
      credentials: "include",
    }).then((r) => r.json());
    setMessages(msgs.data || []);
  };

  const sendMessage = () => {
    if (text.trim() && activeChat) {
      socket.emit("sendMessage", {
        chatId: activeChat,
        sender: user?._id,
        text,
      });
      setText("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const filteredUsers = users.filter((u) =>
    (u.username || u.email).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTime = (timestamp: string | Date) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        .message-bubble {
          position: relative;
        }

        .message-bubble::before {
          content: "";
          position: absolute;
          width: 0;
          height: 0;
        }

        .message-bubble.own::before {
          right: -8px;
          bottom: 8px;
          border-left: 8px solid;
          border-bottom: 8px solid transparent;
          border-left-color: inherit;
        }

        .message-bubble.other::before {
          left: -8px;
          bottom: 8px;
          border-right: 8px solid;
          border-bottom: 8px solid transparent;
          border-right-color: inherit;
        }
      `}</style>
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-blue-600" />
              Messages
            </h1>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* User List */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            {filteredUsers.map((u) => (
              <div
                key={u._id}
                onClick={() => openChat(u._id)}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                  activeChatUser?._id === u._id
                    ? "bg-blue-50 border border-blue-200"
                    : ""
                }`}
              >
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {getInitials(u.username || u.email)}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900 truncate">
                      {u.username || u.email}
                    </h3>
                    <span className="text-xs text-gray-500">2m</span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">Online</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {activeChat && activeChatUser ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {getInitials(
                        activeChatUser.username || activeChatUser.email
                      )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-900">
                      {activeChatUser.username || activeChatUser.email}
                    </h2>
                    <p className="text-sm text-green-600">Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <Phone className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <Video className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-gray-50 to-gray-100">
              <div className="space-y-3">
                {messages.map((m, i) => {
                  const isOwnMessage = m.sender?._id === user?._id;
                  const showAvatar =
                    i === 0 || messages[i - 1]?.sender?._id !== m.sender?._id;
                  const showTime =
                    i === messages.length - 1 ||
                    messages[i + 1]?.sender?._id !== m.sender?._id;

                  return (
                    <div key={i} className="animate-fade-in">
                      <div
                        className={`flex items-end gap-3 ${
                          isOwnMessage ? "justify-end" : "justify-start"
                        }`}
                      >
                        {/* Avatar */}
                        {!isOwnMessage && showAvatar && (
                          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0 shadow-md ring-2 ring-white">
                            {getInitials(
                              m.sender?.username || m.sender?.email || "U"
                            )}
                          </div>
                        )}

                        {/* Message Bubble */}
                        <div
                          className={`max-w-xs px-4 py-3 rounded-2xl shadow-sm transition-all duration-200 ${
                            isOwnMessage
                              ? "bg-blue-600 text-white rounded-br-none"
                              : "bg-white text-gray-800 rounded-bl-none border border-gray-200"
                          }`}
                        >
                          <p className="text-sm leading-relaxed break-words">
                            {m.text}
                          </p>
                          {showTime && m.timestamp && (
                            <p
                              className={`text-xs mt-1 ${
                                isOwnMessage
                                  ? "text-right text-blue-100"
                                  : "text-left text-gray-400"
                              }`}
                            >
                              {formatTime(m.timestamp)}
                            </p>
                          )}
                        </div>

                        {/* Own message avatar (اختياري) */}
                        {isOwnMessage && showAvatar && (
                          <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0 shadow-md ring-2 ring-white">
                            {getInitials(user?.username || user?.email || "Me")}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div id="messagesEnd"></div>
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex items-end gap-3">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Paperclip className="w-5 h-5 text-gray-500" />
                </button>

                <div className="flex-1 relative">
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    rows={1}
                    className="w-full px-4 py-3 bg-gray-100 border-0 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all max-h-32"
                    style={{
                      minHeight: "48px",
                      height: "auto",
                    }}
                    onInput={(e) => {
                      const target = e.target as HTMLTextAreaElement;
                      target.style.height = "auto";
                      target.style.height =
                        Math.min(target.scrollHeight, 128) + "px";
                    }}
                  />
                </div>

                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Smile className="w-5 h-5 text-gray-500" />
                </button>

                <button
                  onClick={sendMessage}
                  disabled={!text.trim()}
                  className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-6">
                <MessageCircle className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">
                Welcome to Messages
              </h2>
              <p className="text-gray-500 max-w-sm">
                Select a conversation from the sidebar to start chatting with
                your contacts.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
