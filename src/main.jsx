<button
          type="button"
          className={
            `bottom-nav-button ${
              page === "trip-plans"
                ? "active"
                : ""
            }`
          }
          onClick={() => {
            setPage("trip-plans");
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
        >
          <span className="bottom-nav-icon">
            📋
          </span>

          <strong className="bottom-nav-label">
            Trip Plans
          </strong>
        </button>

        <button
          type="button"
          className={
            `bottom-nav-button ${
              page === "letters"
                ? "active"
                : ""
            }`
          }
          onClick={() => {
            setPage("letters");
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
        >
          <span className="bottom-nav-icon">
            ✉️
          </span>

          <strong className="bottom-nav-label">
            Letters
          </strong>
        </button>

        <button
          type="button"
          className={
            `bottom-nav-button ${
              page === "settings"
                ? "active"
                : ""
            }`
          }
          onClick={() => {
            setPage("settings");
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
        >
          <span className="bottom-nav-icon">
            ⚙️
          </span>

          <strong className="bottom-nav-label">
            Settings
          </strong>
        </button>

      </nav>

    </div>
  );
}

/* =========================================================
   APP
========================================================= */

function App() {
  return (
    <HashRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/public"
          element={<PublicView />}
        />

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={<Admin />}
        />

      </Routes>

    </HashRouter>
  );
}

/* =========================================================
   START REACT
========================================================= */

const rootElement =
  document.getElementById("root");

if (rootElement) {
