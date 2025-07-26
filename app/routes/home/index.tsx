import type { Route } from './+types/index';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev Portfolio' },
    { name: 'description', content: 'Web design and development projects ' },
  ];
}

export default function HomePage() {
  return <section>HomePage</section>;
}
