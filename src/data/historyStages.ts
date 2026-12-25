export interface StagePhoto {
  src: string;
  caption: string;
}

export interface HistoryStage {
  id: string;
  roman: string;
  period: string;
  title: string;
  subtitle: string;
  themeTag: string;
  locationNote: string;
  sourceLabel: string;
  sourceUrl: string;
  summary: string;
  paragraphs: string[];
  techFocus: string[];
  keyMilestones: string[];
  notablePeople: string[];
  highlightNote?: string;
  photoCount: number;
  featuredIndices: number[];
  photos: StagePhoto[];
}

function buildNumberedPhotos(
  folder: string,
  count: number,
  stageLabel: string,
  customCaptions?: Record<number, string>
): StagePhoto[] {
  return Array.from({ length: count }, (_, idx) => {
    const num = idx + 1;
    const padded = String(num).padStart(2, '0');
    return {
      src: `./images/${folder}/${padded}.jpg`,
      caption: customCaptions?.[num] ?? `${stageLabel} — Tư liệu #${padded}`,
    };
  });
}

const STAGE4_CAPTIONS: Record<number, string> = {
  1: '11/02/2025 — Lễ bảo vệ Luận án Tiến sĩ của Tân TS. Cù Nguyên Giáp (mở đầu chuỗi tân Tiến sĩ 2025)',
  2: '07/06/2025 — Workshop nghiên cứu & trao đổi công nghệ AI tại Trung tâm AIRC',
  3: '29/09/2025 — Hội thảo chuyên đề Joint Lab AITA Quý 3/2025 (Hợp tác AIRC – ICTU Thái Nguyên)',
  4: '28/10/2025 — Đón tiếp và làm việc cùng GS. Guy Nagels (Bỉ) về AI thần kinh học & đồng hướng dẫn NCS',
  5: '30/11/2025 — Hội nghị Quốc tế ICTA 2025 tại ĐHQGHN (~400 bài nộp, 172 bài LNNS Springer)',
  6: '18/12/2025 — Đoàn AIRC tham gia Hội nghị Quốc tế EAI GOODTECHS 2025',
  7: '31/12/2025 — Hội thảo Công bố Báo cáo thường niên Trí tuệ nhân tạo Việt Nam 2025 tại ĐHQGHN',
  8: '15/01/2026 — Ra mắt Mạng lưới AI Y tế có trách nhiệm Việt Nam (V-RHAIN) do Bộ Y tế tổ chức',
  9: '30/01/2026 — PGS.TS. Lê Hoàng Sơn phát biểu tại Hội nghị Tổng kết AIRC 2025: Khẳng định vị thế – Vươn tầm quốc tế',
  10: '19/04/2026 — Hội thảo Chuyển đổi số Y tế Việt Nam 2026 & Demo Bản sao số Y tế (Prescriptive Digital Twin)',
  11: '23/10/2026 — Kết nối hợp tác AI Việt Nam – Thụy Điển cùng Chương trình WASP tại NIC',
  12: '16/12/2026 — AIRC phối hợp Bộ Y tế & ADB tập huấn ứng dụng AI tại Y tế cơ sở tỉnh Lâm Đồng',
  13: '12/09/2026 — KS. Nguyễn Tiến Nhật Quang trao đổi công nghệ AIoT tại CITI – NTUST (Đài Loan)',
  14: '07/09/2026 — SV Trần Minh Nghĩa (ĐH Tamkang, Đài Loan) hoàn thành thực tập AI Nha khoa tại AIRC',
  15: '11/06/2026 — Chúc mừng cựu thành viên Tuấn Khôi theo học tại York University (Canada) lan tỏa tinh thần AIRC',
  16: '11/06/2026 — Cựu thành viên Lê Trọng Minh thực tập tại Coordinated Science Lab, University of Illinois (Hoa Kỳ)',
};

