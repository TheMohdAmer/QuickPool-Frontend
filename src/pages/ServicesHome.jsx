import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  Car,
  Headset,
  House,
  Info,
  LayoutGrid,
  MapPin,
  Package,
  Plane,
  Search,
  Sparkles,
} from "lucide-react";

const services = [
  {
    name: "Car Pooling",
    category: "Shared rides",
    description: "Share rides, save costs, and travel together safely.",
    href: "/quickpoolride",
    icon: Car,
    status: "Available now",
    featured: true,
    artStyle: "from-[#0754c7] via-[#1474e8] to-[#46c5ff]",
    iconStyle: "text-[#0754c7]",
  },
  {
    name: "Tours n Travels",
    category: "Trips & travel",
    description: "Plan your trips, book travels, and explore new places.",
    href: "/tours-travels",
    icon: Plane,
    status: "Coming soon",
    artStyle: "from-[#b5e3ff] via-[#d6efff] to-[#eef8ff]",
    iconStyle: "text-[#0863d7]",
  },
  {
    name: "FarmHouse Bookings",
    category: "Stays & escapes",
    description: "Book peaceful farmhouses for getaways, events, and stays.",
    href: "/farmhouse-bookings",
    icon: House,
    status: "Coming soon",
    artStyle: "from-[#b5e3ff] via-[#d6efff] to-[#eef8ff]",
    iconStyle: "text-[#0863d7]",
  },
  {
    name: "Courier & Parcel",
    category: "Local delivery",
    description: "Send and receive parcels quickly, safely, and reliably.",
    href: "/courier-parcel",
    icon: Package,
    status: "Coming soon",
    artStyle: "from-[#ffd5a8] via-[#ffe8d2] to-[#fff3e7]",
    iconStyle: "text-[#e85b13]",
  },
];

