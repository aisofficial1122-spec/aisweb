export type NoticeCategory =
  | "Urgent"
  | "Admission"
  | "Exam"
  | "Holiday"
  | "Event"
  | "General";

export interface Notice {
  id: string;
  title: string;
  description: string;
  category: NoticeCategory;
  date: string;
  pinned: boolean;
  attachmentUrl?: string;
  createdAt: string;
}

export type EnquiryStatus = "New" | "Contacted" | "Scheduled" | "Admitted" | "Closed";

export interface Enquiry {
  id: string;
  type: "admission" | "contact";
  studentName: string;
  parentName: string;
  phone: string;
  email?: string;
  gradeApplying?: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export type GalleryCategory =
  | "Campus"
  | "Smart Classes"
  | "Labs"
  | "Sports"
  | "Events";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  imageUrl: string;
  createdAt: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  tag: string;
  createdAt: string;
}

export interface SiteSettings {
  schoolName: string;
  motto: string;
  admissionBannerOpen: boolean;
  admissionSessionLabel: string;
  tickerText: string;
  phonePrimary: string;
  phoneSecondary: string;
  email: string;
  address: string;
  principalName: string;
  principalQualification: string;
  principalMessage: string;
  officeHours: string;
}

export interface SchoolDatabase {
  notices: Notice[];
  enquiries: Enquiry[];
  gallery: GalleryItem[];
  events: SchoolEvent[];
  settings: SiteSettings;
}
