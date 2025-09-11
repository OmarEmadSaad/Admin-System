const Forbidden = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f5f5f5] p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-2xl w-full text-center">
        <img
          src="https://smartcom-tech.vercel.app/unauthorized.png"
          alt="Access Denied"
          className="w-full max-w-lg h-auto mb-6 rounded-xl mx-auto"
        />
        <h1 className="text-2xl sm:text-3xl font-bold text-red-600 mb-2">
          You are not authorized
        </h1>
        <p className="text-red-600 mb-6 text-base sm:text-lg">
          You Are Not Allowed To View This Page, Only Admins Can View !
        </p>
        <a
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-800 transition duration-300"
        >
          Back Home
        </a>
      </div>
    </div>
  );
};

export default Forbidden;
