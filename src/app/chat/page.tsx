"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2, Plus } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
  timestamp: Date;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "bot",
      text: "Hi! I'm your study assistant. Ask me anything about your courses, assignments, or exams.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSendMessage = async () => {
    const text = input.trim();
    if (!text) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate bot response with typing indicator
    setTimeout(() => {
      setIsTyping(false);
      const botResponses = [
        `Great question! Here's what I found about "${text}"...`,
        `I'd be happy to help with that. Based on your course materials...`,
        `That's an interesting point! Let me provide some insights...`,
        `I can help you with that. Here's what you need to know...`,
        `Based on your current courses, here's the information you need...`,
      ];
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const botMessage: Message = {
        id: Date.now() + 1,
        role: "bot",
        text: randomResponse,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, botMessage]);
    }, 1500);
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now(),
        role: "bot",
        text: "Chat cleared. How can I help you with your studies?",
        timestamp: new Date(),
      },
    ]);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-background text-foreground">
      <main className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <section className="rounded-xl border bg-card shadow-sm transition-all duration-300 hover:shadow-md">
          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Study Assistant</h1>
              <p className="text-sm text-muted-foreground">Your AI-powered study companion</p>
            </div>
            <button
              onClick={clearChat}
              className="inline-flex items-center gap-2 rounded-md bg-secondary/50 px-3 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary transition-colors duration-200"
            >
              <Plus className="h-4 w-4 rotate-45" />
              Clear
            </button>
          </div>

          <div className="relative h-[60vh] overflow-y-auto bg-background/50">
            <div className="absolute inset-0 p-6 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={message.id}
                  className={`flex items-end gap-3 animate-in fade-in-0 slide-in-from-bottom-4 duration-300 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {message.role === "bot" && (
                    <div className="shrink-0 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 p-2 backdrop-blur-sm transition-all duration-300 hover:scale-110">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  
                  <div className="group relative max-w-[75%]">
                    <div
                      className={`rounded-2xl border px-4 py-3 text-sm shadow-sm transition-all duration-200 ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground border-primary/60 shadow-primary/10"
                          : "bg-card text-foreground border-border/60 hover:border-border"
                      }`}
                    >
                      {message.text}
                    </div>
                    <div className={`absolute top-full mt-1 text-xs text-muted-foreground ${
                      message.role === "user" ? "right-0" : "left-0"
                    }`}>
                      {formatTime(message.timestamp)}
                    </div>
                  </div>

                  {message.role === "user" && (
                    <div className="shrink-0 rounded-full bg-secondary/80 p-2 backdrop-blur-sm transition-all duration-300 group-hover:scale-110">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex items-end gap-3 justify-start animate-in fade-in-0 slide-in-from-bottom-4 duration-300">
                  <div className="shrink-0 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 p-2 backdrop-blur-sm">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                  <div className="rounded-2xl border bg-card px-4 py-3 text-sm shadow-sm border-border/60">
                    <div className="flex items-center gap-1">
                      <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: "0ms" }} />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: "150ms" }} />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="border-t p-6">
            <div className="flex items-end gap-3">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="flex-1 rounded-xl border bg-background px-4 py-3 text-sm transition-all duration-300 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-50"
                maxLength={500}
              />
              <button
                type="button"
                onClick={handleSendMessage}
                disabled={!input.trim() || isTyping}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isTyping ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
            <div className="mt-2 text-xs text-muted-foreground text-center">
              Press Enter to send your message
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}