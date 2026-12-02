import Link from 'next/link';

const links = [
  ['/about', 'О проекте'],
  ['/server-demo', 'Server Component'],
  ['/client-demo', 'Client Component'],
  ['/greet-demo', 'Server Action'],
  ['/blog/nextjs-vvedenie', 'Динамическая статья'],
  ['/products/1', 'Товар'],
];

export default function Home() {
  return (
    <main>
      <h1>Next.js App Router</h1>
      <p>Учебный проект о страницах и компонентах Next.js.</p>
      <ul>
        {links.map(([href, title]) => (
          <li key={href}><Link href={href}>{title}</Link></li>
        ))}
      </ul>
    </main>
  );
}
