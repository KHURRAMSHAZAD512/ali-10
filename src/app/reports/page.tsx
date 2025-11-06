"use client";

import SectionTitle from "@/components/SectionTitle";
import DownloadReport from "@/components/DownloadReport";

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <SectionTitle title="📊 Download Business Reports" />

        {/* Subtitle */}
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto mb-10">
          Access detailed multinational trade reports, market analytics, and
          company performance summaries in downloadable format.
        </p>

        {/* Report Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
          {[
            {
              title: "Annual Trade Report 2025",
              desc: "Complete insights into this year's international trading trends.",
            },
            {
              title: "Top Exporting Countries",
              desc: "An overview of the top-performing export nations.",
            },
            {
              title: "Industry Performance",
              desc: "Compare growth of leading industrial sectors.",
            },
          ].map((report, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl rounded-2xl p-6 transition-transform hover:-translate-y-2"
            >
              <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                {report.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {report.desc}
              </p>
              <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                Download PDF
              </button>
            </div>
          ))}
        </div>

        {/* Download Section (from your old component) */}
        <div className="border-t pt-10">
          <DownloadReport />
        </div>
      </div>
    </div>
  );
}
