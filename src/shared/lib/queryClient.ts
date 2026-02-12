import { QueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      onError: (error: unknown) => {
        const message =
          error && typeof error === 'object' && 'message' in error
            ? (error as { message: string }).message
            : 'An unexpected error occurred';
        toast.error(message);
      },
    },
  },
});
