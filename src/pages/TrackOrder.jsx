import React from 'react';

const TrackOrder = () => {
  return (
    <div className="min-h-screen bg-cream py-16 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="max-w-md w-full">
        <h1 className="text-3xl font-serif text-primary mb-8 text-center">Track Order</h1>
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Order ID</label>
              <input type="text" className="input-field w-full border border-gray-200 rounded-lg py-2 px-4 focus:outline-none focus:border-gold" placeholder="#VEL12345" />
            </div>
            <button className="w-full btn-primary bg-primary text-white py-2 rounded-lg hover:bg-primary-light transition-colors">
              Track Status
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
