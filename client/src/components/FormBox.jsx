export const FormBox = ({ title, message, children }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200">
    <div className="bg-white p-8 rounded-2xl shadow-xl w-[400px] space-y-4">
      <h2 className="text-2xl font-bold text-center text-blue-600">{title}</h2>
      {message && (
        <div className="text-center text-sm font-medium text-purple-600">
          {message}
        </div>
      )}
      {children}
    </div>
  </div>
);