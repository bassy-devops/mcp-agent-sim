import { useState, useRef } from 'react';
import { Layout } from './components/Layout';
import { ChatInterface, type ChatMessage } from './components/ChatInterface';
import { AgentVisualizer, type AgentStep } from './components/AgentVisualizer';
import { runCreateSegmentScenario } from './scenarios/createSegment';
import { runGetSegmentDetailsScenario } from './scenarios/getSegmentDetails';
import { ScenarioSelector, type ScenarioType } from './components/ScenarioSelector';

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [agentSteps, setAgentSteps] = useState<AgentStep[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [hasRun, setHasRun] = useState(false);
  const simulationRef = useRef<boolean>(false);

  const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

  const startSimulation = async (scenario: ScenarioType) => {
    if (simulationRef.current || !scenario) return;
    simulationRef.current = true;
    setIsSimulating(true);
    setHasRun(true);
    setMessages([]);
    setAgentSteps([]);

    try {
      if (scenario === 'create_segment') {
        await runCreateSegmentScenario(setAgentSteps, setMessages, setInputValue, wait);
      } else if (scenario === 'get_details') {
        await runGetSegmentDetailsScenario(setAgentSteps, setMessages, setInputValue, wait);
      }
    } catch (error) {
      console.error('Simulation error:', error);
    } finally {
      setIsSimulating(false);
      simulationRef.current = false;
    }
  };

  const handleScenarioSelect = (scenario: ScenarioType) => {
    startSimulation(scenario);
  };

  // If we haven't run yet (and not currently running), show the Selection Screen
  if (!hasRun && !isSimulating) {
    return <ScenarioSelector onSelect={handleScenarioSelect} />;
  }

  return (
    <Layout
      leftPanel={
        <div style={{ position: 'relative', height: '100%' }}>
          <ChatInterface
            messages={messages}
            inputValue={inputValue}
          />

          {/* Overlay for Restart/Back to Menu ONLY */}
          {!isSimulating && hasRun && (
            <div style={{
              position: 'absolute',
              inset: 'auto 0 0 0',
              height: '100px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(to top, #0f172a 90%, transparent)',
              zIndex: 20,
            }}>
              <button
                onClick={() => setHasRun(false)} // Reset to menu
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2 border border-slate-500"
              >
                Back to Menu
              </button>
            </div>
          )}
        </div>
      }
      rightPanel={
        <AgentVisualizer steps={agentSteps} />
      }
    />
  );
}

export default App;