export const HISTORY_STAGES: HistoryStage[] = [
  {
    id: 'stage-1',
    roman: 'I',
    period: '2007 – 2014',
    title: 'SGIS HPC — Khởi Nguồn Tiên Phong',
    subtitle: 'Tính toán hiệu năng cao (HPC) & Công nghệ thông tin địa lý (GIS)',
    themeTag: 'Nền Móng Học Thuật',
    locationNote: 'Trường ĐH Khoa học Tự nhiên (ĐHKHTN) — ĐHQGHN',
    sourceLabel: 'Bài gốc Lược sử Giai đoạn I (FB VNU AIRC)',
    sourceUrl: 'https://web.facebook.com/share/p/19aL3vye2p/',
    summary:
      'Khởi nguồn từ nhóm nghiên cứu HPC & GIS tại Trường ĐHKHTN, đặt những viên gạch đầu tiên cho truyền thống dẫn dắt, đào tạo chất lượng cao và hợp tác quốc tế của AIRC.',
    paragraphs: [
      'Trung tâm AIRC bắt nguồn từ nhóm nghiên cứu về công nghệ tính toán hiệu năng cao (High Performance Computing – HPC) và công nghệ thông tin địa lý (GIS) tại Trường Đại học Khoa học Tự nhiên.',
      'Trong giai đoạn này, nhóm đã triển khai nhiều sản phẩm và dự án thiết thực liên quan đến mô hình dự báo thời tiết, cảnh báo sạt lở, quản lý lâm nghiệp, hệ thống GIS 2D/3D quy hoạch mạng lưới viễn thông tại Bolzano (Italy) cùng nhiều bài toán phân tích không gian (spatial analysis) tích hợp tính toán hiệu năng cao.',
      'Nhiều chuyên gia và doanh nghiệp quốc tế đã đồng hành ngay từ những ngày đầu như Parsec Italy, các đối tác từ Vương quốc Anh (UK)... Nhiều thành viên trưởng thành từ giai đoạn này nay đã tốt nghiệp Tiến sĩ hoặc giữ vai trò lãnh đạo quan trọng tại các trường đại học và doanh nghiệp công nghệ.',
    ],
    techFocus: [
      'High Performance Computing (HPC)',
      'GIS 2D/3D & Spatial Analysis',
      'Fuzzy Logic & Soft Computing',
      'Evolutionary / Memetic Computing',
      'Dự báo thời tiết & Cảnh báo sạt lở',
    ],
    keyMilestones: [
      'Hình thành nhóm nghiên cứu SGIS HPC tại Trường ĐHKHTN – ĐHQGHN (2007)',
      'Triển khai hệ thống GIS 2D/3D quy hoạch mạng lưới viễn thông tại Bolzano, Italy',
      'Hợp tác chặt chẽ với chuyên gia và doanh nghiệp quốc tế (Parsec Italy, UK...)',
      'Xây dựng mô hình dự báo thời tiết, cảnh báo sạt lở và quản lý lâm nghiệp',
    ],
    notablePeople: [
      'TS. Phạm Huy Thông (ĐH Công nghiệp)',
      'TS. Nguyễn Thọ Thông (ĐH Thủy lợi)',
      'KS. Trương Chí Cường (CEO MICVIET)',
      'ThS. Trần Thị Kim Dung (SGIS, GeoImage Canada)',
      'ThS. Nguyễn Duy Linh',
      'Nguyễn Đình Nhật',
      'TS. Nguyễn Quốc Huy (Khoa Địa lý, ĐHKHTN)',
    ],
    photoCount: 13,
    featuredIndices: [0, 1, 7, 8, 9, 11],
    photos: buildNumberedPhotos('stage1', 13, 'Giai đoạn I (2007–2014) — SGIS HPC'),
  },
  {
    id: 'stage-2',
    roman: 'II',
    period: '2015 – 2019',
    title: 'Công Nghệ Tri Thức AI+',
    subtitle: 'Tính toán mềm, Y tế thông minh & Chính phủ điện tử 2.0',
    themeTag: 'Khẳng Định Danh Tiếng',
    locationNote: 'Viện CNTT – ĐHQGHN & Mạng lưới ERASMUS Âu – Á',
    sourceLabel: 'Bài gốc Lược sử Giai đoạn II (FB VNU AIRC)',
    sourceUrl: 'https://web.facebook.com/share/p/1GceBhRvWV/',
    summary:
      'Bước chuyển mình mạnh mẽ với đội ngũ nghiên cứu sinh xuất sắc, mở rộng sang Y tế thông minh, Chính phủ điện tử 2.0, trao đổi học thuật ERASMUS và tiếp nhận Postdoc quốc tế.',
    paragraphs: [
      'Giai đoạn 2015–2019 đánh dấu bước chuyển mình quan trọng với sự xuất hiện của các nghiên cứu sinh và học viên cao học xuất sắc, tập trung phát triển Tính toán mềm (Soft Computing), Deep Learning, Knowledge Graph trong Y tế thông minh (Smart Medicine), Chính phủ điện tử (E-Government) và Khai thác dữ liệu lớn (Big Data Mining).',
      'Nhóm đã phối hợp triển khai nhiệm vụ Y tế Tây Bắc ứng dụng IoT, hệ thống AI hỗ trợ chẩn đoán các bệnh răng miệng thường gặp, Bộ chỉ số đô thị Việt Nam cùng World Bank và Bộ Xây dựng, hệ thống AI GIS hỗ trợ tuyển sinh, sản phẩm Carewatch hợp tác với EU giám sát người cao tuổi tại trại dưỡng lão, cùng đề án Chính phủ điện tử 2.0 với VPCP, Bộ TTTT và World Bank.',
      'Nhiều nghiên cứu sinh được trao đổi tại Châu Âu và Châu Á theo chương trình ERASMUS, đồng thời nhóm tiếp nhận các ứng viên sau tiến sĩ quốc tế (SRM University, Ấn Độ) và tổ chức thành công Hội thảo Y tế thông minh 2019 tại Viện CNTT, KSE 2019 tại Đà Nẵng, cũng như báo cáo tại IEEE FUZZ 2017, NICS 2016, AI4LIFE 2018, ICMTE 2019, Taipei 2019...',
    ],
    techFocus: [
      'Soft Computing & Deep Learning',
      'Knowledge Graph & KBS',
      'Smart Medicine & IoT Y tế',
      'E-Government 2.0 & Big Data Mining',
      'Phân tích cảm xúc & Thị giác máy tính',
    ],
    keyMilestones: [
      'Triển khai Y tế Tây Bắc (IoT), AI chẩn đoán bệnh răng miệng & sản phẩm Carewatch (EU)',
      'Xây dựng Bộ chỉ số đô thị Việt Nam & tham gia Chính phủ điện tử 2.0 (VPCP, Bộ TTTT, World Bank)',
      'Mạng lưới trao đổi ERASMUS Châu Âu – Châu Á & tiếp nhận Postdoc quốc tế đầu tiên',
      'Tổ chức Hội thảo Y tế thông minh 2019 (Viện CNTT) & KSE 2019 (ĐH Sư phạm Đà Nẵng)',
    ],
    notablePeople: [
      'TS. Đặng Thanh Hải (ĐH Đà Lạt)',
      'TS. Trần Mạnh Tuấn (ĐH Thủy lợi)',
      'TS. Phạm Minh Chuẩn (ĐH SPKT Hưng Yên)',
      'TS. Louati Amal (Sfax University, Tunisia)',
      'TS. Lương Hồng Lan (ĐH Công nghiệp)',
      'TS. Roãn Thị Ngân (ĐH Xây dựng)',
      'TS. Cù Nguyên Giáp (ĐH Thương mại)',
      'TS. Raghvendra Kumar & TS. Rohit Sharma (SRM University, Ấn Độ)',
    ],
    photoCount: 49,
    featuredIndices: [0, 2, 6, 7, 13, 14],
    photos: buildNumberedPhotos('stage2', 49, 'Giai đoạn II (2015–2019) — Công nghệ tri thức AI+'),
  },
  {
    id: 'stage-3',
    roman: 'III',
    period: '2020 – 2024',
    title: 'AI Tạo Sinh & Chính Thức Thành Lập AIRC',
    subtitle: 'Từ project-based sang product-based — Triết lý “Tinh không cần Đông”',
    themeTag: 'Cột Mốc Lịch Sử',
    locationNote: 'Phòng 507 Nhà E3 Xuân Thủy & VNU–RMIT Innovation Hub Hòa Lạc',
    sourceLabel: 'Bài gốc Lược sử Giai đoạn III (FB VNU AIRC)',
    sourceUrl: 'https://web.facebook.com/share/p/1HNsp2QWsL/',
    summary:
      'Tích hợp Nhóm NCM AI 4.0 cùng Phòng Công nghệ Đa phương tiện & Thực tại ảo thành lập Trung tâm AIRC (11/2023; lễ ra mắt 16/01/2024), đào tạo 12 Tiến sĩ “Rồng Vàng” và quy tụ hơn 80 thành viên dựng nền móng sản phẩm AI.',
    paragraphs: [
      'Giai đoạn 2020–2023, Nhóm nghiên cứu mạnh AI 4.0 tập trung vào AI Y tế (HIS/LIS/PACS/IoT) và Multimodal Multimedia AI với 02 đề tài trọng điểm cấp ĐHQGHN và 01 đề tài NAFOSTED. Tháng 11/2023 đánh dấu bước ngoặt lịch sử khi Nhóm NCM AI 4.0 tích hợp cùng Phòng Công nghệ Đa phương tiện & Thực tại ảo thành lập Trung tâm AIRC; ngày 16/01/2024 tổ chức lễ công bố Quyết định thành lập và bổ nhiệm PGS.TS. Lê Hoàng Sơn giữ chức Giám đốc Trung tâm.',
      'Vận hành tự chủ với 03 trụ cột “Công nghệ Tiên tiến + Chuyên gia Quốc tế + Làm AI Ứng dụng”, đội ngũ kỹ sư trụ cột từ những ngày đầu cùng hơn 80 thành viên/cựu sinh viên suốt 2023–2024 đã hăng say phát triển các công nghệ Multimodal, LLMs/SLMs, Digital Twins, Smart Travel, Recommender Systems, Smart Surveillance, Smart BI, DataOps và AI Vision tại cả E3 Xuân Thủy lẫn VNU–RMIT Innovation Hub Hòa Lạc.',
      'Vượt qua thử thách đại dịch COVID-19, giai đoạn 2020–2023 ghi dấu 12 Tiến sĩ tốt nghiệp (“Nhóm TS Rồng Vàng”), đồng hành cùng Hội đồng chuyên gia gạo cội và khẳng định tiếng nói của AIRC tại VinFuture Webinar Talk Series 2024, Samsung MSF 2024, World Bank AI 2024 và cộng đồng AI4VN.',
    ],
    techFocus: [
      'Generative AI & LLMs / SLMs',
      'Multimodal AI (Visual Captioning, VQA)',
      'Digital Twins & DataOps / MLOps',
      'Smart Surveillance, Travel & Smart BI',
      'AI for HIS / LIS / PACS / IoT',
    ],
    keyMilestones: [
      'Tháng 11/2023 thành lập Trung tâm AIRC; 16/01/2024 tổ chức Lễ công bố Quyết định tại Viện CNTT',
      'Đào tạo 12 Tiến sĩ tốt nghiệp (“Nhóm TS Rồng Vàng”) vượt qua giai đoạn COVID-19',
      'Quy tụ hơn 80 thành viên/cựu sinh viên tại E3 Xuân Thủy & VNU–RMIT Innovation Hub Hòa Lạc',
      'Góp tiếng nói tại VinFuture Webinar 2024, Samsung MSF 2024, World Bank AI 2024 & hợp tác ĐH Yuntech',
    ],
    notablePeople: [
      'PGS.TS. Lê Hoàng Sơn (Giám đốc Trung tâm AIRC)',
      'Kỹ sư trụ cột: KS. Ngô Tâm, KS. Đức Anh, Chu Phạm Đình Tú, Hoàng Đức Trung, Phùng Hồng Quân, Nguyễn Hải Nam, Hồ Hiển Vinh...',
      'Nhóm TS Rồng Vàng: TS. Lê Minh Tuấn, TS. Phạm Hải Sơn, TS. Phùng Thế Huân, TS. Cù Kim Long, TS. Lê Trường Giang, TS. Trần Thanh Đại, TS. Mai Giang Thanh, TS. Triệu Thu Hương',
      'Chuyên gia đồng hành: GS. Vũ Đức Thi, PGS. Nguyễn Long Giang, PGS. Phạm Văn Hải, PGS. Hoàng Việt Long, TS. Adela Fargan...',
    ],
    photoCount: 58,
    featuredIndices: [0, 1, 3, 4, 8, 9],
    photos: buildNumberedPhotos('stage3', 58, 'Giai đoạn III (2020–2024) — Thành lập Trung tâm AIRC'),
  },
  {
    id: 'stage-4',
    roman: 'IV',
    period: '2025 – 2026 → 2027',
    title: 'Bứt Phá Quốc Tế & Dẫn Dắt Hệ Sinh Thái AI Quốc Gia',
    subtitle: 'Nghị quyết 57-NQ/TW · Made in Vietnam · V-RHAIN · Digital Twin & Agentic AI',
    themeTag: 'Đang Viết Tiếp',
    locationNote: 'Việt Nam — Hoa Kỳ — Canada — Thụy Điển — Hàn Quốc — Nhật Bản — Đài Loan — Bỉ — Pháp',
    sourceLabel: 'Tổng hợp từ Fanpage VNU AIRC & Kênh V-Seminar (2025–2026)',
    sourceUrl: 'https://web.facebook.com/p/VNU-AIRC-61563435713112/',
    summary:
      'Hai năm bứt phá ngoạn mục: AIRC-VL đạt danh hiệu “Made in Vietnam”, chủ trì Báo cáo thường niên AI Việt Nam 2025, đăng cai ICTA 2025, tiên phong Mạng lưới V-RHAIN và kết nối sâu rộng với WASP Thụy Điển, KIST Hàn Quốc.',
    paragraphs: [
      'Năm 2025 mang thông điệp “Đảm nhận trọng trách lớn – Bứt phá – Phát triển”: AIRC lên sóng VTV1 (phóng sự Nghị quyết 57 và phim tài liệu “Phép tính AI”), công bố 35 bài báo WoS/Scopus (nổi bật SCIE Q1 trên PLOS ONE), đào tạo thêm 04 tân Tiến sĩ và đưa Hệ thống hỏi đáp trực quan tiếng Việt AIRC-VL (SigLIP2 + Qwen2.5, 3 triệu hội thoại) lọt danh mục 32 sản phẩm KHCN “Made in Vietnam” của Bộ KH&CN.',
      'Trung tâm đăng cai thành công Hội nghị Quốc tế ICTA 2025 (~400 bài nộp, 172 bài LNNS Springer), khởi động Joint Lab AITA (AIRC–ICTU), gia nhập Mạng lưới AI Y tế Toàn cầu (GRN & CoP) cùng Bộ Y tế, HealthAI, WHO, UNICEF, World Bank và chủ trì công bố Báo cáo thường niên Trí tuệ nhân tạo Việt Nam 2025 (30–31/12/2025).',
      'Bước sang “Năm 2026 – Năm của BỨT PHÁ” (AIRC: Tiên tiến + Quốc tế + Ứng dụng), Trung tâm trở thành thành viên tiên phong Mạng lưới AI Y tế có trách nhiệm Việt Nam (V-RHAIN), đề xuất Khung dữ liệu AI Y tế Quốc gia (NHDF 2026–2030), trình diễn Bản sao số Y tế (Prescriptive Digital Twin), Agentic AI & AI Tutor cùng Camera AI đa luồng. Song song đó, nhiều cựu thành viên vươn xa trên hành trình học tập và nghiên cứu quốc tế (Lê Trọng Minh thực tập tại Coordinated Science Lab – University of Illinois, Hoa Kỳ; Tuấn Khôi theo học tại York University, Canada; Phạm Quốc Bảo tốt nghiệp thủ khoa tại Fordham University; Oni nhận học bổng Thạc sĩ tại JAIST, Nhật Bản), bên cạnh các hợp tác sâu rộng với WASP Thụy Điển tại NIC, KIST Hàn Quốc, EdUHK Hồng Kông, NTUST & Tamkang Đài Loan, Pháp, Ấn Độ và chương trình tập huấn AI Y tế cơ sở tại tỉnh Lâm Đồng (12/2026).',
    ],
    techFocus: [
      'AIRC-VL (“Made in Vietnam”)',
      'Prescriptive Digital Twin Y tế',
      'Agentic AI & AI Tutor Cá Nhân Hóa',
      'Khung Dữ Liệu AI Y Tế Quốc Gia (NHDF)',
      'Multi-Camera AI & VNU-R / Raman AI',
    ],
    keyMilestones: [
      '05/2025: AIRC-VL lọt danh mục 32 sản phẩm KHCN “Made in Vietnam” của Bộ KH&CN; 35 bài WoS/Scopus',
      '10–12/2025: Gia nhập Mạng lưới AI Y tế Toàn cầu (GRN), đăng cai ICTA 2025 & công bố Báo cáo AI Việt Nam 2025',
      '01–06/2026: Tiên phong V-RHAIN, đề xuất Khung dữ liệu NHDF 2026–2030, trình diễn Digital Twin Y tế & chúc mừng cựu thành viên vươn tầm quốc tế (Lê Trọng Minh – University of Illinois, Hoa Kỳ; Tuấn Khôi – York University, Canada)',
      '09–12/2026: Hợp tác WASP Thụy Điển, KIST Hàn Quốc, EdUHK, trao đổi NTUST, ICTA 2026 Hải Phòng, AI Y tế cơ sở Lâm Đồng & Hội thảo AI trong Giáo dục Đại học (17/12/2026)',
    ],
    notablePeople: [
      'Tân Tiến sĩ 2025–2026: TS. Cù Nguyên Giáp, TS. Nguyễn Hoàng Việt, TS. Mai Hà Thi, TS.BS. Đỗ Hoàng Việt, TS. Michael Omar (Nigeria)...',
      'Chuyên gia quốc tế đồng hành: GS. Guy Nagels (Bỉ), GS. Vassilis C. Gerogiannis (Hy Lạp), TS. Mumtaz (UniSQ Úc), GS. Shou-Yan Chou (NTUST)...',
      'Thế hệ kế cận & Cựu thành viên vươn tầm quốc tế: KS. Hoàng Đức Trung, KS. Ngô Quốc Khanh, ThS. Phạm Văn Hạnh, KS. Nguyễn Tiến Nhật Quang, Lê Trọng Minh (Coordinated Science Lab – University of Illinois, Hoa Kỳ), Tuấn Khôi (York University, Canada), Micipssa Djaroun (Pháp), Oni (JAIST, Nhật Bản), Phạm Quốc Bảo (Fordham/Columbia, Hoa Kỳ)...',
    ],
    photoCount: 16,
    featuredIndices: [4, 6, 8, 10, 14, 15],
    photos: buildNumberedPhotos('stage4', 16, 'Giai đoạn IV (2025–2026) — VNU AIRC', STAGE4_CAPTIONS),
  },
];

