import { redirect } from '@tanstack/react-router';
import { useAuthStore } from '../store/authStore';

type AuthState = ReturnType<typeof useAuthStore.getState>;

function mustBeAuthed(state: AuthState) {
  if (!state.token) {
    throw redirect({
      to: '/login' as const,
    });
  }
}

export function requireAuth() {
  const state = useAuthStore.getState();
  mustBeAuthed(state);
}

export function requireAdmin() {
  const state = useAuthStore.getState();
  mustBeAuthed(state);

  if (state.role !== 'ADMINISTRATOR') {
    throw redirect({
      to: '/login' as const,
    });
  }
}
