// src/types.ts
export type Clock = {
    id: number;
    city: string;
    timezoneOffset: number; // в часах, например, -5 для Нью-Йорка
};