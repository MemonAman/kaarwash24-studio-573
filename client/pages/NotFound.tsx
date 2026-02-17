import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-9xl font-black text-primary">404</h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-primary">Page not found</h2>
          <p className="text-muted-foreground">Sorry, we couldn't find the page you're looking for.</p>
        </div>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-opacity-90 transition-all"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
