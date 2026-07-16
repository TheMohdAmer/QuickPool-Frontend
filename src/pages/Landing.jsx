import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Car, MapPin, Users, Leaf, ArrowRight, Search, IndianRupee } from "lucide-react";

export default function Landing() {
  return (
    <div className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 lg:pt-24 pb-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]">
              <Leaf className="w-3.5 h-3.5" /> Ride sharing, done right
            </div>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95]">
              Commute together.
              <br />
              <span className="text-primary">Save more.</span>
              <br />
              <span className="hero-outline">Pollute less.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-foreground/70 leading-relaxed">
              QuickPoolRide connects drivers with empty seats to passengers heading the same
              way. Publish a ride, find a match, split the fare — it's that simple.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register">
                <Button
                  className="rounded-full bg-primary hover:bg-primary/90 px-7 h-12 text-base"
                  data-testid="hero-cta-signup"
                >
                  Get started free <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  variant="outline"
                  className="rounded-full h-12 px-7 text-base border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  data-testid="hero-cta-login"
                >
                  I have an account
                </Button>
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 max-w-lg">
              <div>
                <div className="font-display text-3xl font-black tracking-tighter">₹42/km</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">avg savings</div>
              </div>
              <div>
                <div className="font-display text-3xl font-black tracking-tighter">2.4k+</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">daily rides</div>
              </div>
              <div>
                <div className="font-display text-3xl font-black tracking-tighter">-38%</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">CO₂ per trip</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl aspect-[8.5/10] rotate-3 hover:rotate-0 transition-transform duration-200">
              <img
                // src="../public/Two_persons_Driving_a_Car.jpg"
                src="https://plus.unsplash.com/premium_photo-1661476164497-5d59e25e740f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Two friends laughing while road tripping together"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-xs uppercase tracking-[0.2em] opacity-80">Live route</div>
                <div className="font-display text-2xl font-bold">MG Road → Whitefield</div>
                <div className="text-sm opacity-90">3 seats · Departs in 24 min</div>
              </div>
            </div>
            <div className="hidden lg:block absolute -bottom-6 -left-8 rotate-[-4deg]">
              <Card className="p-4 bg-white border border-border rounded-xl shadow-lg w-64">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Fare split</div>
                <div className="mt-1 flex items-center justify-between">
                  <div className="font-display text-2xl font-black tracking-tighter inline-flex items-center">
                    <IndianRupee className="w-4 h-4" />120
                  </div>
                  <div className="text-xs text-primary font-semibold">per seat</div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-t border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">How it works</div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Three steps. Zero hassle.
            </h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { icon: Car, title: "Publish or search", desc: "Drivers post pickup, destination, seats and fare. Passengers search by route & date.", num: "01" },
              { icon: Users, title: "Confirm a match", desc: "Book instantly. Drivers see who's on-board with contact details.", num: "02" },
              { icon: MapPin, title: "Ride & split", desc: "Meet up, ride together, split the fare. Cleaner cities, lighter wallets.", num: "03" },
            ].map((step) => (
              <Card key={step.num} className="p-8 bg-white border border-border rounded-xl relative">
                <div className="absolute top-6 right-6 font-display text-4xl font-black tracking-tighter text-secondary">
                  {step.num}
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary text-primary-foreground grid place-items-center">
                  <step.icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 lg:sticky lg:top-24 self-start">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Why QuickPoolRide</div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
              Built for real commuters.
            </h2>
            <p className="mt-4 text-foreground/70 leading-relaxed">
              Role-aware dashboards, fair fare caps set by admins, and lightweight bookings — everything a
              pooling community actually needs.
            </p>
            <Link to="/register" className="mt-6 inline-flex">
              <Button variant="accent" className="rounded-full" data-testid="features-cta">
                Create your account
              </Button>
            </Link>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {[
              { t: "Publish rides in seconds", d: "Pickup, drop, time, seats, fare. Done." },
              { t: "Smart search", d: "Filter by pickup, destination and date." },
              { t: "Fare limits", d: "Admins keep pricing fair by vehicle type." },
              { t: "Booking history", d: "See past & upcoming rides at a glance." },
              { t: "Role-based access", d: "Admins, drivers and passengers get their own view." },
              { t: "Secure JWT auth", d: "Cookie-based sessions with role checks server-side." },
            ].map((f, i) => (
              <Card key={i} className="p-6 bg-white border border-border rounded-xl">
                <div className="w-8 h-8 rounded-md bg-secondary grid place-items-center text-primary font-bold">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{f.t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Your seat is waiting.
            </h2>
            <p className="mt-4 text-lg opacity-80 max-w-lg">
              Join the QuickPoolRide community and turn every commute into a cheaper, greener,
              friendlier ride.
            </p>
          </div>
          <div className="flex lg:justify-end gap-3">
            <Link to="/register">
              <Button variant="accent" className="rounded-full h-12 px-7" data-testid="footer-cta-signup">
                Start pooling <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 flex flex-wrap gap-3 justify-between text-sm text-muted-foreground">
          <div>© {new Date().getFullYear()} QuickPoolRide</div>
          <div>Built for commuters. Powered by community.</div>
        </div>
      </footer>
    </div>
  );
}
