import { useParams, Link, useSearchParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { vendor, menu, loading, error } = useVendor(id);

  // special feature (0)
  const query = searchParams.get("q") ?? "";

  function handleSearch(e) {
    const text = e.target.value;
    if (text === "") {
      setSearchParams({}, { replace: true }); // clean the URL when the box is empty
    } else {
      setSearchParams({ q: text }, { replace: true });
    }
  }

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );

  if (!vendor)
    return (
      <p>
        Vendor not found. <Link to="/">Back to vendors</Link>
      </p>
    );
  // Each cart line must know its vendor, so orders can be split per vendor.
  const items = menu.map((item) => ({ ...item, vendorName: vendor.name }));

  const visibleMenu = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section>
      <p>
        <Link to="/" className="muted">
          ← All vendors
        </Link>
      </p>
      <h2 className="section-title">Menu: {vendor.name}</h2>

      <input
        type="search"
        value={query}
        onChange={handleSearch}
        placeholder="Search menu by name..."
      />
      <p className="muted">{visibleMenu.length} item(s) found</p>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <MenuList items={visibleMenu} />
    </section>
  );
}

export default VendorPage;
