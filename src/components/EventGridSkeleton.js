export default function EventGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="flex flex-col gap-3">
          <div className="skeleton h-48 w-full" />
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-6 w-full" />
          <div className="skeleton h-10 w-full" />
        </div>
      ))}
    </div>
  );
}