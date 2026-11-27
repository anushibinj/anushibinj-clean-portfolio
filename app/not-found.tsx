import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="mt-6 max-w-xl">The page you are looking for does not exist or has moved.</p>
        <Link href="/" className="btn btn-primary mt-10">
          Back to home
        </Link>
      </div>
    </section>
  );
}
