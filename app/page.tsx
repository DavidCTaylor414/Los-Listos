const PHOTOS = [
  { src: '/incident/messages-1.jpg', alt: 'Text messages showing my book being held over a toilet', caption: 'My book, in a toilet' },
  { src: '/incident/book-jacket.jpg', alt: 'Water-damaged dust jacket of the book', caption: 'The dust jacket' },
  { src: '/incident/book-spine.jpg', alt: 'Torn spine of the book', caption: 'The spine' },
  { src: '/incident/book-pages.jpg', alt: 'Water-stained endpapers of the book', caption: 'The pages' },
  { src: '/incident/messages-2.jpg', alt: 'Text messages including "IPad smash"', caption: '"IPad smash"' },
  { src: '/incident/ipad.jpg', alt: 'iPad with a shattered screen', caption: 'The iPad' },
]

export default function Page() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16">
      <h1 className="mb-14 text-center text-5xl font-extrabold uppercase tracking-tight text-red-600 sm:text-7xl">
        Get ready for court
      </h1>
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {PHOTOS.map((p) => (
          <figure key={p.src} className="flex flex-col">
            <figcaption className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">{p.caption}</figcaption>
            <div className="mt-auto aspect-[3/4] w-full overflow-hidden rounded-lg bg-neutral-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} className="h-full w-full object-contain" loading="lazy" />
            </div>
          </figure>
        ))}
      </div>
    </main>
  )
}
