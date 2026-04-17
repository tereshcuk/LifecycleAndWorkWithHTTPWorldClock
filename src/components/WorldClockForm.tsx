// src/components/WorldClockForm.tsx
import React, { Component } from 'react';
import type { Clock } from './types';

interface WorldClockFormProps {
    onAdd: (clock: Clock) => void;
}

interface WorldClockFormState {
    city: string;
    timezoneOffset: string;
}

export default class WorldClockForm extends Component<WorldClockFormProps, WorldClockFormState> {
    constructor(props: WorldClockFormProps) {
        super(props);
        this.state = { city: '', timezoneOffset: '' };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ [e.target.name]: e.target.value } as Pick<WorldClockFormState, keyof WorldClockFormState>);
    };

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const { city, timezoneOffset } = this.state;
        if (!city || !timezoneOffset) return;
        const id = Date.now();
        const clock: Clock = {
            id,
            city,
            timezoneOffset: parseFloat(timezoneOffset),
        };
        this.props.onAdd(clock);
        this.setState({ city: '', timezoneOffset: '' });
    };

    render() {
        const { city, timezoneOffset } = this.state;
        return (
            <form onSubmit={this.handleSubmit}>
                <input
                    type="text"
                    name="city"
                    placeholder="Город"
                    value={city}
                    onChange={this.handleChange}
                    required
                />
                <input
                    type="number"
                    name="timezoneOffset"
                    placeholder="Смещение от UTC (часы)"
                    value={timezoneOffset}
                    onChange={this.handleChange}
                    step="0.5"
                    required
                />
                <button type="submit">Добавить</button>
            </form>
        );
    }
}