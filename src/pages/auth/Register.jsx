import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Card } from "../../components/ui/card";
import { toast } from "sonner";
import { formatApiError } from "../../lib/api";
import { Layers } from "lucide-react";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  const update = (key) => (e) =>
    setForm((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
      });

      toast.success(`Welcome, ${user.name}!`);

      navigate("/", { replace: true });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-[calc(100vh-4rem)] bg-[#f1f6ff] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-primary text-primary-foreground lg:flex">
        <img
          src="https://plus.unsplash.com/premium_photo-1661476164497-5d59e25e740f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Friends planning a trip together"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#073eaa]/90 via-[#0754c7]/80 to-[#1688f0]/75" />

        <div className="relative z-10 flex w-full flex-col justify-between p-12">
          <div className="inline-flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-white text-primary">
              <Layers className="w-5 h-5" />
            </div>

            <span className="font-display text-xl font-black tracking-tighter">
              Quick Services
            </span>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] opacity-80">
              Join in 30s
            </div>

            <h1 className="mt-2 font-display text-5xl font-black tracking-tighter leading-none">
              One account.
              <br />
              More possibilities.
            </h1>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-5 py-10 sm:p-8">
        <Card className="w-full max-w-md rounded-3xl border border-border bg-white p-6 shadow-xl shadow-blue-950/5 sm:p-8">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Create account
          </div>

          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
            Join Quick Services
          </h2>

          <p className="mt-1.5 text-sm text-muted-foreground">
            Already have a Quick Services account?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:underline"
              data-testid="link-login"
            >
              Log in
            </Link>
          </p>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Create one account to use every service as it becomes available.
            Car Pooling is ready to use today.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-1">
            <div>
              <Label htmlFor="name">Full name</Label>

              <Input
                id="name"
                required
                value={form.name}
                onChange={update("name")}
                className="mt-1.5"
                data-testid="register-name-input"
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>

              <Input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={update("email")}
                className="mt-1.5"
                data-testid="register-email-input"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone</Label>

              <Input
                id="phone"
                required
                value={form.phone}
                onChange={update("phone")}
                className="mt-1.5"
                data-testid="register-phone-input"
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>

              <Input
                id="password"
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={update("password")}
                className="mt-1.5"
                data-testid="register-password-input"
              />

              <div className="mt-1 text-xs text-muted-foreground">
                Minimum 6 characters
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-primary hover:bg-primary/90 h-11"
              data-testid="register-submit-btn"
            >
              {loading ? "Creating account..." : "Create account"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
























// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { Button } from "../../components/ui/button";
// import { Input } from "../../components/ui/input";
// import { Label } from "../../components/ui/label";
// import { Card } from "../../components/ui/card";
// import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
// import { toast } from "sonner";
// import { formatApiError } from "../../lib/api";
// import { Car, Users } from "lucide-react";

// export default function Register() {
//   const { register } = useAuth();
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//     role: "passenger",
//   });
//   const [loading, setLoading] = useState(false);

//   const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

//   const submit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const user = await register({
//         name: form.name.trim(),
//         email: form.email.trim(),
//         password: form.password,
//         phone: form.phone.trim() || null,
//         role: form.role,
//       });
//       toast.success(`Welcome, ${user.name}!`);
//       navigate(user.role === "driver" ? "/driver" : "/passenger", {
//         replace: true,
//       });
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
//           src="https://plus.unsplash.com/premium_photo-1661476164497-5d59e25e740f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//           alt="Friends sharing a ride"
//           className="absolute inset-0 w-full h-full object-cover opacity-50"
//         />
//         <div className="relative z-10 p-12 flex flex-col justify-between w-full">
//           <div className="inline-flex items-center gap-2">
//             <div className="w-9 h-9 rounded-lg bg-white text-primary grid place-items-center">
//               <Car className="w-5 h-5" />
//             </div>
//             <span className="font-display text-xl font-black tracking-tighter">
//               QuickPoolRide
//             </span>
//           </div>
//           <div>
//             <div className="text-xs uppercase tracking-[0.2em] opacity-80">
//               Join in 30s
//             </div>
//             <h1 className="mt-2 font-display text-5xl font-black tracking-tighter leading-none">
//               Start pooling.
//               <br />
//               Save the planet.
//             </h1>
//           </div>
//         </div>
//       </div>

//       <div className="flex items-center justify-center p-6 sm:p-3.5">
//         <Card className="w-full max-w-md p-6 bg-white border border-border rounded-xl">
//           <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
//             Create account
//           </div>
//           <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
//             Join QuickPoolRide
//           </h2>
//           <p className="mt-1.5 text-sm text-muted-foreground">
//             Already a member?{" "}
//             <Link
//               to="/login"
//               className="text-primary font-semibold hover:underline"
//               data-testid="link-login"
//             >
//               Log in
//             </Link>
//           </p>

//           <form onSubmit={submit} className="mt-6 space-y-1">
//             <div>
//               <Label>I want to</Label>
//               <RadioGroup
//                 value={form.role}
//                 onValueChange={(v) => setForm((f) => ({ ...f, role: v }))}
//                 className="mt-2 grid grid-cols-2 gap-2"
//               >
//                 <label
//                   className={`cursor-pointer rounded-lg border p-3 flex items-center gap-2 ${
//                     form.role === "passenger"
//                       ? "border-primary bg-secondary/50"
//                       : "border-border"
//                   }`}
//                 >
//                   <RadioGroupItem
//                     value="passenger"
//                     data-testid="role-passenger-radio"
//                   />
//                   <Users className="w-4 h-4" />
//                   <span className="text-sm font-semibold">Find rides</span>
//                 </label>
//                 <label
//                   className={`cursor-pointer rounded-lg border p-3 flex items-center gap-2 ${
//                     form.role === "driver"
//                       ? "border-primary bg-secondary/50"
//                       : "border-border"
//                   }`}
//                 >
//                   <RadioGroupItem
//                     value="driver"
//                     data-testid="role-driver-radio"
//                   />
//                   <Car className="w-4 h-4" />
//                   <span className="text-sm font-semibold">Offer rides</span>
//                 </label>
//               </RadioGroup>
//             </div>
//             <div>
//               <Label htmlFor="name">Full name</Label>
//               <Input
//                 id="name"
//                 required
//                 value={form.name}
//                 onChange={update("name")}
//                 className="mt-1.5"
//                 data-testid="register-name-input"
                
//               />
//             </div>
//             <div>
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 required
//                 value={form.email}
//                 onChange={update("email")}
//                 className="mt-1.5"
//                 data-testid="register-email-input"
//               />
//             </div>
//             <div>
//               <Label htmlFor="phone">Phone (optional)</Label>
//               <Input
//                 id="phone"
//                 value={form.phone}
//                 onChange={update("phone")}
//                 className="mt-1.5"
//                 data-testid="register-phone-input"
//               />
//             </div>
//             <div>
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 required
//                 minLength={6}
//                 value={form.password}
//                 onChange={update("password")}
//                 className="mt-1.5"
//                 data-testid="register-password-input"
//               />
//               <div className="mt-1 text-xs text-muted-foreground">
//                 Minimum 6 characters
//               </div>
//             </div>
//             <Button
//               type="submit"
//               disabled={loading}
//               className="w-full rounded-full bg-primary hover:bg-primary/90 h-11"
//               data-testid="register-submit-btn"
//             >
//               {loading ? "Creating account…" : "Create account"}
//             </Button>
//           </form>
//         </Card>
//       </div>
//     </div>
//   );
// }
