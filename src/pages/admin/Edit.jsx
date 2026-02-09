import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { UsersContext } from "../../context/UsersContext";
import { toast } from "react-toastify";
import {
  Container,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Row,
  Col,
} from "reactstrap";
import { useFormik } from "formik";
import { UserSchema } from "../../utils/UserSchema";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, updateUser } = useContext(UsersContext);

  const {
    values,
    errors,
    touched,
    handleChange,
    handleSubmit,
    setValues,
    isSubmitting,
  } = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
      status: "Active",
      country: "",
      city: "",
    },
    validationSchema: UserSchema,
    enableReinitialize: true,
    onSubmit: (formValues) => {
      const existingUser = users.find((u) => u.id === Number(id));
      if (!existingUser) {
        toast.error("User not found");
        return;
      }

      updateUser({
        ...existingUser,
        firstName: formValues.firstName,
        lastName: formValues.lastName,
        email: formValues.email,
        phone: formValues.phone,
        age: formValues.age ? Number(formValues.age) : null,
        gender: formValues.gender || null,
        status: formValues.status,
        address: {
          ...(existingUser.address || {}),
          country: formValues.country,
          city: formValues.city,
        },
      });

      toast.success("User updated successfully");
      navigate("/dashboard/user");
    },
  });

  const showError = (field) => touched[field] && errors[field];

  // Load existing user
  useEffect(() => {
    const user = users.find((u) => u.id === Number(id));

    if (!user) {
      toast.error("User not found");
      navigate("/dashboard/user");
      return;
    }

    setValues({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
      phone: user.phone || "",
      age: user.age || "",
      gender: user.gender || "",
      status: user.status || "Active",
      country: user.address?.country || "",
      city: user.address?.city || "",
    });
  }, [id, users, navigate, setValues]);

  return (
    <Container style={{ maxWidth: "720px" }}>
      <h2 className="text-center mb-4">Edit User</h2>
      <Form
        onSubmit={handleSubmit}
        className="border shadow-sm p-4 rounded bg-white"
      >
        <Row>
          <Col md={6}>
            <FormGroup>
              <Label>First Name</Label>
              <Input
                name="firstName"
                value={values.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
              />
              {showError("firstName") && (
                <small className="text-danger">{errors.firstName}</small>
              )}
            </FormGroup>
          </Col>
          <Col md={6}>
            <FormGroup>
              <Label>Last Name</Label>
              <Input
                name="lastName"
                value={values.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
              />
              {showError("lastName") && (
                <small className="text-danger">{errors.lastName}</small>
              )}
            </FormGroup>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <FormGroup>
              <Label>Email</Label>
              <Input
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                placeholder="Enter email"
              />
              {showError("email") && (
                <small className="text-danger">{errors.email}</small>
              )}
            </FormGroup>
          </Col>
          <Col md={6}>
            <FormGroup>
              <Label>Phone</Label>
              <Input
                name="phone"
                value={values.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
              {showError("phone") && (
                <small className="text-danger">{errors.phone}</small>
              )}
            </FormGroup>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <FormGroup>
              <Label>Age</Label>
              <Input
                name="age"
                value={values.age}
                onChange={handleChange}
                placeholder="Enter age"
              />
              {showError("age") && (
                <small className="text-danger">{errors.age}</small>
              )}
            </FormGroup>
          </Col>
          <Col md={6}>
            <FormGroup>
              <Label>Gender</Label>
              <Input
                name="gender"
                type="select"
                value={values.gender}
                onChange={handleChange}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </Input>
              {showError("gender") && (
                <small className="text-danger">{errors.gender}</small>
              )}
            </FormGroup>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <FormGroup>
              <Label>Status</Label>
              <Input
                name="status"
                type="select"
                value={values.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Suspended">Suspended</option>
              </Input>
            </FormGroup>
          </Col>
          <Col md={6}>
            <FormGroup>
              <Label>Country</Label>
              <Input
                name="country"
                value={values.country}
                onChange={handleChange}
                placeholder="Enter country"
              />
            </FormGroup>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <FormGroup>
              <Label>City</Label>
              <Input
                name="city"
                value={values.city}
                onChange={handleChange}
                placeholder="Enter city"
              />
            </FormGroup>
          </Col>
        </Row>
        <Button color="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Updating..." : "Update User"}
        </Button>
      </Form>
    </Container>
  );
};

export default Edit;
