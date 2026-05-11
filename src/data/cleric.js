// Dữ liệu kỹ năng chi tiết của hệ phái Mục Sư (Cleric)
// Trích xuất và biên dịch từ Gamerch Wiki Izanagi

export const clericSkills = [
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
    name: "Dược Tễ Cực Ý", 
    level: "Lvl. 6", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng lượng Energy (EP) phục hồi khi sử dụng vật phẩm.", 
    icon: "Droplet" 
  },
  { 
    name: "Y Tế Học Thức", 
    level: "Lvl. 6", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng vĩnh viễn lượng chỉ số Trí tuệ (INT) của bản thân.", 
    icon: "Zap" 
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
    name: "Tri Thức Diệt Undead", 
    level: "Lvl. 25", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng trực tiếp % sát thương gây ra lên quái vật hệ Undead (Bất tử).", 
    icon: "Skull" 
  },

  // --- KỸ NĂNG KÍCH HOẠT (ACTIVE) ---
  { 
    name: "Sơ Cứu (First Aid)", 
    level: "Lvl. 1", 
    ap: 56, 
    cd: "24s", 
    type: "Phục hồi (AoE Nhỏ)", 
    desc: "Hồi phục một lượng nhỏ HP cho các đồng minh xung quanh bản thân.", 
    icon: "Droplet" 
  },
  { 
    name: "Impact Bash", 
    level: "Lvl. 1", 
    ap: 54, 
    cd: "18s", 
    type: "Vật lý (Búa)", 
    desc: "Vung búa đập mạnh vào kẻ địch phía trước, gây sát thương và trạng thái [Phá Giáp].", 
    icon: "Sword" 
  },
  { 
    name: "Tiên Nhân Chúc Phúc", 
    level: "Lvl. 1", 
    ap: 58, 
    cd: "44s", 
    type: "Buff (Thiên Ân)", 
    desc: "Ban trạng thái 'Thiên Ân' cho đồng minh xung quanh, tăng toàn bộ chỉ số. Có thể cộng dồn tối đa 5 cấp (Thiên Ân Lv.5).", 
    icon: "Users" 
  },
  { 
    name: "Thánh Tường (Holy Barrier)", 
    level: "Lvl. 2", 
    ap: 90, 
    cd: "120s", 
    type: "Buff Phòng Thủ", 
    desc: "Tăng DEF cho đồng minh xung quanh. Nếu đồng minh đang có Thiên Ân Lv.3 trở lên, hiệu quả DEF sẽ tăng mạnh hơn.", 
    icon: "ShieldCheck" 
  },
  { 
    name: "Mộc Độn: Wild Line", 
    level: "Lvl. 2", 
    ap: 62, 
    cd: "20s", 
    type: "Phép thuật (Thổ/Mộc)", 
    desc: "Lao tới phía trước và gọi mộc độn càn quét. Có 50% tỷ lệ gây [Trúng Độc] nếu địch đang bị [Phá Giáp].", 
    icon: "Target" 
  },
  { 
    name: "Đông Phương Thi Thiết (Great Heal)", 
    level: "Lvl. 5", 
    ap: 164, 
    cd: "56s", 
    type: "Phục hồi (AoE Lớn)", 
    desc: "Hồi lượng lớn HP cho đồng minh trên diện rộng. Đồng thời tăng 1 cấp 'Thiên Ân' nếu đồng minh đang có buff này.", 
    icon: "Droplet" 
  },
  { 
    name: "Đồng Thuật: Tiên Nhân Nhãn", 
    level: "Lvl. 11", 
    ap: 110, 
    cd: "160s", 
    type: "Buff Đặc Biệt", 
    desc: "Giảm 50% HP tối đa của bản thân để đổi lấy +20 INT và tăng cực mạnh hiệu quả các kỹ năng hồi phục. Nhận ngay Thiên Ân Lv.3.", 
    icon: "AlertCircle" 
  },
  { 
    name: "Thiên Cẩu Chúc Phúc", 
    level: "Lvl. 13", 
    ap: 94, 
    cd: "120s", 
    type: "Buff (MATK)", 
    desc: "Ban phước cho đồng minh xung quanh, tăng sức mạnh Phép thuật (MATK lên 1.2 lần) trong 93 giây.", 
    icon: "Zap" 
  },
  { 
    name: "Thiên Cẩu Cổ Vũ", 
    level: "Lvl. 13", 
    ap: 94, 
    cd: "120s", 
    type: "Buff (ATK)", 
    desc: "Cổ vũ đồng minh xung quanh, tăng sức mạnh Vật lý (ATK lên 1.2 lần) trong 93 giây.", 
    icon: "Sword" 
  },
  { 
    name: "Ngô Công Thuyết Pháp", 
    level: "Lvl. 15", 
    ap: 218, 
    cd: "86s", 
    type: "Buff (Cooldown)", 
    desc: "Giảm 25% Thời gian hồi chiêu (Cooldown) của toàn bộ kỹ năng cho đồng minh xung quanh.", 
    icon: "History" 
  },
  { 
    name: "Búa Thor (Thor's Hammer)", 
    level: "Lvl. 18", 
    ap: 105, 
    cd: "44s", 
    type: "Vật lý (Sét / Búa)", 
    desc: "Giáng búa sấm sét gây sát thương và sát thương Choáng. Tiêu hao 300 HP khi thi triển. Sát thương tăng nếu địch bị [Phá Giáp].", 
    icon: "AlertCircle" 
  },
  { 
    name: "Mộc Độn: Nature Blast", 
    level: "Lvl. 20", 
    ap: 102, 
    cd: "54s", 
    type: "Phép thuật (AoE)", 
    desc: "Gọi cây cối khổng lồ trồi lên tấn công. Nếu bản thân có Thiên Ân Lv.3 trở lên, tung thêm đòn thứ 2 cực mạnh kèm [Độc].", 
    icon: "Zap" 
  },
  { 
    name: "Tô Sinh Thuật (Resurrection)", 
    level: "Lvl. 23", 
    ap: 320, 
    cd: "80s", 
    type: "Hồi Sinh", 
    desc: "Hồi sinh một đồng minh đã chết. Người được hồi sinh sẽ nhận ngay buff: Thiên Ân Lv.3, ATK Up, DEF Up và MATK Up.", 
    icon: "Users" 
  },
  { 
    name: "Thánh Độn: Holy Rain", 
    level: "Lvl. 30", 
    ap: 186, 
    cd: "36s", 
    type: "Phép thuật (Ánh sáng)", 
    desc: "Gọi cơn mưa ánh sáng tấn công kẻ địch (3 Hit). Tăng mạnh sát thương nếu bản thân đang có Thiên Ân Lv.3 trở lên.", 
    icon: "Zap" 
  },
  { 
    name: "Mộc Độn: Escape", 
    level: "Lvl. 34", 
    ap: 45, 
    cd: "40s", 
    type: "Né Tránh", 
    desc: "Dùng cây mọc lên đẩy bản thân lùi mạnh về phía sau để né tránh khẩn cấp đòn tấn công của Boss.", 
    icon: "Film" 
  },
  { 
    name: "Thiên Hoa Luân (Heavenly Ring)", 
    level: "Lvl. 37", 
    ap: 152, 
    cd: "74s", 
    type: "Phục hồi (AoE Nhóm)", 
    desc: "Tạo vòng tròn phục hồi lớn cho đồng minh đứng phía trước. (Chỉ tác dụng với thành viên trong Party).", 
    icon: "Droplet" 
  },
  { 
    name: "Búa Zeus (Zeus's Hammer)", 
    level: "Lvl. 41", 
    ap: 178, 
    cd: "46s", 
    type: "Vật lý (Sét / Búa)", 
    desc: "Ném búa mang sức mạnh sấm sét về phía trước, gây sát thương cực mạnh và sát thương Choáng.", 
    icon: "Target" 
  },
  { 
    name: "Full Barrier (Khiên Tuyệt Đối)", 
    level: "Lvl. 43", 
    ap: 218, 
    cd: "86s", 
    type: "Buff (Hộ thể)", 
    desc: "Ban khiên tuyệt đối cho đồng minh xung quanh. Đòn tấn công TIẾP THEO nhận vào chắc chắn sẽ bị giảm xuống chỉ còn 1 Sát thương.", 
    icon: "ShieldCheck" 
  },
  { 
    name: "Save Warrior", 
    level: "Lvl. 47", 
    ap: 260, 
    cd: "70s", 
    type: "Phục hồi (Đặc thù)", 
    desc: "Bỏ qua khoảng cách, lập tức hồi phục HP cho tất cả các thành viên mang class [Warrior] trong party.", 
    icon: "ShieldCheck" 
  },
  { 
    name: "Tuyệt Đối Lĩnh Vực (Absolute Territory)", 
    level: "Lvl. 50", 
    ap: 320, 
    cd: "600s", 
    type: "Buff Tối Thượng", 
    desc: "Kỹ năng Tối Thượng: Cấp Regen (Hồi 4% HP/s) và Thiên Ân Lv.5 cho toàn tổ đội. Lập tức Hồi sinh các thành viên đã chết với 100% HP.", 
    icon: "Bell" 
  }
];