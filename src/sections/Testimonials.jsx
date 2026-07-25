const testimonials = [
  {
    name: "Arun Kumar",
    location: "Tambaram",
    review:
      "RS Enterprises provided quick and professional AC service. The technician explained the issue clearly and completed the work neatly.",
  },
  {
    name: "Priya S",
    location: "Chromepet",
    review:
      "Very good service and professional behaviour. My AC cooling problem was fixed properly.",
  },
  {
    name: "Mohammed Irfan",
    location: "Pallavaram",
    review:
      "The technician arrived on time and completed the AC cleaning work perfectly. Highly recommended.",
  },
];

const Testimonials = () => {
  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-wider mb-3">
            Customer Reviews
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>

          <p className="text-gray-600">
            Customer satisfaction is our priority at RS Enterprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-7"
            >
              <div
                className="text-yellow-500 text-xl mb-4"
                aria-label="5 star rating"
              >
                ★★★★★
              </div>

              <p className="text-gray-600 leading-7 mb-6">
                “{testimonial.review}”
              </p>

              <div>
                <h3 className="font-bold text-gray-900">
                  {testimonial.name}
                </h3>

                <p className="text-sm text-blue-600">
                  {testimonial.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;