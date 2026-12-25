import { jokes } from '@/data/jokes';

export default function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <p className="font-mono text-sm text-[var(--accent)]">{jokes.loadingText}</p>
    </div>
  );
}
