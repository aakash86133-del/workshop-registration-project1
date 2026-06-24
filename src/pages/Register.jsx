import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    department: "",
    workshops: [],
  });

  const workshops = [
    "🤖 AI & Machine Learning",
    "🌐 Web Development",
    "☁ Cloud Computing",
    "🔐 Cyber Security",
    "📱 Android Development",
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleWorkshop = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setForm({
        ...form,
        workshops: [...form.workshops, value],
      });
    } else {
      setForm({
        ...form,
        workshops: form.workshops.filter((item) => item !== value),
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!emailRegex.test(form.email)) {
      Swal.fire("❌ Invalid Email", "Enter Correct Gmail Address", "error");
      return;
    }

    if (!phoneRegex.test(form.phone)) {
      Swal.fire(
        "❌ Invalid Phone",
        "Phone Number must contain 10 digits",
        "error"
      );
      return;
    }

    localStorage.setItem("registration", JSON.stringify(form));

    Swal.fire("✅ Success", "Registration Completed", "success");

    navigate("/dashboard");
  };

  return (
    <div className="register">
      <div className="form-card">
        <h1>📝 Workshop Registration</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="👤 Enter Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="📧 Enter Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="📱 Enter Mobile Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="college"
            placeholder="🏫 College Name"
            value={form.college}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="department"
            placeholder="🎓 Department"
            value={form.department}
            onChange={handleChange}
            required
          />

          <h3>💻 Select Workshops</h3>

          <div className="workshop-list">
            {workshops.map((item, index) => (
              <label key={index} className="workshop-item">
                <input
                  type="checkbox"
                  value={item}
                  onChange={handleWorkshop}
                />
                {item}
              </label>
            ))}
          </div>

          <button type="submit" className="submit-btn">
            ✅ Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;