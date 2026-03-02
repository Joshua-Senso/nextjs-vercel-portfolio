export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 p-8">
      <h1 className="text-4xl font-bold mb-6">
        Next.js Production Deployment Demo
      </h1>

      <p className="text-lg mb-4 text-center max-w-xl">
        This application demonstrates a production-ready Next.js deployment
        using modern best practices and cloud hosting.
      </p>

      <div className="bg-white shadow-md rounded-xl p-6 max-w-md w-full">
        <h2 className="text-xl font-semibold mb-3">Tech Stack</h2>
        <ul className="space-y-2">
          <li>• Next.js (App Router)</li>
          <li>• TypeScript</li>
          <li>• Tailwind CSS</li>
          <li>• Vercel Hosting</li>
          <li>• Git-based Deployment</li>
        </ul>
      </div>

      <p className="mt-8 text-sm text-gray-500">
        Built and deployed by Ted Joshua U.
      </p>
    </main>
  );
}