import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { Match } from '../types';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface LiveChatProps {
    match: Match;
}

interface Message {
    sender: 'user' | 'ai';
    text: string;
}

const LiveChat: React.FC<LiveChatProps> = ({ match }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    useEffect(() => {
        const initChat = async () => {
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                const newChat = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: `You are a charismatic and knowledgeable football commentator for BolaVision. You are providing live text commentary for the match between ${match.homeTeam.name} and ${match.awayTeam.name}. The current score is ${match.homeScore}-${match.awayScore}. Keep your responses concise, engaging, and relevant to the match. When a user sends a message, respond to them as if you're in a live conversation during the game.`,
                    },
                });
                chatRef.current = newChat;

                const welcomeMessage = await newChat.sendMessage({ message: "Start the conversation with a welcome message for the fans watching the game." });
                setMessages([{ sender: 'ai', text: welcomeMessage.text }]);
            } catch (error) {
                console.error("AI Chat initialization failed:", error);
                setMessages([{ sender: 'ai', text: "The live commentary chat is currently unavailable. Please try again later." }]);
            } finally {
                setIsLoading(false);
            }
        };

        initChat();
    }, [match]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !chatRef.current) return;

        const userMessage: Message = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const result = await chatRef.current.sendMessage({ message: input });
            const aiMessage: Message = { sender: 'ai', text: result.text };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error("AI response failed:", error);
            const errorMessage: Message = { sender: 'ai', text: "Sorry, I'm having trouble connecting right now." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-bolavision-grey p-4 rounded-lg shadow-xl max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-bolavision-gold mb-4 text-center">Live Match Commentary & Chat</h3>
            <div className="h-96 overflow-y-auto bg-black/50 p-4 rounded-md space-y-4 mb-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                        {msg.sender === 'ai' && (
                            <div className="w-8 h-8 rounded-full bg-bolavision-gold flex-shrink-0 flex items-center justify-center">
                                <SparklesIcon className="w-5 h-5 text-black" />
                            </div>
                        )}
                        <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${msg.sender === 'ai' ? 'bg-gray-700' : 'bg-blue-600'}`}>
                            <p className="text-sm break-words">{msg.text}</p>
                        </div>
                    </div>
                ))}
                 {isLoading && messages.length > 0 && (
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-bolavision-gold flex-shrink-0 flex items-center justify-center">
                            <SparklesIcon className="w-5 h-5 text-black" />
                        </div>
                        <div className="max-w-xs md:max-w-md p-3 rounded-lg bg-gray-700 flex items-center justify-center">
                            <SpinnerIcon className="w-5 h-5 text-white" />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Share your thoughts on the match..."
                    className="w-full bg-black border border-gray-700 rounded-full p-2 px-4 focus:ring-bolavision-gold focus:border-bolavision-gold"
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading || !input.trim()} className="bg-bolavision-gold text-black p-3 rounded-full hover:bg-yellow-300 disabled:bg-gray-600 disabled:cursor-not-allowed">
                    <PaperAirplaneIcon className="h-5 w-5" />
                </button>
            </form>
        </div>
    );
};

export default LiveChat;
