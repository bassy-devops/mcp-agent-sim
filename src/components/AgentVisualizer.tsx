import React, { useEffect, useRef } from 'react';
import { Brain, Server, CheckCircle, Database } from 'lucide-react';
import styles from './AgentVisualizer.module.css';

export interface AgentStep {
    id: string;
    type: 'thought' | 'mcp_call' | 'mcp_response' | 'error';
    status: 'pending' | 'running' | 'completed';
    message: string;
    messageJp?: string; // New bilingual field
    details?: any;
    timestamp: string;
}

interface AgentVisualizerProps {
    steps: AgentStep[];
}

export const AgentVisualizer: React.FC<AgentVisualizerProps> = ({ steps }) => {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }
    }, [steps]);

    const getIcon = (type: AgentStep['type']) => {
        switch (type) {
            case 'thought': return <Brain size={16} />;
            case 'mcp_call': return <Server size={16} />;
            case 'mcp_response': return <Database size={16} />;
            default: return <CheckCircle size={16} />;
        }
    };

    const getStepClass = (step: AgentStep) => {
        const baseClass = `${styles.stepItem} ${styles[`type_${step.type}`]}`;
        switch (step.status) {
            case 'running': return `${baseClass} ${styles.active}`;
            case 'completed': return `${baseClass} ${styles.completed}`;
            default: return baseClass;
        }
    };

    return (
        <div className={styles.container}>
            {steps.length === 0 && (
                <div className="text-center text-slate-500 mt-10 text-sm">
                    Waiting for agent activity...
                </div>
            )}
            {steps.map((step, index) => (
                <div key={step.id} className={getStepClass(step)}>
                    <div className={styles.timeline}>
                        <div className={styles.iconWrapper}>
                            {getIcon(step.type)}
                        </div>
                        {index < steps.length - 1 && <div className={styles.line} />}
                    </div>

                    <div className={styles.content}>
                        <div className={styles.header}>
                            <div className={styles.titleRow}>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <span className={styles.title}>
                                        {step.type === 'thought' && 'Thinking Process'}
                                        {step.type === 'mcp_call' && 'MCP Tool Call'}
                                        {step.type === 'mcp_response' && 'MCP Response'}
                                    </span>
                                    {step.type === 'mcp_call' && step.details?.server && (
                                        <>
                                            <div className={styles.serverInfo}>
                                                <div className={styles.arrowContainer}>
                                                    <span className={styles.arrow}>---&gt;</span>
                                                </div>
                                                {step.details.server}
                                            </div>
                                        </>
                                    )}
                                </div>
                                <span className={styles.timestamp}>{step.timestamp}</span>
                            </div>
                        </div>

                        <div className={styles.body}>
                            <div className="font-medium">{step.message}</div>
                            {step.messageJp && (
                                <div className={styles.messageJp}>{step.messageJp}</div>
                            )}
                            {step.details && (
                                <div className={styles.jsonBlock}>
                                    {JSON.stringify(step.details, null, 2)}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
            <div ref={bottomRef} />
        </div>
    );
};
