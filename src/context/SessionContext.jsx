import React, {
  createContext, useContext, useReducer, useEffect, useCallback, useRef
} from 'react';
import { mock } from '../mockDb';

// ─── Context ──────────────────────────────────────────────────
const SessionContext = createContext(null);

// ─── Reducer ──────────────────────────────────────────────────
const initialState = {
  session:  null,   // current session metadata
  items:    [],     // live array of items
  sessions: [],     // dashboard list
  loading:  false,
  error:    null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':   return { ...state, loading: action.payload };
    case 'SET_ERROR':     return { ...state, error: action.payload, loading: false };
    case 'SET_SESSION':   return { ...state, session: action.payload, loading: false, error: null };
    case 'SET_ITEMS':     return { ...state, items: action.payload };
    case 'SET_SESSIONS':  return { ...state, sessions: action.payload };
    case 'CLEAR_SESSION': return { ...state, session: null, items: [] };
    default: return state;
  }
}

// ─── Provider ─────────────────────────────────────────────────
export function SessionProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const unsubRef = useRef(null); // holds cleanup fn for realtime listener

  // ── Load sessions list for dashboard ───────────────────────
  const loadSessions = useCallback(() => {
    dispatch({ type: 'SET_SESSIONS', payload: mock.getSessions() });
  }, []);

  // ── Join / enter a session + subscribe to real-time updates ─
  const joinSession = useCallback((sessionId) => {
    dispatch({ type: 'SET_LOADING', payload: true });

    const session = mock.getSession(sessionId);
    if (!session) {
      dispatch({ type: 'SET_ERROR', payload: 'Session not found' });
      return;
    }
    dispatch({ type: 'SET_SESSION', payload: session });

    // Unsubscribe from any previous listener
    if (unsubRef.current) unsubRef.current();

    // Subscribe to real-time item updates (mirrors Firestore onSnapshot)
    unsubRef.current = mock.subscribe(sessionId, (liveItems) => {
      dispatch({ type: 'SET_ITEMS', payload: liveItems });
    });
  }, []);

  // ── Create a new session (Host flow) ───────────────────────
  const createSession = useCallback((data, user) => {
    const session = mock.createSession({
      ...data,
      hostId:   user.uid,
      hostName: user.displayName,
    });
    dispatch({ type: 'SET_SESSION', payload: session });
    loadSessions();
    return session;
  }, [loadSessions]);

  // ── Add item (Joiner & Host) ────────────────────────────────
  const addItem = useCallback((sessionId, item, user) => {
    mock.addItem(sessionId, {
      ...item,
      addedBy:     user.uid,
      addedByName: user.displayName,
    });
    // Listener fires automatically; no manual state update needed
  }, []);

  // ── Remove item ────────────────────────────────────────────
  const removeItem = useCallback((sessionId, itemId) => {
    mock.removeItem(sessionId, itemId);
  }, []);

  // ── Update item quantity ───────────────────────────────────
  const updateQty = useCallback((sessionId, itemId, qty) => {
    mock.updateItemQty(sessionId, itemId, qty);
  }, []);

  // ── Lock session (no more items) ───────────────────────────
  const lockSession = useCallback((sessionId) => {
    const updated = mock.updateSession(sessionId, { status: 'locked' });
    dispatch({ type: 'SET_SESSION', payload: updated });
  }, []);

  // ── Mark as placed ─────────────────────────────────────────
  const placeOrder = useCallback((sessionId) => {
    const updated = mock.updateSession(sessionId, { status: 'placed' });
    dispatch({ type: 'SET_SESSION', payload: updated });
  }, []);

  // ── Leave session ──────────────────────────────────────────
  const leaveSession = useCallback(() => {
    if (unsubRef.current) { unsubRef.current(); unsubRef.current = null; }
    dispatch({ type: 'CLEAR_SESSION' });
  }, []);

  // Cleanup listener on unmount
  useEffect(() => () => { if (unsubRef.current) unsubRef.current(); }, []);

  const value = {
    ...state,
    loadSessions,
    joinSession,
    createSession,
    addItem,
    removeItem,
    updateQty,
    lockSession,
    placeOrder,
    leaveSession,
  };

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSessionCtx() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSessionCtx must be used inside SessionProvider');
  return ctx;
}
