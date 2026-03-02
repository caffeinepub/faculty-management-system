export function emptyFaculty(id = "") {
  return {
    id,
    first_name: "",
    last_name: "",
    dob: "",
    department: "",
    personal_details: {
      gender: "",
      date_of_birth: "",
      blood_group: "",
      marital_status: "",
    },
    spouse_details: {
      spouse_name: "",
      spouse_occupation: "",
      spouse_qualification: "",
      spouse_income: "",
    },
    communication_address: {
      address_line_1: "",
      city: "",
      state: "",
      postal_code: "",
    },
    permanent_address: {
      address_line_1: "",
      city: "",
      state: "",
      postal_code: "",
    },
    contact_details: {
      mobile_phone: "",
      alternate_no: "",
      personal_email: "",
    },
    qualifications: [],
    bank_details: {
      account_holder: "",
      account_number: "",
      bank_name: "",
      ifsc_code: "",
    },
  };
}

export function emptyQualification() {
  return {
    qualification_name: "",
    year_completed: BigInt(new Date().getFullYear()),
  };
}
