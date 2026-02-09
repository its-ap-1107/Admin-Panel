import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UsersContext } from '../../context/UsersContext';
import { toast } from 'react-toastify';
import {
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Container,
  Row,
  Col,
} from 'reactstrap';
import { useFormik } from 'formik';
import { UserSchema } from '../../utils/UserSchema';
import 'bootstrap/dist/css/bootstrap.min.css';

const Create = () => {
  const { addUser, users } = useContext(UsersContext);
  const navigate = useNavigate();

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    isSubmitting,
    resetForm,
  } = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      age: '',
      gender: '',
      status: 'Active',
      country: '',
      city: '',
    },
    validationSchema: UserSchema,
    onSubmit: (formValues) => {
      const newUser = {
        id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
        firstName: formValues.firstName,
        lastName: formValues.lastName,
        email: formValues.email,
        phone: formValues.phone,
        age: formValues.age ? Number(formValues.age) : null,
        gender: formValues.gender || null,
        status: formValues.status,
        address: {
          country: formValues.country,
          city: formValues.city,
        },
      };

      addUser(newUser);
      toast.success('User added successfully');
      resetForm();
      navigate('/dashboard/user');
    },
  });

  const showError = (field) => touched[field] && errors[field];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div style={{ flex: 1, padding: '20px' }}>
        <Container style={{ maxWidth: '720px' }}>
          <h2 className="mb-4">Add New User</h2>

          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <FormGroup className="mb-3">
                  <Label for="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    type="text"
                    name="firstName"
                    value={values.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter first name"
                    invalid={!!showError('firstName')}
                  />
                  {showError('firstName') && (
                    <small className="text-danger">{errors.firstName}</small>
                  )}
                </FormGroup>
              </Col>
              <Col md={6}>
                <FormGroup className="mb-3">
                  <Label for="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    type="text"
                    name="lastName"
                    value={values.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter last name"
                    invalid={!!showError('lastName')}
                  />
                  {showError('lastName') && (
                    <small className="text-danger">{errors.lastName}</small>
                  )}
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <FormGroup className="mb-3">
                  <Label for="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="name@company.com"
                    invalid={!!showError('email')}
                  />
                  {showError('email') && (
                    <small className="text-danger">{errors.email}</small>
                  )}
                </FormGroup>
              </Col>
              <Col md={6}>
                <FormGroup className="mb-3">
                  <Label for="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="+1 555 123 4567"
                    invalid={!!showError('phone')}
                  />
                  {showError('phone') && (
                    <small className="text-danger">{errors.phone}</small>
                  )}
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <FormGroup className="mb-3">
                  <Label for="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    name="age"
                    value={values.age}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter age"
                    invalid={!!showError('age')}
                  />
                  {showError('age') && (
                    <small className="text-danger">{errors.age}</small>
                  )}
                </FormGroup>
              </Col>
              <Col md={6}>
                <FormGroup className="mb-3">
                  <Label for="gender">Gender</Label>
                  <Input
                    id="gender"
                    type="select"
                    name="gender"
                    value={values.gender}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    invalid={!!showError('gender')}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </Input>
                  {showError('gender') && (
                    <small className="text-danger">{errors.gender}</small>
                  )}
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <FormGroup className="mb-3">
                  <Label for="status">Status</Label>
                  <Input
                    id="status"
                    type="select"
                    name="status"
                    value={values.status}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    invalid={!!showError('status')}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </Input>
                  {showError('status') && (
                    <small className="text-danger">{errors.status}</small>
                  )}
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <FormGroup className="mb-3">
                  <Label for="country">Country</Label>
                  <Input
                    id="country"
                    type="text"
                    name="country"
                    value={values.country}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Country"
                    invalid={!!showError('country')}
                  />
                  {showError('country') && (
                    <small className="text-danger">{errors.country}</small>
                  )}
                </FormGroup>
              </Col>
              <Col md={6}>
                <FormGroup className="mb-3">
                  <Label for="city">City</Label>
                  <Input
                    id="city"
                    type="text"
                    name="city"
                    value={values.city}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="City"
                    invalid={!!showError('city')}
                  />
                  {showError('city') && (
                    <small className="text-danger">{errors.city}</small>
                  )}
                </FormGroup>
              </Col>
            </Row>

            <div className="d-flex justify-content-end gap-2">
              <Button
                type="button"
                color="secondary"
                onClick={() => navigate('/dashboard/user')}
              >
                Cancel
              </Button>
              <Button color="primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Save User'}
              </Button>
            </div>
          </Form>
        </Container>
      </div>
    </div>
  );
};

export default Create;
