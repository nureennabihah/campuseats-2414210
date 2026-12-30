import { useParams, Link, useSearchParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useOnlineStatus } from "../hooks/useOnlineStatus.js";

function VendorPage() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { vendor, menu, loading, error } = useVendor(id);
  const query = searchParams.get("q") ?? "";
  const online = useOnlineStatus();

  function handleSearch(e) {
    const text = e.target.value;
    if (text === "") {
      setSearchParams({}, { replace: true });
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

  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }));

  const visibleMenu = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );

  console.log("Focus parameter:", searchParams.get("focus"));

  function setSearchInput(element) {
    if (element && searchParams.get("focus") === "search") {
      element.focus();
    }
  }

  return (
    <section>
      <p>
        <Link to="/" className="muted">
          ← All vendors
        </Link>
      </p>
      <h2 className="section-title">Menu: {vendor.name}</h2>
      <input
        ref={setSearchInput}
        type="search"
        value={query}
        onChange={handleSearch}
        placeholder="Search menu by name..."
      />

      {!online && (
        <p className="cache-note">Searching saved menu while offline.</p>
      )}

      <p className="muted">{visibleMenu.length} item(s) found</p>

      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>

      {visibleMenu.length > 0 ? (
        <MenuList items={visibleMenu} />
      ) : (
        <div className="no-results">
          <img src="/no-results.svg" alt="No menu items found" width="220" />
          <p>No menu items found. Try another search.</p>
        </div>
      )}
    </section>
  );
}

export default VendorPage;
