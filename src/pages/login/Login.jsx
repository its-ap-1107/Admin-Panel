import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
import { FormGroup, Label, Input, Form, Container, Button } from "reactstrap";
import { useFormik } from "formik";
import { AuthSchema } from "../../utils/AuthSchema";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const { handleChange, handleSubmit, values, errors, touched, isSubmitting } =
    useFormik({
      initialValues: {
        email: "",
        password: "",
      },
      validationSchema: AuthSchema,
      onSubmit: (formValues) => {
        login({
          email: formValues.email,
          password: formValues.password,
          name: "Admin",
        });

        toast.success("Logged in");
        navigate("/dashboard");
      },
    });

  const showError = (field) => touched[field] && errors[field];

  return (
    <Container
      className="d-flex align-items-center justify-content-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="w-100" style={{ maxWidth: 420 }}>
        <h2 className="text-center mb-4">Admin Login</h2>

        <Form
          onSubmit={handleSubmit}
          className="border shadow-sm p-4 rounded bg-white"
        >
          <FormGroup className="mb-3">
            <Label>Email</Label>
            <Input
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="admin@example.com"
            />
            {showError("email") && (
              <small className="text-danger">{errors.email}</small>
            )}
          </FormGroup>

          <FormGroup className="mb-4">
            <Label>Password</Label>
            <Input
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
            {showError("password") && (
              <small className="text-danger">{errors.password}</small>
            )}
          </FormGroup>

          <Button
            color="primary"
            className="w-100"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </Form>
      </div>
    </Container>
  );
};

export default Login;
