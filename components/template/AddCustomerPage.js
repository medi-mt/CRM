import { useState } from "react";
import Form from "../module/Form";
import { useRouter } from "next/router";


function AddCustomerPage() {
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    postalCode: "",
    date: "",
    products: [],
  });

  const router = useRouter()


  const saveHandler = async () => {

    const data = await fetch("/api/customer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ data: form })
    })
    const res = await data.json()
    if (res.status === "success") router.push("/")
  }


  const cancelHandler = () => {
    setForm({
      name: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      postalCode: "",
      date: "",
      products: [],
    })
    router.push("/")
  }

  return (
    <div className="customer-page">
      <h4>Add New Customer</h4>
      <Form form={form} setForm={setForm} />
      <div className="customer-page__buttons">
        <button onClick={cancelHandler} className="first" >
          Cancel
        </button>
        <button onClick={saveHandler} className="second">
          Save
        </button>
      </div>
    </div>
  );
}

export default AddCustomerPage;
