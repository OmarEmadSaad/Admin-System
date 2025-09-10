import { Card, Typography, Avatar, Button } from "@material-tailwind/react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { deleteProduct } from "../Redux/productSlice";

const TABLE_HEAD = ["Image", "Name", "Price", "Action"];

const SearchPage = () => {
  const dispatch = useDispatch();
  const { items: products } = useSelector((state) => state.products);

  const query = new URLSearchParams(useLocation().search).get("query") || "";

  const filteredProducts = query
    ? products.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleDelete = (id, title) => {
    Swal.fire({
      title: `Are you sure you want to delete ${title.slice(0, 15)}?`,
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
    <div className="w-full mt-6">
      <h2 className="text-2xl font-bold text-center mb-4 text-green-600">
        Search Results for "{query}"
      </h2>

      <Card className="h-full w-full overflow-auto mt-4">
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
            {filteredProducts.length > 0 ? (
              filteredProducts.map(({ id, title, price, image }, index) => {
                const isLast = index === filteredProducts.length - 1;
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
                        {title.slice(0, 25)}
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
                        <Button size="sm" color="blue">
                          <Link to={`/admin/products/${id}`}>Details</Link>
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
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default SearchPage;
