import { useFormik } from "formik";
import * as Yup from "yup";

import AuthLayout from "../../layouts/AuthLayout";
import AuthCard from "../../components/AuthCard";
import Input from "../../components/Input";
import Button from "../../components/Button";

import "./Login.css";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const Login = () => {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema,

    onSubmit: (values) => {
      console.log("Login data:", values);
    },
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

        </form>
      </AuthCard>
    </AuthLayout>
  );
};

export default Login;