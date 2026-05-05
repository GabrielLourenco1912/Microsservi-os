// src/lib/api.ts

const isServer = typeof window === 'undefined';

const SERVICES = {
    USERS: isServer
        ? 'http://client-service:80/api'
        : 'http://localhost:80/api',

    PRODUCTS: isServer
        ? 'http://client-service:3000/api'
        : 'http://localhost:9000/api',

    TRANSACTIONS: isServer
        ? 'http://transaction-service:8080/api'
        : 'http://localhost:8080/api'
};

export const fetchService = async (service: keyof typeof SERVICES, endpoint: string, options: RequestInit = {}) => {
    const url = `${SERVICES[service]}${endpoint}`;

    console.log(`[Fetch] Requisitando: ${url}`);

    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Erro no serviço ${service} | Status HTTP: ${response.status} | Resposta: ${errorBody}`);
    }
    return response.json();
};