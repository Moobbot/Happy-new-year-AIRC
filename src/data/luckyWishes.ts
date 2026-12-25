export interface LuckyEnvelope {
  id: string;
  sealLabel: string;
  title: string;
  badge: string;
  wish: string;
  aiProverb: string;
  forWhom: string;
}

export const LUCKY_ENVELOPES: LuckyEnvelope[] = [
  {
    id: 'loc-cong-bo',
    sealLabel: 'KHAI BÚT',
    title: 'Lộc Công Bố Q1 · ISI/Scopus',
    badge: 'Research Excellence',
    wish: 'Chúc các Nhóm Nghiên Cứu Mạnh & Nghiên Cứu Sinh năm 2027 gửi bài nào nhận Accept bài đó, Major Revision hóa Minor, công bố Q1/Top-Conference rực rỡ vượt mốc 2025–2026!',
    aiProverb: '“Loss giảm chạm đáy, Accuracy chạm đỉnh, Citation tăng theo cấp số nhân!”',
    forWhom: 'Dành tặng Thầy Cô, Nhóm NCM & Cộng đồng NCS AIRC',
  },
  {
    id: 'loc-product',
    sealLabel: 'BỨT PHÁ',
    title: 'Lộc Product “Made in Vietnam”',
    badge: 'Engineering Impact',
    wish: 'Chúc đội ngũ kỹ sư AIRC năm Đinh Mùi code mượt không bug, deploy một phát ăn ngay, các sản phẩm AIRC-VL, Digital Twin, Camera AI, AI Tutor lan tỏa sâu rộng vào đời sống!',
    aiProverb: '“Zero OOM, Uptime 99.99%, từ Lab ra Thực tiễn vững như bàn thạch!”',
    forWhom: 'Dành tặng Đội ngũ Kỹ sư Công nghệ & Thực tập sinh AIRC',
  },
  {
    id: 'loc-quoc-te',
    sealLabel: 'VƯƠN XA',
    title: 'Lộc Hội Tụ Quốc Tế',
    badge: 'Global Bridge',
    wish: 'Chúc mạng lưới hợp tác của AIRC với WASP Thụy Điển, KIST Hàn Quốc, NTUST, JAIST, HealthAI/WHO và các đại học hàng đầu thế giới năm 2027 nở hoa thêm nhiều dự án tầm cỡ!',
    aiProverb: '“Trí tuệ Việt vươn biển lớn — Kết nối hôm nay, kiến tạo tương lai AI bền vững!”',
    forWhom: 'Dành tặng Mạng lưới Đối tác & Bạn bè Quốc tế của AIRC',
  },
  {
    id: 'loc-y-te',
    sealLabel: 'NHÂN VĂN',
    title: 'Lộc AI Vì Cộng Đồng',
    badge: 'AI For Good',
    wish: 'Chúc Khung dữ liệu AI Y tế Quốc gia (NHDF), Mạng lưới V-RHAIN và các chương trình AI Y tế cơ sở, Giáo dục thông minh mang lại giá trị thiết thực, nhân văn đến hàng triệu người dân!',
    aiProverb: '“AI hỗ trợ — Con người quyết định — Công nghệ phụng sự cuộc sống!”',
    forWhom: 'Dành tặng các Dự án AI Y tế & Giáo dục Thông minh',
  },
  {
    id: 'loc-nguoi-thay',
    sealLabel: 'TRI ÂN',
    title: 'Lộc Sức Khỏe & Tâm Huyết',
    badge: 'Leadership & Mentorship',
    wish: 'Kính chúc PGS.TS. Lê Hoàng Sơn cùng các Thầy Cô hội đồng chuyên gia một năm mới Đinh Mùi dồi dào sức khỏe, vững tay chèo dẫn dắt con thuyền AIRC chinh phục cột mốc 20 năm rực rỡ!',
    aiProverb: '“Một người thầy truyền lửa — Một thế hệ tinh hoa tỏa sáng!”',
    forWhom: 'Kính gửi PGS.TS. Lê Hoàng Sơn & Các Thầy Cô dẫn dắt AIRC',
  },
  {
    id: 'loc-doan-ket',
    sealLabel: 'SUM VẦY',
    title: 'Lộc Đại Gia Đình Phòng 507 E3',
    badge: 'AIRC Spirit',
    wish: 'Chúc đại gia đình AIRC luôn giữ trọn ngọn lửa “Tinh không cần Đông”, mỗi ngày đến phòng 507 E3 và Hòa Lạc đều đầy ắp tiếng cười, cảm hứng sáng tạo và tình đồng đội bền chặt!',
    aiProverb: '“KEY TO SUCCESS — Đi cùng nhau, ta đi xa hơn mọi mô hình dự báo!”',
    forWhom: 'Dành tặng Toàn thể Đại gia đình VNU-AIRC (2007–2027)',
  },
];
