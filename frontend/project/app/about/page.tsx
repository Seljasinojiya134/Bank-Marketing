// "use client"

// import {
//   Binary,
//   BookOpen,
//   Brain,
//   Code2,
//   Database,
//   GitBranch,
//   Layers,
//   LineChart,
//   Server,
//   Sparkles,
// } from "lucide-react"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// export default function About() {
//   const technologies = [
//     {
//       icon: Brain,
//       name: "Machine Learning",
//       description:
//         "Scikit-learn for model training and predictions using classification algorithms.",
//     },
//     {
//       icon: Code2,
//       name: "Flask API",
//       description:
//         "Python Flask backend serving predictions via RESTful API endpoints.",
//     },
//     {
//       icon: Server,
//       name: "Next.js 13",
//       description:
//         "Modern React framework with App Router for optimal performance.",
//     },
//     {
//       icon: Layers,
//       name: "shadcn/ui",
//       description:
//         "Beautiful, accessible component library built with Radix UI and Tailwind CSS.",
//     },
//     {
//       icon: Database,
//       name: "Data Processing",
//       description:
//         "Pandas and NumPy for efficient data manipulation and analysis.",
//     },
//     {
//       icon: LineChart,
//       name: "Model Optimization",
//       description:
//         "Hyperparameter tuning and cross-validation for optimal accuracy.",
//     },
//   ]

//   const projectSteps = [
//     {
//       title: "Data Collection & Exploration",
//       description:
//         "Analyzed the Bank Marketing dataset containing customer demographics, contact information, and previous campaign results.",
//     },
//     {
//       title: "Feature Engineering",
//       description:
//         "Selected key features including age, balance, duration, campaign count, pdays, and previous contacts for model training.",
//     },
//     {
//       title: "Model Training",
//       description:
//         "Trained classification models using scikit-learn with proper data scaling and validation techniques.",
//     },
//     {
//       title: "API Development",
//       description:
//         "Built Flask REST API with endpoints for predictions, data validation, and model serving.",
//     },
//     {
//       title: "Frontend Integration",
//       description:
//         "Created responsive Next.js interface with real-time predictions and user-friendly form validation.",
//     },
//     {
//       title: "Testing & Deployment",
//       description:
//         "Comprehensive testing of the prediction pipeline and deployment-ready configuration.",
//     },
//   ]

//   return (
//     // <div className="flex flex-col min-h-screen bg-gradient-to-br 
//     //   from-blue-50 via-purple-50 to-pink-50
//     //   dark:from-slate-950 dark:via-slate-900 dark:to-slate-950
//     //   text-gray-800 dark:text-gray-100 transition-colors duration-500">
//     <div className="flex flex-col min-h-screen
//   bg-gradient-to-br
//   from-indigo-100 via-sky-100 to-purple-100
//   dark:from-slate-950 dark:via-indigo-950 dark:to-purple-950
//   text-gray-800 dark:text-gray-100
//   transition-colors duration-500">


//       {/* ================= HERO ================= */}
//       <section className="relative py-32 overflow-hidden">

//         {/* Glow Background */}
//         <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-3xl"></div>
//         <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-500/30 rounded-full blur-3xl"></div>

//         <div className="container mx-auto max-w-4xl text-center px-6 relative z-10">

//           <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 
//             rounded-full bg-white/70 dark:bg-slate-800/60 
//             backdrop-blur-md shadow-md text-sm">
//             <Sparkles className="h-4 w-4 text-blue-600 dark:text-purple-400" />
//             About This Project
//           </div>

//           <h1 className="text-4xl sm:text-5xl font-bold mb-6">
//             Bank Marketing Prediction System
//           </h1>

//           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//             A comprehensive machine learning solution that predicts customer
//             subscription to term deposits, helping banks optimize their marketing
//             campaigns and improve conversion rates.
//           </p>
//         </div>
//       </section>

//       {/* ================= PROJECT OVERVIEW ================= */}
//       <section className="py-28">
//         <div className="container mx-auto max-w-6xl px-6 text-center">

