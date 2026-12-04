import SectionHeading from "./SectionHeading";

// export default function Gallery() {
//   return (
//     <section className="mx-auto max-w-6xl px-4 py-16">
//       <SectionHeading>Past Events Gallery</SectionHeading>
//       <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
//         {[1, 2, 3, 4, 5, 6].map((number) => (
//           <img key={number} src={`/gallery/${number}.jpg`} alt={`Community service photo ${number}`} className="aspect-4/3 w-full rounded-box object-cover" />
//         ))}
//       </div>
//     </section>
//   );
// }

export default function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading>Past Events Gallery</SectionHeading>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((number) => (
          <img
            key={number}
            src={`/gallery/${number}.jpg`}
            alt={`Community service photo ${number}`}
            className="aspect-[4/3] w-full rounded-box object-cover"
          />
        ))}
      </div>
    </section>
  );
}