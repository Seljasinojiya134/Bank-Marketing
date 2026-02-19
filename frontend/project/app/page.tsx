// "use client"

// import Link from "next/link"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import {
//   ArrowRight,
//   BarChart3,
//   Brain,
//   DollarSign,
//   Shield,
//   Target,
//   TrendingUp,
//   Users,
// } from "lucide-react"

// export default function Home() {
//   const features = [
//     {
//       icon: Brain,
//       title: "AI-Powered Predictions",
//       description:
//         "Advanced ML algorithms analyze customer data to predict subscriptions with high accuracy.",
//     },
//     {
//       icon: Target,
//       title: "Smart Targeting",
//       description:
//         "Identify high-value customers and maximize marketing ROI.",
//     },
//     {
//       icon: BarChart3,
//       title: "Advanced Analytics",
//       description:
//         "Gain deep behavioral insights with predictive intelligence.",
//     },
//     {
//       icon: Shield,
//       title: "Enterprise Security",
//       description:
//         "Industry-grade protection for sensitive financial data.",
//     },
//   ]

//   return (
//     <div className="flex flex-col min-h-screen bg-gradient-to-br 
//       from-blue-50 via-purple-50 to-pink-50
//       dark:from-slate-950 dark:via-slate-900 dark:to-slate-950
//       text-gray-800 dark:text-gray-100 transition-colors duration-500">

//       {/* ================= HERO ================= */}
//       <section className="relative py-32 overflow-hidden">

//         {/* Glow Background */}
//         <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-3xl"></div>
//         <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-500/30 rounded-full blur-3xl"></div>

//         <div className="container mx-auto max-w-5xl text-center px-6 relative z-10">

//           <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 
//             rounded-full bg-white/70 dark:bg-slate-800/60 
//             backdrop-blur-md shadow-md text-sm">
//             <TrendingUp className="h-4 w-4 text-blue-600 dark:text-purple-400" />
//             Bank Marketing Intelligence
//           </div>

//           <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-6">
//             Term Deposit
//             <span className="block mt-3 bg-gradient-to-r 
//               from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Subscription Prediction
//             </span>
//           </h1>

//           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12">
//             Predict customer subscription behavior using advanced machine learning 
//             and optimize your marketing campaigns with precision analytics.
//           </p>

//           <div className="flex flex-col sm:flex-row justify-center gap-5">
//             <Button
//               asChild
//               size="lg"
//               className="bg-gradient-to-r from-blue-600 to-purple-600 
//               hover:scale-105 transition-transform duration-300 
//               text-white shadow-xl px-8"
//             >
//               <Link href="/loan">
//                 Try Prediction
//                 <ArrowRight className="ml-2 h-4 w-4" />
//               </Link>
//             </Button>

//             <Button
//               asChild
//               size="lg"
//               variant="outline"
//               className="border-blue-600 text-blue-600 
//               hover:bg-blue-600 hover:text-white 
//               dark:border-purple-400 dark:text-purple-300
//               transition-all duration-300 px-8"
//             >
//               <Link href="/about">Learn More</Link>
//             </Button>
//           </div>
//         </div>
//       </section>

//       {/* ================= FEATURES ================= */}
//       <section className="py-28">
//         <div className="container mx-auto max-w-6xl px-6 text-center">

//           <h2 className="text-3xl sm:text-4xl font-bold mb-20">
//             Why Choose Our Platform?
//           </h2>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
//             {features.map((feature, index) => (
//               <Card
//                 key={index}
//                 className="rounded-2xl border-0 bg-white/70 
//                 dark:bg-slate-800/60 backdrop-blur-lg 
//                 shadow-lg hover:shadow-2xl 
//                 hover:-translate-y-4 transition duration-300"
//               >
//                 <CardHeader className="text-center pb-4">
//                   <feature.icon className="mx-auto mb-4 h-12 w-12 
//                     text-blue-600 dark:text-purple-400" />
//                   <CardTitle>{feature.title}</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-sm text-gray-600 dark:text-gray-400">
//                     {feature.description}
//                   </p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= TERM DEPOSIT INFO ================= */}
//       <section className="py-28 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
//         <div className="container mx-auto max-w-6xl px-6 text-center">

//           <h2 className="text-3xl sm:text-4xl font-bold mb-4">
//             Understanding Term Deposits
//           </h2>

