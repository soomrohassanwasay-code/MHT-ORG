
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { supabase } from '../lib/supabase';

const RequestAssistance: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    cnic: '',
    category: '',
    address: '',
    reason: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const { error: dbError } = await supabase
        .from('applications')
        .insert([
          {
            full_name: formData.name,
            contact_number: formData.contact,
            cnic: formData.cnic,
            category: formData.category,
            address: formData.address,
            reason: formData.reason,
            status: 'pending'
          }
        ]);

      if (dbError) {
        console.error('Database insertion error:', dbError.message);
        throw new Error(dbError.message);
      }

      // Simulate sending email notification
      console.info('A new application notification is being prepared for mustafahaniftrust@gmail.com');
      
      setFormSubmitted(true);
    } catch (err: any) {
      console.error('Submission failure:', err.message || 'Network issue');
      setError(`Failed to submit application: ${err.message || 'Please check your connection.'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (formSubmitted) {
    return (
      <div className="bg-white min-h-screen">
        <PageHeader title="Request Submitted" breadcrumb="Home > Request Assistance" />
        <div className="max-w-3xl mx-auto px-4 py-16 sm:py-24 text-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8 text-green-600">
            <i className="fas fa-check text-3xl sm:text-4xl"></i>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1a2e3b] mb-4">Application Received</h2>
          <p className="text-gray-500 text-base sm:text-lg mb-8 sm:mb-10 max-w-lg mx-auto">
            Your request for assistance has been successfully submitted to the Mustafa Hanif Trust. 
            Our field verification team will review your case and contact you via the provided phone number.
          </p>
          <button 
            onClick={() => setFormSubmitted(false)}
            className="w-full sm:w-auto bg-[#f16e22] text-white px-10 py-4 rounded-xl font-bold hover:bg-[#d65d1b] transition-all uppercase tracking-widest shadow-lg"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHeader title="Request Assistance" breadcrumb="Home > Request Assistance" />
      
      <section className="py-12 sm:py-20 lg:py-24 max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-[#1a2e3b] px-6 sm:px-10 py-10 sm:py-12 text-center text-white relative">
            <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-white/5 rounded-full -mr-12 sm:-mr-16 -mt-12 sm:-mt-16"></div>
            <h2 className="text-2xl sm:text-3xl font-black mb-3 sm:mb-4">Application Form</h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
              Please provide accurate details to help our team process your request efficiently. All information is kept strictly confidential.
            </p>
          </div>

          <form className="p-6 sm:p-10 md:p-16 space-y-6 sm:space-y-8" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold border border-red-100">
                <i className="fas fa-exclamation-circle mr-2"></i> {error}
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-black text-[#1a2e3b] uppercase tracking-wider">Applicant Full Name*</label>
                <input 
                  required 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text" 
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 sm:px-5 py-3 sm:py-4 focus:border-[#f16e22] outline-none transition-colors font-medium text-sm sm:text-base" 
                  placeholder="As per CNIC" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-black text-[#1a2e3b] uppercase tracking-wider">Contact Number*</label>
                <input 
                  required 
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  type="tel" 
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 sm:px-5 py-3 sm:py-4 focus:border-[#f16e22] outline-none transition-colors font-medium text-sm sm:text-base" 
                  placeholder="03xx xxxxxxx" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-black text-[#1a2e3b] uppercase tracking-wider">CNIC Number</label>
                <input 
                  name="cnic"
                  value={formData.cnic}
                  onChange={handleChange}
                  type="text" 
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 sm:px-5 py-3 sm:py-4 focus:border-[#f16e22] outline-none transition-colors font-medium text-sm sm:text-base" 
                  placeholder="42xxx-xxxxxxx-x" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-black text-[#1a2e3b] uppercase tracking-wider">Assistance Category*</label>
                <div className="relative">
                  <select 
                    required 
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 sm:px-5 py-3 sm:py-4 focus:border-[#f16e22] outline-none transition-colors font-bold text-[#1a2e3b] appearance-none cursor-pointer text-sm sm:text-base"
                  >
                    <option value="">Select a category</option>
                    <option value="healthcare">Healthcare / Medical Aid</option>
                    <option value="water">Water Supply (Well/RO)</option>
                    <option value="marriage">Marriage Support</option>
                    <option value="employment">Employment / Rozgar</option>
                    <option value="education">Education Scholarship</option>
                    <option value="general">General Financial Crisis</option>
                  </select>
                  <i className="fas fa-chevron-down absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none text-xs"></i>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-black text-[#1a2e3b] uppercase tracking-wider">Current Residential Address*</label>
              <input 
                required 
                name="address"
                value={formData.address}
                onChange={handleChange}
                type="text" 
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 sm:px-5 py-3 sm:py-4 focus:border-[#f16e22] outline-none transition-colors font-medium text-sm sm:text-base" 
                placeholder="Full address including area" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-black text-[#1a2e3b] uppercase tracking-wider">Reason for Assistance Request*</label>
              <textarea 
                required 
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                rows={5} 
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 sm:px-5 py-3 sm:py-4 focus:border-[#f16e22] outline-none transition-colors font-medium text-sm sm:text-base" 
                placeholder="Please describe your situation in detail..."
              ></textarea>
            </div>

            <div className="pt-4 sm:pt-6">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-[#f16e22] text-white py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black text-lg sm:text-xl hover:bg-[#d65d1b] transition-all shadow-xl shadow-orange-100 transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-[0.1em] disabled:opacity-50"
              >
                {isSubmitting ? <i className="fas fa-spinner animate-spin"></i> : 'Submit Application'}
              </button>
              <p className="text-center text-gray-400 text-[10px] sm:text-xs mt-4 sm:mt-6 font-medium leading-relaxed">
                * By submitting this form, you authorize Mustafa Hanif Trust to perform verification of the details provided.
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default RequestAssistance;
