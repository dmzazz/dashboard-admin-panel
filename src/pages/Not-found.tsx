import { useEffect } from "react";
import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();
  useEffect(() => {
    setTimeout(() => navigate(-1), 2000);
  }, []);
  return (
    <div className="grid min-h-screen place-items-center">
      <p className="text-6xl font-bold">Hayooo nyari apaaa &#128539;</p>
    </div>
  );
};

export default NotFound;
