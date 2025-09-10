import { Card, Typography, Avatar, Button } from "@material-tailwind/react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { fetchProducts, deleteProduct } from "../Redux/productSlice";
import Loading from "../Common/Loading";
import Requesterror from "../Common/Requesterror";
import Pagination from "../Common/Pagination";

const TABLE_HEAD = ["Image", "Name", "Price", "Action"];

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    items: products,
    loading,
    error,
  } = useSelector((state) => state.products);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = products.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const handleDelete = (id, title) => {
    Swal.fire({
      title: `Are you sure you want to delete ${title.slice(0, 10)}?`,
      text: "This will remove it temporarily (Fake API).",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((res) => {
      if (res.isConfirmed) {
        dispatch(deleteProduct(id))
          .unwrap()
          .then(() => {
            Swal.fire({
              icon: "success",
              title: "Product deleted successfully!",
              showConfirmButton: false,
              timer: 1500,
            });
          })
          .catch(() => {
            Swal.fire({
              icon: "error",
              title: "Delete failed!",
              text: "Something went wrong",
            });
          });
      }
    });
  };

  return (
    <div className="w-full mt-3">
      <Card className="h-full w-full overflow-auto mt-4">
        {loading && <Loading />}
        {error && <Requesterror />}

        {!loading && !error && (
          <>
            <table className="w-full min-w-max table-auto text-left dark:bg-[#0B2447] dark:text-[#ECFAE5]">
              <thead>
                <tr>
                  {TABLE_HEAD.map((head) => (
                    <th
                      key={head}
                      className={`border-b border-blue-gray-100 bg-blue-gray-50 p-4 ${
                        head === "Action" ? "text-center" : ""
                      }`}
                    >
                      <Typography
                        variant="small"
                        color="blue-gray"
                        className="font-normal leading-none opacity-70"
                      >
                        {head}
                      </Typography>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentProducts.length > 0 ? (
                  currentProducts.map(({ id, title, price, image }, index) => {
                    const isLast = index === currentProducts.length - 1;
                    const classes = isLast
                      ? "p-4"
                      : "p-4 border-b border-blue-gray-50";

                    return (
                      <tr key={id}>
                        <td className={classes}>
                          <Avatar src={image} alt={title} loading="lazy" />
                        </td>
                        <td className={classes}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal dark:text-[#ECFAE5]"
                          >
                            {title.slice(0, 20)}
                          </Typography>
                        </td>
                        <td className={classes}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-normal dark:text-[#ECFAE5]"
                          >
                            {price} $
                          </Typography>
                        </td>
                        <td className={`${classes} text-center`}>
                          <div className="flex items-center justify-center gap-4">
                            <Button
                              size="sm"
                              color="blue"
                              onClick={() => navigate(`/admin/products/${id}`)}
                            >
                              Details
                            </Button>
                            <Button
                              size="sm"
                              color="red"
                              onClick={() => handleDelete(id, title)}
                            >
                              Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={4} className="p-4 text-center">
                      No products available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              setCurrentPage={setCurrentPage}
            />
          </>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
