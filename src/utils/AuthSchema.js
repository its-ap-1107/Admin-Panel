import * as yup from 'yup';

export const AuthSchema = yup.object().shape({

    email: yup
        .string()
        .email("Enter valid email")
        .required("Email required"),

    password: yup
        .string()
        .min(4, "minimum 4 character required")
        .required("Password is required")
});
