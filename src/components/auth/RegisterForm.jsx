import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import Input from "../ui/Input";
import PasswordInput from "../ui/PasswordInput";
import { useFormik } from "formik";
import { registerSchema } from "./schemas";

export default function RegisterForm({ onRegister }) {
  const [pending, setPending] = useState(false);
  
  const Formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      setPending(true);
      try {
        await onRegister(values);
      } catch (error) {
        console.error("Error in RegisterForm:", error);
      } finally {
        setPending(false);
      }
    }
  });

  return (
    <form className="auth-form" onSubmit={Formik.handleSubmit}>
      <h1 className="type-page-title">Register</h1>
      <p className="type-caption">
        Create an account to save your bag and checkout faster.
      </p>
      <div className="auth-form__fields">
        <h2 className="field-group__title">Contact info</h2>
        <div className="field-row">
          <Input
            name="fullName"
            label="Full name"
            value={Formik.values.fullName}
            onChange={Formik.handleChange}
            onBlur={Formik.handleBlur}
            error={Formik.touched.fullName && Formik.errors.fullName}
            disabled={pending}
          />
        <Input
          name="email"
          label="Email"
          type="email"
          value={Formik.values.email}
          onChange={Formik.handleChange}
          onBlur={Formik.handleBlur}
          error={Formik.touched.email && Formik.errors.email}
          disabled={pending}
        />
        </div>
        <Input
          name="phone"
          label="Phone"
          type="tel"
          value={Formik.values.phone}
          onChange={Formik.handleChange}
          onBlur={Formik.handleBlur}
          error={Formik.touched.phone && Formik.errors.phone}
          disabled={pending}
        />
        <Input
          name="address"
          label="Address"
          value={Formik.values.address}
          onChange={Formik.handleChange}
          onBlur={Formik.handleBlur}
          error={Formik.touched.address && Formik.errors.address}
          disabled={pending}
        />
      </div>

      <div className="auth-form__fields">
        <h2 className="field-group__title">Password</h2>
        <PasswordInput
          name="password"
          label="Password"
          value={Formik.values.password}
          onChange={Formik.handleChange}
          onBlur={Formik.handleBlur}
          error={Formik.touched.password && Formik.errors.password}
          disabled={pending}
        />
        <PasswordInput
          name="confirmPassword"
          label="Confirm password"
          value={Formik.values.confirmPassword}
          onChange={Formik.handleChange}
          onBlur={Formik.handleBlur}
          error={
            Formik.touched.confirmPassword && Formik.errors.confirmPassword
          }
          disabled={pending}
        />
        <p className="type-caption">
          At least 8 characters, with a letter and a number.
        </p>
      </div>

      <Checkbox
        name="acceptTerms"
        disabled={pending}
        checked={Formik.values.acceptTerms}
        onChange={Formik.handleChange}
        onBlur={Formik.handleBlur}
        error={
          Formik.touched.acceptTerms && Formik.errors.acceptTerms
            ? Formik.errors.acceptTerms
            : ""
        }
      >
        I agree to the Terms and Conditions
      </Checkbox>

      <div className="auth-form__submit">
        <Button type="submit" loading={pending}>
          Create account
        </Button>
      </div>

      <div className="auth-form__foot">
        <span className="type-legal">Already a member ?</span>
        <Link to="/login" className="link link--underline">
          Log in
        </Link>
      </div>
    </form>
  );
}
