import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import logo from "./assets/app.png";
import dummyReport from "./dummyReport";

function App() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/reports")
      .then((res) => {
        if (!res.data) {
          setReports(dummyReport);
          return;
        }

        if (Array.isArray(res.data)) {
          setReports(res.data.length > 0 ? res.data : dummyReport);
        } else {
          setReports([res.data]);
        }
      })
      .catch(() => {
        setReports(dummyReport);
      });
  }, []);

  if (reports.length === 0) {
    return <div className="empty-state">No Medical Record Found</div>;
  }

  return (
    <>
     
 {/* PRINT BUTTON */}
      <div className="print-button-container no-print">
        <button onClick={() => window.print()} className="print-btn">
           Print / Download EMR
        </button>
      </div>
      <div className="a4-report">
        {reports.map((report, index) => {
          const data = report?.structured_clinical_data || {};
          const icd = report?.icd10_mappings || [];
          const treatment = report?.treatment_suggestions || {};

          return (
            <div key={index} className="single-visit">

              {/* HEADER */}
              <div className="emr-header">
                <div className="header-left">
                  <img src={logo} alt="Hospital Logo" />
                  <div>
                    <h1>{report?.hospitalName || "Hospital Name"}</h1>
                    <p>Accurate | Caring | Instant</p>
                  </div>
                </div>

                <div className="header-right">
                  <p><strong>Visit Date:</strong> {report?.visitDate || "N/A"}</p>
                  <p><strong>Doctor:</strong> {report?.doctorName || "N/A"}</p>
                </div>
              </div>

              <div className="address-line">
                {report?.hospitalAddress || "Hospital Address"}
              </div>

              <div className="emr-title">
                ELECTRONIC MEDICAL RECORD (EMR)
              </div>

              <div className="patient-section">
                <div><strong>Age:</strong> {data?.age || "N/A"}</div>
                <div><strong>Gender:</strong> {data?.gender || "N/A"}</div>
                <div><strong>Duration:</strong> {data?.duration || "N/A"}</div>
              </div>

              <table className="emr-table">
                <thead>
                  <tr>
                    <th>Investigation</th>
                    <th>Observation</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>

                  <tr>
                    <td>Chief Complaint</td>
                    <td>{data?.chief_complaint || "Not Reported"}</td>
                    <td>Patient Reported</td>
                  </tr>

                  <tr>
                    <td>Symptoms</td>
                    <td>
                      {data?.symptoms_positive?.length
                        ? data.symptoms_positive.join(", ")
                        : "Not Reported"}
                    </td>
                    <td>Clinical Observation</td>
                  </tr>

                  <tr>
                    <td>Possible Diagnosis</td>
                    <td>
                      {data?.possible_diagnosis?.length
                        ? data.possible_diagnosis.join(", ")
                        : "Under Evaluation"}
                    </td>
                    <td>AI Assisted Evaluation</td>
                  </tr>

                  <tr>
                    <td>Treatment Plan</td>
                    <td>
                      {treatment?.suggested_treatment?.length
                        ? treatment.suggested_treatment.join(", ")
                        : "To be Prescribed"}
                    </td>
                    <td>Prescribed</td>
                  </tr>

                </tbody>
              </table>

              {icd.length > 0 && (
                <div className="icd-section">
                  <h3>ICD-10 Mapping</h3>
                  <table className="emr-table">
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Description</th>
                        <th>Confidence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {icd.map((item, i) => (
                        <tr key={i}>
                          <td>{item.icd_code}</td>
                          <td>{item.description}</td>
                          <td>
                            {(item.confidence_score * 100).toFixed(1)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="signature-block">
                <div>
                  <p>Medical Officer</p>
                  <p>(Signature)</p>
                </div>

                <div>
                  <p>{report?.doctorName || "Authorized Physician"}</p>
                  <p>Authorized Physician</p>
                </div>
              </div>

              <div className="generated-on">
                Generated on: {new Date().toLocaleString()}
              </div>

              {index !== reports.length - 1 && (
                <div className="page-break"></div>
              )}
            </div>



          );
        })}
      </div>
    </>
  );
}

export default App;
