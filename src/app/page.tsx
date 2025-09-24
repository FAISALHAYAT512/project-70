export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="text-center">
        <h2 className="text-4xl font-bold text-indigo-700">Global Trade Trends</h2>
        <p className="mt-3 text-lg text-gray-700">
          Explore worldwide imports, exports, and trade balance updates across continents.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="p-5 bg-white shadow-lg rounded-2xl hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-indigo-600">🌐 Asia</h3>
          <p className="mt-2 text-gray-600">Asia remains the hub of global exports led by China and India.</p>
        </div>
        <div className="p-5 bg-white shadow-lg rounded-2xl hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-indigo-600">🌍 Europe</h3>
          <p className="mt-2 text-gray-600">Germany and France lead in machinery and automotive exports.</p>
        </div>
        <div className="p-5 bg-white shadow-lg rounded-2xl hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-indigo-600">🌎 Americas</h3>
          <p className="mt-2 text-gray-600">USA dominates in technology and agricultural exports.</p>
        </div>
      </section>
    </div>
  );
}
