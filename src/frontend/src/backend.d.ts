import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Driver {
    id: bigint;
    assigned: boolean;
    name: string;
    experience: bigint;
    licenseType: string;
}
export interface Vacancy {
    id: bigint;
    licenseRequired: string;
    experienceRequired: bigint;
    assignedDriverId?: bigint;
    position: string;
}
export interface backendInterface {
    assignDriverToVacancy(driverId: bigint, vacancyId: bigint): Promise<void>;
    createDriver(name: string, licenseType: string, experience: bigint): Promise<bigint>;
    createVacancy(position: string, licenseRequired: string, experienceRequired: bigint): Promise<bigint>;
    getDriver(id: bigint): Promise<Driver>;
    getVacancy(id: bigint): Promise<Vacancy>;
    listDrivers(): Promise<Array<Driver>>;
    listVacancies(): Promise<Array<Vacancy>>;
    updateDriver(id: bigint, name: string, licenseType: string, experience: bigint): Promise<void>;
    updateVacancy(id: bigint, position: string, licenseRequired: string, experienceRequired: bigint): Promise<void>;
}
