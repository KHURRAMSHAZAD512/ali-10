"use client";

interface CompanyProps {
  company: {
    id: number;
    name: string;
    country: string;
    industry: string;
    logo: string;
  };
}

export default function CompanyCard({ company }: CompanyProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
      <img
        src={company.logo}
        alt={company.name}
        className="w-20 h-20 object-cover mx-auto rounded-full mb-4"
      />
      <h3 className="text-xl font-bold text-center text-blue-600 dark:text-blue-400">
        {company.name}
      </h3>
      <p className="text-center text-gray-500 dark:text-gray-300">
        {company.industry}
      </p>
      <p className="text-center text-sm text-gray-400 dark:text-gray-500">
        🌍 {company.country}
      </p>
    </div>
  );
}
