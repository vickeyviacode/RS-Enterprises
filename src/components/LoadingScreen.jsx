export default function LoadingScreen() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-white">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-accent-100 border-t-accent-500" />
        <p className="font-semibold text-primary-500">Loading RS Enterprises...</p>
      </div>
    </div>
  );
}
