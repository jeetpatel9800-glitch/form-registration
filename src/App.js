import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";

const init = {
  fname: "",
  email: "",
  phone: "",
};

const validate = Yup.object({
  fname: Yup.string().min(2).max(30).required("Plz fill out this field..!"),
  email: Yup.string().email("Invalid email").required("Plz fill out this field..!"),
  phone: Yup.string().matches(/^\d{10}$/, "Phone number must be 10 digits").required("Plz fill out this field..!"),
});

function App() {
  const [frmdata, setdata] = useState([]);
  const {values,errors,touched,handleChange,handleBlur,handleSubmit,
  } = useFormik({
    initialValues: init,
    validationSchema: validate,
    onSubmit: (values, action) => {
      setdata((prev) => [...prev, values]);
      action.resetForm();
    },
  });

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h3 className="card-title text-center mb-2">Student Registration</h3>
              <p className="text-center text-muted mb-4">Only name, email and phone are required to register.</p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <div className="input-group">
                    <span className="input-group-text">👤</span>
                    <input
                      type="text"
                      className={`form-control ${errors.fname && touched.fname ? "is-invalid" : ""}`}
                      name="fname"
                      placeholder="Enter full name"
                      value={values.fname}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {errors.fname && touched.fname && (
                      <div className="invalid-feedback">{errors.fname}</div>
                    )}
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <div className="input-group">
                    <span className="input-group-text">📧</span>
                    <input
                      type="email"
                      className={`form-control ${errors.email && touched.email ? "is-invalid" : ""}`}
                      name="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {errors.email && touched.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <div className="input-group">
                    <span className="input-group-text">📞</span>
                    <input
                      type="tel"
                      className={`form-control ${errors.phone && touched.phone ? "is-invalid" : ""}`}
                      name="phone"
                      placeholder="10 digit phone number"
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {errors.phone && touched.phone && (
                      <div className="invalid-feedback">{errors.phone}</div>
                    )}
                  </div>
                  <small className="text-muted">We’ll only use this to contact you if necessary.</small>
                </div>

                <div className="d-grid mt-4">
                  <button type="submit" className="btn btn-primary btn-lg shadow-sm">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>

          {frmdata.length > 0 && (
            <div className="card mt-4 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Submitted Data</h5>
                <div className="table-responsive">
                  <table className="table table-hover table-striped">
                    <thead className="table-light">
                      <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                      </tr>
                    </thead>
                    <tbody>
                      {frmdata.map((item, index) => (
                        <tr key={index}>
                          <th scope="row">{index + 1}</th>
                          <td>{item.fname}</td>
                          <td>{item.email}</td>
                          <td>{item.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
  
}

export default App;