//           <h2 className="text-3xl font-bold mb-20">Project Overview</h2>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             {[
//               {
//                 icon: Binary,
//                 title: "Dataset",
//                 desc: "Bank Marketing dataset with customer demographics, financial data, and campaign results used to train the prediction model."
//               },
//               {
//                 icon: Brain,
//                 title: "Algorithm",
//                 desc: "Classification model trained with scikit-learn, using features like age, balance, and campaign history for predictions."
//               },
//               {
//                 icon: LineChart,
//                 title: "Accuracy",
//                 desc: "Optimized model with cross-validation and hyperparameter tuning to achieve high prediction accuracy."
//               }
//             ].map((item, i) => (
//               <Card
//                 key={i}
//                 className="rounded-2xl border-0 bg-white/70 
//                 dark:bg-slate-800/60 backdrop-blur-lg 
//                 shadow-lg hover:shadow-2xl 
//                 hover:-translate-y-4 transition duration-300"
//               >
//                 <CardHeader className="text-center">
//                   <item.icon className="mx-auto mb-4 h-10 w-10 
//                     text-blue-600 dark:text-purple-400" />
//                   <CardTitle>{item.title}</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-sm text-gray-600 dark:text-gray-400">
//                     {item.desc}
//                   </p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= TECHNOLOGIES ================= */}
//       <section className="py-28 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
//         <div className="container mx-auto max-w-6xl px-6 text-center">

//           <h2 className="text-3xl font-bold mb-4">Technologies Used</h2>
//           <p className="text-gray-600 dark:text-gray-400 mb-16">
//             This project leverages modern technologies and best practices to
//             deliver a robust, scalable solution.
//           </p>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             {technologies.map((tech, index) => (
//               <Card
//                 key={index}
//                 className="rounded-2xl border-0 bg-white 
//                 dark:bg-slate-800 shadow-md 
//                 hover:shadow-xl hover:-translate-y-2 
//                 transition duration-300"
//               >
//                 <CardHeader>
//                   <tech.icon className="h-10 w-10 text-blue-600 dark:text-purple-400 mb-4" />
//                   <CardTitle>{tech.name}</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm">
//                     {tech.description}
//                   </p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= DEVELOPMENT PROCESS ================= */}
//       <section className="py-28">
//         <div className="container mx-auto max-w-4xl px-6">

//           <h2 className="text-3xl font-bold text-center mb-14">
//             Development Process
//           </h2>

//           <div className="space-y-6">
//             {projectSteps.map((step, index) => (
//               <div
//                 key={index}
//                 className="flex gap-4 rounded-2xl bg-white 
//                 dark:bg-slate-800 shadow-md 
//                 hover:shadow-xl transition duration-300 p-6"
//               >
//                 <div className="flex h-10 w-10 items-center justify-center 
//                   rounded-full bg-gradient-to-r 
//                   from-blue-600 to-purple-600 text-white font-bold">
//                   {index + 1}
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-semibold mb-2">
//                     {step.title}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-400">
//                     {step.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

// {/* ================= MODEL INFO + HOW IT WORKS ================= */}
// <section className="relative py-28 overflow-hidden">

//   {/* Gradient Glow Background */}
//   <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-3xl"></div>
//   <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl"></div>

//   <div className="container mx-auto px-6 relative z-10 flex justify-center">
//     <div className="w-full max-w-6xl">
//       <div className="grid gap-16 lg:grid-cols-2">

//         {/* ================= LEFT SIDE ================= */}
//         <div>
//           <h2 className="mb-10 text-3xl font-bold">
//             Model Information
//           </h2>

//           {/* About Model Card */}
//           <Card
//             className="mb-8 rounded-2xl border-0 
//             bg-white/70 dark:bg-slate-800/60 
//             backdrop-blur-lg shadow-lg 
//             hover:shadow-2xl hover:-translate-y-3 
//             transition duration-300"
//           >
//             <CardHeader>
//               <CardTitle className="text-lg">
//                 About the Model
//               </CardTitle>
//             </CardHeader>

