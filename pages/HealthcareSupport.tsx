
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const HealthcareSupport: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Healthcare Support" breadcrumb="Home > Our Work > Healthcare" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Healing with Compassion</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Bridging the Gap to <span className="text-[#f16e22]">Life-Saving Care.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            Mustafa Hanif Trust believes that quality healthcare is a fundamental right, not a privilege reserved for the wealthy. Our Healthcare Support program is dedicated to ensuring that poverty never stands in the way of survival.
          </p>
          <p>
            We focus on high-impact interventions: <strong>Monthly Medicine Supplies</strong> for elderly patients with chronic illnesses, <strong>Medical Emergencies</strong> for life-saving operations, and <strong>Free Medical Checkup Camps</strong> in remote areas.
          </p>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link to="/donate/healthcare" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-2xl shadow-orange-100">
            Donate to Healthcare
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HealthcareSupport;
