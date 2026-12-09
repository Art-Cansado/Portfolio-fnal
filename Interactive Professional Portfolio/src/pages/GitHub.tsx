import Card from "../components/Card";
import { useRepositories } from "../hooks/useRepositories";

export default function GitHub() {
  const { loading, error, repositories } = useRepositories();
  return <section className="mx-auto min-h-screen max-w-6xl px-8 py-32">
    <p className="font-mono text-xs tracking-widest text-accent">05 / API PÚBLICA</p>
    <h1 className="mt-5 font-display text-5xl font-extrabold text-text">Meu <span className="text-accent">GitHub.</span></h1>
    <p className="mt-5 max-w-2xl font-body text-muted">Repositórios carregados diretamente da API pública do GitHub.</p>
    {loading && <p className="mt-10 text-muted" role="status">Carregando repositórios...</p>}
    {error && <p className="mt-10 text-accent" role="alert">{error} <a href="https://github.com/Art-Cansado" className="underline">Visitar perfil</a></p>}
    {!loading && !error && <div className="mt-12 grid gap-5 md:grid-cols-2">{repositories.slice(0, 12).map(repo => <Card key={repo.id}>
      <p className="font-mono text-xs text-accent">{repo.language || "Repositório"}</p>
      <h2 className="mt-3 break-words font-display text-xl font-bold">{repo.name}</h2>
      <p className="mt-3 min-h-12 text-sm leading-6 text-muted">{repo.description || "Código publicado no GitHub."}</p>
      <a href={repo.html_url} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm text-accent hover:underline">Ver código ↗</a>
    </Card>)}</div>}
  </section>;
}
