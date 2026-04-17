// src/App.tsx
import { Component } from 'react';
import WorldClockForm from './components/WorldClockForm';
import WorldClockList from './components/WorldClockList';
import type { Clock } from './components/types';
import './App.css';

interface AppState {
  clocks: Clock[];
}

export default class App extends Component<{ value?: unknown }, AppState> {
  constructor(props: { value: unknown }) {
    super(props);
    this.state = { clocks: [] };
  }

  addClock = (clock: Clock) => {
    this.setState((prev) => ({ clocks: [...prev.clocks, clock] }));
  };

  removeClock = (id: number) => {
    this.setState((prev) => ({ clocks: prev.clocks.filter((c) => c.id !== id) }));
  };

  render() {
    return (
      <div className="app">
        <h1>Мировые часы</h1>
        <WorldClockForm onAdd={this.addClock} />
        <WorldClockList clocks={this.state.clocks} onRemove={this.removeClock} />
      </div>
    );
  }
}