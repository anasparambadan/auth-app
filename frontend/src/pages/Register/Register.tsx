
import AuthCard from "../../components/AuthCard"
import Button from "../../components/Button"
import Input from "../../components/Input"
import AuthLayout from "../../layouts/AuthLayout"
import "./Register.css"
import { useFormik } from "formik"
import * as Yup from "yup"
import { useDispatch } from "react-redux";
import { setCredentials } from "../../redux/slices/authSlice";
import { Link, useNavigate } from "react-router-dom"
import "../../styles/auth.css"
import { authService } from "../../services/auth.service"
import { showSuccess,showError } from "../../utils/toast"

const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required").min(2, "First name must be at least 2 characters"),
  lastName: Yup.string().required("Last name is required").min(2, "Last name must be at least 2 characters"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords must match").required("Confirm Password is required")
})



const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const data = await authService.register(values);
        console.log("User registered successfully:", data);
        dispatch(setCredentials({
          user: data.user,
          token: data.token
        }));

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
        showSuccess("Account created successfully 🎉")
        navigate('/dashboard')
        setTimeout(() => {
          setSubmitting(false);
        }, 1000);

      } catch (error) {
        console.log(error);
        setSubmitting(false);
        // showError("Registration failed!")
      }
    }
  })

  return (
    <AuthLayout>
      <AuthCard
        title="New Here?"
        subtitle="Create an account to continue"
      >

        <form className="register-form" onSubmit={formik.handleSubmit}>

          <div className="name-group">
            <Input
              label="First Name"
              type="text"
              name="firstName"
              placeholder="Enter First name"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.firstName}
              touched={formik.touched.firstName}
            />
            <Input
              label="Last Name"
              type="text"
              name="lastName"
              placeholder="Enter Last name"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.lastName}
              touched={formik.touched.lastName}
            />
          </div>
          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.errors.email}
            touched={formik.touched.email}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.errors.password}
            touched={formik.touched.password}
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            name="confirmPassword"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.errors.confirmPassword}
            touched={formik.touched.confirmPassword}
          />


          <Button type="submit" disabled={formik.isSubmitting}>
            {formik.isSubmitting ? "Registering..." : "Register"}
          </Button>
          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </p>


        </form>


      </AuthCard>

    </AuthLayout >
  )
}

export default Register