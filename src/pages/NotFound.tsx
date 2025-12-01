import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-hero">
      <div className="text-center max-w-md mx-4">
        <h1 className="mb-4 text-6xl font-bold">404</h1>
        <p className="mb-8 text-xl text-gray-600">Oops! Page not found</p>
        <Link to="/">
          <Button variant="hero" size="lg" className="w-full md:w-auto">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
