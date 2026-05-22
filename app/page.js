import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Welcome to My Application
        </h1>
        <p className="text-lg text-slate-600 mb-8">
          Your project is up and running.
        </p>
        
        {/* Link to your existing login page */}
        <Link 
          href="/login" 
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          Go to Login
        </Link>
      </div>
    </main>
  );
}