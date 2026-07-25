export default function PageHeader({ eyebrow, title, description }) {
  return (
    <header className="bg-gradient-primary py-16 md:py-20">
      <div className="container-custom text-center">
        {eyebrow && (
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-accent-300">
            {eyebrow}
          </p>
        )}
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-gray-200">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
