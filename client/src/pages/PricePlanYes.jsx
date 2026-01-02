import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import { CheckCircle } from "lucide-react";

const PricePlanSuccess = () => {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    if (!sessionId) return;

    const confirmPayment = async () => {
      try {
        setLoading(true);
        const res = await axios.post(
            `https://api.paid.johnzee.site/api/plan/success?session_id=${sessionId}`,
            {},
            { withCredentials: true }
          );
          

        if (res.data && res.data.plan) {
          setPlan(res.data.plan.plan);
        }
      } catch (err) {
        console.error("Error confirming plan payment:", err);
        setError(err.response?.data?.message || "Failed to confirm payment");
      } finally {
        setLoading(false);
      }
    };

    confirmPayment();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-100">
        <p className="text-gray-400">Confirming your subscription...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-100 px-4">
        <h1 className="text-2xl font-semibold text-red-500 mb-4">❌ Payment Failed</h1>
        <p className="text-gray-400 mb-6">{error}</p>
        <Link
          to="/plans"
          className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-lg transition-all duration-300 shadow-md hover:shadow-violet-700/30"
        >
          Try Again
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-gray-100 px-4">
      <div className="bg-[#1a1325]/70 backdrop-blur-md border border-violet-800/40 shadow-xl rounded-2xl p-8 md:p-10 max-w-md text-center">
        <div className="flex justify-center mb-5">
          <CheckCircle className="w-16 h-16 text-gray-400 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)] animate-in fade-in duration-500" />
        </div>

        <h1 className="text-3xl font-semibold mb-3 tracking-tight text-violet-300">
          Subscription Successful
        </h1>

        <p className="text-gray-400 mb-8 leading-relaxed">
          Thank you for subscribing! 🎉 <br />
          You now have full access to the <span className="font-medium">{plan}</span> plan.
        </p>

        <Link
          to="/dashboard"
          className="inline-block px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-all duration-300 shadow-md"
        >
          Dashboard
        </Link>
      </div>

      <p className="mt-10 text-md font-bold text-black/70">
        You’ll receive a confirmation email shortly.
      </p>
    </div>
  );
};

export default PricePlanSuccess;
