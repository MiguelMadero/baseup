import { LEVELS, type Route } from '@/lib/routes';

export function Level({ level }: { level: Route['level'] }) {
  return (
    <p className="etiqueta flex items-center gap-2.5 text-roble">
      <span aria-hidden="true" className="flex gap-1">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={`size-2.5 rounded-full border-2 border-roble ${dot <= level ? 'bg-roble' : ''}`}
          />
        ))}
      </span>
      Nivel {level} · {LEVELS[level]}
    </p>
  );
}
