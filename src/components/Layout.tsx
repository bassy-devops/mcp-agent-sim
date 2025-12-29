import React from 'react';
import { MessageSquare, Cpu } from 'lucide-react';
import styles from './Layout.module.css';

interface LayoutProps {
    leftPanel: React.ReactNode;
    rightPanel: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ leftPanel, rightPanel }) => {
    return (
        <div className={styles.container}>
            {/* Left Panel: Chat Interface */}
            <div className={styles.leftPanel}>
                <div className={styles.header}>
                    <MessageSquare className={styles.chatIcon} size={20} />
                    <h2 className={styles.headerTitle}>User Interface</h2>
                </div>
                <div className={styles.content}>
                    {leftPanel}
                </div>
            </div>

            {/* Right Panel: Agent Internals */}
            <div className={styles.rightPanel}>
                <div className={styles.backgroundGradient} />

                <div className={styles.header}>
                    <Cpu className={styles.cpuIcon} size={20} />
                    <h2 className={styles.headerTitle}>Agent Process & MCP Logs</h2>
                </div>
                <div className={styles.content} style={{ padding: '1.5rem' }}>
                    {rightPanel}
                </div>
            </div>
        </div>
    );
};