//             <CardContent className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
//               <p>
//                 This prediction system uses a trained machine learning model to
//                 analyze customer characteristics and predict subscription likelihood.
//               </p>

//               <div className="rounded-xl bg-white/60 dark:bg-slate-700/60 p-4 backdrop-blur-md">
//                 <p className="font-semibold text-gray-800 dark:text-white">
//                   Features Used:
//                 </p>
//                 <ul className="mt-3 space-y-2">
//                   <li>• Customer age</li>
//                   <li>• Account balance</li>
//                   <li>• Contact duration</li>
//                   <li>• Campaign intensity</li>
//                   <li>• Previous interactions</li>
//                 </ul>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Data Guidelines Card */}
//           <Card
//             className="rounded-2xl border-0 
//             bg-white/70 dark:bg-slate-800/60 
//             backdrop-blur-lg shadow-lg 
//             hover:shadow-2xl hover:-translate-y-3 
//             transition duration-300"
//           >
//             <CardHeader>
//               <CardTitle className="text-lg">
//                 Data Guidelines
//               </CardTitle>
//             </CardHeader>

//             <CardContent className="space-y-5 text-sm text-gray-600 dark:text-gray-300">

//               <div>
//                 <p className="font-semibold text-gray-800 dark:text-white">
//                   Age Range:
//                 </p>
//                 <p>18 to 95 years</p>
//               </div>

//               <div>
//                 <p className="font-semibold text-gray-800 dark:text-white">
//                   Balance:
//                 </p>
//                 <p>Can be negative (overdraft allowed)</p>
//               </div>

//               <div>
//                 <p className="font-semibold text-gray-800 dark:text-white">
//                   Duration:
//                 </p>
//                 <p>Contact duration in seconds</p>
//               </div>

//               <div>
//                 <p className="font-semibold text-gray-800 dark:text-white">
//                   Pdays:
//                 </p>
//                 <p>Use -1 if never contacted before</p>
//               </div>

//             </CardContent>
//           </Card>
//         </div>

//         {/* ================= RIGHT SIDE ================= */}
//         <div>
//           <h2 className="mb-10 text-3xl font-bold">
//             How It Works
//           </h2>

//           {[
//             {
//               title: "Input Data",
//               icon: BookOpen,
//               desc: "Users provide customer information through an intuitive form including age, account balance, contact duration, and campaign history."
//             },
//             {
//               title: "Processing",
//               icon: GitBranch,
//               desc: "The Flask API receives the data, applies feature scaling, and passes it through the trained machine learning model for prediction."
//             },
//             {
//               title: "Results",
//               icon: LineChart,
//               desc: "The system returns a prediction (YES/NO) along with a confidence score, helping banks make informed decisions about customer targeting."
//             }
//           ].map((item, i) => (
//             <Card
//               key={i}
//               className="mb-8 rounded-2xl border-0 
//               bg-white/70 dark:bg-slate-800/60 
//               backdrop-blur-lg shadow-lg 
//               hover:shadow-2xl hover:-translate-y-3 
//               transition duration-300"
//             >
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-3 text-lg">
//                   <item.icon className="h-5 w-5 text-blue-600 dark:text-purple-400" />
//                   {item.title}
//                 </CardTitle>
//               </CardHeader>

//               <CardContent>
//                 <p className="text-sm text-gray-600 dark:text-gray-300">
//                   {item.desc}
//                 </p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>

//       </div>
//     </div>
//   </div>
// </section>



//     </div>
//   )
// }

"use client"

