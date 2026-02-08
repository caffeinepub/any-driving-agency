import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";

actor {
  type Driver = {
    id : Nat;
    name : Text;
    licenseType : Text;
    experience : Nat;
    assigned : Bool;
  };

  type Vacancy = {
    id : Nat;
    position : Text;
    licenseRequired : Text;
    experienceRequired : Nat;
    assignedDriverId : ?Nat;
  };

  var nextDriverId = 0;
  var nextVacancyId = 0;

  let drivers = Map.empty<Nat, Driver>();
  let vacancies = Map.empty<Nat, Vacancy>();

  public shared ({ caller }) func createDriver(name : Text, licenseType : Text, experience : Nat) : async Nat {
    let driverId = nextDriverId;
    let driver : Driver = {
      id = driverId;
      name;
      licenseType;
      experience;
      assigned = false;
    };

    drivers.add(driverId, driver);
    nextDriverId += 1;
    driverId;
  };

  public shared ({ caller }) func updateDriver(id : Nat, name : Text, licenseType : Text, experience : Nat) : async () {
    switch (drivers.get(id)) {
      case (null) { Runtime.trap("Driver not found") };
      case (?driver) {
        let updatedDriver : Driver = {
          id;
          name;
          licenseType;
          experience;
          assigned = driver.assigned;
        };
        drivers.add(id, updatedDriver);
      };
    };
  };

  public query ({ caller }) func getDriver(id : Nat) : async Driver {
    switch (drivers.get(id)) {
      case (null) { Runtime.trap("Driver not found") };
      case (?driver) { driver };
    };
  };

  public query ({ caller }) func listDrivers() : async [Driver] {
    drivers.values().toArray();
  };

  public shared ({ caller }) func createVacancy(position : Text, licenseRequired : Text, experienceRequired : Nat) : async Nat {
    let vacancyId = nextVacancyId;
    let vacancy : Vacancy = {
      id = vacancyId;
      position;
      licenseRequired;
      experienceRequired;
      assignedDriverId = null;
    };

    vacancies.add(vacancyId, vacancy);
    nextVacancyId += 1;
    vacancyId;
  };

  public shared ({ caller }) func updateVacancy(id : Nat, position : Text, licenseRequired : Text, experienceRequired : Nat) : async () {
    switch (vacancies.get(id)) {
      case (null) { Runtime.trap("Vacancy not found") };
      case (?vacancy) {
        let updatedVacancy : Vacancy = {
          id;
          position;
          licenseRequired;
          experienceRequired;
          assignedDriverId = vacancy.assignedDriverId;
        };
        vacancies.add(id, updatedVacancy);
      };
    };
  };

  public query ({ caller }) func getVacancy(id : Nat) : async Vacancy {
    switch (vacancies.get(id)) {
      case (null) { Runtime.trap("Vacancy not found") };
      case (?vacancy) { vacancy };
    };
  };

  public query ({ caller }) func listVacancies() : async [Vacancy] {
    vacancies.values().toArray();
  };

  public shared ({ caller }) func assignDriverToVacancy(driverId : Nat, vacancyId : Nat) : async () {
    switch (drivers.get(driverId), vacancies.get(vacancyId)) {
      case (null, _) { Runtime.trap("Driver not found") };
      case (_, null) { Runtime.trap("Vacancy not found") };
      case (?driver, ?vacancy) {
        if (driver.assigned) { Runtime.trap("Driver is already assigned") };
        if (vacancy.assignedDriverId != null) { Runtime.trap("Vacancy already has a driver assigned") };

        let updatedDriver : Driver = {
          id = driver.id;
          name = driver.name;
          licenseType = driver.licenseType;
          experience = driver.experience;
          assigned = true;
        };
        drivers.add(driverId, updatedDriver);

        let updatedVacancy : Vacancy = {
          id = vacancy.id;
          position = vacancy.position;
          licenseRequired = vacancy.licenseRequired;
          experienceRequired = vacancy.experienceRequired;
          assignedDriverId = ?driverId;
        };
        vacancies.add(vacancyId, updatedVacancy);
      };
    };
  };
};
