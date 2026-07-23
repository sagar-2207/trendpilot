export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-6xl font-bold">🚀 TrendPilot</h1>

      <p className="mt-6 text-xl text-gray-300 max-w-2xl text-center">
        Discover premium products from trusted suppliers,
        powered by AI.
      </p>

      <div className="mt-10 flex gap-4">
        <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
          Shop Now
        </button>

        <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black">
          Become a Supplier
        </button>
      </div>
    </main>
  );
}