import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  module Faculty {
    public type PersonalDetails = {
      date_of_birth : Text;
      gender : Text;
      marital_status : Text;
      blood_group : Text;
    };

    public type SpouseDetails = {
      spouse_name : Text;
      spouse_qualification : Text;
      spouse_occupation : Text;
      spouse_income : Text;
    };

    public type CommunicationAddress = {
      address_line_1 : Text;
      state : Text;
      city : Text;
      postal_code : Text;
    };

    public type PermanentAddress = {
      address_line_1 : Text;
      city : Text;
      state : Text;
      postal_code : Text;
    };

    public type ContactDetails = {
      mobile_phone : Text;
      alternate_no : Text;
      personal_email : Text;
    };

    public type BankDetails = {
      bank_name : Text;
      account_number : Text;
      account_holder : Text;
      ifsc_code : Text;
    };

    public type Qualification = {
      qualification_name : Text;
      year_completed : Int;
    };

    public type Faculty = {
      id : Text;
      first_name : Text;
      last_name : Text;
      department : Text;
      dob : Text;
      personal_details : PersonalDetails;
      spouse_details : SpouseDetails;
      communication_address : CommunicationAddress;
      permanent_address : PermanentAddress;
      contact_details : ContactDetails;
      bank_details : BankDetails;
      qualifications : [Qualification];
    };

    public func compare(faculty1 : Faculty, faculty2 : Faculty) : Order.Order {
      Text.compare(faculty1.last_name, faculty2.last_name);
    };
  };

  module FacultyCredential {
    public type CredentialRole = {
      #admin;
      #principal;
      #faculty;
    };

    public type Credential = {
      username : Text;
      password : Text;
      role : CredentialRole;
      last_login : ?Time.Time;
      faculty_id : Text;
    };

    public func compareByUsername(cred1 : Credential, cred2 : Credential) : Order.Order {
      Text.compare(cred1.username, cred2.username);
    };
  };

  public type UserProfile = {
    username : Text;
    faculty_id : Text;
    role : FacultyCredential.CredentialRole;
  };

  let faculties = Map.empty<Text, Faculty.Faculty>();
  var credentials = Map.empty<Text, FacultyCredential.Credential>();
  let sessions = Map.empty<Text, Text>();
  let principalToUsername = Map.empty<Principal, Text>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  func validateAdminOrPrincipal(caller : Principal) {
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (role) {
      case (#admin) { /* authorized */ };
      case (#user) {
        // Check if user has principal role in credentials
        switch (principalToUsername.get(caller)) {
          case (null) { Runtime.trap("Unauthorized: Only admins or principals can perform this action") };
          case (?username) {
            switch (credentials.get(username)) {
              case (null) { Runtime.trap("Unauthorized: Only admins or principals can perform this action") };
              case (?cred) {
                switch (cred.role) {
                  case (#principal) { /* authorized */ };
                  case (_) { Runtime.trap("Unauthorized: Only admins or principals can perform this action") };
                };
              };
            };
          };
        };
      };
      case (#guest) { Runtime.trap("Unauthorized: Only admins or principals can perform this action") };
    };
  };

  func getFacultyIdForCaller(caller : Principal) : ?Text {
    switch (principalToUsername.get(caller)) {
      case (null) { null };
      case (?username) {
        switch (credentials.get(username)) {
          case (null) { null };
          case (?cred) { ?cred.faculty_id };
        };
      };
    };
  };

  public shared ({ caller }) func createFaculty(faculty : Faculty.Faculty) : async () {
    validateAdminOrPrincipal(caller);
    if (faculties.containsKey(faculty.id)) { Runtime.trap("Faculty with this id already exists.") };
    faculties.add(faculty.id, faculty);
  };

  public shared ({ caller }) func updateFaculty(faculty : Faculty.Faculty) : async () {
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (role) {
      case (#admin) { 
        if (not faculties.containsKey(faculty.id)) { Runtime.trap("Faculty does not exist.") };
        faculties.add(faculty.id, faculty);
      };
      case (#user) {
        switch (principalToUsername.get(caller)) {
          case (null) { Runtime.trap("Unauthorized: Only admins, principals, or the faculty member can update") };
          case (?username) {
            switch (credentials.get(username)) {
              case (null) { Runtime.trap("Unauthorized: Only admins, principals, or the faculty member can update") };
              case (?cred) {
                switch (cred.role) {
                  case (#principal) { 
                    if (not faculties.containsKey(faculty.id)) { Runtime.trap("Faculty does not exist.") };
                    faculties.add(faculty.id, faculty);
                  };
                  case (#faculty) {
                    if (faculty.id != cred.faculty_id) {
                      Runtime.trap("Unauthorized: You can only update your own profile");
                    };
                    if (not faculties.containsKey(faculty.id)) { Runtime.trap("Faculty does not exist.") };
                    faculties.add(faculty.id, faculty);
                  };
                  case (_) { Runtime.trap("Unauthorized: Only admins, principals, or the faculty member can update") };
                };
              };
            };
          };
        };
      };
      case (#guest) { Runtime.trap("Unauthorized: Only admins, principals, or the faculty member can update") };
    };
  };

  public shared ({ caller }) func deleteFaculty(id : Text) : async () {
    validateAdminOrPrincipal(caller);
    if (not faculties.containsKey(id)) { Runtime.trap("Faculty does not exist.") };
    faculties.remove(id);
  };

  public query ({ caller }) func getFaculty(id : Text) : async Faculty.Faculty {
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (role) {
      case (#admin) { 
        switch (faculties.get(id)) {
          case (null) { Runtime.trap("Faculty not found") };
          case (?faculty) { faculty };
        };
      };
      case (#user) {
        switch (principalToUsername.get(caller)) {
          case (null) { Runtime.trap("Unauthorized: Cannot access faculty data") };
          case (?username) {
            switch (credentials.get(username)) {
              case (null) { Runtime.trap("Unauthorized: Cannot access faculty data") };
              case (?cred) {
                switch (cred.role) {
                  case (#principal) { 
                    switch (faculties.get(id)) {
                      case (null) { Runtime.trap("Faculty not found") };
                      case (?faculty) { faculty };
                    };
                  };
                  case (#faculty) {
                    if (id != cred.faculty_id) {
                      Runtime.trap("Unauthorized: You can only view your own profile");
                    };
                    switch (faculties.get(id)) {
                      case (null) { Runtime.trap("Faculty not found") };
                      case (?faculty) { faculty };
                    };
                  };
                  case (_) { Runtime.trap("Unauthorized: Cannot access faculty data") };
                };
              };
            };
          };
        };
      };
      case (#guest) { Runtime.trap("Unauthorized: Cannot access faculty data") };
    };
  };

  public query ({ caller }) func getAllFaculties() : async [Faculty.Faculty] {
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (role) {
      case (#admin) { 
        faculties.values().toArray().sort();
      };
      case (#user) {
        switch (principalToUsername.get(caller)) {
          case (null) { Runtime.trap("Unauthorized: Cannot access faculty data") };
          case (?username) {
            switch (credentials.get(username)) {
              case (null) { Runtime.trap("Unauthorized: Cannot access faculty data") };
              case (?cred) {
                switch (cred.role) {
                  case (#principal) { 
                    faculties.values().toArray().sort();
                  };
                  case (#faculty) {
                    switch (faculties.get(cred.faculty_id)) {
                      case (null) { [] };
                      case (?faculty) { [faculty] };
                    };
                  };
                  case (_) { Runtime.trap("Unauthorized: Cannot access faculty data") };
                };
              };
            };
          };
        };
      };
      case (#guest) { Runtime.trap("Unauthorized: Cannot access faculty data") };
    };
  };

  public shared ({ caller }) func addCredential(credential : FacultyCredential.Credential) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add credentials");
    };
    if (credentials.containsKey(credential.username)) { Runtime.trap("Credential already exists.") };
    credentials.add(credential.username, credential);
  };

  public shared ({ caller }) func updateCredential(credential : FacultyCredential.Credential) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update credentials");
    };
    if (not credentials.containsKey(credential.username)) { Runtime.trap("Credential does not exist.") };
    credentials.add(credential.username, credential);
  };

  public query ({ caller }) func getCredential(username : Text) : async FacultyCredential.Credential {
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (role) {
      case (#admin) { 
        switch (credentials.get(username)) {
          case (null) { Runtime.trap("Credential not found") };
          case (?credential) { credential };
        };
      };
      case (#user) {
        switch (principalToUsername.get(caller)) {
          case (null) { Runtime.trap("Unauthorized: Cannot access credentials") };
          case (?callerUsername) {
            if (username != callerUsername) {
              Runtime.trap("Unauthorized: You can only view your own credentials");
            };
            switch (credentials.get(username)) {
              case (null) { Runtime.trap("Credential not found") };
              case (?credential) { credential };
            };
          };
        };
      };
      case (#guest) { Runtime.trap("Unauthorized: Cannot access credentials") };
    };
  };

  public query ({ caller }) func getAllCredentials() : async [FacultyCredential.Credential] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all credentials");
    };
    credentials.values().toArray().sort(FacultyCredential.compareByUsername);
  };

  public func login(username : Text, password : Text, callerPrincipal : Principal) : async Text {
    switch (credentials.get(username)) {
      case (null) { Runtime.trap("Invalid username or password") };
      case (?credential) {
        if (credential.password != password) {
          Runtime.trap("Invalid username or password");
        };
        let sessionToken = username.concat(Time.now().toText());
        sessions.add(sessionToken, username);
        principalToUsername.add(callerPrincipal, username);
        
        let profile : UserProfile = {
          username = username;
          faculty_id = credential.faculty_id;
          role = credential.role;
        };
        userProfiles.add(callerPrincipal, profile);
        
        let updatedCredential = {
          credential with
          last_login = ?Time.now();
        };
        credentials.add(username, updatedCredential);
        sessionToken;
      };
    };
  };

  public func logout(sessionToken : Text) : async () {
    if (not sessions.containsKey(sessionToken)) { Runtime.trap("Invalid session") };
    sessions.remove(sessionToken);
  };

  public query func getCurrentUser(sessionToken : Text) : async FacultyCredential.Credential {
    switch (sessions.get(sessionToken)) {
      case (null) { Runtime.trap("Invalid session") };
      case (?username) {
        switch (credentials.get(username)) {
          case (null) { Runtime.trap("User not found") };
          case (?credential) { credential };
        };
      };
    };
  };

  public query func getFacultyFromSession(sessionToken : Text) : async Faculty.Faculty {
    switch (sessions.get(sessionToken)) {
      case (null) { Runtime.trap("Invalid session") };
      case (?username) {
        switch (credentials.get(username)) {
          case (null) { Runtime.trap("Credential not found") };
          case (?credential) {
            switch (faculties.get(credential.faculty_id)) {
              case (null) { Runtime.trap("Faculty not found") };
              case (?faculty) { faculty };
            };
          };
        };
      };
    };
  };

  func verifySessionAndGetUsername(sessionToken : Text) : Text {
    switch (sessions.get(sessionToken)) {
      case (null) { Runtime.trap("Invalid session") };
      case (?username) { username };
    };
  };

  public func updateMyInfo(sessionToken : Text, faculty : Faculty.Faculty) : async () {
    let username = verifySessionAndGetUsername(sessionToken);
    switch (credentials.get(username)) {
      case (null) { Runtime.trap("Credential not found") };
      case (?credential) {
        if (faculty.id != credential.faculty_id) {
          Runtime.trap("You can only update your own profile");
        };
        faculties.add(faculty.id, faculty);
      };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};
