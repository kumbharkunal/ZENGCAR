import { Lockup } from "@/components/brand/Logo";
import { site } from "@/content/site";
import { waUrl, helloMessage } from "@/lib/whatsapp";

export default function Home() {
  return (
    <main id="main">
      <section data-theme="dusk" className="section flex min-h-svh items-end">
        <div className="container">
          <Lockup id="skeleton-logo" className="logo-night mb-16 h-10 w-auto" title="ZenGcar" />
          <h1 className="t-display-xl max-w-[14ch]">Brand-new cars on a five-year lease in Hisar</h1>
          <p lang="hi" className="hindi text-2 mt-6">
            {site.hindi.hero}
          </p>
          <p className="t-body-l text-2 measure mt-6">
            Pay once. Drive it for five years, return it, and get 50% of what you paid back.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={waUrl(helloMessage)}>
              Chat on WhatsApp
            </a>
            <a className="btn btn-ghost" href={`tel:${site.phone.tel}`}>
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
