import { useEffect, useRef, useCallback } from 'react';
import socketService from '../services/socketService';
import { useAuthStore } from '../stores/authStore';

const useSocket = () => {
    const { token, isAuthenticated } = useAuthStore();
    const connected = useRef(false);

    useEffect(() => {
        if (isAuthenticated && token && !connected.current) {
            socketService.connect(token);
            connected.current = true;
        }

        return () => {
            if (!isAuthenticated) {
                socketService.disconnect();
                connected.current = false;
            }
        };
    }, [isAuthenticated, token]);

    const emit = useCallback((event, data) => {
        socketService.emit(event, data);
    }, []);

    const on = useCallback((event, callback) => {
        socketService.on(event, callback);
    }, []);

    const off = useCallback((event) => {
        socketService.off(event);
    }, []);

    return { emit, on, off, isConnected: socketService.isConnected() };
};

export default useSocket;
