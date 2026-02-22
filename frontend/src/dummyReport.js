const dummyReport = [
  {
    "hospitalName": "Cavista Health Systems",
    "hospitalAddress": "105 Smart Vision Complex, Pune, Maharashtra",

    "structured_clinical_data": {
      "age": 28,
      "gender": "male",
      "chief_complaint": "High fever with chills",
      "duration": "4 days",
      "symptoms_positive": ["fever", "chills", "body ache"],
      "possible_diagnosis": ["Viral fever"]
    },

    "icd10_mappings": [
      {
        "icd_code": "B34.9",
        "description": "Viral infection, unspecified",
        "confidence_score": 0.82
      }
    ],

    "treatment_suggestions": {
      "suggested_treatment": [
        "Paracetamol 500 mg twice daily",
        "Hydration",
        "Complete rest"
      ]
    },

    "doctorName": "Dr. Amit Sharma",
    "visitDate": "2026-01-10"
  },

  {
    "hospitalName": "Cavista Health Systems",
    "hospitalAddress": "105 Smart Vision Complex, Pune, Maharashtra",

    "structured_clinical_data": {
      "age": 28,
      "gender": "male",
      "chief_complaint": "Follow-up for persistent cough",
      "duration": "2 days",
      "symptoms_positive": ["dry cough", "mild throat irritation"],
      "possible_diagnosis": ["Post viral cough"]
    },

    "icd10_mappings": [
      {
        "icd_code": "R05",
        "description": "Cough",
        "confidence_score": 0.90
      }
    ],

    "treatment_suggestions": {
      "suggested_treatment": [
        "Steam inhalation",
        "Cough syrup twice daily",
        "Warm fluids"
      ]
    },

    "doctorName": "Dr. Sneha Kulkarni",
    "visitDate": "2026-01-18"
  },

  {
    "hospitalName": "Cavista Health Systems",
    "hospitalAddress": "105 Smart Vision Complex, Pune, Maharashtra",

    "structured_clinical_data": {
      "age": 28,
      "gender": "male",
      "chief_complaint": "Severe headache and dizziness",
      "duration": "1 day",
      "symptoms_positive": ["headache", "mild dizziness"],
      "possible_diagnosis": ["Tension-type headache"]
    },

    "icd10_mappings": [
      {
        "icd_code": "G44.2",
        "description": "Tension-type headache",
        "confidence_score": 0.88
      }
    ],

    "treatment_suggestions": {
      "suggested_treatment": [
        "Ibuprofen 400 mg",
        "Adequate sleep",
        "Reduce screen exposure"
      ]
    },

    "doctorName": "Dr. Amit Sharma",
    "visitDate": "2026-02-02"
  },

  {
    "hospitalName": "Cavista Health Systems",
    "hospitalAddress": "105 Smart Vision Complex, Pune, Maharashtra",

    "structured_clinical_data": {
      "age": 28,
      "gender": "male",
      "chief_complaint": "Abdominal pain after eating outside food",
      "duration": "3 days",
      "symptoms_positive": ["abdominal pain", "loose stools", "nausea"],
      "possible_diagnosis": ["Acute gastroenteritis"]
    },

    "icd10_mappings": [
      {
        "icd_code": "K52.9",
        "description": "Noninfective gastroenteritis and colitis",
        "confidence_score": 0.79
      }
    ],

    "treatment_suggestions": {
      "suggested_treatment": [
        "ORS solution",
        "Light diet",
        "Probiotic capsules"
      ]
    },

    "doctorName": "Dr. Sneha Kulkarni",
    "visitDate": "2026-02-15"
  }
];

export default dummyReport;
