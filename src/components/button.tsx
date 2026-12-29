import type { ComponentProps } from 'react';

const variants = {
  primary: 'bg-liquen text-grafito hover:bg-tarjeta',
  onDark: 'border-[1.5px] border-travertino text-travertino hover:bg-travertino hover:text-grafito',
  onLight: 'border-[1.5px] border-grafito text-grafito hover:bg-grafito hover:text-travertino',
};

export function ButtonLink({
  variant,
  className = '',
  ...props
}: ComponentProps<'a'> & { variant: keyof typeof variants }) {
  return (
    <a
      className={`etiqueta inline-flex min-h-14 items-center justify-center rounded-full px-7 py-2 text-center tracking-[0.16em] transition-colors duration-200 max-sm:w-full ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
