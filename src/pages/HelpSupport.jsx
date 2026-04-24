import React from 'react';

const HelpSupport = () => {
  return (
    <div className="min-h-screen bg-cream py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-serif text-primary mb-8 text-center">Help & Support</h1>
        <div className="bg-white rounded-xl shadow-sm p-8 text-center">
          <p className="text-gray-600 mb-6">How can we help you today?</p>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
              <h3 className="font-bold text-primary mb-2">FAQs</h3>
              <p className="text-sm text-gray-500">Find answers to common questions about orders, shipping, and returns.</p>
            </div>
            <div className="p-6 border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
              <h3 className="font-bold text-primary mb-2">Contact Us</h3>
              <p className="text-sm text-gray-500">Reach out to our customer support team directly.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;
