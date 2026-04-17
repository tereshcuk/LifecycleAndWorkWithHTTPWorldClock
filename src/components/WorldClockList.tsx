// src/components/WorldClockList.tsx
import React from 'react';
import WorldClock from './WorldClock';
import type { Clock } from './types';

interface WorldClockListProps {
    clocks: Clock[];
    onRemove: (id: number) => void;
}

const WorldClockList: React.FC<WorldClockListProps> = ({ clocks, onRemove }) => (
    <div className="world-clock-list">
        {clocks.map((clock) => (
            <WorldClock key={clock.id} clock={clock} onRemove={onRemove} />
        ))}
    </div>
);
export default WorldClockList;