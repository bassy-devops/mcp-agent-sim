import type { StepUpdater, MessageUpdater, WaitFn } from './createSegment';
import { SegmentCard } from '../components/SegmentCard';

export const runGetSegmentDetailsScenario = async (
    setAgentSteps: StepUpdater,
    setMessages: MessageUpdater,
    setInputValue: (val: string) => void,
    wait: WaitFn
) => {
    // 1. User Typing
    const userText = "既存のセグメント「Premium Users 2024」の詳細と人数を教えて";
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
        message: 'Analyzing user request. Intent: Retrieval. Target: "Premium Users 2024".',
        messageJp: 'リクエストを分析中。意図：取得。対象：「Premium Users 2024」',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            intent: 'get_segment_info',
            target_name: 'Premium Users 2024'
        }
    }]);
    await wait(3500);
    setAgentSteps(prev => prev.map(s => s.id === 's1' ? { ...s, status: 'completed' } : s));

    // 3. MCP Call: List Segments (Search)
    setAgentSteps(prev => [...prev, {
        id: 's2',
        type: 'mcp_call',
        status: 'running',
        message: 'Searching for segment by name in Segmentation Server',
        messageJp: 'セグメンテーションサーバーでセグメント名を検索しています',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            server: 'segmentation-mcp',
            method: 'list_segments',
            params: { search_query: 'Premium Users' }
        }
    }]);
    await wait(4000);
    setAgentSteps(prev => prev.map(s => s.id === 's2' ? { ...s, status: 'completed' } : s));

    // 4. MCP Response: List Results
    setAgentSteps(prev => [...prev, {
        id: 's3',
        type: 'mcp_response',
        status: 'completed',
        message: 'Found matching segments',
        messageJp: '一致するセグメントが見つかりました',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            segments: [
                { id: 'seg_old_01', name: 'Premium Users 2023', created: '2023-01-15' },
                { id: 'seg_curr_09', name: 'Premium Users 2024', created: '2024-01-10' }
            ]
        }
    }]);
    await wait(2000);

    // 5. Agent Thought: Selection
    setAgentSteps(prev => [...prev, {
        id: 's4',
        type: 'thought',
        status: 'running',
        message: 'Identified target segment ID: seg_curr_09. Requesting details.',
        messageJp: '対象セグメントID「seg_curr_09」を特定。詳細をリクエストします。',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            match: 'exact',
            target_id: 'seg_curr_09'
        }
    }]);
    await wait(3000);
    setAgentSteps(prev => prev.map(s => s.id === 's4' ? { ...s, status: 'completed' } : s));

    // 6. MCP Call: Get Segment Details
    setAgentSteps(prev => [...prev, {
        id: 's5',
        type: 'mcp_call',
        status: 'running',
        message: 'Fetching segment details and current user count',
        messageJp: 'セグメントの詳細と現在のユーザー数を取得しています',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            server: 'segmentation-mcp',
            method: 'get_segment',
            params: { segment_id: 'seg_curr_09', include_count: true }
        }
    }]);
    await wait(4500);
    setAgentSteps(prev => prev.map(s => s.id === 's5' ? { ...s, status: 'completed' } : s));

    // 7. MCP Response: Details
    const now = new Date();
    const countExpiry = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour later

    setAgentSteps(prev => [...prev, {
        id: 's6',
        type: 'mcp_response',
        status: 'completed',
        message: 'Received segment details',
        messageJp: 'セグメントの詳細を受信しました',
        timestamp: new Date().toLocaleTimeString(),
        details: {
            id: 'seg_curr_09',
            name: 'Premium Users 2024',
            user_count: 1420,
            filters: {
                status: 'paid',
                plan: 'premium',
                renewal_date: '>=2024-01-01'
            },
            caching: {
                count_valid_until: countExpiry.toISOString()
            }
        }
    }]);
    await wait(2000);

    // 8. Agent Response
    setMessages(prev => [...prev, {
        id: '2',
        role: 'agent',
        content: (
            <div>
                <div className="mb-2">「Premium Users 2024」の詳細情報は以下の通りです。</div>
                <SegmentCard
                    title="Premium Users 2024"
                    count={1420}
                    segmentId="seg_curr_09"
                    filters={{
                        status: 'paid',
                        plan: 'premium',
                        renewal_date: '>=2024-01-01'
                    }}
                    validity={countExpiry.toISOString()}
                />
                <div className="mt-2 text-sm text-slate-400">このセグメントは現在も有効です。</div>
            </div>
        )
    }]);
};
