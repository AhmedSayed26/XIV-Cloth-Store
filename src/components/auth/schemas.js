import * as Yup from 'yup'

const NAME = /^[\p{L}][\p{L} .'-]*$/u;

const PHONE = /^(?:\+20|0020|0)?1[0125]\d{8}$/;

const fullNameField = Yup.string()
  .transform((value) =>
    typeof value === "string" ? value.replace(/\s+/g, " ").trim() : value,
  )
  .required("Full name is required")
  .min(5, "Full name must be at least 5 characters")
  .max(100, "Full name is too long")
  .matches(NAME, "Full name can only include letters")
  .test(
    "full-name",
    "Please enter your first and last name",
    (value) => value && value.split(" ").length >= 2,
  );

const phone = Yup.string()
  .transform((value) =>
    typeof value === "string" ? value.replace(/[\s()-]/g, "") : value,
  )
  .required("Phone number is required")
  .matches(PHONE, "Enter a valid Egyptian phone number");

const address = Yup.string()
  .transform((value) =>
    typeof value === "string" ? value.replace(/\s+/g, " ").trim() : value,
  )
  .required("Address is required")
  .min(3, "Address must be at least 10 characters")
  .max(200, "Address is too long");

const email = Yup.string()
  .required('Email is required')
  .email('Enter a valid email address')

const nameField = (label) =>
  Yup.string()
    .transform((value) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : value))
    .required(`${label} is required`)
    .min(2, `${label} must be at least 2 characters`)
    .max(50, `${label} is too long`)
    .matches(NAME, `${label} can only include letters`)

export const loginSchema = Yup.object({
  email,
  password: Yup.string()
    .required('Password is required')
    .min(1, 'Password is required')
    .max(72, 'Password is too long'),
  remember: Yup.boolean().default(true),
})

export const registerSchema = Yup.object({
  fullName: fullNameField,
  email,
  phone,
  address,

  password: Yup.string()
    .required("Password is required")
    .min(8, "Use at least 8 characters")
    .max(72, "Password is too long")
    .matches(/[A-Za-z]/, "Include at least one letter")
    .matches(/\d/, "Include at least one number"),
  confirmPassword: Yup.string()
    .required("Confirm your password")
    .oneOf([Yup.ref("password")], "Passwords do not match"),
  acceptTerms: Yup.boolean().oneOf(
    [true],
    "Please accept the terms to continue",
  ),
});
