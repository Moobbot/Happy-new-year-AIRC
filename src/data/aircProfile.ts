export interface PillarItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const AIRC_PROFILE = {
  shortName: 'VNU-AIRC',
  fullNameVi: 'Trung tâm Nghiên cứu tiên tiến quốc tế về Trí tuệ nhân tạo ứng dụng',
  fullNameEn: 'Artificial Intelligence Research Center (AIRC)',
  parentUnit: 'Viện Công nghệ Thông tin (VNU-ITI) — Đại học Quốc gia Hà Nội (ĐHQGHN)',
  director: 'PGS.TS. Lê Hoàng Sơn',
  directorTitle: 'Phó Viện trưởng Viện Công nghệ Thông tin kiêm Giám đốc Trung tâm AIRC',
  slogan: 'KEY TO SUCCESS',
  philosophy: 'Con người chuyên sâu (Tinh không cần Đông)',
  motto2026: 'AIRC: Tiên tiến + Quốc tế + Ứng dụng',
  vision2027: 'Hai thập kỷ khơi nguồn tri thức — Vững bước tiên phong kỷ nguyên AI vì cộng đồng',
  foundedRootYear: 2007,
  officialDecisionDate: 'Tháng 11/2023 (Lễ công bố 16/01/2024)',
  addressMain: 'Phòng 507, Nhà E3, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
  addressHub: 'VNU–RMIT Innovation Hub, Khu đô thị ĐHQGHN Hòa Lạc',
  email: 'vnuairc@gmail.com',
  links: {
    facebook: 'https://web.facebook.com/p/VNU-AIRC-61563435713112/',
    youtube: 'https://www.youtube.com/@v-seminar9631',
    itiFoundingArticle:
      'https://iti.vnu.edu.vn/thanh-lap-trung-tam-nghien-cuu-tien-tien-quoc-te-ve-tri-tue-nhan-tao-ung-dung-thuoc-vien-cong-nghe-thong-tin/',
    itiSummaryArticle:
      'https://iti.vnu.edu.vn/trung-tam-airc-phan-dau-tro-thanh-don-vi-nghien-cuu-va-trien-khai-ung-dung-tri-tue-nhan-tao-hang-dau-trong-nuoc/',
  },
} as const;

export const AIRC_STATS: StatItem[] = [
  {
    value: 20,
    suffix: ' năm',
    label: 'Hành trình tri thức',
    detail: 'Từ tiền thân SGIS HPC (2007) đến dấu mốc Xuân Đinh Mùi 2027',
  },
  {
    value: 80,
    suffix: '+',
    label: 'Thành viên & Cựu sinh viên',
    detail: 'Quy tụ chuyên gia, NCS, kỹ sư trong nước và quốc tế',
  },
  {
    value: 19,
    suffix: '+',
    label: 'Tiến sĩ tốt nghiệp',
    detail: '12 TS “Rồng Vàng” (2020–2023) cùng 7+ tân Tiến sĩ giai đoạn 2025–2026',
  },
  {
    value: 278,
    suffix: '+',
    label: 'Video V-Seminar',
    detail: 'Kho học liệu AI, hội thảo quốc tế & demo sản phẩm ứng dụng',
  },
];

export const HUMAN_PILLARS: PillarItem[] = [
  {
    id: 'research-groups',
    tag: 'Trụ cột 01',
    title: 'Các Nhóm Nghiên Cứu Mạnh',
    description:
      'Hạt nhân học thuật kế thừa từ Nhóm NCM cấp ĐHQGHN về AI 4.0, dẫn dắt bởi các Giáo sư, Phó Giáo sư, Tiến sĩ giàu kinh nghiệm và mạng lưới chuyên gia quốc tế.',
    highlights: ['35+ công bố WoS/Scopus năm 2025', '2 đề tài trọng điểm ĐHQGHN & NAFOSTED', 'Báo cáo thường niên AI Việt Nam'],
  },
  {
    id: 'engineers',
    tag: 'Trụ cột 02',
    title: 'Đội Ngũ Kỹ Sư Công Nghệ',
    description:
      'Lực lượng nòng cốt hiện thực hóa thuật toán thành sản phẩm thực chiến — chuyển dịch mạnh mẽ từ project-based sang product-based và AI services.',
    highlights: ['AIRC-VL “Made in Vietnam”', 'Digital Twin Y tế & Camera AI', 'AI Tutor, Agentic AI & DataOps'],
  },
  {
    id: 'phd-fellows',
    tag: 'Trụ cột 03',
    title: 'Nghiên Cứu Sinh & Học Viên Quốc Tế',
    description:
      'Cộng đồng đào tạo nhân lực AI tinh hoa gắn kết trong nước và quốc tế (ERASMUS, Postdoc, thực tập sinh từ Pháp, Nigeria, Ấn Độ, Đài Loan, Nhật Bản).',
    highlights: ['Nhóm TS “Rồng Vàng” & tân TS 2025–2026', 'Cựu thành viên tại UIUC, York, Fordham, JAIST, NTUST', 'Chuỗi học thuật V-Seminar'],
  },
];

export const STRATEGIC_PILLARS = [
  {
    title: 'Công Nghệ Tiên Tiến',
    subtitle: 'Frontier Applied AI',
    detail: 'Multimodal, LLMs/SLMs tiếng Việt, Agentic AI, Prescriptive Digital Twins và AI có khả năng giải thích (XAI).',
  },
  {
    title: 'Chuyên Gia Quốc Tế',
    subtitle: 'Global Research Network',
    detail: 'Kết nối sâu rộng với WASP Thụy Điển, KIST Hàn Quốc, EdUHK, NTUST, HealthAI/WHO, Bỉ, Hy Lạp, Ấn Độ, Ý và Pháp.',
  },
  {
    title: 'Làm AI Ứng Dụng',
    subtitle: 'Real-World Impact',
    detail: 'Lấy dữ liệu và bài toán chuyên ngành Y tế, Giáo dục, Hành chính số và Đô thị thông minh làm động lực phát triển.',
  },
] as const;

export const OFFICIAL_ARTICLES = [
  {
    date: '16/01/2024',
    source: 'Viện CNTT — ĐHQGHN (iti.vnu.edu.vn)',
    title: 'Thành lập Trung tâm Nghiên cứu tiên tiến quốc tế về Trí tuệ nhân tạo ứng dụng (AIRC)',
    excerpt:
      'Công bố Quyết định thành lập AIRC trên cơ sở phát triển Phòng Công nghệ Đa phương tiện & Thực tại ảo và Nhóm NCM AI 4.0, bổ nhiệm PGS.TS. Lê Hoàng Sơn giữ chức Giám đốc Trung tâm.',
    url: AIRC_PROFILE.links.itiFoundingArticle,
  },
  {
    date: '10/01/2025',
    source: 'Viện CNTT — ĐHQGHN (iti.vnu.edu.vn)',
    title: 'Trung tâm AIRC phấn đấu trở thành đơn vị nghiên cứu và triển khai ứng dụng AI hàng đầu trong nước',
    excerpt:
      'Tổng kết năm hoạt động đầu tiên đầy tự hào với kết quả công bố ISI/Scopus bứt phá từ nhóm NCM và NCS, cùng định hướng tăng cường mạng lưới AI Y tế quốc gia.',
    url: AIRC_PROFILE.links.itiSummaryArticle,
  },
] as const;
