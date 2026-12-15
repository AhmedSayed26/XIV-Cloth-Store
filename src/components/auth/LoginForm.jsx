import { Link } from "react-router-dom";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import Input from "../ui/Input";
import PasswordInput from "../ui/PasswordInput";
import { useState } from "react";
import { useFormik } from "formik";
import { loginSchema } from "./schemas";
import { toast } from "react-toastify";
import { getFirebaseErrorMessage } from "../../firebase/firebaseErrors";

export default function LoginForm({ handleSubmit }) {
  const [pending, setPending] = useState(false);

  const Formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setPending(true);

      try {
        await handleSubmit(values);
      } catch (error) {
        console.error(error);
      } finally {
        setPending(false);
      }
    },
  });

  return (
    <form className="auth-form" onSubmit={Formik.handleSubmit}>
      <h1 className="type-page-title">Login</h1>
      <p className="type-caption">
        Enter the email and password for your XIV account.
      </p>

      <div className="auth-form__fields">
        <h2 className="field-group__title">Account</h2>
        <Input
          name="email"
          label="Email"
          type="email"
          value={Formik.values.email}
          onChange={Formik.handleChange}
          onBlur={Formik.handleBlur}
          error={
            Formik.touched.email && Formik.errors.email
              ? Formik.errors.email
              : ""
          }
          disabled={pending}
        />
        <PasswordInput
          name="password"
          label="Password"
          value={Formik.values.password}
          onChange={Formik.handleChange}
          onBlur={Formik.handleBlur}
          error={
            Formik.touched.password && Formik.errors.password
              ? Formik.errors.password
              : ""
          }
          disabled={pending}
        />
      </div>

      <div className="auth-form__meta">
        <Checkbox
          name="remember"
          disabled={pending}
          checked={Formik.values.remember}
          onChange={Formik.handleChange}
        >
          Keep me signed in
        </Checkbox>
        {/* <button
          type="button"
          className="link link--underline"
          disabled={pending}
        >
          Forgot password?
        </button> */}
      </div>

      <div className="auth-form__submit">
        <Button type="submit" loading={pending}>
          Continue
        </Button>
      </div>

      <div className="auth-form__foot">
        <span className="type-legal">New here ?</span>
        <Link to="/register" className="link link--underline">
          Create an account
        </Link>
      </div>
    </form>
  );
}
