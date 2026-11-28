import Link from "next/link";
import { IndexLabel } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="container-site pb-32 pt-20">
      <IndexLabel index="404">Not found</IndexLabel>
      <h1 className="t-h1 mt-8 max-w-[16ch]">
        This page isn’t in the <span className="t-serif">sitemap.</span>
      </h1>
      <p className="t-lead mt-6 max-w-[48ch] text-ink-2">
        The link may be old, or the page may never have existed. Everything that does exist is one step away.
      </p>
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-[17px]">
        <li><Link className="link" href="/">Home</Link></li>
        <li><Link className="link" href="/work/">Work</Link></li>
        <li><Link className="link" href="/about/">About</Link></li>
      </ul>
    </div>
  );
}