//           <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-16">
//             Term deposits are fixed-income investment products that provide 
//             secure and guaranteed returns over a defined period.
//           </p>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             {[
//               {
//                 icon: Shield,
//                 title: "Secure Investment",
//                 desc: "Term deposits are low-risk savings products where customers deposit money for a fixed period at a predetermined interest rate."
//               },
//               {
//                 icon: TrendingUp,
//                 title: "Guaranteed Returns",
//                 desc: "Customers earn guaranteed returns on their investment,typically higher than regular savings accounts, making it an attractive option."
//               },
//               {
//                 icon: Target,
//                 title: "Strategic Growth",
//                 desc: "Banks conduct targeted marketing campaigns to attract customers to subscribe to term deposits, building their deposit base."
//               }
//             ].map((item, i) => (
//               <Card
//                 key={i}
//                 className="rounded-2xl border-0 bg-white dark:bg-slate-800 
//                 shadow-md hover:shadow-xl hover:-translate-y-2 
//                 transition duration-300"
//               >
//                 <CardHeader>
//                   <item.icon className="h-10 w-10 text-blue-600 dark:text-purple-400 mb-4" />
//                   <CardTitle>{item.title}</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm">
//                     {item.desc}
//                   </p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= STATS ================= */}
//       <section className="py-28 bg-gradient-to-r 
//         from-blue-600 to-purple-600 text-white text-center">

//         <div className="container mx-auto max-w-5xl px-6">

//           <Users className="mx-auto h-14 w-14 mb-8 text-yellow-300" />

//           <h2 className="text-3xl sm:text-4xl font-bold mb-14">
//             Proven Results
//           </h2>

//           <div className="grid md:grid-cols-3 gap-12">
//             {[
//               { value: "40%", label: "Increase in Conversions" },
//               { value: "60%", label: "Cost Reduction" },
//               { value: "95%", label: "Prediction Accuracy" }
//             ].map((stat, i) => (
//               <div key={i}>
//                 <h3 className="text-5xl font-bold mb-3">{stat.value}</h3>
//                 <p className="opacity-90">{stat.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= CTA ================= */}
//       <section className="py-28 text-center">
//         <div className="container mx-auto max-w-3xl px-6">

//           <DollarSign className="mx-auto mb-6 h-14 w-14 text-blue-600 dark:text-purple-400" />

//           <h2 className="text-3xl sm:text-4xl font-bold mb-6">
//             Ready to Transform Your Marketing?
//           </h2>

//           <p className="text-gray-600 dark:text-gray-400 mb-10">
//             Start making intelligent, data-driven marketing decisions today.
//           </p>

//           <Button
//             asChild
//             size="lg"
//             className="bg-gradient-to-r from-blue-600 to-purple-600 
//             hover:scale-105 transition-transform duration-300 
//             text-white shadow-xl px-10"
//           >
//             <Link href="/loan">
//               Get Started
//               <ArrowRight className="ml-2 h-4 w-4" />
//             </Link>
//           </Button>
//         </div>
//       </section>

//     </div>
//   )
// }


"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowRight,
  BarChart3,
  Brain,
  DollarSign,
  Shield,
  Target,
  TrendingUp,
  Users,
} from "lucide-react"

