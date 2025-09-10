import {
  Navbar,
  Typography,
  IconButton,
  Input,
  Drawer,
  ListItem,
  ListItemPrefix,
  Button,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import {
  XMarkIcon,
  Bars3Icon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

const Header = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setIsLoggedIn(!!(user?.id && user?.role));
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark", "bg-[#03001C]", "text-white");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark", "bg-[#03001C]", "text-white");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (searchText.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchText.trim())}`);
    } else {
      navigate("/admin/dashbord");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/admin");

    toast.success("Logged out successfully!", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: darkMode ? "dark" : "light",
    });
  };

  return (
    <>
      <Drawer
        open={openMenu}
        onClose={() => setOpenMenu(false)}
        className="p-4 bg-white text-black dark:bg-[#03001C] dark:text-white h-full max-w-xs md:max-w-md"
        overlayProps={{
          className: "fixed inset-0 bg-black/70 backdrop-blur-sm z-40",
        }}
        style={{ height: "100vh" }}
      >
        <div className="flex justify-between items-center mb-4">
          <Typography variant="h5">Side Menu</Typography>
          <IconButton
            onClick={() => setOpenMenu(false)}
            color="blue-gray"
            variant="text"
          >
            <XMarkIcon className="h-5 w-5" />
          </IconButton>
        </div>

        <ul className="space-y-2">
          <ListItem
            onClick={() => {
              navigate("/admin/add-product");
              setOpenMenu(false);
            }}
          >
            <ListItemPrefix>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path
                  fillRule="evenodd"
                  d="M2.25 2.25a.75.75 0 000 1.5H3v10.5a3 3 0 003 3h1.21l-1.172 3.513a.75.75 0 001.424.474l.329-.987h8.418l.33.987a.75.75 0 001.422-.474l-1.17-3.513H18a3 3 0 003-3V3.75h.75a.75.75 0 000-1.5H2.25zm6.04 16.5l.5-1.5h6.42l.5 1.5H8.29zm7.46-12a.75.75 0 00-1.5 0v6a.75.75 0 001.5 0v-6zm-3 2.25a.75.75 0 00-1.5 0v3.75a.75.75 0 001.5 0V9zm-3 2.25a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0v-1.5z"
                  clipRule="evenodd"
                />
              </svg>
            </ListItemPrefix>
            Add Products
          </ListItem>
        </ul>
      </Drawer>

      <Navbar
        variant="gradient"
        className="mx-auto max-w-screen-3xl from-green-600 to-green-600 bg-green-600 px-4 py-3 rounded-none dark:bg-[#0B2447] dark:text-white"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 text-white w-full">
          <div className="flex flex-wrap items-center gap-4 flex-1 min-w-[250px]">
            <IconButton
              variant="text"
              color="white"
              onClick={() => setOpenMenu(true)}
              className="md:inline-flex"
            >
              <Bars3Icon className="h-5 w-5" />
            </IconButton>
            <Typography
              variant="h6"
              className="py-1.5 hover:text-green-100 cursor-pointer  transition-colors duration-300 whitespace-nowrap"
              onClick={() => navigate("/admin/dashbord")}
            >
              Admin-System 😎
            </Typography>

            <form
              onSubmit={handleSearch}
              className="relative flex w-full max-w-lg ml-2 min-w-[200px]"
            >
              <Input
                type="search"
                color="white"
                label="Type here..."
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  if (e.target.value.trim()) {
                    navigate(
                      `/search?query=${encodeURIComponent(
                        e.target.value.trim()
                      )}`
                    );
                  } else {
                    navigate("/admin/dashbord");
                  }
                }}
                className="pr-24"
                containerProps={{
                  className: "w-full",
                }}
              />
              <Button
                type="submit"
                size="sm"
                className="!absolute right-1 top-1 rounded bg-green-500 dark:bg-[#03001C] dark:text-white"
              >
                Search
              </Button>
            </form>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <IconButton
              variant="text"
              color="white"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? (
                <SunIcon className="h-5 w-5" />
              ) : (
                <MoonIcon className="h-5 w-5" />
              )}
            </IconButton>

            {isLoggedIn ? (
              <Button
                variant="text"
                color="white"
                size="sm"
                onClick={handleLogout}
              >
                Logout
              </Button>
            ) : (
              <Button
                variant="text"
                color="white"
                size="sm"
                onClick={() => navigate("/admin")}
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </Navbar>
    </>
  );
};

export default Header;