export interface HexMosaicItem {
  src: string;
  stageLabel: string;
  caption: string;
}

// Curated 12 iconic archival photos across all 4 eras for the Room 507 E3 Hexagonal Memory Wall
export const HEX_MOSAIC_PHOTOS: HexMosaicItem[] = [
  { src: './images/stage1/01.jpg', stageLabel: '2007–2014', caption: 'SGIS HPC — Những ngày đầu nghiên cứu tại ĐHKHTN' },
  { src: './images/stage1/08.jpg', stageLabel: '2007–2014', caption: 'Hợp tác chuyên gia quốc tế & dự án GIS/HPC' },
  { src: './images/stage2/01.jpg', stageLabel: '2015–2019', caption: 'Giai đoạn AI+ — Nghiên cứu sinh & hội thảo khoa học' },
  { src: './images/stage2/07.jpg', stageLabel: '2015–2019', caption: 'Kết nối cộng đồng nghiên cứu AI trong & ngoài nước' },
  { src: './images/stage3/01.jpg', stageLabel: '2020–2024', caption: 'Bước ngoặt thành lập Trung tâm VNU-AIRC' },
  { src: './images/stage3/04.jpg', stageLabel: '2020–2024', caption: 'Đội ngũ chuyên gia, NCS & kỹ sư thế hệ đầu' },
  { src: './images/stage3/10.jpg', stageLabel: '2020–2024', caption: 'Không gian sáng tạo AI ứng dụng của đại gia đình AIRC' },
  { src: './images/stage4/05.jpg', stageLabel: '11/2025', caption: 'Hội nghị Quốc tế ICTA 2025 tại ĐHQGHN' },
  { src: './images/stage4/07.jpg', stageLabel: '12/2025', caption: 'Công bố Báo cáo thường niên AI Việt Nam 2025' },
  { src: './images/stage4/09.jpg', stageLabel: '01/2026', caption: 'Tổng kết AIRC 2025: Khẳng định vị thế – Vươn tầm quốc tế' },
  { src: './images/stage4/11.jpg', stageLabel: '10/2026', caption: 'Kết nối hợp tác AI Việt Nam – Thụy Điển (WASP) tại NIC' },
  { src: './images/stage4/12.jpg', stageLabel: '12/2026', caption: 'Tập huấn ứng dụng AI tại Y tế cơ sở tỉnh Lâm Đồng (Bộ Y tế & ADB)' },
];
