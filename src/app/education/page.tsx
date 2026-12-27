import Link from 'next/link';
import { asset, metadata as meta } from '@/lib/site';

export const metadata = meta('Education', 'Education and credentials of Md. Abdullah Anas.', '/about/');

export default function Education() {
  return <div className="page-shell">
    <meta httpEquiv="refresh" content={`0;url=${asset('/about/#education')}`} />
    <h1>Education &amp; credentials</h1>
    <Link href="/about/#education">View education on the About page</Link>
  </div>;
}
