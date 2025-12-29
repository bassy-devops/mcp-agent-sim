import type { AgentStep } from '../components/AgentVisualizer';
import type { ChatMessage } from '../components/ChatInterface';
import { SegmentCard } from '../components/SegmentCard';

export type StepUpdater = (updater: (prev: AgentStep[]) => AgentStep[]) => void;
export type MessageUpdater = (updater: (prev: ChatMessage[]) => ChatMessage[]) => void;
export type WaitFn = (ms: number) => Promise<void>;

export const runCreateSegmentScenario = async (
    setAgentSteps: StepUpdater,
    setMessages: MessageUpdater,
    setInputValue: (val: string) => void,
    wait: WaitFn
) => {
    // 1. User Typing
    const userText = "90日以内アクティブユーザーで18歳から45歳までの女性を抽出したい";
    for (let i = 0; i <= userText.length; i++) {
        setInputValue(userText.slice(0, i));
        await wait(Math.random() * 50 + 30);
    }

    // Send Message
    setInputValue('');
    setMessages(prev => [...prev, { id: '1', role: 'user', content: userText }]);
    await wait(2000);

    // 2. Agent Thought: Analysis
    setAgentSteps(prev => [...prev, {
        id: 's1',
        type: 'thought',
        status: 'running',
        message: 'Analyzing user request to identify intent and parameters...',
        messageJp: 'ユーザーのリクエストを分析し、意図とパラメータを特定しています...',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            intent: 'segmentation_creation',
            entities: {
                last_active: '90 days',
                age_range: '18-45',
                gender: 'female'
            }
        }
    }]);
    await wait(4000);
    setAgentSteps(prev => prev.map(s => s.id === 's1' ? { ...s, status: 'completed' } : s));

    // 3. MCP Call: List Tools
    await wait(1000);
    setAgentSteps(prev => [...prev, {
        id: 's2',
        type: 'mcp_call',
        status: 'running',
        message: 'Listing available tools from Segmentation Server',
        messageJp: 'セグメンテーションサーバーから利用可能なツール一覧を取得しています',
        timestamp: new Date().toLocaleTimeString(),
        details: { method: 'list_tools', server: 'segmentation-mcp' }
    }]);
    await wait(3000);
    setAgentSteps(prev => prev.map(s => s.id === 's2' ? { ...s, status: 'completed' } : s));

    // 4. MCP Response: Tools List
    setAgentSteps(prev => [...prev, {
        id: 's3',
        type: 'mcp_response',
        status: 'completed',
        message: 'Received available tools',
        messageJp: '利用可能なツール一覧を受信しました',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            tools: ['create_segment', 'get_user_count', 'list_segments', 'delete_segment']
        }
    }]);
    await wait(2000);

    // 5. Agent Thought: Tool Selection
    setAgentSteps(prev => [...prev, {
        id: 's4',
        type: 'thought',
        status: 'running',
        message: 'Selected tool: create_segment. Mapping parameters.',
        messageJp: 'ツール「create_segment」を選択し、パラメータをマッピングしています',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            selected_tool: 'create_segment',
            mapping: {
                last_active_days: 90,
                age_min: 18,
                age_max: 45,
                gender: 'female'
            }
        }
    }]);
    await wait(4000);
    setAgentSteps(prev => prev.map(s => s.id === 's4' ? { ...s, status: 'completed' } : s));

    // 6. MCP Call: Create Segment
    setAgentSteps(prev => [...prev, {
        id: 's5',
        type: 'mcp_call',
        status: 'running',
        message: 'Calling create_segment with parameters',
        messageJp: 'パラメータを指定して create_segment を呼び出しています',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            server: 'segmentation-mcp',
            method: 'create_segment',
            params: {
                name: 'Active Female Users (18-45)',
                filters: {
                    last_active_days: 90,
                    age_min: 18,
                    age_max: 45,
                    gender: 'female'
                }
            }
        }
    }]);
    await wait(5000);
    setAgentSteps(prev => prev.map(s => s.id === 's5' ? { ...s, status: 'completed' } : s));

    // 7. MCP Response: Success
    const now = new Date();
    const countExpiry = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour later
    const conditionExpiry = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000); // 90 days later

    setAgentSteps(prev => [...prev, {
        id: 's6',
        type: 'mcp_response',
        status: 'completed',
        message: 'Segment created successfully',
        messageJp: 'セグメントが正常に作成されました',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            segment_id: 'seg_8f7e2a1',
            user_count: 8502,
            status: 'ready',
            caching: {
                count_guaranteed_until: countExpiry.toISOString(),
                segment_definition_expires: conditionExpiry.toISOString()
            }
        }
    }]);
    await wait(2000);

    // 8. Agent Response
    const filters = {
        last_active_days: 90,
        age_min: 18,
        age_max: 45,
        gender: 'female'
    };

    setMessages(prev => [...prev, {
        id: '2',
        role: 'agent',
        content: (
            <div>
                <div className="mb-2">セグメント「Active Female Users (18-45)」を作成しました。</div>
                <SegmentCard
                    title="Active Female Users (18-45)"
                    count={8502}
                    segmentId="seg_8f7e2a1"
                    filters={filters}
                    validity={conditionExpiry.toISOString()}
                />
                <div className="mt-2 text-sm text-slate-400">このセグメントを使用してキャンペーン配信を行う準備が整いました。</div>
            </div>
        )
    }]);
};
