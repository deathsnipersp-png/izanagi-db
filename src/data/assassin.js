export const assassinSkills = [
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
    name: "Như Một Quỷ Thần (Demon's Like)", 
    level: "Lvl. 7", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Chủ Đạo)", 
    desc: "Mỗi khi dùng kỹ năng có tỷ lệ nhận buff 'Quỷ'. Tích đủ 5 cấp sẽ tiến vào trạng thái [Sát Lục Quỷ]. Giảm 30% mọi thời gian hồi chiêu và tăng mạnh Sát thương.", 
    icon: "Skull" 
  },
  { 
    name: "Tri Thức Diệt Thú", 
    level: "Lvl. 6", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng trực tiếp % sát thương gây ra lên quái vật hệ Thú (Animal).", 
    icon: "Target" 
  },
  { 
    name: "Tâm Đắc Nhanh Nhẹn", 
    level: "Lvl. 6", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng vĩnh viễn lượng chỉ số Nhanh Nhẹn (AGI), giúp gia tăng tỷ lệ né tránh và giảm thời gian hồi chiêu.", 
    icon: "History" 
  },
  { 
    name: "Tâm Đắc Khéo Léo", 
    level: "Lvl. 6", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng vĩnh viễn lượng chỉ số Khéo léo (DEX), giúp tăng độ chính xác và tỷ lệ chí mạng.", 
    icon: "Target" 
  },
  { 
    name: "Tri Thức Diệt Nhân", 
    level: "Lvl. 27", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng trực tiếp % sát thương gây ra lên quái vật hệ Người (Human).", 
    icon: "Target" 
  },
  { 
    name: "Tri Thức Diệt Côn Trùng", 
    level: "Lvl. 30", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng trực tiếp % sát thương gây ra lên quái vật hệ Côn Trùng (Insect).", 
    icon: "Target" 
  },
  { 
    name: "Chuyên Gia Thuốc Nổ", 
    level: "Lvl. 50", 
    ap: 0, 
    cd: "N/A", 
    type: "Nội tại (Passive)", 
    desc: "Tăng sức mạnh cho các đòn đánh thường bằng súng của Assassin.", 
    icon: "Zap" 
  },

  // --- KỸ NĂNG KÍCH HOẠT (ACTIVE) ---
  { 
    name: "Cú Đánh Mạnh (Hard Blow)", 
    level: "Lvl. 1", 
    ap: 28, 
    cd: "16s", 
    type: "Vật lý (Kiếm/Song Kiếm)", 
    desc: "Chém mạnh mục tiêu phía trước, gây sát thương và trạng thái [Phá Giáp]. Đồng thời cung cấp một lượng nhỏ Sát thương Ngã.", 
    icon: "Sword" 
  },
  { 
    name: "Lướt Chớp Nhoáng (Swift Rush)", 
    level: "Lvl. 1", 
    ap: 52, 
    cd: "33s", 
    type: "Vật lý (Chuỗi đòn)", 
    desc: "Thu hẹp khoảng cách chém kẻ địch, sau đó lập tức né về phía sau và ném phi tiêu truy kích.", 
    icon: "Sword" 
  },
  { 
    name: "Bắn Xuyên Thấu (Sniper Shot)", 
    level: "Lvl. 1", 
    ap: 40, 
    cd: "34s", 
    type: "Súng (Gun)", 
    desc: "Nhắm bắn kẻ địch phía trước, gây sát thương và trạng thái [Phá Giáp].", 
    icon: "Target" 
  },
  { 
    name: "Chém Đôi (Double Slash)", 
    level: "Lvl. 2", 
    ap: 90, 
    cd: "42s", 
    type: "Vật lý (Song Kiếm)", 
    desc: "Tung 2 luồng trảm kích cực mạnh. Sát thương tăng vọt nếu địch bị [Phá Giáp] và gây thêm trạng thái [Trọng Thương].", 
    icon: "Sword" 
  },
  { 
    name: "Bẫy Nổ (Burst Trap)", 
    level: "Lvl. 2", 
    ap: 88, 
    cd: "54s", 
    type: "Bẫy (AoE)", 
    desc: "Đặt một cái bẫy nổ chậm. Gây sát thương lớn và trạng thái [Giảm DEF]. Gây sát thương ngã cực mạnh nếu địch đang bị [Phá Giáp].", 
    icon: "AlertCircle" 
  },
  { 
    name: "Bắn Rút Lui (Evade Shot)", 
    level: "Lvl. 2", 
    ap: 106, 
    cd: "34s", 
    type: "Súng (5 Hit)", 
    desc: "Lùi nhanh về phía sau né đòn đồng thời xả đạn liên tục vào kẻ địch. Sát thương tăng nếu địch đang bị [Phá Giáp].", 
    icon: "Film" 
  },
  { 
    name: "Cư Hợp: Nhất Tự (Iai Ichimonji)", 
    level: "Lvl. 11", 
    ap: 68, 
    cd: "16s", 
    type: "Vật lý (Katana)", 
    desc: "Tuyệt kỹ rút kiếm thuật chém thành một đường thẳng tắp vào kẻ địch phía trước.", 
    icon: "Sword" 
  },
  { 
    name: "Lướt Liên Hoàn (Triple Rush)", 
    level: "Lvl. 13", 
    ap: 90, 
    cd: "42s", 
    type: "Vật lý (Song Kiếm)", 
    desc: "Lao lên phía trước càn quét kẻ địch với 4 nhát chém liên tiếp.", 
    icon: "Sword" 
  },
  { 
    name: "Đạp Đại Bàng (Eagle Stamp)", 
    level: "Lvl. 15", 
    ap: 120, 
    cd: "60s", 
    type: "Vật lý (Nhào Lộn)", 
    desc: "Nhảy lên và đạp thật mạnh từ không trung xuống mục tiêu. Nếu kẻ địch đang bị [Ngã/Tumble], sức mạnh sẽ nhảy vọt khủng khiếp.", 
    icon: "Target" 
  },
  { 
    name: "Cư Hợp: Thiên Bản Mai (Iai Senbon-ume)", 
    level: "Lvl. 19", 
    ap: 146, 
    cd: "42s", 
    type: "Vật lý (AoE/Katana)", 
    desc: "Rút kiếm chém với tốc độ không thể nhìn thấy, tạo ra hàng loạt kiếm khí chằng chịt cắt xé mọi kẻ thù xung quanh (5 Hit).", 
    icon: "Zap" 
  },
  { 
    name: "Cư Hợp: Truy Ảnh (Iai Kage-oi)", 
    level: "Lvl. 47", 
    ap: 146, 
    cd: "42s", 
    type: "Vật lý (Katana)", 
    desc: "Vừa lùi lại phía sau vừa tung đòn sát thủ. Sát thương của đòn này sẽ tăng cực kỳ khủng khiếp nếu mục tiêu đang bị [Ngưng Đọng Thời Gian].", 
    icon: "Film" 
  },
  { 
    name: "Đạn Chùm (Grape Shot)", 
    level: "Lvl. 48", 
    ap: 170, 
    cd: "46s", 
    type: "Súng (Gun)", 
    desc: "Bắn một loạt đạn càn quét phía trước, phá vỡ phòng ngự của kẻ thù và gây trạng thái [Phá Giáp] cũng như [Trọng Thương].", 
    icon: "Target" 
  },
  { 
    name: "Cuồng Sát Nhận (Murderer Slice)", 
    level: "Lvl. 50", 
    ap: 160, 
    cd: "60s", 
    type: "Vật lý (Tuyệt Kỹ)", 
    desc: "Chém ác liệt kẻ thù (2 Hit). ĐẶC BIỆT: Nếu bản thân đang trong trạng thái [Sát Lục Quỷ], đòn đánh gây [Ngưng Đọng] và chuyển thành chuỗi combo 15 Hit xé nát mục tiêu.", 
    icon: "Skull" 
  }
];