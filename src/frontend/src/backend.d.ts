import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Appointment {
    id: bigint;
    service: ServiceType;
    name: string;
    createdAt: bigint;
    preferredDateTime: bigint;
    message: string;
    phoneNumber: string;
}
export type Time = bigint;
export enum ServiceType {
    hairStyling = "hairStyling",
    bridalPackage = "bridalPackage",
    facials = "facials",
    manicurePedicure = "manicurePedicure",
    makeup = "makeup",
    waxing = "waxing"
}
export interface backendInterface {
    bookAppointment(name: string, phoneNumber: string, service: ServiceType, preferredDateTime: Time, message: string): Promise<bigint>;
    getAllAppointments(): Promise<Array<Appointment>>;
    getAppointmentById(id: bigint): Promise<Appointment>;
}
