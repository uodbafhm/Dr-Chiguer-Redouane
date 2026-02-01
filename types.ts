
export interface AppointmentData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}
