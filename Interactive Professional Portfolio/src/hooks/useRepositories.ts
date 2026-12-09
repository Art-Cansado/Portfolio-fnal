import { useEffect, useState } from "react";
import { fetchRepositories, type Repository } from "../services/api";

export function useRepositories() {
  const [state, setState] = useState<{loading: boolean; error: string; repositories: Repository[]}>({ loading: true, error: "", repositories: [] });
  useEffect(() => {
    const controller = new AbortController();
    fetchRepositories(controller.signal)
      .then(repositories => setState({ loading: false, error: "", repositories }))
      .catch(error => { if (error.name !== "AbortError") setState({ loading: false, error: error.message, repositories: [] }); });
    return () => controller.abort();
  }, []);
  return state;
}
