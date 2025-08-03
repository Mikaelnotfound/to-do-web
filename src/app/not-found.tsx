import Image from 'next/image';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-row items-center justify-center min-h-screen text-center gap-5">
      <Image src="/404.svg" alt="Login image" width={500} height={500} className="mb-4" />
      <div className="w-[350px] min-h-[400px] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-left">404 - Page Not Found</h1>
        <p className="mt-4 text-lg text-left">Sorry, the page you are looking for does not exist.</p>
        <Link href="/" className="mt-8 px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600">
          Go back home
        </Link>
      </div>
    </div>
  );
}
