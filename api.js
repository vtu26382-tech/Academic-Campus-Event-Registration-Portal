const API_URL = 'http://localhost:5000/api';

const API = {
    async getEvents() {
        try {
            const res = await fetch(`${API_URL}/events`);
            if (!res.ok) throw new Error('Failed to fetch events');
            return await res.json();
        } catch (error) {
            console.error(error);
            return null;
        }
    },
    
    async registerForEvent(data) {
        try {
            const res = await fetch(`${API_URL}/registrations`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await res.json();
            return { ok: res.ok, data: result };
        } catch (error) {
            console.error(error);
            return { ok: false, data: { message: 'Failed to connect to server.' } };
        }
    },

    async createEvent(data) {
        try {
            const res = await fetch(`${API_URL}/events`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await res.json();
            return { ok: res.ok, data: result };
        } catch (error) {
            console.error(error);
            return { ok: false, data: { message: 'Failed to connect to server.' } };
        }
    }
};
