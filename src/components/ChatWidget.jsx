import React, { useState, useEffect } from "react";
import { BsChatDots, BsX } from "react-icons/bs";
import "../style/ChatWidget.css";
import { useChat } from "../context/ChatContext"; // Import context
import axios from "axios";
const ChatWidget = ({ initialMessage = "" }) => {
    const { isChatOpen, setIsChatOpen } = useChat(); // Lấy trạng thái chat từ context
    const [messages, setMessages] = useState(
        initialMessage ? [{ text: initialMessage, type: "user" }] : []
    );
    const [userMessage, setUserMessage] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isChatOpen && messages.length === 0) {
            setMessages([{ text: "Xin chào! Chúng tôi có thể giúp gì cho bạn?", type: "agent" }]);
        }
    }, [isChatOpen, messages.length]);

    const handleSendMessage = async () => {
        if (userMessage.trim() !== "") {
            setMessages([...messages, { text: userMessage, type: "user" }]);
            const currentMessage = userMessage;

            setUserMessage("");
            setLoading(true);
            try {
                const res = await axios.post("http://localhost:5000/api/chat", {
                    message: currentMessage,
                });

                let replyText = res.data.reply || "Xin lỗi, tôi không hiểu câu hỏi này.";
                const dsNha = res.data.data || [];

                // ✅ Tự động thêm nút “Xem chi tiết” theo Mã
                dsNha.forEach((nha) => {
                    const regex = new RegExp(`\\b${nha.MaNhaDat}\\b`, "g");
                    replyText = replyText.replace(
                        regex,
                        `${nha.MaNhaDat} <a href="/bat-dong-san/${nha.id}" class="btn-chat-link" target="_blank" rel="noopener noreferrer">[Xem chi tiết]</a>`
                    );

                });

                setMessages((prev) => [...prev, { text: replyText, type: "agent" }]);
            } catch (error) {
                console.error("Chatbot API error:", error);
                setMessages((prev) => [
                    ...prev,
                    { text: "❌ Lỗi server, vui lòng thử lại sau.", type: "agent" },
                ]);
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div>
            <div className="chat-icon" onClick={() => setIsChatOpen(!isChatOpen)}>
                {isChatOpen ? <BsX size={24} /> : <BsChatDots size={24} />}
            </div>

            {isChatOpen && (
                <div className="chat-box">
                    <div className="chat-header">
                        <strong>Hỗ trợ khách hàng</strong>
                        <button onClick={() => setIsChatOpen(false)}>X</button>
                    </div>
                    <div className="chat-body">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`chat-message ${msg.type}`}
                                dangerouslySetInnerHTML={{ __html: msg.text }}
                            ></div>

                        ))}
                        {loading && <div className="chat-message agent">Đang trả lời...</div>}
                    </div>
                    <div className="chat-footer">
                        <input
                            type="text"
                            placeholder="Nhập tin nhắn..."
                            value={userMessage}
                            onChange={(e) => setUserMessage(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                        />
                        <button onClick={handleSendMessage}>Gửi</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChatWidget;