import {
  Binary,
  BookOpen,
  Brain,
  Code2,
  Database,
  GitBranch,
  Layers,
  LineChart,
  Server,
  Sparkles,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function About() {
  const technologies = [
    {
      icon: Brain,
      name: "Machine Learning",
      description:
        "Scikit-learn for model training and predictions using classification algorithms.",
    },
    {
      icon: Code2,
      name: "Flask API",
      description:
        "Python Flask backend serving predictions via RESTful API endpoints.",
    },
    {
      icon: Server,
      name: "Next.js 13",
      description:
        "Modern React framework with App Router for optimal performance.",
    },
    {
      icon: Layers,
      name: "shadcn/ui",
      description:
        "Beautiful, accessible component library built with Radix UI and Tailwind CSS.",
    },
    {
      icon: Database,
      name: "Data Processing",
      description:
        "Pandas and NumPy for efficient data manipulation and analysis.",
    },
    {
      icon: LineChart,
      name: "Model Optimization",
      description:
        "Hyperparameter tuning and cross-validation for optimal accuracy.",
    },
  ]

  const projectSteps = [
    {
      title: "Data Collection & Exploration",
      description:
        "Analyzed the Bank Marketing dataset containing customer demographics, contact information, and previous campaign results.",
    },
    {
      title: "Feature Engineering",
      description:
        "Selected key features including age, balance, duration, campaign count, pdays, and previous contacts for model training.",
    },
    {
      title: "Model Training",
      description:
        "Trained classification models using scikit-learn with proper data scaling and validation techniques.",
    },
    {
      title: "API Development",
      description:
        "Built Flask REST API with endpoints for predictions, data validation, and model serving.",
    },
    {
      title: "Frontend Integration",
      description:
        "Created responsive Next.js interface with real-time predictions and user-friendly form validation.",
    },
    {
      title: "Testing & Deployment",
      description:
        "Comprehensive testing of the prediction pipeline and deployment-ready configuration.",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen
      bg-gradient-to-br
      from-indigo-100 via-sky-100 to-purple-100
      dark:from-slate-950 dark:via-indigo-950 dark:to-purple-950
      text-gray-800 dark:text-gray-100
      transition-colors duration-500">

      {/* ================= HERO ================= */}
      <section className="relative py-32 overflow-hidden">

        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-pink-500/30 rounded-full blur-3xl animate-pulse"></div>

        <div className="container mx-auto max-w-4xl text-center px-6 relative z-10">

          <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 
            rounded-full bg-white/70 dark:bg-slate-800/60 
            backdrop-blur-xl shadow-lg text-sm font-medium">
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-pink-400" />
            About This Project
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold mb-6">
            Bank Marketing
            <span className="block mt-3 bg-gradient-to-r
              from-indigo-600 via-pink-500 to-purple-600
              bg-clip-text text-transparent animate-gradient-x">
              Prediction System
            </span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A comprehensive machine learning solution that predicts customer
            subscription to term deposits, helping banks optimize their marketing
            campaigns and improve conversion rates.
          </p>
        </div>
      </section>

      {/* ================= PROJECT OVERVIEW ================= */}
      <section className="py-28">
        <div className="container mx-auto max-w-6xl px-6 text-center">

          <h2 className="text-4xl font-bold mb-20 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Project Overview
          </h2>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {[{
              icon: Binary,
              title: "Dataset",
              desc: "Bank Marketing dataset used to train the prediction model."
            },
            {
              icon: Brain,
              title: "Algorithm",
              desc: "Classification model trained with scikit-learn."
            },
            {
              icon: LineChart,
              title: "Accuracy",
              desc: "Optimized using cross-validation and hyperparameter tuning."
            }].map((item, i) => (
              <Card key={i}
                className="rounded-3xl border-0
                bg-white/60 dark:bg-slate-800/60
                backdrop-blur-xl shadow-xl
                hover:shadow-2xl hover:-translate-y-4
                transition-all duration-300">
                <CardHeader className="text-center">
                  <item.icon className="mx-auto mb-4 h-12 w-12 text-indigo-600 dark:text-pink-400" />
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGIES ================= */}
      <section className="py-28 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
        <div className="container mx-auto max-w-6xl px-6 text-center">

          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Technologies Used
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-16">
            Modern technologies power this intelligent prediction system.
          </p>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {technologies.map((tech, index) => (
              <Card key={index}
                className="rounded-3xl border-0
                bg-white dark:bg-slate-800
                shadow-xl hover:shadow-2xl hover:-translate-y-3
                transition-all duration-300">
                <CardHeader>
                  <tech.icon className="h-12 w-12 text-indigo-600 dark:text-pink-400 mb-4" />
                  <CardTitle>{tech.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {tech.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DEVELOPMENT PROCESS ================= */}
      <section className="py-28">
        <div className="container mx-auto max-w-4xl px-6">

          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Development Process
          </h2>

          <div className="space-y-8">
            {projectSteps.map((step, index) => (
              <div key={index}
                className="flex gap-6 rounded-3xl
                bg-white/70 dark:bg-slate-800/60
                backdrop-blur-xl shadow-xl
                hover:shadow-2xl hover:-translate-y-3
                transition-all duration-300 p-8">
                <div className="flex h-12 w-12 items-center justify-center 
                  rounded-full bg-gradient-to-r 
                  from-indigo-600 to-purple-600 
                  text-white font-bold shadow-lg">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= MODEL INFO + HOW IT WORKS ================= */}
      <section className="relative py-28 overflow-hidden">

        {/* Gradient Glow Background */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-6 relative z-10 max-w-6xl">

          <div className="grid gap-16 lg:grid-cols-2">

            {/* ================= LEFT SIDE ================= */}
            <div>
              <h2 className="mb-10 text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Model Information
              </h2>

              {/* About Model Card */}
              <Card
                className="mb-8 rounded-3xl border-0 
                bg-white/70 dark:bg-slate-800/60 
                backdrop-blur-xl shadow-xl 
                hover:shadow-2xl hover:-translate-y-4 
                transition-all duration-300"
              >
                <CardHeader>
                  <CardTitle className="text-lg">
                    About the Model
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
                  <p>
                    This prediction system uses a trained machine learning model
                    built with scikit-learn to analyze customer characteristics
                    and predict subscription likelihood.
                  </p>

                  <div className="rounded-2xl bg-white/60 dark:bg-slate-700/60 p-5 backdrop-blur-md">
                    <p className="font-semibold text-gray-800 dark:text-white mb-3">
                      Features Used:
                    </p>
                    <ul className="space-y-2">
                      <li>• Customer age</li>
                      <li>• Account balance</li>
                      <li>• Contact duration</li>
                      <li>• Campaign intensity</li>
                      <li>• Previous interactions</li>
                      <li>• Employment & marital status</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Data Guidelines */}
              <Card
                className="rounded-3xl border-0 
                bg-white/70 dark:bg-slate-800/60 
                backdrop-blur-xl shadow-xl 
                hover:shadow-2xl hover:-translate-y-4 
                transition-all duration-300"
              >
                <CardHeader>
                  <CardTitle className="text-lg">
                    Data Guidelines
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-5 text-sm text-gray-600 dark:text-gray-300">

                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      Age Range:
                    </p>
                    <p>18 – 95 years</p>
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      Balance:
                    </p>
                    <p>Negative values allowed (overdraft supported)</p>
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      Duration:
                    </p>
                    <p>Call duration in seconds</p>
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      Pdays:
                    </p>
                    <p>Use -1 if never contacted previously</p>
                  </div>

                </CardContent>
              </Card>
            </div>

            {/* ================= RIGHT SIDE ================= */}
            <div>
              <h2 className="mb-10 text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                How It Works
              </h2>

              {[
                {
                  title: "Input Data",
                  icon: BookOpen,
                  desc: "Users enter customer details through the responsive Next.js form interface."
                },
                {
                  title: "Backend Processing",
                  icon: GitBranch,
                  desc: "Flask API validates inputs, scales features, and sends them to the trained ML model."
                },
                {
                  title: "Prediction Output",
                  icon: LineChart,
                  desc: "The system returns a YES/NO prediction along with confidence probability."
                }
              ].map((item, i) => (
                <Card
                  key={i}
                  className="mb-8 rounded-3xl border-0 
                  bg-white/70 dark:bg-slate-800/60 
                  backdrop-blur-xl shadow-xl 
                  hover:shadow-2xl hover:-translate-y-4 
                  transition-all duration-300"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <item.icon className="h-6 w-6 text-indigo-600 dark:text-pink-400" />
                      {item.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

          </div>
        </div>
      </section>



    </div>
  )
}
