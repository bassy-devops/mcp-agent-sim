import React from 'react';
import { Send, User, Bot } from 'lucide-react';
import styles from './ChatInterface.module.css';

export interface ChatMessage {
    id: string;
    role: 'user' | 'agent';
    content: string | React.ReactNode;
}

interface ChatInterfaceProps {
    messages: ChatMessage[];
    inputValue?: string;
    onSendMessage?: (message: string) => void; // Optional for simulation
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, inputValue = '' }) => {
    return (
        <div className={styles.container}>
            <div className={styles.messageList}>
                {messages.length === 0 && (
                    <div className="text-center text-slate-500 mt-10 text-sm">
                        Start a scenario to initiate chat...
                    </div>
                )}
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`${styles.message} ${msg.role === 'user' ? styles.userMessage : styles.agentMessage
                            }`}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', opacity: 0.7, fontSize: '0.75rem' }}>
                            {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                            <span>{msg.role === 'user' ? 'You' : 'Agent'}</span>
                        </div>
                        <div>{msg.content}</div>
                    </div>
                ))}
            </div>
            <div className={styles.inputArea}>
                <div className={styles.inputWrapper}>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="Type a message..."
                        readOnly
                        value={inputValue}
                    />
                    <button className={styles.sendButton} disabled>
                        <Send size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};
