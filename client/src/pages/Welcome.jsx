import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Welcome to Internship Marketplace
      </h1>

      <div className="grid md:grid-cols-3 gap-6 w-full max-w-4xl">

        <Link
          to="/student-register"
          className="p-6 bg-white shadow rounded text-center hover:bg-blue-100 transition"
        >
          🎓 Student Registration
        </Link>

        <Link
          to="/org-register"
          className="p-6 bg-white shadow rounded text-center hover:bg-blue-100 transition"
        >
          🏢 Organization Registration
        </Link>

        <Link
          to="/uni-register"
          className="p-6 bg-white shadow rounded text-center hover:bg-blue-100 transition"
        >
          🏫 University Registration
        </Link>

      </div>

      <p className="mt-8">
        Already have an account?
        <Link to="/login" className="text-blue-600 ml-2 font-semibold">
          Login here
        </Link>
      </p>
    </div>
  );
}
