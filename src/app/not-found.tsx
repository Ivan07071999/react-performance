import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="plain">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <Link className="text-link" href="/">
        Back to home
      </Link>
    </div>
  );
}
