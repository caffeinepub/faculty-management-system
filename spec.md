# Faculty Management System

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full Faculty Management app with in-memory backend (Motoko)
- Role-based login: admin, principal, faculty (JWT-equivalent session tokens)
- Faculty profile CRUD with tabbed sections
- Multiple qualifications per faculty
- Two address types per faculty: communication and permanent
- Bank details per faculty
- Login credentials management

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend (Motoko, in-memory)

**Data Models:**
- `Faculty`: id, faculty_id, name, gender (M/F/O), dob, fathers_name, mothers_name, photo, place_of_birth, religion, social_category, caste, sub_caste, present_basic_pay, aadhar_number, marital_status, physically_handicapped, pan_card_number, spouse_name, spouse_employed, officer_address, telephone_no, mobile_no_1, mobile_no_2, email_address, branch_code, branch_name, branch_address, ifs_code, account_no, recipient_id, bank_is_active
- `FacultyAddress`: id, faculty_id, address_type (communication/permanent), address_line_1, address_line_2, country, state, district, taluk, pincode, same_as_communication
- `FacultyQualification`: id, faculty_id, course_name, board_university, year_of_graduation, document, convocation_cert
- `LoginCredentials`: id, faculty_id, username, password_hash, role (admin/principal/faculty), is_active, last_login

**APIs:**
- Auth: login(username, password) -> session token; logout; getMe
- Faculty CRUD: createFaculty, getFaculty(id), listFaculties, updateFaculty(id, data), deleteFaculty(id)
- Address CRUD: setFacultyAddresses(faculty_id, addresses), getFacultyAddresses(faculty_id)
- Qualification CRUD: addQualification, updateQualification, deleteQualification, getFacultyQualifications(faculty_id)
- Login Credentials: createCredentials, updateCredentials, getCredentials(faculty_id)

### Frontend (React JSX + Tailwind)

**Pages / Screens:**
- Login page (username + password, role-aware)
- Dashboard / sidebar layout with navigation
- Faculty List page (table with search, add/edit/delete actions)
- Faculty Profile page with tabs:
  1. Personal Information (faculty_id, name, gender, dob, fathers_name, mothers_name)
  2. Personal Details (photo, place_of_birth, religion dropdown, social_category dropdown, caste dropdown, sub_caste dropdown, present_basic_pay, aadhar_number, marital_status Yes/No, physically_handicapped Yes/No, pan_card_number)
  3. Spouse Details (spouse_name, spouse_employed Yes/No, officer_address)
  4. Address (communication address form + permanent address form with "same as communication" checkbox)
  5. Contact Details (telephone_no, mobile_no_1, mobile_no_2, email_address)
  6. Qualifications (multiple rows, add/remove, course_name dropdown, board_university, year_of_graduation, document upload, convocation_cert upload)
  7. Bank Details (branch_code, branch_name, branch_address, ifs_code, account_no, recipient_id, bank_is_active)

**Hardcoded dropdowns:**
- Religion: Hindu, Muslim, Christian, Sikh, Buddhist, Jain, Others
- Social Category: General, OBC, SC, ST, EWS
- Caste: list by category (or free text)
- Sub Caste: free text
- Course Name: B.E, B.Tech, M.E, M.Tech, MBA, MCA, Ph.D, M.Phil, B.Sc, M.Sc, B.Com, M.Com, BA, MA, Others
- Country: India (default), others
- State: Indian states list
- District / Taluk: free text or dependent dropdown

**Auth flow:**
- Session stored in localStorage
- Role-based route protection (admin/principal see all faculties; faculty sees own profile)

**Files use .jsx extension throughout (no .tsx)**
