import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Faculty {
    id: string;
    dob: string;
    communication_address: CommunicationAddress;
    qualifications: Array<Qualification>;
    contact_details: ContactDetails;
    personal_details: PersonalDetails;
    first_name: string;
    permanent_address: PermanentAddress;
    bank_details: BankDetails;
    last_name: string;
    department: string;
    spouse_details: SpouseDetails;
}
export interface Credential {
    last_login?: Time;
    username: string;
    password: string;
    role: CredentialRole;
    faculty_id: string;
}
export interface PersonalDetails {
    marital_status: string;
    blood_group: string;
    gender: string;
    date_of_birth: string;
}
export interface SpouseDetails {
    spouse_income: string;
    spouse_qualification: string;
    spouse_occupation: string;
    spouse_name: string;
}
export interface BankDetails {
    bank_name: string;
    ifsc_code: string;
    account_number: string;
    account_holder: string;
}
export interface Qualification {
    year_completed: bigint;
    qualification_name: string;
}
export interface PermanentAddress {
    city: string;
    postal_code: string;
    state: string;
    address_line_1: string;
}
export interface ContactDetails {
    mobile_phone: string;
    personal_email: string;
    alternate_no: string;
}
export interface CommunicationAddress {
    city: string;
    postal_code: string;
    state: string;
    address_line_1: string;
}
export interface UserProfile {
    username: string;
    role: CredentialRole;
    faculty_id: string;
}
export enum CredentialRole {
    principal = "principal",
    admin = "admin",
    faculty = "faculty"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCredential(credential: Credential): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createFaculty(faculty: Faculty): Promise<void>;
    deleteFaculty(id: string): Promise<void>;
    getAllCredentials(): Promise<Array<Credential>>;
    getAllFaculties(): Promise<Array<Faculty>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCredential(username: string): Promise<Credential>;
    getCurrentUser(sessionToken: string): Promise<Credential>;
    getFaculty(id: string): Promise<Faculty>;
    getFacultyFromSession(sessionToken: string): Promise<Faculty>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    login(username: string, password: string, callerPrincipal: Principal): Promise<string>;
    logout(sessionToken: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateCredential(credential: Credential): Promise<void>;
    updateFaculty(faculty: Faculty): Promise<void>;
    updateMyInfo(sessionToken: string, faculty: Faculty): Promise<void>;
}
