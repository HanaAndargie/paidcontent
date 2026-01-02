import { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import { CheckCircle } from "lucide-react";

const SubscriptionSuccess = () => {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");

  useEffect(() => {
    if (sessionId) {
      axios
        .get(`https://api.paid.johnzee.site/api/subscription/success?session_id=${sessionId}`)
        .then(() => console.log("Subscription confirmed."))
        .catch((err) => console.error("Error confirming subscription:", err));
    }
  }, [sessionId]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#3F7380]/50 text-gray-100 px-4">
      <div className="bg-[#1a1325]/70 backdrop-blur-md border border-gray-800/40 shadow-xl rounded-2xl p-8 md:p-10 max-w-md text-center">
        <div className="flex justify-center mb-5">
          <CheckCircle className="w-16 h-16 text-gray-400 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)] animate-in fade-in duration-500" />
        </div>

        <h1 className="text-3xl font-semibold mb-3 tracking-tight text-gray-300">
          Subscription Successful
        </h1>

        <p className="text-gray-400 mb-8 leading-relaxed">
          Thank you for subscribing! 🎉 <br />
          You now have full access to premium content.
        </p>

        <Link
          to="/feed"
          className="inline-block px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-all duration-300 shadow-md"
        >
          Explore Contents
        </Link>
      </div>

      <p className="mt-10 text-md font-bold text-black/70">
        You’ll receive a confirmation email shortly.
      </p>
    </div>
  );
};

export default SubscriptionSuccess;
