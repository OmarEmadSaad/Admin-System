import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button, Input, Card } from "@material-tailwind/react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { loginUser } from "../Redux/authSlice";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, loading, error } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError("");
    dispatch(loginUser({ username, password }));
  };

  useEffect(() => {
    if (user && user.role === "admin") {
      toast.success("✅ Login successful!", {
        position: "top-right",
      });
      navigate("/admin/dashbord");
    }
  }, [user, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error, { position: "top-right" });
      setLocalError(error);
    }
  }, [error]);

  return (
    <div
      className="flex items-center justify-center min-h-screen 
      bg-gradient-to-r from-green-600 to-green-600 
      dark:from-[#0B2447] dark:to-[#0B2447] px-4"
    >
      <div className="text-center space-y-10 w-full max-w-lg">
        <div className="flex items-center justify-center space-x-4">
          <motion.h1
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-5xl font-bold text-white"
          >
            Welcome
          </motion.h1>
          <motion.h1
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-5xl font-bold text-white"
          >
            Back
          </motion.h1>
        </div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Card
            color="transparent"
            shadow={false}
            className="p-10
              bg-white/90 dark:bg-[#19376D] 
              backdrop-blur-md rounded-2xl 
              text-black dark:text-white"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-left">
                <label className="block text-sm font-medium mb-2 dark:text-[#93B1A6]">
                  Username
                </label>
                <Input
                  type="text"
                  name="username"
                  placeholder="Enter username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="text-black dark:text-white dark:bg-[#0B2447] rounded-md"
                />
              </div>

              <div className="text-left">
                <label className="block text-sm font-medium mb-2 dark:text-[#93B1A6]">
                  Password
                </label>
                <Input
                  type="password"
                  name="password"
                  placeholder="********"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="text-black dark:text-white dark:bg-[#0B2447] rounded-md"
                />
                {localError && (
                  <p className="text-red-500 text-sm mt-2">{localError}</p>
                )}
              </div>

              <Button
                type="submit"
                color="green"
                fullWidth
                className="mt-4 py-3 text-sm bg-green-600 hover:bg-green-700"
                disabled={loading}
              >
                {loading ? "Login..." : "Login"}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
