import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Card } from "../../components/ui/card";
import { toast } from "sonner";
import { formatApiError } from "../../lib/api";
import {
  Car,
  Compass,
  House,
  Layers,
  Package,
  Sparkles,
} from "lucide-react";

const services = [
  { name: "Car Pooling", status: "Available now", icon: Car },
  { name: "Tours n Travels", status: "Coming soon", icon: Compass },
  { name: "FarmHouse Bookings", status: "Coming soon", icon: House },
  { name: "Courier & Parcel", status: "Coming soon", icon: Package },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = await login(email.trim(), password);

      toast.success(`Welcome back, ${user.name}`);

      const to = user.role?.toLowerCase() === "admin" ? "/admin" : "/";

      navigate(location.state?.from?.pathname || to, {
        replace: true,
      });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-[calc(100vh-4rem)] bg-[#f1f6ff] text-[#10234b] lg:grid-cols-[1.05fr_.95fr]">
      <aside className="relative hidden min-h-[calc(100vh-4rem)] overflow-hidden bg-[#0754c7] text-white lg:flex lg:flex-col">
        <img
          src="https://images.pexels.com/photos/30193117/pexels-photo-30193117.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#073eaa]/95 via-[#0754c7]/90 to-[#1688f0]/90" />
        <div className="absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-[#ff941c]/20 blur-3xl" />

        <div className="relative z-10 flex w-full flex-col justify-between p-10 xl:p-14">
          <Link to="/" className="inline-flex w-fit items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#0754c7]">
              <Layers className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-black tracking-tight">
              Quick Services
            </span>
          </Link>

          <div className="my-12 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-100 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              One platform. More possibilities.
            </div>
            <h1 className="mt-6 font-display text-5xl font-black leading-[1.02] tracking-tight xl:text-6xl">
              One place for
              <br />
              <span className="text-[#ffbd66]">every next step.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">
              Sign in once to reach the services available on your account.
              Car Pooling is ready today, with more services on the way.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {services.map(({ name, status, icon: Icon }, index) => (
                <div
                  key={name}
                  className={`rounded-2xl border p-4 ${
                    index === 0
                      ? "border-[#ffbd66]/40 bg-white/15"
                      : "border-white/10 bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Icon className="h-5 w-5 text-[#ffbd66]" />
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white/65">
                      {status}
                    </span>
                  </div>
                  <div className="mt-4 text-sm font-bold">{name}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-xs text-white/55">
            One account for every service as it becomes available.
          </div>
        </div>
      </aside>

      <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
        <div className="w-full max-w-md">
          <Card className="rounded-3xl border border-[#dbe5f4] bg-white p-7 shadow-xl shadow-blue-950/5 sm:p-9">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#e3efff] text-[#0754c7]">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#637798]">
                  One account
                </div>
                <div className="mt-0.5 font-display text-lg font-bold text-[#102754]">
                  All services
                </div>
              </div>
              <span className="ml-auto rounded-full bg-[#e3efff] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#145bc7]">
                Quick Services
              </span>
            </div>

            <div className="mt-8">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#145bc7]">
                Welcome back
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#102754]">
                Sign in to Quick Services
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#637798]">
                Use one account to access every service. Car Pooling is available now; more services are coming soon.
              </p>
            </div>

            <p className="mt-5 text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-[#145bc7] hover:underline"
                data-testid="link-register"
              >
                Create a Quick Services account
              </Link>
            </p>

            <form onSubmit={submit} className="mt-7 space-y-5">
              <div>
                <Label htmlFor="email">Email</Label>

                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5"
                  autoComplete="email"
                  data-testid="login-email-input"
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>

                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5"
                  autoComplete="current-password"
                  data-testid="login-password-input"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="h-12 w-full rounded-full bg-[#0754c7] text-white hover:bg-[#0847a8]"
                data-testid="login-submit-btn"
              >
                {loading ? "Signing in..." : "Sign in"}
              </Button>
            </form>

            <div className="mt-6 border-t border-[#dbe5f4] pt-5 text-xs leading-5 text-[#7a8ca8]">
              One sign-in gives you access to every service available on the platform.
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}












// import React, { useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import { Button } from '../../components/ui/button';
// import { Input } from '../../components/ui/input';
// import { Label } from '../../components/ui/label';
// import { Card } from '../../components/ui/card';
// import { toast } from 'sonner';
// import { formatApiError } from '../../lib/api';
// import { Car } from 'lucide-react';

// export default function Login() {
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const submit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const user = await login(email.trim(), password);
//       toast.success(`Welcome back, ${user.name}`);
//       const to =
//         user.role === 'admin'
//           ? '/admin'
//           : user.role === 'driver'
//           ? '/driver'
//           : '/passenger';
//       navigate(location.state?.from?.pathname || to, { replace: true });
//     } catch (err) {
//       toast.error(formatApiError(err));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2">
//       <div className="hidden lg:flex relative bg-primary text-primary-foreground overflow-hidden">
//         <img
//           src="https://images.pexels.com/photos/30193117/pexels-photo-30193117.jpeg?auto=compress&cs=tinysrgb&w=1600"
//           alt="Quiet morning street"
//           className="absolute inset-0 w-full h-full object-cover opacity-40"
//         />
//         <div className="relative z-10 p-12 flex flex-col justify-between w-full">
//           <div className="inline-flex items-center gap-2">
//             <div className="w-9 h-9 rounded-lg bg-white text-primary grid place-items-center">
//               <Car className="w-5 h-5" />
//             </div>
//             <span className="font-display text-xl font-black tracking-tighter">QuickPoolRide</span>
//           </div>
//           <div>
//             <div className="text-xs uppercase tracking-[0.2em] opacity-80">Welcome back</div>
//             <h1 className="mt-2 font-display text-5xl font-black tracking-tighter leading-none">
//               Find your next<br />shared ride.
//             </h1>
//           </div>
//         </div>
//       </div>

//       <div className="flex items-center justify-center p-6 sm:p-12">
//         <Card className="w-full max-w-md p-8 bg-white border border-border rounded-xl">
//           <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Log in</div>
//           <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">Welcome back</h2>
//           <p className="mt-1.5 text-sm text-muted-foreground">
//             Don't have an account?{' '}
//             <Link to="/register" className="text-primary font-semibold hover:underline" data-testid="link-register">
//               Sign up
//             </Link>
//           </p>

//           <form onSubmit={submit} className="mt-8 space-y-5">
//             <div>
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="mt-1.5"
//                 autoComplete="email"
//                 data-testid="login-email-input"
//               />
//             </div>
//             <div>
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="mt-1.5"
//                 autoComplete="current-password"
//                 data-testid="login-password-input"
//               />
//             </div>
//             <Button
//               type="submit"
//               disabled={loading}
//               className="w-full rounded-full bg-primary hover:bg-primary/90 h-11"
//               data-testid="login-submit-btn"
//             >
//               {loading ? 'Signing in…' : 'Log in'}
//             </Button>
//           </form>

//           <div className="mt-6 pt-6 border-t border-border text-xs text-muted-foreground">
//             <div className="font-bold uppercase tracking-widest mb-2">Test accounts</div>
//             <div>Admin: admin@quickpoolride.com / Admin@123</div>
//           </div>
//         </Card>
//       </div>
//     </div>
//   );
// }
