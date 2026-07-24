import { useEffect, useState, useCallback, useRef } from 'react';
import SocketService from '../services/socket';

export const useWebSocket = (channel, onMessage) => {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState(null);
  const callbackRef = useRef(onMessage);

  useEffect(() => {
    callbackRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    const socket = SocketService.connect(token);

    const handleConnect = () => {
      setIsConnected(true);
      if (channel) {
        SocketService.subscribe(channel);
      }
    };

    const handleDisconnect = () => {
      setIsConnected(false);
    };

    const handleMessage = (data) => {
      setLastMessage(data);
      if (callbackRef.current) {
        callbackRef.current(data);
      }
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    SocketService.on('message', handleMessage);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      SocketService.off('message', handleMessage);
      SocketService.disconnect();
    };
  }, [channel]);

  const sendMessage = useCallback((data) => {
    if (isConnected) {
      SocketService.emit('message', data);
      return true;
    }
    return false;
  }, [isConnected]);

  return {
    isConnected,
    lastMessage,
    sendMessage,
  };
};