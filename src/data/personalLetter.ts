export interface PersonalMilestone {
  year: string;
  title: string;
  description: string;
}

export const PERSONAL_LETTER = {
  eyebrow: 'Món Quà Tinh Thần Gửi Đại Gia Đình VNU-AIRC',
  title: 'Thư Đầu Xuân 2027 Từ Phương Xa',
  subtitle: 'Gửi từ một cựu kỹ sư đã trưởng thành dưới mái nhà phòng 507 nhà E3',
  dateStamp: 'Xuân Đinh Mùi 2027',
  salutation: 'Kính gửi Thầy Sơn, các Thầy Cô cùng toàn thể anh chị em và các bạn thành viên Trung tâm AIRC thân mến,',
  paragraphs: [
    'Thấm thoắt năm 2026 đã khép lại để chúng ta cùng nhau đón chào năm mới 2027 — một dấu mốc thật đặc biệt khi nhìn lại hành trình tròn 20 năm (2007–2027) từ những ngày đầu nhóm SGIS HPC cho tới một VNU-AIRC bản lĩnh, vươn tầm quốc tế như hôm nay.',
    'Với em, quãng thời gian từ năm 2023 đến đầu năm 2026 được làm việc, học hỏi và kề vai sát cánh cùng Thầy và các anh em kỹ sư ngay từ những ngày đầu thành lập Trung tâm là một phần thanh xuân không thể nào quên. Từ những buổi họp sôi nổi tại phòng 507 nhà E3, những đêm cùng nhau hoàn thiện từng tính năng sản phẩm, cho đến niềm vui vỡ òa khi thấy AIRC từng bước khẳng định chỗ đứng với triết lý “Tinh không cần Đông” — tất cả đều đã rèn giũa và cho em rất nhiều hành trang quý giá.',
    'Tháng 3 năm 2026, em tạm gác lại bàn phím và những dòng code quen thuộc để lên đường thực hiện Nghĩa vụ Quân sự. Dù nay đang ở một môi trường mới với nhịp sống kỷ luật của người lính, em vẫn luôn dõi theo từng bước tiến của Trung tâm qua mỗi bài đăng, mỗi video V-Seminar — và thực sự tự hào khi thấy AIRC ngày càng lớn mạnh, từ sản phẩm Made in Vietnam, Mạng lưới AI Y tế V-RHAIN, đến những cái bắt tay hợp tác cùng các đối tác quốc tế khắp thế giới.',
    'Không có món quà nào lớn lao hơn tấm lòng tri ân, em xin gửi tặng Trung tâm trang web nhỏ này như một cuốn biên niên sử số và lời chúc mừng năm mới 2027 chân thành nhất. Kính chúc PGS.TS. Lê Hoàng Sơn cùng các Thầy Cô luôn mạnh khỏe, giữ mãi ngọn lửa nhiệt huyết truyền cảm hứng; chúc anh chị em kỹ sư, nghiên cứu sinh và các bạn thực tập sinh một năm mới An Khang – Bứt Phá – Thành Công rực rỡ trên mọi mặt trận nghiên cứu và ứng dụng.',
    'Hẹn một ngày hoàn thành nghĩa vụ trở về, lại được ngồi cùng mọi người ở phòng 507 nhà E3, nghe kể tiếp những câu chuyện AI mới của AIRC!',
  ],
  closing: 'Trân trọng và luôn hướng về AIRC,',
  signatureName: 'KS. Ngô Tâm — Cựu kỹ sư AIRC (2023–2026)',
  milestones: [
    {
      year: '2023',
      title: 'Gia nhập những ngày đầu thành lập',
      description: 'Đặt chân tới phòng 507 nhà E3, đồng hành cùng những kỹ sư đầu tiên đặt nền móng sản phẩm công nghệ cho Trung tâm AIRC.',
    },
    {
      year: '2024 – 2025',
      title: 'Trưởng thành cùng đại gia đình AIRC',
      description: 'Cùng Thầy và đồng đội đi qua giai đoạn chuyển mình từ project-based sang product-based, góp sức vào các sản phẩm AI ứng dụng.',
    },
    {
      year: '03/2026',
      title: 'Lên đường thực hiện Nghĩa vụ Quân sự',
      description: 'Tạm gác lại bàn phím quen thuộc, khoác màu áo xanh nhận nhiệm vụ mới, nhưng lòng vẫn luôn hướng về và dõi theo từng bước tiến của AIRC.',
    },
    {
      year: 'Xuân 2027',
      title: 'Món quà chúc mừng năm mới 2027',
      description: 'Gửi trọn tấm lòng tri ân qua trang web kỷ niệm hành trình 20 năm (2007–2027) chúc VNU-AIRC một năm mới vạn sự bứt phá.',
    },
  ] as PersonalMilestone[],
} as const;
