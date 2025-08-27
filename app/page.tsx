import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Welcome to the Home Page
        </h1>
        <p className="text-gray-600 mb-8">
          This is the home page of your app. Click the button below to visit the Pricing page.
        </p>
        <Link href="/pricing">
          <button className="bg-blue-600 hover:bg-blue-700 transition duration-200 text-white font-semibold px-6 py-3 rounded-lg shadow">
            Go to Pricing
          </button>
        </Link>
      </div>
    </div>
  );
}
