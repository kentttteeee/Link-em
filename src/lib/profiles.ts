export type SocialPlatform =
  | "instagram"
  | "tiktok"
  | "youtube"
  | "linkedin"
  | "github"
  | "website"
  | "email";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  url: string;
};

export type Icebreaker = { id: string; en: string };

export type Profile = {
  id: string;
  name: string;
  university: string;
  city: string;
  major: string;
  year: string;
  photo: string;
  background: string;
  topics: string[];
  socials: SocialLink[];
  icebreaker: Icebreaker;
  source: "seed";
  isFeatured: boolean;
};

export const profiles: Profile[] = [
  {
    id: "jesferrel",
    name: "Jesferrel Porman Sijabat",
    university: "Harbin Institute of Technology",
    city: "Harbin",
    major: "B.S. in Electrical Engineering",
    year: "Year 2",
    photo: "/images/01-jesferrel.jpg",
    background:
      "Penerima beasiswa penuh di Harbin Institute of Technology (anggota C9 League). Dikenal lewat video tantangan matematika bersama keluarga besar Jerome Polin.",
    topics: ["Beasiswa penuh", "Matematika", "Hidup di Harbin"],
    socials: [
      { platform: "instagram", label: "Instagram @jesferrel_porman", url: "https://instagram.com/jesferrel_porman" },
    ],
    icebreaker: {
      id: "Hai Jesferrel! Aku juga penasaran soal beasiswa penuh di C9 League—boleh cerita proses seleksinya?",
      en: "Hi Jesferrel! I'm curious about full scholarships in the C9 League—could you share how the selection went?",
    },
    source: "seed",
    isFeatured: true,
  },
  {
    id: "holly",
    name: "Holly Natasha Sutantio",
    university: "Tsinghua University",
    city: "Beijing",
    major: "Mechanical Engineering",
    year: "Year 2",
    photo: "/images/02-holly.jpg",
    background:
      "Peringkat 1 Tsinghua Challenge Cup (Research), finalis Challenge Cup Entrepreneurship, TEDx speaker. Pendiri Hanzhi (hanzhi.id), platform bantuan pendaftaran kampus Tiongkok. IELTS 8.0, HSK 5.",
    topics: ["Riset & kompetisi", "Entrepreneurship", "Pendaftaran kampus"],
    socials: [
      { platform: "instagram", label: "Instagram @hollynst", url: "https://instagram.com/hollynst" },
      { platform: "tiktok", label: "TikTok @hollynst", url: "https://tiktok.com/@hollynst" },
      { platform: "website", label: "Portfolio hollynatasha.com", url: "https://hollynatasha.com" },
      { platform: "website", label: "Hanzhi (hanzhi.id)", url: "https://hanzhi.id" },
    ],
    icebreaker: {
      id: "Hai Holly! Aku sedang merintis platform edukasi kecil-kecilan—boleh minta masukan dari pengalaman membangun Hanzhi?",
      en: "Hi Holly! I'm building a small education platform—what did you learn while building Hanzhi?",
    },
    source: "seed",
    isFeatured: true,
  },
  {
    id: "gregorius",
    name: "Gregorius Chen",
    university: "Beijing Institute of Technology",
    city: "Beijing",
    major: "Computer Science",
    year: "Year 1",
    photo: "/images/03-gregorius.jpg",
    background:
      "Membagikan vlog kuliah Computer Science di Beijing dan perkembangan teknologi Tiongkok. Juga menjadi mentor pendaftaran lewat GregoriusChen Consultant.",
    topics: ["Computer Science", "Vlog kampus", "Mentoring pendaftaran"],
    socials: [
      { platform: "instagram", label: "Instagram @gregorius.chen", url: "https://instagram.com/gregorius.chen" },
    ],
    icebreaker: {
      id: "Hai Gregorius! Aku penasaran gimana rasanya kuliah CS di BIT sebagai orang Indonesia—boleh cerita?",
      en: "Hi Gregorius! I'm curious what studying CS at BIT is like for an Indonesian student—mind sharing?",
    },
    source: "seed",
    isFeatured: false,
  },
  {
    id: "metta",
    name: "Metta Hormen",
    university: "Tsinghua University",
    city: "Beijing",
    major: "Master's program",
    year: "Master",
    photo: "/images/04-metta.jpg",
    background:
      "Lulus B.A. Marketing dari XJTLU lalu lanjut S2 di Tsinghua. Berpengalaman magang di perusahaan Tiongkok, termasuk Third Bridge (2025). Kontennya fokus CV, magang, dan beasiswa.",
    topics: ["CV & magang", "Pindah jurusan", "Beasiswa S2"],
    socials: [
      { platform: "instagram", label: "Instagram @mettsarchive", url: "https://instagram.com/mettsarchive" },
      { platform: "tiktok", label: "TikTok @mettsarchive", url: "https://tiktok.com/@mettsarchive" },
      { platform: "youtube", label: "YouTube @mettsarchive", url: "https://youtube.com/@mettsarchive" },
    ],
    icebreaker: {
      id: "Hai Metta! Aku sedang siapkan CV untuk magang di Tiongkok—satu tips paling penting menurutmu apa?",
      en: "Hi Metta! I'm preparing my CV for internships in China—what's your single most important tip?",
    },
    source: "seed",
    isFeatured: true,
  },
  {
    id: "kevin",
    name: "Kevin Christian",
    university: "Shanghai Jiao Tong University",
    city: "Shanghai",
    major: "Master's program",
    year: "Master",
    photo: "/images/05-kevin.jpg",
    background:
      "Alumnus Surabaya Cambridge School dan mantan pemain Honda DBL East Java Series. Dikenal lewat DBL Indonesia sebagai alumnus yang membagi pengalaman menyeimbangkan basket dan kuliah di SJTU.",
    topics: ["Atlet & akademik", "Manajemen waktu", "Kehidupan di Shanghai"],
    socials: [
      { platform: "instagram", label: "Instagram @kesiti", url: "https://instagram.com/kesiti" },
    ],
    icebreaker: {
      id: "Hai Kevin! Gimana caramu membagi waktu antara latihan basket dan kuliah S2 di SJTU?",
      en: "Hi Kevin! How do you balance basketball training with a master's at SJTU?",
    },
    source: "seed",
    isFeatured: false,
  },
  {
    id: "jason",
    name: "Jason Marcelliung",
    university: "Northwestern Polytechnical University",
    city: "Xi'an",
    major: "Mechanical Engineering",
    year: "Year 1",
    photo: "/images/06-jason.jpg",
    background:
      "Alumnus SMA Mutiara Bangsa 1, IELTS 7.0. Anggota Wheeled Robotics NPU: robot otonom (Radxa Rock 5C, STM32F407) dan konsep robot pemanen pertanian. Juara 3 ECONOVATION 2025.",
    topics: ["Robotika", "Olimpiade & lomba", "Software CAD"],
    socials: [
      { platform: "instagram", label: "Instagram @jasonmarcelliung", url: "https://instagram.com/jasonmarcelliung" },
    ],
    icebreaker: {
      id: "Hai Jason! Proyek robot wheeled-mu menarik—boleh cerita bagian paling sulit saat membangunnya?",
      en: "Hi Jason! Your wheeled robot project looks great—what was the hardest part of building it?",
    },
    source: "seed",
    isFeatured: true,
  },
  {
    id: "steven",
    name: "Steven Wiselyem",
    university: "Xi'an Jiaotong University",
    city: "Xi'an",
    major: "International Economics and Trade",
    year: "Year 1",
    photo: "/images/07-steven.jpg",
    background: "Mahasiswa tahun pertama International Economics and Trade di Xi'an Jiaotong University.",
    topics: ["Ekonomi & perdagangan", "Kehidupan di Xi'an"],
    socials: [
      { platform: "instagram", label: "Instagram @stepenyem", url: "https://instagram.com/stepenyem" },
    ],
    icebreaker: {
      id: "Hai Steven! Aku ingin tahu soal jurusan International Economics and Trade di XJTU—boleh cerita?",
      en: "Hi Steven! I'd love to hear about studying International Economics and Trade at XJTU.",
    },
    source: "seed",
    isFeatured: false,
  },
  {
    id: "harvey",
    name: "Harvey",
    university: "Zhejiang University of Science and Technology",
    city: "Hangzhou",
    major: "Robotic Engineering",
    year: "Year 1",
    photo: "/images/08-harvey.jpg",
    background: "Mahasiswa tahun pertama Robotic Engineering di Zhejiang University of Science and Technology.",
    topics: ["Robotika", "Kehidupan di Hangzhou"],
    socials: [
      { platform: "instagram", label: "Instagram @iamhsencrad", url: "https://instagram.com/iamhsencrad" },
    ],
    icebreaker: {
      id: "Hai Harvey! Seberapa sering kamu bisa memakai lab robotik di kampus?",
      en: "Hi Harvey! How often do you get to use the robotics lab on campus?",
    },
    source: "seed",
    isFeatured: false,
  },
  {
    id: "tochiro",
    name: "Tochiro Kibawashi",
    university: "Anhui Jianzhu University",
    city: "Hefei",
    major: "Architecture",
    year: "Year 1",
    photo: "/images/09-tochiro.jpg",
    background: "Mahasiswa tahun pertama Architecture di Anhui Jianzhu University.",
    topics: ["Arsitektur", "Studio desain"],
    socials: [
      { platform: "instagram", label: "Instagram @tchi.roo", url: "https://instagram.com/tchi.roo" },
    ],
    icebreaker: {
      id: "Hai Tochiro! Arsitektur di Anhui Jianzhu—ada mata kuliah yang paling kamu suka?",
      en: "Hi Tochiro! Architecture at Anhui Jianzhu—any favourite course so far?",
    },
    source: "seed",
    isFeatured: false,
  },
  {
    id: "michael",
    name: "Michael Angkola",
    university: "Beihang University",
    city: "Beijing",
    major: "Computer Science",
    year: "Year 1",
    photo: "/images/10-michael.jpg",
    background: "Mahasiswa tahun pertama Computer Science di Beihang University.",
    topics: ["Computer Science", "Kehidupan di Beijing"],
    socials: [
      { platform: "instagram", label: "Instagram @michael.angg_", url: "https://instagram.com/michael.angg_" },
      { platform: "email", label: "cycloneyuze@gmail.com", url: "mailto:cycloneyuze@gmail.com" },
    ],
    icebreaker: {
      id: "Hai Michael! Aku juga tertarik CS di Beihang—boleh cerita kehidupan kampusnya?",
      en: "Hi Michael! I'm also interested in CS at Beihang—what's campus life like?",
    },
    source: "seed",
    isFeatured: false,
  },
];

export function getProfile(id: string | null | undefined): Profile | undefined {
  if (!id) return undefined;
  return profiles.find((p) => p.id === id);
}