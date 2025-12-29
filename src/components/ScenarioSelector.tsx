import React from 'react';
import { Play } from 'lucide-react';

export type ScenarioType = 'create_segment' | 'get_details';

interface ScenarioSelectorProps {
    onSelect: (scenario: ScenarioType) => void;
}

export const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({ onSelect }) => {
    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col items-center justify-center p-6 sm:p-12 relative font-sans">
            {/* Deep Dark Ambient Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[100px] mix-blend-screen" />
                <div className="absolute top-[20%] right-[0%] w-[40%] h-[40%] bg-emerald-900/10 rounded-full blur-[100px] mix-blend-screen" />
            </div>

            <div className="z-10 w-full max-w-5xl">
                <div className="mb-12 text-center space-y-2">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                        Simulation <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Scenarios</span>
                    </h1>
                    <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto">
                        Select a workflow to initialize the autonomous MCP agent.
                    </p>
                </div>

                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/5">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-800 text-xs font-bold tracking-widest text-slate-500 uppercase bg-slate-900/80">
                                <th scope="col" className="px-8 py-5 w-2/3 border-r border-slate-800/50">Scenario Definition</th>
                                <th scope="col" className="px-8 py-5 text-right w-1/3">Controls</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {/* Row 1: Create Segment */}
                            <tr
                                onClick={() => onSelect('create_segment')}
                                className="group cursor-pointer hover:bg-white/[0.03] transition-colors duration-200 ease-out"
                            >
                                <td className="px-8 py-6 border-r border-slate-800/50 relative">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <div className="flex items-start gap-5">
                                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300">
                                            <span className="text-blue-400 font-bold text-lg">1</span>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white text-lg mb-2 group-hover:text-blue-300 transition-colors flex items-center gap-2">
                                                Create New Segment
                                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase tracking-wide">New</span>
                                            </h3>
                                            <p className="text-slate-400 text-sm leading-relaxed max-w-xl group-hover:text-slate-300 transition-colors">
                                                Agent defines a new user segment using detailed demographic filters interpreted from natural language.
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-right align-middle">
                                    <button
                                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-sm font-semibold shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 transition-all transform group-hover:translate-x-1"
                                    >
                                        <Play size={14} fill="currentColor" />
                                        <span>Initialize</span>
                                    </button>
                                </td>
                            </tr>

                            {/* Row 2: Get Details */}
                            <tr
                                onClick={() => onSelect('get_details')}
                                className="group cursor-pointer hover:bg-white/[0.03] transition-colors duration-200 ease-out"
                            >
                                <td className="px-8 py-6 border-r border-slate-800/50 relative">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <div className="flex items-start gap-5">
                                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-300">
                                            <span className="text-emerald-400 font-bold text-lg">2</span>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white text-lg mb-2 group-hover:text-emerald-300 transition-colors">
                                                Get Segment Details
                                            </h3>
                                            <p className="text-slate-400 text-sm leading-relaxed max-w-xl group-hover:text-slate-300 transition-colors">
                                                Agent retrieves definitions and cached user counts for an existing segment by searching the knowledge base.
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-right align-middle">
                                    <button
                                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-800 hover:bg-emerald-600 border border-slate-700 hover:border-emerald-500 text-slate-300 hover:text-white rounded-full text-sm font-semibold shadow-lg hover:shadow-emerald-900/40 transition-all transform group-hover:translate-x-1"
                                    >
                                        <Play size={14} fill="currentColor" />
                                        <span>Initialize</span>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="mt-12 flex justify-center gap-6 text-xs text-slate-600/50 font-mono uppercase tracking-widest">
                    <span>System: Online</span>
                    <span>•</span>
                    <span>Latency: 24ms</span>
                    <span>•</span>
                    <span>v0.9.4-beta</span>
                </div>
            </div>
        </div>
    );
};
