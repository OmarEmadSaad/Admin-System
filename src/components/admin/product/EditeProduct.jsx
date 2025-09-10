import { useEffect, useState } from "react";
import { Input, Textarea, Button, Typography } from "@material-tailwind/react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { fetchProducts, updateProduct } from "../../Redux/productSlice";
import Loading from "../../Common/Loading";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items: products, loading } = useSelector((state) => state.products);

  const product = products.find((p) => p.id == id);

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
    image: "",
    rate: "",
    count: "",
  });

  useEffect(() => {
    if (!products.length) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  useEffect(() => {
    if (product) {
      setForm({
        title: product.title,
        price: product.price,
        category: product.category || "",
        description: product.description || "",
        image: product.image,
        rate: product.rating?.rate || 0,
        count: product.rating?.count || 0,
      });
    }
  }, [product]);

  const handleEdit = async () => {
    if (!product) {
      Swal.fire({
        icon: "error",
        title: "Product not found",
        text: "The product does not exist",
      });
      return;
    }

    const updatedProduct = {
      ...product,
      title: form.title,
      price: Number(form.price),
      category: form.category,
      description: form.description,
      image: form.image,
      rating: {
        rate: Number(form.rate),
        count: Number(form.count),
      },
    };

    try {
      await dispatch(updateProduct(updatedProduct)).unwrap();
      Swal.fire({
        icon: "success",
        title: "Product updated successfully!",
        showConfirmButton: false,
        timer: 1500,
      });

      setTimeout(() => {
        navigate("/admin/dashbord");
      }, 1600);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Failed to update product",
        text: err || "Something went wrong",
      });
    }
  };

  if (loading || !product) {
    return <Loading />;
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg flex flex-col gap-4">
      <Typography variant="h5" color="green" className="text-center">
        Edit Product
      </Typography>

      <Input
        label="Product Title"
        type="text"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          label="Product Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <Input label="Currency" value="$" readOnly className="w-full" />
      </div>

      <Input
        label="Product Category"
        type="text"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <Textarea
        label="Product Description"
        type="text"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <Input
        label="Product Image"
        type="text"
        value={form.image}
        onChange={(e) => setForm({ ...form, image: e.target.value })}
      />
      <Typography variant="small" color="gray">
        It has to be "https://url"
      </Typography>

      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          label="Product Rate"
          type="number"
          value={form.rate}
          onChange={(e) => setForm({ ...form, rate: e.target.value })}
        />

        <Input
          label="Rating Count"
          type="number"
          value={form.count}
          onChange={(e) => setForm({ ...form, count: e.target.value })}
        />
      </div>

      <div className="text-center ">
        <Button onClick={handleEdit} className="bg-green-500">
          Edit Product
        </Button>
      </div>
    </div>
  );
};

export default EditProduct;
