import { Outlet } from "react-router-dom";
import styles from "./AuthLayout.module.scss";

const AuthLayout = () => {
  return (
    <main className={styles.layout}>
      <Outlet />
    </main>
  );
};

export default AuthLayout;
