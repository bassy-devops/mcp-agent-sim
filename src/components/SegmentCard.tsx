import React from 'react';
import { Users, Clock, Tag, Database } from 'lucide-react';

interface SegmentCardProps {
    title: string;
    count: number;
    segmentId: string;
    filters: Record<string, any>;
    validity?: string;
}

export const SegmentCard: React.FC<SegmentCardProps> = ({ title, count, segmentId, filters, validity }) => {
    return (
        <div className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden shadow-xl mt-4 max-w-lg w-full">
            {/* Header */}
            <div className="bg-slate-800 px-6 py-4 border-b border-slate-700 flex items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Database size={16} className="text-blue-400" />
                        <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Segment Definiton</span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-tight">{title}</h3>
                </div>
                <div className="text-right">
                    <div className="text-xs text-slate-400 mb-0.5">Total Users</div>
                    <div className="text-2xl font-mono font-bold text-emerald-400 flex items-center justify-end gap-2">
                        <Users size={20} />
                        {count.toLocaleString()}
                    </div>
                </div>
            </div>

            {/* Table Content */}
            <div className="p-0">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 bg-slate-800/50 uppercase border-b border-slate-700">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-medium w-1/3">Condition</th>
                            <th scope="col" className="px-6 py-3 font-medium">Value</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {Object.entries(filters).map(([key, value]) => (
                            <tr key={key} className="hover:bg-slate-800/30 transition-colors">
                                <td className="px-6 py-3 font-medium text-slate-300">
                                    {key.replace(/_/g, ' ')}
                                </td>
                                <td className="px-6 py-3 text-blue-300 font-mono">
                                    {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Footer / Metadata */}
            <div className="bg-slate-950/30 px-6 py-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                    <Tag size={12} />
                    <span>ID: <code className="text-slate-400 font-mono">{segmentId}</code></span>
                </div>
                {validity && (
                    <div className="flex items-center gap-2">
                        <Clock size={12} />
                        <span>Valid until: <span className="text-slate-400">{new Date(validity).toLocaleString()}</span></span>
                    </div>
                )}
            </div>
        </div>
    );
};
