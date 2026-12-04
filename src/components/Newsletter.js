import SectionHeading from "./SectionHeading";

export default function Newsletter() {
  return (
    <section className="bg-base-200 px-4 py-16 text-center">
      <SectionHeading>Stay Updated</SectionHeading>
      <p className="mb-6">Get news about upcoming drives in your inbox.</p>
      <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
        <input type="email" placeholder="Your email" aria-label="Your email" className="input w-full" />
        <button type="button" className="btn btn-primary">Subscribe</button>
      </div>
    </section>
  );
}