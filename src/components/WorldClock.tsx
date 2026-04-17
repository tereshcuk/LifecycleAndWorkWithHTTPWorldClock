// src/components/WorldClock.tsx
import { Component } from 'react';
import type { Clock } from './types';

interface WorldClockProps {
    clock: Clock;
    onRemove: (id: number) => void;
}

interface WorldClockState {
    time: string;
}

export default class WorldClock extends Component<WorldClockProps, WorldClockState> {    
    private intervalId: ReturnType<typeof setInterval> | null = null;

    constructor(props: WorldClockProps) {
        super(props);
        this.state = { time: this.getCurrentTime() };
    }

    componentDidMount() {
        this.intervalId = setInterval(() => {
            this.setState({ time: this.getCurrentTime() });
        }, 100);
    }

    componentWillUnmount() {
        if (this.intervalId) clearInterval(this.intervalId);
    }

    getCurrentTime = (): string => {
        const { timezoneOffset } = this.props.clock;
        const now = new Date();
        const utc = now.getTime() + now.getTimezoneOffset() * 60000;
        const cityTime = new Date(utc + timezoneOffset * 3600000);
        return cityTime.toLocaleTimeString('ru-RU', { hour12: false });
    };

    handleRemove = () => {
        this.props.onRemove(this.props.clock.id);
    };

    render() {
        const { clock } = this.props;
        return (
            <div className="world-clock">
                <h3>{clock.city} (UTC{clock.timezoneOffset >= 0 ? '+' : ''}{clock.timezoneOffset})</h3>
                <p>{this.state.time}</p>
                <button onClick={this.handleRemove}>✖</button>
            </div>
        );
    }
}