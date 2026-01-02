import { XCircle } from "lucide-react";
import { Link } from "react-router-dom";

const SubscriptionCancel = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0a0118] via-[#14082e] to-[#1f0e45] text-gray-100 px-4">
      <div className="bg-[#1a1325]/70 backdrop-blur-md shadow-xl rounded-2xl p-8 md:p-10 max-w-md text-center">
        <div className="flex justify-center mb-5">
          <XCircle className="w-16 h-16 text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.5)] animate-in fade-in duration-500" />
        </div>

        <h1 className="text-3xl font-semibold mb-3 tracking-tight text-rose-400">
          Payment Cancelled
        </h1>

        <p className="text-gray-400 mb-8 leading-relaxed">
          Your subscription wasn’t completed. You can try again anytime to
          unlock premium content.
        </p>

        <Link
          to="/creators"
          className="inline-block px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-lg transition-all duration-300 shadow-md hover:shadow-rose-700/30"
        >
          Try Again
        </Link>
      </div>

      <p className="mt-10 text-sm text-gray-500">
        Need help?{" "}
        <Link
          to="/contact"
          className="text-rose-400 hover:text-rose-300 underline underline-offset-2"
        >
          Contact support
        </Link>
      </p>
    </div>
  );
};

export default SubscriptionCancel;
