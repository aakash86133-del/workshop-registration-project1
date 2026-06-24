import React, { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("registration"));
    if (stored) {
      setData(stored);
    }
  }, []);

  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Workshop Registration Confirmation", 20, 20);

    doc.setFontSize(14);
    doc.text(`Name : ${data.name}`, 20, 40);
    doc.text(`Email : ${data.email}`, 20, 50);
    doc.text(`Phone : ${data.phone}`, 20, 60);
    doc.text(`College : ${data.college}`, 20, 70);
    doc.text(`Department : ${data.department}`, 20, 80);

    doc.text("Workshops :", 20, 95);

    let y = 105;

    data.workshops.forEach((item) => {
      doc.text("- " + item, 25, y);
      y += 10;
    });

    doc.save("WorkshopConfirmation.pdf");
  };

  const deleteData = () => {

    Swal.fire({
      title: "Delete?",
      text: "Do you want to delete the registration?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes"
    }).then((result) => {

      if (result.isConfirmed) {

        localStorage.removeItem("registration");
        setData(null);

        Swal.fire(
          "Deleted!",
          "Registration Deleted Successfully",
          "success"
        );
      }

    });

  };

  return (

    <div className="dashboard">

      <div className="dashboard-card">

        <h1>🎉 Registration Confirmation 🎉</h1>

        {data ? (

          <>

            <table>

              <tbody>

                <tr>
                  <td>👤 Name</td>
                  <td>{data.name}</td>
                </tr>

                <tr>
                  <td>📧 Email</td>
                  <td>{data.email}</td>
                </tr>

                <tr>
                  <td>📱 Phone</td>
                  <td>{data.phone}</td>
                </tr>

                <tr>
                  <td>🏫 College</td>
                  <td>{data.college}</td>
                </tr>

                <tr>
                  <td>🎓 Department</td>
                  <td>{data.department}</td>
                </tr>

                <tr>
                  <td>💻 Workshops</td>
                  <td>{data.workshops.join(", ")}</td>
                </tr>

              </tbody>

            </table>

            <div className="btn-group">

              <button
                className="download-btn"
                onClick={downloadPDF}
              >
                📄 Download PDF
              </button>

              <button
                className="delete-btn"
                onClick={deleteData}
              >
                🗑 Delete
              </button>

            </div>

          </>

        ) : (

          <>
            <h2>😔 No Registration Found</h2>

            <button
              className="submit-btn"
              onClick={() => navigate("/register")}
            >
              ➕ Register Now
            </button>
          </>

        )}

      </div>

    </div>

  );

}

export default Dashboard;