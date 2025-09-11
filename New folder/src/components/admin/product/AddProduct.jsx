import { useState } from "react";
import { Input, Textarea, Button, Typography } from "@material-tailwind/react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { addProduct } from "../../Redux/productSlice";

const AddProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
    image: "",
    rate: "",
    count: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (value.trim()) setErrors((prev) => ({ ...prev, [name]: false }));
  };

  const handleAddProduct = () => {
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      if (!form[key].toString().trim()) newErrors[key] = true;
    });

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      Swal.fire({ icon: "error", title: "Please fill all required fields!" });
      return;
    }

    dispatch(addProduct(form))
      .unwrap()
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Product added successfully!",
          showConfirmButton: false,
          timer: 1500,
        });
        setTimeout(() => navigate("/admin/dashbord"), 1600);
      })
      .catch((err) =>
        Swal.fire({ icon: "error", title: "Failed to add product", text: err })
      );
  };

  const inputProps = (name) => ({
    value: form[name],
    onChange: handleChange,
    color: errors[name] ? "red" : "green",
  });

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg flex flex-col gap-4">
      <Typography
        variant="h5"
        color="blue-gray"
        className="text-center text-green-500"
      >
        Add Product
      </Typography>

      <Input
        label="Product Title"
        type="text"
        name="title"
        {...inputProps("title")}
      />
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          label="Product Price"
          type="number"
          name="price"
          {...inputProps("price")}
        />
        <Input label="Currency" value="$" readOnly className="w-full" />
      </div>
      <Input
        label="Product Category"
        type="text"
        name="category"
        {...inputProps("category")}
      />
      <Textarea
        label="Product Description"
        name="description"
        {...inputProps("description")}
      />
      <Input
        label="Product Image"
        type="text"
        name="image"
        {...inputProps("image")}
      />
      <Typography variant="small" color="gray">
        It has to be "https://url"
      </Typography>

      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          label="Product Rate"
          type="number"
          name="rate"
          {...inputProps("rate")}
        />
        <Input
          label="Rating Count"
          type="number"
          name="count"
          {...inputProps("count")}
        />
      </div>

      <div className="text-center">
        <Button className="bg-green-500" onClick={handleAddProduct}>
          Add Product
        </Button>
      </div>
    </div>
  );
};

export default AddProduct;
