import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";

export default function ServiceComingSoon({ name, description, icon: Icon }) {
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#f1f6ff] px-6 py-16 text-[#10234b] sm:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-[#dbe5f4] bg-white p-8 shadow-xl shadow-blue-950/5 sm:p-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#637798] transition hover:text-[#0754c7]"
        >
          <ArrowLeft className="h-4 w-4" />
          All services
        </Link>

        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#edf4ff] px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#526b91]">
              <Clock3 className="h-4 w-4" />
              Coming soon
            </div>
            <h1 className="mt-5 font-display text-4xl font-black tracking-tight sm:text-5xl">
              {name}
            </h1>
            <p className="mt-4 max-w-xl leading-7 text-[#637798]">{description}</p>
            <p className="mt-3 text-sm text-[#7a8ca8]">
              We&apos;re working on this service. In the meantime, you can explore
              Car Pooling.
            </p>
            <Link
              to="/quickpoolride"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-[#0754c7] px-6 text-sm font-bold text-white transition hover:bg-[#0847a8]"
            >
              Explore Car Pooling <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="grid h-28 w-28 place-items-center rounded-[2rem] bg-[#e3efff] text-[#0754c7] md:h-36 md:w-36">
            <Icon className="h-12 w-12 md:h-16 md:w-16" strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </section>
  );
}
