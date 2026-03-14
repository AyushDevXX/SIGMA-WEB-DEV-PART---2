import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800">
      <h2 className="text-6xl font-bold text-red-600 mb-4">Not found</h2>
      <p className="text-lg text-center mb-8">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link href="/" className="px-6 py-2 bg-blue-600 text-white rounded-full text-lg hover:bg-blue-700 transition">
        return home
      </Link>
    </div>
  );
}