export default function Home() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Predictions",
      description:
        "Advanced ML algorithms analyze customer data to predict subscriptions with high accuracy.",
    },
    {
      icon: Target,
      title: "Smart Targeting",
      description:
        "Identify high-value customers and maximize marketing ROI.",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Gain deep behavioral insights with predictive intelligence.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Industry-grade protection for sensitive financial data.",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen 
      bg-gradient-to-br 
      from-cyan-100 via-violet-100 to-pink-100
      dark:from-slate-950 dark:via-violet-950 dark:to-fuchsia-950
      text-gray-800 dark:text-gray-100 
      transition-all duration-500">

      {/* ================= HERO ================= */}
      <section className="relative py-32 overflow-hidden">

        {/* Animated Glow Background */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-fuchsia-500/30 rounded-full blur-3xl animate-pulse"></div>

        <div className="container mx-auto max-w-5xl text-center px-6 relative z-10">

          <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 
            rounded-full bg-white/60 dark:bg-slate-800/60 
            backdrop-blur-xl shadow-lg text-sm font-medium">
            <TrendingUp className="h-4 w-4 text-cyan-600 dark:text-fuchsia-400" />
            Bank Marketing Intelligence
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight mb-6">
            Term Deposit
            <span className="block mt-3 bg-gradient-to-r 
              from-cyan-600 via-violet-600 to-pink-600 
              bg-clip-text text-transparent animate-gradient-x">
              Subscription Prediction
            </span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12">
            Predict customer subscription behavior using advanced machine learning 
            and optimize your marketing campaigns with precision analytics.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-cyan-600 via-violet-600 to-pink-600
              hover:scale-105 transition-all duration-300
              text-white shadow-2xl px-8"
            >
              <Link href="/loan">
                Try Prediction
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-violet-500 text-violet-600
              hover:bg-violet-600 hover:text-white
              dark:border-fuchsia-400 dark:text-fuchsia-300
              transition-all duration-300 px-8"
            >
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-28">
        <div className="container mx-auto max-w-6xl px-6 text-center">

          <h2 className="text-3xl sm:text-4xl font-bold mb-20 
            bg-gradient-to-r from-cyan-600 to-violet-600 
            bg-clip-text text-transparent">
            Why Choose Our Platform?
          </h2>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="rounded-3xl border-0 
                bg-white/60 dark:bg-slate-800/60 
                backdrop-blur-xl shadow-xl
                hover:shadow-2xl hover:-translate-y-4
                hover:ring-2 hover:ring-violet-400/50
                transition-all duration-300"
              >
                <CardHeader className="text-center pb-4">
                  <feature.icon className="mx-auto mb-4 h-12 w-12 
                    text-cyan-600 dark:text-fuchsia-400" />
                  <CardTitle className="font-semibold">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TERM DEPOSIT INFO ================= */}
      <section className="py-28 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md">
        <div className="container mx-auto max-w-6xl px-6 text-center">

          <h2 className="text-3xl sm:text-4xl font-bold mb-4 
            bg-gradient-to-r from-violet-600 to-pink-600 
            bg-clip-text text-transparent">
            Understanding Term Deposits
          </h2>

          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-16">
            Term deposits are fixed-income investment products that provide 
            secure and guaranteed returns over a defined period.
          </p>

          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "Secure Investment",
                desc: "Low-risk savings product with fixed tenure and guaranteed interest rate."
              },
              {
                icon: TrendingUp,
                title: "Guaranteed Returns",
                desc: "Higher returns compared to regular savings accounts."
              },
              {
                icon: Target,
                title: "Strategic Growth",
                desc: "Banks conduct targeted campaigns to grow stable deposits."
              }
            ].map((item, i) => (
              <Card
                key={i}
                className="rounded-3xl border-0 bg-white dark:bg-slate-800 
                shadow-lg hover:shadow-2xl hover:-translate-y-3
                hover:ring-2 hover:ring-cyan-400/40
                transition-all duration-300"
              >
                <CardHeader>
                  <item.icon className="h-10 w-10 text-violet-600 dark:text-fuchsia-400 mb-4" />
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-28 bg-gradient-to-r 
        from-cyan-600 via-violet-600 to-pink-600 
        text-white text-center">

        <div className="container mx-auto max-w-5xl px-6">

          <Users className="mx-auto h-14 w-14 mb-8 text-yellow-300" />

          <h2 className="text-3xl sm:text-4xl font-bold mb-14">
            Proven Results
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { value: "40%", label: "Increase in Conversions" },
              { value: "60%", label: "Cost Reduction" },
              { value: "95%", label: "Prediction Accuracy" }
            ].map((stat, i) => (
              <div key={i}>
                <h3 className="text-5xl font-extrabold mb-3">{stat.value}</h3>
                <p className="opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-28 text-center">
        <div className="container mx-auto max-w-3xl px-6">

          <DollarSign className="mx-auto mb-6 h-14 w-14 text-cyan-600 dark:text-fuchsia-400" />

          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Transform Your Marketing?
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-10">
            Start making intelligent, data-driven marketing decisions today.
          </p>

          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-cyan-600 via-violet-600 to-pink-600
            hover:scale-105 transition-all duration-300
            text-white shadow-2xl px-10"
          >
            <Link href="/loan">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

    </div>
  )
}
