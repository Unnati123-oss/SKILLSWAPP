import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold">
          Forgot Password
        </h1>

        <Link to="/login" className="text-teal-600">
          Back to Login
        </Link>
      </div>
    </div>
  );
}