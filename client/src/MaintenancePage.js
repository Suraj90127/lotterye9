const MaintenancePage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <FaTools className="text-6xl text-yellow-500 animate-spin mb-4" />
      <h1 className="text-4xl font-bold">We're Under Maintenance</h1>
      <p className="mt-2 text-lg text-gray-400">
        Our website is currently undergoing scheduled maintenance.
      </p>
      <p className="text-lg text-gray-400">We'll be back at 5:00 AM.</p>
      <div className="mt-6 px-6 py-2 bg-yellow-500 text-black font-semibold rounded-lg shadow-md">
        Thank you for your patience!
      </div>
    </div>
  );
};