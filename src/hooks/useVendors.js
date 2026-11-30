import { useEffect, useState } from "react";
import { subscribeToVendors } from "../services/vendors.js";

export function useVendors() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0); // bump it to re-subscribe

  // B3 (W6): listen live to the vendors collection in Firestore.
  useEffect(() => {
    setLoading(true);
    setError(null);

    const unsubscribe = subscribeToVendors(
      (data) => {
        setVendors(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    // stop listening when the component unmounts or reloadKey changes
    return unsubscribe;
  }, [reloadKey]);

  const reload = () => setReloadKey((k) => k + 1);

  return { vendors, loading, error, reload };
}
