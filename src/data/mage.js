// Dữ liệu kỹ năng chi tiết của hệ phái Pháp Sư (Mage)
// Trích xuất và biên dịch từ Gamerch Wiki Izanagi

export const mageSkills = [
  // --- KỸ NĂNG NỘI TẠI (PASSIVE) ---
  { 
    name: "Four-man Cell (Đội Hình 4 Người)", 
    level: "Lvl. 1", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tự động kích hoạt khi có đủ 4 hệ phái (Warrior/Assassin/Mage/Cleric) trong party. Tăng toàn bộ chỉ số cơ bản, ATK/MATK và EXP nhận được.", 
    icon: "Users" 
  },
  { 
    name: "Tri Thức Diệt Thực Vật", 
    level: "Lvl. 6", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng trực tiếp % sát thương gây ra lên quái vật hệ Thực Vật (Plant).", 
    icon: "Target" 
  },
  { 
    name: "Tâm Đắc Đảm Lực", 
    level: "Lvl. 6", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng vĩnh viễn lượng Energy (EP) tối đa của bản thân.", 
    icon: "History" 
  },
  { 
    name: "Trí Tuệ Cực Ý", 
    level: "Lvl. 28", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng vĩnh viễn lượng chỉ số Trí tuệ (INT), giúp gia tăng sức mạnh phép thuật.", 
    icon: "Zap" 
  },

  // --- KỸ NĂNG KÍCH HOẠT (ACTIVE) ---
  { 
    name: "Băng Độn: Frost Arrow", 
    level: "Lvl. 1", 
    ap: 50, 
    cd: "20s", 
    type: "Phép thuật (Băng)", 
    desc: "Phóng giáo băng về phía trước gây sát thương (5 Hit). Sát thương tăng mạnh nếu mục tiêu đang trong trạng thái [Phá Giáp].", 
    icon: "Droplet" 
  },
  { 
    name: "Băng Độn: Frost Pike", 
    level: "Lvl. 1", 
    ap: 46, 
    cd: "12s", 
    type: "Phép thuật (AoE)", 
    desc: "Tạo cột băng trước mặt gây sát thương và kèm theo hiệu ứng [Phá Giáp].", 
    icon: "Droplet" 
  },
  { 
    name: "Lôi Độn: Lightning", 
    level: "Lvl. 1", 
    ap: 115, 
    cd: "38s", 
    type: "Phép thuật (Sét)", 
    desc: "Giáng tia sét về phía trước gây sát thương và trạng thái [Choáng/Stun]. Tăng sát thương nếu địch bị [Phá Giáp].", 
    icon: "Zap" 
  },
  { 
    name: "Băng Độn: Frost Star", 
    level: "Lvl. 2", 
    ap: 110, 
    cd: "36s", 
    type: "Phép thuật (Băng)", 
    desc: "Phóng phi tiêu băng (5 Hit) về phía trước. Tăng sát thương nếu mục tiêu đang trong trạng thái [Phá Giáp].", 
    icon: "Droplet" 
  },
  { 
    name: "Thổ Độn: Rock Pike", 
    level: "Lvl. 2", 
    ap: 102, 
    cd: "16s", 
    type: "Phép thuật (Thổ)", 
    desc: "Tạo một cột đá trước mặt, gây sát thương và trạng thái [Giảm Phòng Thủ - Trung bình].", 
    icon: "ShieldCheck" 
  },
  { 
    name: "Icy Shot (Đạn Băng)", 
    level: "Lvl. 2", 
    ap: 64, 
    cd: "24s", 
    type: "Súng (Gun)", 
    desc: "Bắn đạn băng đơn mục tiêu. Có tỷ lệ (20% - 50% tùy cấp) gây trạng thái [Đóng băng].", 
    icon: "Target" 
  },
  { 
    name: "Phong Độn: Kawarimi", 
    level: "Lvl. 12", 
    ap: 60, 
    cd: "30s", 
    type: "Né Tránh (Khẩn Cấp)", 
    desc: "Đổi chỗ với một khúc gỗ, bản thân ẩn thân trong một khoảnh khắc để né các đòn tấn công nguy hiểm.", 
    icon: "Film" 
  },
  { 
    name: "Thổ Độn: Quake Shock", 
    level: "Lvl. 13", 
    ap: 190, 
    cd: "64s", 
    type: "Phép thuật (AoE Lớn)", 
    desc: "Tạo động đất gây sát thương cho toàn bộ địch xung quanh. Nếu địch bị [Phá Giáp], đòn này sẽ gây thêm Sát thương Nhào lộn (Tumble).", 
    icon: "AlertCircle" 
  },
  { 
    name: "Hỏa Độn: Flare Arrow", 
    level: "Lvl. 14", 
    ap: 150, 
    cd: "31s", 
    type: "Phép thuật (Lửa)", 
    desc: "Phóng một mũi tên lửa theo đường thẳng. Sát thương tăng nếu mục tiêu đang trong trạng thái [Phá Giáp].", 
    icon: "Zap" 
  },
  { 
    name: "Magnum Shot", 
    level: "Lvl. 17", 
    ap: 128, 
    cd: "46s", 
    type: "Súng (Gun)", 
    desc: "Bắn liên tiếp 6 phát đạn vào kẻ thù. Sát thương tăng cực kỳ khủng khiếp nếu địch đang bị [Đóng băng].", 
    icon: "Target" 
  },
  { 
    name: "Lôi Độn: Super Lightning", 
    level: "Lvl. 19", 
    ap: 380, 
    cd: "72s", 
    type: "Phép thuật (Sét / AoE)", 
    desc: "Gọi sấm sét khổng lồ đánh xuống diện rộng, gây sát thương cực lớn và [Choáng/Stun]. Tăng sát thương nếu địch bị [Phá Giáp].", 
    icon: "AlertCircle" 
  },
  { 
    name: "Hỏa Độn: Flare Storm", 
    level: "Lvl. 21", 
    ap: 380, 
    cd: "75s", 
    type: "Phép thuật (Lửa / AoE)", 
    desc: "Gọi mưa lửa xunh quanh (3 Hit), gây sát thương tuyệt đối và trạng thái [Viêm/Bốc Cháy]. Tăng ST nếu địch bị [Phá Giáp].", 
    icon: "Zap" 
  },
  { 
    name: "Rapid Combination", 
    level: "Lvl. N/A", 
    ap: 150, 
    cd: "30s", 
    type: "Súng (Hỗn hợp)", 
    desc: "Bắn 4 phát liên tiếp. Đặc biệt: sát thương của kỹ năng này được tính toán dựa trên CẢ CHỈ SỐ ATK VÀ MATK.", 
    icon: "Sword" 
  },
  { 
    name: "Đồng Thuật: Quỷ Nhãn (Demon Eye)", 
    level: "Lvl. 24", 
    ap: 200, 
    cd: "160s", 
    type: "Buff Đặc Biệt", 
    desc: "Vào trạng thái Quỷ Nhãn (Trừ 10 EP mỗi 3s). Giảm 50% thời gian niệm chú mọi nhẫn thuật và nhân 1.3 lần chỉ số MATK.", 
    icon: "Skull" 
  },
  { 
    name: "Băng Độn: Frost Nova", 
    level: "Lvl. 32", 
    ap: 180, 
    cd: "76s", 
    type: "Phép thuật (Bẫy Băng)", 
    desc: "Đặt bẫy. Sau một khoảng thời gian, tảng băng khổng lồ trồi lên gây sát thương và có tỷ lệ cao gây [Đóng băng].", 
    icon: "Droplet" 
  },
  { 
    name: "Hỏa Độn: Flame Tower", 
    level: "Lvl. 35", 
    ap: 250, 
    cd: "94s", 
    type: "Phép thuật (Bẫy Lửa)", 
    desc: "Đặt bẫy gọi lên cột lửa (5 Hit). Cột lửa sẽ tồn tại và thiêu rụi kẻ địch bước vào, gây sát thương cực lớn và trạng thái [Viêm].", 
    icon: "Zap" 
  },
  { 
    name: "Băng Độn: Hail Storm", 
    level: "Lvl. 38", 
    ap: 260, 
    cd: "135s", 
    type: "Phép thuật (AoE Vùng)", 
    desc: "Mưa băng rơi xuống xung quanh, gây sát thương cho cả địch (và bản thân). Kẻ địch có tỷ lệ bị [Đóng băng].", 
    icon: "Droplet" 
  },
  { 
    name: "Hỏa Độn: Nitroglycerin", 
    level: "Lvl. 41", 
    ap: 158, 
    cd: "16s", 
    type: "Phép thuật (Bùng nổ)", 
    desc: "Tạo bom nhỏ. Cung cấp 'Nitro Level'. Sức tấn công của bạn sẽ tăng mạnh dựa trên Nitro Level tích lũy được.", 
    icon: "AlertCircle" 
  },
  { 
    name: "Venom Bullet (Đạn Độc)", 
    level: "Lvl. 44", 
    ap: 128, 
    cd: "46s", 
    type: "Súng / Debuff", 
    desc: "Bắn đạn đơn. Nếu đối phương đang bị [Phá Giáp], tỷ lệ dính hiệu ứng Trúng Độc lên đến 100% (ở cấp 10).", 
    icon: "Skull" 
  },
  { 
    name: "Energy Convert (Chuyển Hóa)", 
    level: "Lvl. 47", 
    ap: 0, 
    cd: "N/A", 
    type: "Buff (Mạo hiểm)", 
    desc: "Lập tức tiêu hao 50% HP hiện tại của bản thân để quy đổi thành Energy Point (EP). Dành cho các tình huống thiếu hụt năng lượng.", 
    icon: "History" 
  }
];