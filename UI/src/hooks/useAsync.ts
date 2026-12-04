import { useCallback, useState } from "react";

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useAsync = <T,>() => {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: false,
    error: null
  });

  const execute = useCallback(async (request: () => Promise<T>) => {
    setState({
      data: null,
      loading: true,
      error: null
    });

    try {
      const result = await request();

      setState({
        data: result,
        loading: false,
        error: null
      });

      return result;
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong"
      });

      return null;
    }
  }, []);

  return {
    ...state,
    execute
  };
};