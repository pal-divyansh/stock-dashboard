import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect() {
    if (!this.socket) {
      this.socket = io(SOCKET_URL, {
        transports: ['websocket'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
      });

      this.socket.on('connect', () => {
        console.log('Socket connected:', this.socket.id);
      });

      this.socket.on('disconnect', () => {
        console.log('Socket disconnected');
      });

      this.socket.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
      });
    }
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  authenticate(userId) {
    if (this.socket) {
      this.socket.emit('authenticate', userId);
    }
  }

  subscribeToStock(symbol) {
    if (this.socket) {
      this.socket.emit('subscribeStock', symbol);
    }
  }

  unsubscribeFromStock(symbol) {
    if (this.socket) {
      this.socket.emit('unsubscribeStock', symbol);
    }
  }

  onPriceUpdate(callback) {
    if (this.socket) {
      this.socket.on('priceUpdate', callback);
    }
  }

  onPriceAlert(callback) {
    if (this.socket) {
      this.socket.on('priceAlert', callback);
    }
  }

  offPriceUpdate() {
    if (this.socket) {
      this.socket.off('priceUpdate');
    }
  }

  offPriceAlert() {
    if (this.socket) {
      this.socket.off('priceAlert');
    }
  }

  getSocket() {
    return this.socket;
  }
}

const socketService = new SocketService();
export default socketService;
