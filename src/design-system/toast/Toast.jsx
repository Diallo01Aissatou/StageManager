import { ToastContainer } from "react-toastify";
import ThemeStores from "../../core/stores/ThemeStores";

export default function Toast() {
  const theme = ThemeStores((state) => state.theme);

  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        theme={theme === "dark" ? "dark" : "light"}
      />
    </div>
  );
}
