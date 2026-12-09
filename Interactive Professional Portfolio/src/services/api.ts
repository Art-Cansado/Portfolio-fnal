export interface Repository { id: number; name: string; description: string | null; html_url: string; language: string | null; fork: boolean; updated_at: string }

export async function fetchRepositories(signal?: AbortSignal): Promise<Repository[]> {
  const response = await fetch("https://api.github.com/users/Art-Cansado/repos?sort=updated&per_page=100", { signal, headers: { Accept: "application/vnd.github+json" } });
  if (!response.ok) throw new Error(`Falha na API do GitHub (${response.status}).`);
  const data: unknown = await response.json();
  if (!Array.isArray(data)) throw new Error("Resposta inesperada da API.");
  return (data as Repository[]).filter(repo => !repo.fork).sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
}
