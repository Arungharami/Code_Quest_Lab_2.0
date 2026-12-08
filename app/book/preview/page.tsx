import { PageHeader } from "@/components/layout/PageHeader";
import { BookReader } from "@/components/book/BookReader";
import { PREVIEW_PAGES } from "@/content/book-preview";

export const metadata = { title: "Look inside", description: "Sample pages from Mission 1 of the Code Quest Lab workbook." };

export default function Preview() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/book", label: "The book" }, { label: "Look inside" }]} eyebrow="Sample pages" title="Look inside Mission 1">
        Three sample pages from the draft interior. Use the arrows or your keyboard to turn pages, zoom to see detail, or switch on reading mode for a text version.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <BookReader pages={PREVIEW_PAGES} />
        <p className="mt-4 text-sm text-muted">Draft pages shown at screen resolution. The printed book is black ink on white paper. Answer pages are not included in this preview.</p>
      </div>
    </>
  );
}
