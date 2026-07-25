const ServiceAreas = () => {
  const areas = [
    "Tambaram",
    "Mannivakkam",
    "Padappai",
    "Chromepet",
    "Perungalathur",
    "Krishna Nagar",
    "Mudichur",
    "Vandalur",
    "Pammal",
    "Pallavaram",
    "Selaiyur",
    "Medavakkam",
    "Velachery",
    "Guduvancheri",
    "Sholinganallur",
    "All Over Chennai",
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">
          Service Areas
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {areas.map((area) => (
            <div
              key={area}
              className="bg-blue-50 p-4 rounded-xl shadow text-center font-semibold hover:bg-blue-100 transition"
            >
              {area}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;