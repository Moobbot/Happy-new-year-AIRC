export interface SeminarVideo {
  id: string;
  youtubeId: string;
  title: string;
  category: 'Chúc Tết & Giới thiệu' | 'Sản phẩm & Công nghệ' | 'Hội nghị & Quốc tế';
  duration: string;
  dateLabel: string;
  description: string;
  featured?: boolean;
}

export const VSEMINAR_CHANNEL = {
  name: 'V- Seminar',
  handle: '@v-seminar9631',
  url: 'https://www.youtube.com/@v-seminar9631',
  videoCount: '278+',
  views: '20.494+',
  since: '09/04/2021',
  tagline: 'Chuỗi học thuật AI, Hội thảo quốc tế & Triển lãm sản phẩm của VNU-AIRC',
} as const;

export const VSEMINAR_VIDEOS: SeminarVideo[] = [
  {
    id: 'new-year-wishes',
    youtubeId: 's69wXvMfYqQ',
    title: 'Lời chúc mừng năm mới từ bạn bè quốc tế và cựu thành viên gửi tới AIRC',
    category: 'Chúc Tết & Giới thiệu',
    duration: '05:02',
    dateLabel: 'Xuân AIRC',
    description:
      'Những lời chúc nồng ấm từ mạng lưới chuyên gia, đối tác quốc tế và các thế hệ thành viên từng gắn bó dưới mái nhà chung VNU-AIRC.',
    featured: true,
  },
  {
    id: 'discover-airc',
    youtubeId: 'J_YwwU-_Kuo',
    title: 'Khám phá Trung tâm Nghiên cứu tiên tiến Quốc tế về Trí tuệ Nhân tạo Ứng dụng (AIRC)',
    category: 'Chúc Tết & Giới thiệu',
    duration: '04:13',
    dateLabel: '10/2026',
    description:
      'Video giới thiệu chính thức không gian nghiên cứu, con người và hệ sinh thái sản phẩm AI ứng dụng tại Viện CNTT – ĐHQGHN.',
    featured: true,
  },
  {
    id: 'summary-2025-2026',
    youtubeId: 'nruWdieQr1Y',
    title: 'AIRC — Tổng kết năm 2025 & Định hướng bứt phá năm 2026',
    category: 'Chúc Tết & Giới thiệu',
    duration: '06:57',
    dateLabel: '01/2026',
    description:
      'Nhìn lại những thành tựu nổi bật năm 2025 (Make in Viet Nam, ICTA 2025, Báo cáo AI Việt Nam) và tầm nhìn năm 2026.',
  },
  {
    id: 'vtv1-nq57',
    youtubeId: 'QFwIWcc5OmA',
    title: 'Phóng sự VTV1: Đột phá với Nghị quyết 57-NQ/TW tại Trung tâm AIRC',
    category: 'Sản phẩm & Công nghệ',
    duration: '00:58',
    dateLabel: '01/2025',
    description:
      'Đài Truyền hình Việt Nam (VTV1) ghi nhận các giải pháp AI ứng dụng tiên phong của AIRC hưởng ứng Nghị quyết 57.',
  },
  {
    id: 'camera-ai-showcase',
    youtubeId: '0tr2AjchILc',
    title: 'KS. Hoàng Đức Trung — Showcase: Hệ thống giám sát Camera thông minh',
    category: 'Sản phẩm & Công nghệ',
    duration: '11:01',
    dateLabel: '17/12/2026',
    description:
      'Trình diễn hệ thống Camera AI đa luồng nhận diện khuôn mặt & phân tích hành vi thời gian thực tại Hội thảo AI trong Giáo dục Đại học.',
  },
  {
    id: 'digital-twin-lab',
    youtubeId: 'RAG9uf04bEk',
    title: 'ThS. Phạm Văn Hạnh — Công nghệ Bản sao số (Digital Twin) trong xét nghiệm thông minh',
    category: 'Sản phẩm & Công nghệ',
    duration: '20:00',
    dateLabel: '17/12/2026',
    description:
      'Giải pháp Bản sao số Y tế dự báo điểm nghẽn và tối ưu thời gian trả kết quả xét nghiệm tại bệnh viện.',
  },
  {
    id: 'ai-tutor-hlu',
    youtubeId: 'sxcLpLErJTU',
    title: 'KS. Ngô Quốc Khanh — Công nghệ AI Tutor hỗ trợ can thiệp giáo dục đại học',
    category: 'Sản phẩm & Công nghệ',
    duration: '11:57',
    dateLabel: '17/12/2026',
    description:
      'Ứng dụng Agentic AI cá nhân hóa quá trình học tập và hỗ trợ giảng viên can thiệp kịp thời trong giáo dục đại học.',
  },
  {
    id: 'icngc-2026-keynote',
    youtubeId: 'c5pOzKRyuR8',
    title: 'ICNGC 2026 — PGS.TS Lê Hoàng Sơn: Trí tuệ đa phương thức và Bản sao số tác nhân',
    category: 'Hội nghị & Quốc tế',
    duration: '31:00',
    dateLabel: '26/11/2026',
    description:
      'Báo cáo chuyên đề về hướng kết hợp Multimodal Intelligence và Agentic Digital Twins cho các bài toán phức tạp.',
  },
  {
    id: 'vnu-kist',
    youtubeId: 'fcEgiRPuWlA',
    title: 'Định hướng hợp tác nghiên cứu Trí tuệ Nhân tạo giữa VNU và KIST (Hàn Quốc)',
    category: 'Hội nghị & Quốc tế',
    duration: '18:00',
    dateLabel: '09/2026',
    description:
      'Trao đổi định hướng nghiên cứu chung giữa Đại học Quốc gia Hà Nội, AIRC và Viện Khoa học & Công nghệ Hàn Quốc (KIST).',
  },
  {
    id: 'ai-report-2025',
    youtubeId: 'RMTVORKksGo',
    title: 'TS. Dương Quang Khánh — Giới thiệu Báo cáo thường niên về Trí tuệ nhân tạo Việt Nam 2025',
    category: 'Hội nghị & Quốc tế',
    duration: '13:51',
    dateLabel: '17/12/2026',
    description:
      'Toàn cảnh bức tranh phát triển AI tại Việt Nam và các khuyến nghị chiến lược do VNU-ITI và AIRC chủ trì biên soạn.',
  },
];
