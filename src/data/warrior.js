// Dữ liệu kỹ năng chi tiết của hệ phái Chiến Binh (Warrior)
// Trích xuất và biên dịch từ Gamerch Wiki Izanagi

export const warriorSkills = [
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
    name: "Tâm Đắc Hoạt Lực", 
    level: "Lvl. 5", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng vĩnh viễn lượng chỉ số Thể Lực (VIT) của bản thân, giúp trâu bò hơn.", 
    icon: "ShieldCheck" 
  },
  { 
    name: "Dược Tễ Cực Ý", 
    level: "Lvl. 6", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng lượng HP phục hồi khi sử dụng vật phẩm.", 
    icon: "Droplet" 
  },
  { 
    name: "Phòng Thủ Nguy Cấp", 
    level: "Lvl. 7", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tự động tăng mạnh sức phòng thủ vật lý (DEF) khi lượng HP của bản thân tụt xuống dưới 30%.", 
    icon: "ShieldCheck" 
  },
  { 
    name: "Spell Defender (Phòng Ngự Phép)", 
    level: "Lvl. 15", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Thêm khả năng giảm sát thương Phép Thuật khi sử dụng kỹ năng Đỡ Đòn (Guard).", 
    icon: "ShieldCheck" 
  },
  { 
    name: "Tri Thức Diệt Côn Trùng", 
    level: "Lvl. 25", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng trực tiếp % sát thương gây ra lên quái vật hệ Côn Trùng (Insect).", 
    icon: "Target" 
  },
  { 
    name: "Cân Lực Cực Ý", 
    level: "Lvl. 30", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng vĩnh viễn lượng chỉ số Sức Mạnh (STR) của bản thân.", 
    icon: "Sword" 
  },
  { 
    name: "Cương Tâm Lực", 
    level: "Lvl. 41", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Khi chịu sát thương, có xác suất nhận được Buff 'Cương Lực' giúp tăng mạnh cả DEF và MDEF.", 
    icon: "History" 
  },

  // --- KỸ NĂNG KÍCH HOẠT (ACTIVE) ---
  { 
    name: "Cú Đá Phá Lực (Power Kick)", 
    level: "Lvl. 1", 
    ap: 28, 
    cd: "12s", 
    type: "Vật lý", 
    desc: "Tung cú đá mạnh về phía trước, gây sát thương và trạng thái [Phá Giáp].", 
    icon: "Sword" 
  },
  { 
    name: "Giậm Đất (Stomp Shock)", 
    level: "Lvl. 1", 
    ap: 40, 
    cd: "34s", 
    type: "Vật lý (AoE)", 
    desc: "Giậm chân tạo sóng xung kích gây sát thương lên kẻ địch xung quanh. Tăng sát thương nếu địch bị [Phá Giáp].", 
    icon: "AlertCircle" 
  },
  { 
    name: "Tiếng Hét Chiến Binh (War Cry)", 
    level: "Lvl. 1", 
    ap: 86, 
    cd: "120s", 
    type: "Buff Nhóm", 
    desc: "Gầm thét tăng ATK (Sức mạnh Tấn công) cho bản thân và các thành viên trong tổ đội xung quanh.", 
    icon: "Bell" 
  },
  { 
    name: "Đập Phá (Power Smash)", 
    level: "Lvl. 2", 
    ap: 77, 
    cd: "28s", 
    type: "Vật lý (Đại Kiếm)", 
    desc: "Dùng Đại Kiếm chém một đòn cực mạnh theo đường thẳng. Sát thương tăng vọt nếu mục tiêu đang bị [Phá Giáp].", 
    icon: "Sword" 
  },
  { 
    name: "Phá Hủy Cứng (Hard Break)", 
    level: "Lvl. 2", 
    ap: 74, 
    cd: "28s", 
    type: "Vật lý (Búa)", 
    desc: "Dùng Búa đập thẳng vào kẻ thù, gây sát thương Choáng. Nếu địch bị [Phá Giáp], gây thêm hiệu ứng giảm mạnh DEF của chúng.", 
    icon: "Target" 
  },
  { 
    name: "Bão Giáo (Spear Storm)", 
    level: "Lvl. 3", 
    ap: 108, 
    cd: "44s", 
    type: "Vật lý (Thương / AoE)", 
    desc: "Múa Thương càn quét (5 Hit), gây sát thương cho toàn bộ kẻ địch nằm trong phạm vi rộng xung quanh.", 
    icon: "History" 
  },
  { 
    name: "Cú Đập Vô Song (Mighty Smash)", 
    level: "Lvl. 12", 
    ap: 120, 
    cd: "46s", 
    type: "Vật lý (Đại Kiếm)", 
    desc: "Tiêu hao 150 HP của bản thân và giảm DEF tạm thời để tung ra một đòn Đại Kiếm có uy lực kinh hoàng.", 
    icon: "AlertCircle" 
  },
  { 
    name: "Búa Thor (Thor's Hammer)", 
    level: "Lvl. 13", 
    ap: 105, 
    cd: "44s", 
    type: "Vật lý (Búa / Sét)", 
    desc: "Tiêu hao 300 HP, giáng búa mang theo sấm sét gây sát thương và choáng cực mạnh. Uy lực tăng nếu địch bị [Phá Giáp].", 
    icon: "Zap" 
  },
  { 
    name: "Đâm Liên Hoàn (Continuous Thrust)", 
    level: "Lvl. 14", 
    ap: 154, 
    cd: "52s", 
    type: "Vật lý (Thương)", 
    desc: "Đâm Thương chớp nhoáng 4 phát liên tiếp. Nếu địch đang bị [Phá Giáp], kỹ năng sẽ làm giảm mạnh ATK của địch.", 
    icon: "Sword" 
  },
  { 
    name: "Phá Bụi (Dust Smash)", 
    level: "Lvl. 15", 
    ap: 20, 
    cd: "5s", 
    type: "Khiêu Khích Từ Xa", 
    desc: "Vũ khí hất đất đá về phía trước. Sát thương rất nhỏ nhưng dùng để thu hút sự chú ý (Aggro) của địch từ khoảng cách xa.", 
    icon: "Target" 
  },
  { 
    name: "Khiêu Khích (Provoke)", 
    level: "Lvl. 17", 
    ap: 75, 
    cd: "54s", 
    type: "Tanker (Aggro)", 
    desc: "Thu hút toàn bộ sự chú ý (Hate) của tất cả kẻ địch xung quanh về phía bản thân. Kỹ năng không thể thiếu của Tanker.", 
    icon: "Bell" 
  },
  { 
    name: "Kim Cương Bất Hoại", 
    level: "Lvl. 21", 
    ap: 66, 
    cd: "120s", 
    type: "Buff Phòng Thủ", 
    desc: "Tăng mạnh phòng thủ vật lý (DEF). Nếu đang nhận hiệu ứng Thiên Ân Lv.3 (của Cleric), lượng DEF tăng sẽ cực kỳ khổng lồ.", 
    icon: "ShieldCheck" 
  },
  { 
    name: "Mở Cửa Tử (Death Gate Open)", 
    level: "Lvl. 24", 
    ap: 60, 
    cd: "160s", 
    type: "Buff Huyết Chiến", 
    desc: "Trừ 20% HP & EP, đồng thời KHÔNG THỂ hồi phục. Đổi lại, nhận được sức mạnh Tấn Công và Phòng Thủ khổng lồ.", 
    icon: "Skull" 
  },
  { 
    name: "Nổi Điên (Rampage)", 
    level: "Lvl. 33", 
    ap: 260, 
    cd: "98s", 
    type: "Vật lý (AoE Lớn)", 
    desc: "Vung vũ khí điên cuồng xung quanh (4 Hit) gây đại sát thương. Kỹ năng có độ trễ lớn sau khi kết thúc đòn đánh.", 
    icon: "History" 
  },
  { 
    name: "Sư Tử Phấn Nộ (Lion's Fury)", 
    level: "Lvl. 35", 
    ap: 72, 
    cd: "70s", 
    type: "Buff Kháng Khống Chế", 
    desc: "Vào trạng thái Super Armor. Miễn nhiễm với các đòn đánh hất văng hoặc đánh ngã của kẻ địch trong một khoảng thời gian.", 
    icon: "ShieldCheck" 
  },
  { 
    name: "Thủy Độn: Fluid Laser", 
    level: "Lvl. 38", 
    ap: 96, 
    cd: "40s", 
    type: "Phép Thuật (Nước)", 
    desc: "Bắn một tia Laser bằng nước thẳng về phía trước, xuyên thấu mục tiêu và gây sát thương nhiều lần (6 Hit).", 
    icon: "Droplet" 
  },
  { 
    name: "Vệ Sĩ (Bodyguard)", 
    level: "Lvl. 50", 
    ap: 101, 
    cd: "100s", 
    type: "Bảo Vệ Đồng Đội", 
    desc: "Đứng ra nhận sát thương thay cho các đồng minh xung quanh. Sát thương nhận thay được giảm thiểu đi 80%.", 
    icon: "Users" 
  }
];