const mobileLinks = [
  { label: "Home", href: "#home", icon: House },
  { label: "Services", href: "#services", icon: LayoutGrid },
  { label: "About", href: "#about", icon: Info },
  { label: "Support", href: "#support", icon: Headset },
];

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  return (
    <Link
      to={service.href}
      data-testid={`service-card-${index + 1}`}
      aria-label={`Open ${service.name}`}
      className={`group overflow-hidden rounded-[1.65rem] border bg-white shadow-[0_12px_30px_-22px_rgba(20,54,104,0.5)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_38px_-22px_rgba(20,54,104,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1768db] focus-visible:ring-offset-2 ${
        service.featured
          ? "border-2 border-[#ff9b22] shadow-[0_14px_28px_-17px_rgba(255,136,18,0.5)]"
          : "border-[#e2eaf5]"
      }`}
    >
      <div className={`relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br sm:h-36 ${service.artStyle}`}>
        <div className="absolute -left-8 top-2 h-36 w-36 rounded-full border border-white/20" />
        <div className="absolute left-5 top-6 h-24 w-24 rounded-full border border-white/20" />
        <div className="absolute -right-7 -top-14 h-44 w-44 rounded-full border border-white/20" />
        <Icon
          className={`relative h-16 w-16 drop-shadow-sm transition duration-200 group-hover:scale-110 ${
            service.featured ? "text-white" : service.iconStyle
          }`}
          strokeWidth={1.6}
        />
        <span
          className={`absolute right-2 top-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-wide sm:right-3 sm:top-3 sm:px-3 sm:text-[9px] ${
            service.featured
              ? "bg-[#e3efff] text-[#0754c7]"
              : "bg-white/90 text-[#e45419]"
          }`}
        >
          {!service.featured && <Bell className="h-3 w-3" />}
          {service.status}
        </span>
      </div>

      <div className="flex min-h-[4.25rem] items-center gap-3 p-3 sm:p-4">
        <span
          className={`hidden h-10 w-10 shrink-0 place-items-center rounded-xl sm:grid sm:h-11 sm:w-11 ${
            service.featured ? "bg-[#e3f0ff]" : "bg-[#f3f7fc]"
          }`}
        >
          <Icon className={`h-5 w-5 ${service.iconStyle}`} strokeWidth={1.9} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#71839e] sm:text-[10px]">
            {service.category}
          </span>
          <span className="mt-0.5 block whitespace-normal break-words font-display text-sm font-bold leading-tight tracking-tight text-[#12254d] sm:text-base">
            {service.name}
          </span>
          <span className="mt-1 hidden text-[11px] leading-4 text-[#53647f] sm:block">
            {service.description}
          </span>
        </span>
        <span
          className={`hidden h-9 w-9 shrink-0 place-items-center rounded-full shadow-sm transition group-hover:translate-x-0.5 sm:grid ${
            service.featured
              ? "bg-[#0754c7] text-white"
              : "bg-white text-[#f07827]"
          }`}
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export default function ServicesHome() {
  const [search, setSearch] = useState("");
  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return services;
    return services.filter((service) =>
      `${service.name} ${service.category} ${service.description}`
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  return (
    <div className="min-h-[calc(100vh-4rem)] overflow-hidden bg-[#f1f6ff] pb-24 text-[#10234b] lg:pb-0">
      <section id="home" className="scroll-mt-20 px-3 pt-3 sm:px-6 lg:px-8">
        <div className="relative mx-auto flex min-h-[300px] max-w-[1600px] items-center overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-[#073eaa] via-[#075bce] to-[#1688f0] px-5 py-8 text-white shadow-[0_24px_54px_-28px_rgba(9,65,161,0.65)] sm:min-h-[330px] sm:px-10 lg:min-h-[300px] lg:px-16">
          <div className="absolute -bottom-36 -left-20 h-72 w-72 rounded-full border-[34px] border-[#ff941c] opacity-95" />
          <div className="absolute -right-20 -top-36 h-[28rem] w-[28rem] rounded-full border border-white/15" />
          <div className="absolute -right-10 -top-24 h-80 w-80 rounded-full border border-white/15" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_10%,rgba(107,201,255,0.55),transparent_38%),linear-gradient(110deg,transparent_40%,rgba(255,255,255,0.06)_55%,transparent_70%)]" />

          <div className="relative z-10 max-w-[620px]">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-blue-100 sm:text-xs sm:tracking-[0.24em]">
              One platform, multiple services
            </p>
            <h1 className="mt-3 max-w-[500px] font-display text-[2.1rem] font-black leading-[0.98] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Your Everyday
              <span className="block text-[#ff9b27]">Service Partner</span>
            </h1>
            <p className="mt-3 text-sm font-medium text-blue-50 sm:text-lg">
              Rides <span className="mx-1 text-[#ffb24c]">•</span> Travel
              <span className="mx-1 text-[#ffb24c]">•</span> Stays
              <span className="mx-1 text-[#ffb24c]">•</span> Delivery
            </p>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
              <a
                href="#services"
                className="inline-flex h-11 items-center rounded-full bg-gradient-to-r from-[#ff8c16] to-[#ffb02e] px-5 text-xs font-extrabold text-white shadow-lg shadow-orange-950/20 transition hover:brightness-105 sm:h-12 sm:px-6 sm:text-sm"
              >
                Explore services <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#support"
                className="hidden h-12 items-center rounded-full border border-white/70 bg-white/5 px-5 text-sm font-bold text-white transition hover:bg-white/15 sm:inline-flex"
              >
                <span className="mr-2 grid h-6 w-6 place-items-center rounded-full bg-white text-[#0754c7]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                How it works
              </a>
            </div>
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[54%] lg:block">
            <div className="absolute right-[-2rem] top-12 h-56 w-56 rounded-full bg-[#70c9ff]/25 blur-3xl" />
            <Plane className="absolute right-[48%] top-10 h-10 w-10 -rotate-12 text-white drop-shadow-lg" />
            <svg className="absolute bottom-0 right-0 h-40 w-[90%]" viewBox="0 0 640 180" fill="none">
              <path d="M10 150C120 110 190 185 306 132C426 78 500 151 635 35" stroke="#FF9B22" strokeWidth="8" strokeLinecap="round" />
              <path d="M10 163C120 123 190 198 306 145C426 91 500 164 635 48" stroke="white" strokeOpacity=".7" strokeWidth="2" strokeDasharray="7 10" />
            </svg>
            <div className="absolute bottom-6 left-5 grid h-16 w-24 place-items-center rounded-2xl border border-white/35 bg-white/15 text-white shadow-xl backdrop-blur-sm">
              <Car className="h-11 w-11" strokeWidth={1.4} />
            </div>
            <div className="absolute right-[16%] top-5 h-[258px] w-[154px] rotate-[8deg] rounded-[2.2rem] border-[7px] border-[#062b72] bg-[#082c7d] p-2 shadow-2xl">
              <div className="absolute left-1/2 top-1.5 h-3 w-14 -translate-x-1/2 rounded-full bg-[#061f59]" />
              <div className="mt-7 grid h-[194px] grid-cols-2 gap-2 rounded-[1.4rem] bg-gradient-to-br from-[#0f52c4] to-[#0c3d9b] p-2">
                {[Car, Plane, House, Package].map((Icon, index) => (
                  <span
                    key={index}
                    className={`grid place-items-center rounded-xl shadow-lg ${
                      index === 0
                        ? "bg-[#ffad58] text-[#cf4d12]"
                        : index === 3
                          ? "bg-[#ff9a20] text-white"
                          : "bg-[#2181eb] text-white"
                    }`}
                  >
                    <Icon className="h-7 w-7" />
                  </span>
                ))}
              </div>
            </div>
            <div className="absolute bottom-7 right-[42%] grid h-12 w-12 place-items-center rounded-2xl border border-white/30 bg-white/15 text-[#ffb445] backdrop-blur-sm">
              <MapPin className="h-7 w-7" />
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-[-2rem] top-12 lg:hidden">
            <div className="grid h-28 w-[5.5rem] rotate-[9deg] grid-cols-2 gap-1.5 rounded-[1.5rem] border-[5px] border-[#082969] bg-[#083889] p-1.5 opacity-50 shadow-2xl sm:h-40 sm:w-28">
              {[Car, Plane, House, Package].map((Icon, index) => (
                <span
                  key={index}
                  className={`grid place-items-center rounded-lg ${
                    index === 0
                      ? "bg-[#ffad58] text-[#cf4d12]"
                      : "bg-[#2588f2] text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
                </span>
              ))}
            </div>
            <Car className="absolute -bottom-6 -left-10 h-10 w-10 text-white/80" />
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-8">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#1158cb] sm:text-xs">
                <span className="h-[3px] w-7 rounded-full bg-[#ff901c]" />
                Explore our services
              </p>
              <h2 className="mt-2 font-display text-[1.8rem] font-black leading-tight tracking-tight text-[#102754] sm:text-4xl">
                All Services in <span className="text-[#f4761b]">One Place</span>
              </h2>
            </div>

            <label className="relative block w-full lg:max-w-[360px]">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#637798]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search services..."
                aria-label="Search services"
                className="h-12 w-full rounded-full border border-[#dbe5f4] bg-white/85 pl-12 pr-5 text-sm text-[#17315f] shadow-[0_8px_24px_-18px_rgba(22,69,139,0.6)] outline-none placeholder:text-[#7786a0] focus:border-[#3a82eb] focus:ring-4 focus:ring-blue-100 sm:h-11"
              />
            </label>
          </div>

          {filteredServices.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 xl:grid-cols-4">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.name}
                  service={service}
                  index={services.indexOf(service)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-dashed border-[#cbd9ed] bg-white/70 px-5 py-10 text-center">
              <Search className="mx-auto h-7 w-7 text-[#8a9ab3]" />
              <p className="mt-3 font-semibold text-[#29436d]">No services found</p>
              <p className="mt-1 text-sm text-[#73829b]">Try a different search term.</p>
            </div>
          )}
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-t border-[#e1e9f4] bg-white/70 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#e6f0ff] text-[#145bc7]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-[#102754]">
                One account. Every service.
              </h2>
              <p className="text-sm text-[#667792]">
                Your everyday essentials, all in one place.
              </p>
            </div>
          </div>
          <Link
            to="/quickpoolride"
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#0b56c7] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0847a8] sm:self-auto"
          >
            Start with Car Pooling <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="support" className="scroll-mt-24 border-t border-[#e1e9f4] bg-[#edf4ff] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#145bc7]">
              Need a hand?
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#102754]">
              Manage your rides and bookings
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/rides/bookings" className="rounded-full border border-[#cbd9ed] bg-white px-4 py-2.5 text-sm font-bold text-[#23436f] hover:border-[#8db5ef]">
              My bookings
            </Link>
            <Link to="/rides/search" className="rounded-full bg-[#0b56c7] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0847a8]">
              Find a ride
            </Link>
          </div>
        </div>
      </section>

      <nav
        aria-label="Quick Services mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#e1e9f4] bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_28px_-20px_rgba(16,54,111,0.45)] backdrop-blur-lg lg:hidden"
      >
        {mobileLinks.map(({ label, href, icon: Icon }, index) => (
          <a
            key={label}
            href={href}
            className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1768db] ${
              index === 0
                ? "bg-[#0754c7] text-white shadow-md shadow-blue-900/20"
                : "text-[#263d68] hover:bg-[#eff5ff]"
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.9} />
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
