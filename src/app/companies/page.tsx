"use client";

import CompanyCard from "@/components/CompanyCard";
import SectionTitle from "@/components/SectionTitle";
import { useEffect, useState } from "react";
import { getCompanies } from "@/lib/getCompanies";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<any[]>([]);

  useEffect(() => {
    const fetchCompanies = async () => {
      const data = await getCompanies();
      setCompanies(data);
    };
    fetchCompanies();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle title="🌐 Global Company Directory" />
        <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
          Explore multinational corporations and their market presence worldwide.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      </div>
    </div>
  );
}
