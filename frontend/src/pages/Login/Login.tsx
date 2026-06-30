import { useFormik } from "formik";
import * as Yup from "yup";
import { authService } from "../../services/auth.service";
import AuthLayout from "../../layouts/AuthLayout";
import AuthCard from "../../components/AuthCard";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../redux/slices/authSlice";
import { Link, useNavigate } from "react-router-dom"
import { showSuccess, showError } from "../../utils/toast";

import "./Login.css";
import "../../styles/auth.css"

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const Login = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema,

    onSubmit: async (values) => {
      try {
        const data = await authService.login(values);

        dispatch(setCredentials({
          user: data.user,
          token: data.token,
        }));

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);

        showSuccess("Login successful 🎉");
        navigate("/dashboard")


      } catch (error: any) {
        console.log(error);
        // showError(error.response?.data?.message || "Login failed");
      }
    }
  });

  return (
    <AuthLayout>
      <AuthCard
        title="Welcome Back"
        subtitle="Login to continue"
      >
        <form onSubmit={formik.handleSubmit} className="login-form">

          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.errors.email}
            touched={formik.touched.email}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.errors.password}
            touched={formik.touched.password}
          />

          <Button type="submit">
            Login
          </Button>
          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">
              Register
            </Link>
          </p>

        </form>
      </AuthCard>
    </AuthLayout>
  );
};

export default Login;