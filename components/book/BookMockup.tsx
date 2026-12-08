import Image from "next/image";

/** CSS 3D paperback built from the real front-cover artwork. Static when motion is reduced. */
export function BookMockup({ className = "" }: { className?: string }) {
  return (
    <div className={`group [perspective:1400px] ${className}`}>
      <div className="relative mx-auto w-56 transition-transform duration-700 [transform-style:preserve-3d] [transform:rotateY(-24deg)_rotateX(4deg)] group-hover:[transform:rotateY(-8deg)] sm:w-64">
        <Image
          src="/book-preview/cover-front.png"
          alt="Front cover of Code Quest Lab Volume 01: AI and Coding Adventure Workbook for Kids, 40 screen-free STEM challenges, by Arun Kumar Gharami"
          width={613}
          height={792}
          className="relative z-10 h-auto w-full rounded-r-md shadow-2xl"
        />
        <div aria-hidden className="absolute left-0 top-0 h-full w-5 origin-left bg-[#0b1a33] [transform:rotateY(90deg)]" />
      </div>
      <p className="mt-4 text-center text-sm text-muted">8.5 × 11 in paperback · 104 pages · in production</p>
    </div>
  );
}
