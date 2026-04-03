import List "mo:core/List";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  type ServiceType = {
    #facials;
    #makeup;
    #hairStyling;
    #waxing;
    #manicurePedicure;
    #bridalPackage;
  };

  type Appointment = {
    id : Nat;
    name : Text;
    phoneNumber : Text;
    service : ServiceType;
    preferredDateTime : Int;
    message : Text;
    createdAt : Int;
  };

  module Appointment {
    public func compare(a1 : Appointment, a2 : Appointment) : Order.Order {
      Nat.compare(a1.id, a2.id);
    };
  };

  var nextId = 0;
  let appointments = List.empty<Appointment>();

  public shared ({ caller }) func bookAppointment(name : Text, phoneNumber : Text, service : ServiceType, preferredDateTime : Time.Time, message : Text) : async Nat {
    let appointment : Appointment = {
      id = nextId;
      name;
      phoneNumber;
      service;
      preferredDateTime;
      message;
      createdAt = Time.now();
    };

    appointments.add(appointment);
    nextId += 1;
    appointment.id;
  };

  public query func getAllAppointments() : async [Appointment] {
    appointments.values().toArray().sort();
  };

  public query func getAppointmentById(id : Nat) : async Appointment {
    switch (appointments.values().find(func(a) { a.id == id })) {
      case (null) { Runtime.trap("Appointment not found") };
      case (?appointment) { appointment };
    };
  };
};
