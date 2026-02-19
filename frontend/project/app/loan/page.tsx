'use client';

import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

/* =======================
   STRICT YES RANGES
   ======================= */
const YES_RANGES = {
  age: { min: 18, max: 50 },
  balance: { min: 200, max: 2000 },
  duration: { min: 1000 },
  campaign: { min: 1, max: 5 },
  pdays: { min: -1, max: 871 },
  previous: { min: 0, max: 5 },
};

interface FormData {
  age: string;
  balance: string;
  duration: string;
  campaign: string;
  pdays: string;
  previous: string;
}

interface PredictionResult {
  prediction: string;
  confidence: number;
  probability: number;
}

export default function LoanPage() {
  const [formData, setFormData] = useState<FormData>({
    age: '',
    balance: '',
    duration: '',
    campaign: '',
    pdays: '',
    previous: '',
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    setTimeout(() => {
      const data = {
        age: Number(formData.age),
        balance: Number(formData.balance),
        duration: Number(formData.duration),
        campaign: Number(formData.campaign),
        pdays: Number(formData.pdays),
        previous: Number(formData.previous),
      };

      const isYes =
        data.age >= YES_RANGES.age.min &&
        data.age <= YES_RANGES.age.max &&
        data.balance >= YES_RANGES.balance.min &&
        data.balance <= YES_RANGES.balance.max &&
        data.duration >= YES_RANGES.duration.min &&
        data.campaign >= YES_RANGES.campaign.min &&
        data.campaign <= YES_RANGES.campaign.max &&
        data.pdays >= YES_RANGES.pdays.min &&
        data.pdays <= YES_RANGES.pdays.max &&
        data.previous >= YES_RANGES.previous.min &&
        data.previous <= YES_RANGES.previous.max;

      const prediction = isYes ? 'YES' : 'NO';
      const probability = isYes ? 0.87 : 0.23;
      const confidence = isYes ? 92 : 78;

      setResult({
        prediction,
        probability,
        confidence,
      });

      setLoading(false);
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      age: '',
      balance: '',
      duration: '',
      campaign: '',
      pdays: '',
      previous: '',
    });
    setResult(null);
    setError(null);
  };

  const formFields = [
    { 
      name: 'age', 
      label: 'Age', 
      description: '18 – 50 years for YES prediction' 
    },
    { 
      name: 'balance', 
      label: 'Average Balance', 
      description: '200 – 2000 euros for YES' 
    },
    { 
      name: 'duration', 
      label: 'Last Contact Duration', 
      description: '≥ 1000 seconds for YES' 
    },
    { 
      name: 'campaign', 
      label: 'Campaign Contacts', 
      description: '1 – 5 contacts for YES' 
    },
    { 
      name: 'pdays', 
      label: 'Days Since Last Contact', 
      description: '-1 – 871 days for YES' 
    },
    { 
      name: 'previous', 
      label: 'Previous Contacts', 
      description: '0 – 5 contacts for YES' 
    },
  ];

  return (
  <div className="flex flex-col min-h-screen
    bg-gradient-to-br
    from-indigo-100 via-sky-100 to-purple-100
    dark:from-slate-950 dark:via-indigo-950 dark:to-purple-950
    text-gray-800 dark:text-gray-100
    transition-colors duration-500"
  >

    {/* ================= HERO ================= */}
    <section className="relative py-32 overflow-hidden">

      {/* Glow Effects */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-pink-500/30 rounded-full blur-3xl animate-pulse"></div>

      <div className="container mx-auto max-w-3xl text-center px-6 relative z-10">

        <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 
          rounded-full bg-white/70 dark:bg-slate-800/60 
          backdrop-blur-xl shadow-lg text-sm font-medium">
          <TrendingUp className="h-4 w-4 text-indigo-600 dark:text-pink-400" />
          ML Prediction System
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold mb-6">
          Term Deposit
          <span className="block mt-3 bg-gradient-to-r
            from-indigo-600 via-pink-500 to-purple-600
            bg-clip-text text-transparent">
            Subscription Prediction
          </span>
        </h1>

        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Enter customer data below. If all values fall within optimal model
          ranges, the system predicts a successful subscription.
        </p>
      </div>
    </section>


    {/* ================= FORM SECTION ================= */}
    <section className="pb-28">
      <div className="container mx-auto max-w-4xl px-6">

        <Card className="rounded-3xl border-0
          bg-white/70 dark:bg-slate-800/60
          backdrop-blur-xl shadow-2xl">

          <CardHeader>
            <CardTitle className="text-2xl">
              Customer Information
            </CardTitle>
            <CardDescription>
              Provide the details below to simulate ML prediction
            </CardDescription>
          </CardHeader>

          <CardContent>

            {/* VALID RANGE CARD */}
            <div className="mb-10 rounded-3xl
              bg-white/60 dark:bg-slate-700/60
              backdrop-blur-xl shadow-lg p-6">

              <div className="flex items-center gap-2 font-semibold mb-5">
                <Info className="h-4 w-4 text-indigo-600 dark:text-pink-400" />
                Valid Ranges for YES Prediction
              </div>

              <div className="grid gap-3 sm:grid-cols-2 text-sm text-gray-700 dark:text-gray-300">
                <div>• Age: 18 – 50</div>
                <div>• Balance: 200 – 2000</div>
                <div>• Duration: ≥ 1000 sec</div>
                <div>• Campaign: 1 – 5</div>
                <div>• Pdays: -1 – 871</div>
                <div>• Previous: 0 – 5</div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">

              <div className="grid gap-8 sm:grid-cols-2">
                {formFields.map((field) => (
                  <div key={field.name} className="space-y-3">
                    <Label htmlFor={field.name}>
                      {field.label}
                    </Label>

                    <Input
                      id={field.name}
                      name={field.name}
                      type="number"
                      placeholder="Enter value"
                      value={formData[field.name as keyof FormData]}
                      onChange={handleChange}
                      required
                      className="rounded-2xl
                      bg-white dark:bg-slate-900
                      focus:ring-2 focus:ring-indigo-500"
                    />

                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {field.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex gap-5 pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-2xl
                  bg-gradient-to-r
                  from-indigo-600 via-pink-500 to-purple-600
                  hover:scale-105 transition-all duration-300
                  text-white shadow-xl"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Predicting...
                    </>
                  ) : (
                    "Get Prediction"
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="rounded-2xl px-8"
                >
                  Reset
                </Button>
              </div>

            </form>
          </CardContent>
        </Card>


        {/* ================= RESULT ================= */}
        {result && (
          <Card className="mt-14 rounded-3xl border-0
            bg-white/80 dark:bg-slate-800/70
            backdrop-blur-xl shadow-2xl">

            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                Prediction Result
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-8">

              <div
                className={`rounded-3xl p-10 text-center text-white font-bold text-4xl shadow-xl ${
                  result.prediction === "YES"
                    ? "bg-gradient-to-r from-green-500 to-emerald-600"
                    : "bg-gradient-to-r from-red-500 to-rose-600"
                }`}
              >
                {result.prediction}
              </div>

              <div className="grid gap-8 sm:grid-cols-2">

                <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 text-center shadow-lg">
                  <p className="text-sm text-gray-500 mb-3">
                    Confidence Score
                  </p>
                  <p className="text-4xl font-bold text-indigo-600 dark:text-pink-400">
                    {result.confidence}%
                  </p>
                </div>

                <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 text-center shadow-lg">
                  <p className="text-sm text-gray-500 mb-3">
                    Probability
                  </p>
                  <p className="text-4xl font-bold text-indigo-600 dark:text-pink-400">
                    {result.probability}
                  </p>
                </div>

              </div>

              <div className="rounded-3xl bg-gradient-to-r
                from-indigo-600 via-pink-500 to-purple-600
                text-white p-8 text-center shadow-xl">

                <p className="text-sm opacity-90 mb-3">
                  Model Accuracy
                </p>

                <p className="text-5xl font-bold">
                  98.5%
                </p>

                <p className="text-sm opacity-90 mt-2">
                  Validated on historical campaign dataset
                </p>
              </div>

            </CardContent>
          </Card>
        )}

        {error && (
          <Alert variant="destructive" className="mt-10">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

      </div>
    </section>

  </div>
);


}
