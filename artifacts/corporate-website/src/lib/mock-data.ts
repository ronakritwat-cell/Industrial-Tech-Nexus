import type { Category, Product, Service, Activity, ActivityType } from "@workspace/api-client-react";

export const MOCK_CATEGORIES: Category[] = [
  { id: "cat-1", slug: "laboratory-equipment", nameTh: "อุปกรณ์ในห้องปฏิบัติการ", nameEn: "Laboratory Equipment", sortOrder: 1 },
  { id: "cat-2", slug: "analytical-instruments", nameTh: "เครื่องมือวิเคราะห์", nameEn: "Analytical Instruments", sortOrder: 2 },
  { id: "cat-3", slug: "environmental", nameTh: "การตรวจสอบสิ่งแวดล้อม", nameEn: "Environmental Monitoring", sortOrder: 3 },
  { id: "cat-4", slug: "industrial-measurement", nameTh: "การวัดทางอุตสาหกรรม", nameEn: "Industrial Measurement", sortOrder: 4 },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1", slug: "spectrophotometer-x1", nameTh: "สเปกโตรโฟโตมิเตอร์ X1", nameEn: "Spectrophotometer X1",
    categoryId: "cat-2", categoryName: "Analytical Instruments", featured: true, sortOrder: 1,
    summaryEn: "High-precision UV-Vis spectrophotometer for advanced chemical analysis.",
    image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&q=80"
  },
  {
    id: "prod-2", slug: "industrial-ph-meter", nameTh: "เครื่องวัดค่า pH อุตสาหกรรม", nameEn: "Industrial pH Meter Pro",
    categoryId: "cat-4", categoryName: "Industrial Measurement", featured: true, sortOrder: 2,
    summaryEn: "Rugged pH monitoring system designed for continuous industrial applications.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"
  },
  {
    id: "prod-3", slug: "air-quality-station", nameTh: "สถานีตรวจสอบคุณภาพอากาศ", nameEn: "Air Quality Station AQ-500",
    categoryId: "cat-3", categoryName: "Environmental Monitoring", featured: true, sortOrder: 3,
    summaryEn: "Comprehensive outdoor air quality monitoring station with IoT connectivity.",
    image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80"
  },
  {
    id: "prod-4", slug: "precision-balance", nameTh: "เครื่องชั่งความละเอียดสูง", nameEn: "Precision Balance 0.1mg",
    categoryId: "cat-1", categoryName: "Laboratory Equipment", featured: false, sortOrder: 4,
    summaryEn: "Ultra-precise laboratory balance with automatic internal calibration.",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80"
  }
];

export const MOCK_SERVICES: Service[] = [
  {
    id: "srv-1", slug: "calibration", nameTh: "บริการสอบเทียบเครื่องมือ", nameEn: "Calibration & Certification",
    summaryEn: "ISO/IEC 17025 accredited calibration services for measurement instruments.",
    featured: true, sortOrder: 1, image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80"
  },
  {
    id: "srv-2", slug: "installation", nameTh: "บริการติดตั้งและอบรม", nameEn: "Installation & Setup",
    summaryEn: "Professional equipment installation and comprehensive operational training.",
    featured: true, sortOrder: 2, image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
  },
  {
    id: "srv-3", slug: "maintenance", nameTh: "บำรุงรักษาเชิงป้องกัน", nameEn: "Preventive Maintenance",
    summaryEn: "Scheduled maintenance programs to minimize downtime and extend equipment life.",
    featured: true, sortOrder: 3, image: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?w=800&q=80"
  }
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: "act-1", slug: "exhibition-2025", titleTh: "ร่วมงานนิทรรศการวิทยาศาสตร์ 2025", titleEn: "Join us at Science Expo 2025",
    type: "news" as ActivityType, excerptEn: "InstruTech will be showcasing our latest analytical instruments at booth A15.",
    publishedAt: new Date().toISOString(), featured: true, image: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=800&q=80"
  },
  {
    id: "act-2", slug: "new-ph-meter-launch", titleTh: "เปิดตัวเครื่องวัด pH รุ่นใหม่", titleEn: "Launch of New Industrial pH Meter",
    type: "promotion" as ActivityType, excerptEn: "Special introductory pricing for our newly released industrial pH monitoring system.",
    publishedAt: new Date().toISOString(), featured: true, image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80"
  }
];
