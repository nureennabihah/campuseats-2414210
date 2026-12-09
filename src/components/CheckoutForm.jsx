import { useState } from "react";
import { validateCheckout } from "../validation.js";

const MAHALLAHS = [
  "Ali",
  "Aminah",
  "Faruq",
  "Asiah",
  "Bilal",
  "Hafsa",
  "Uthman",
  "Zubair",
];

function CheckoutForm({ defaultName = "", onPlaceOrder }) {
  // controlled inputs: the form values live in state
  const [values, setValues] = useState({
    name: defaultName,
    mahallah: "",
    pickupTime: "",
  });
  const [errors, setErrors] = useState({});

  // One handler for every input: the input's name matches a key in values.
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }
  function handleSubmit(event) {
    event.preventDefault(); // stop the page reloading
    const found = validateCheckout(values);
    setErrors(found);

    // no keys in found = no errors, so the order can be placed
    if (Object.keys(found).length === 0) {
      onPlaceOrder(values);
    }
  }
  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h3>Checkout</h3>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        value={values.name}
        onChange={handleChange}
      />
      {errors.name && <p className="field-error">{errors.name}</p>}
      <label htmlFor="mahallah">Mahallah</label>
      <select
        id="mahallah"
        name="mahallah"
        value={values.mahallah}
        onChange={handleChange}
      >
        <option value="">Select…</option>
        {MAHALLAHS.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      {errors.mahallah && <p className="field-error">{errors.mahallah}</p>}
      <label htmlFor="pickupTime">Pickup Time</label>
      <input
        id="pickupTime"
        type="time"
        name="pickupTime"
        value={values.pickupTime}
        onChange={handleChange}
      />
      {errors.pickupTime && <p className="field-error">{errors.pickupTime}</p>}
      {/* the button stays inside the form so Enter/ click triggers onSubmit */}
      <button type="submit" className="btn">
        Place order
      </button>
    </form>
  );
}

export default CheckoutForm;
