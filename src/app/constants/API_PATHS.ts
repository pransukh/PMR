export enum API_PATHS{
    API_VERSION_PATH = "/api/v1",
    
    SLOTS = "/slots",
    AVAILABLE = '/available',
    SLOTS_AVAILABLE = API_VERSION_PATH + SLOTS + AVAILABLE,

    APPOINTMENTS = "/appointments",
    VIEW_ALL = "/view",
    DOCTOR_ID = "/id",
    ID = "/{0}",
    ADD = "/add",
    VIEW_ALL_APPOINTMENTS_FOR_DCOTOR = API_VERSION_PATH + APPOINTMENTS  + VIEW_ALL + DOCTOR_ID + ID,
    ADD_APPOINTMENT = API_VERSION_PATH + APPOINTMENTS  +  ADD

}
