"use client";

import { useState } from "react";
import { Download, FileText, CheckCircle2 } from "lucide-react";

export default function DownloadReport() {
  const [downloading, setDownloading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setCompleted(false);
    setTimeout(() => {
      setDownloading(false);
      setCompleted(true);
    }, 3000); // fake download delay
  };

  return (
    <div className="mt-10 flex flex-col items-center text-center space-y-6">
      {/* Icon and title */}
      <div className="flex items-center space-x-3">
        <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
          Download Detailed Reports
        </h2>
      </div>

      {/* Description */}
      <p className="text-gray-600 dark:text-gray-300 max-w-md">
        Get detailed insights and analytics in a downloadable PDF format.
      </p>

      {/* Download button */}
      <button
        onClick={handleDownload}
        disabled={downloading}
        className={`flex items-center gap-2 px-6 py-3 rounded-lg text-white font-medium transition-all shadow-md
          ${
            downloading
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
      >
        {downloading ? (
          <>
            <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
            Downloading...
          </>
        ) : completed ? (
          <>
            <CheckCircle2 className="w-5 h-5 text-green-300" />
            Download Complete
          </>
        ) : (
          <>
            <Download className="w-5 h-5" />
            Download Report
          </>
        )}
      </button>

      {/* Progress bar */}
      {downloading && (
        <div className="w-64 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 animate-[progress_3s_linear]"></div>
        </div>
      )}

      {/* Download success message */}
      {completed && (
        <p className="text-green-600 dark:text-green-400 font-medium">
          ✅ Report has been successfully downloaded!
        </p>
      )}

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
