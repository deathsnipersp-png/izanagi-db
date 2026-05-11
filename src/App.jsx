  import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Menu,
  X,
  ChevronRight,
  Sword,
  Skull,
  Home,
  LayoutGrid,
  ExternalLink,
  MessageSquare,
  Edit3,
  Users,
  Target,
  Mail,
  History,
  ShieldCheck,
  Send,
  AlertCircle,
  Film,
  Paperclip,
  Trash2,
  Bell,
  Zap,
  Droplet
} from 'lucide-react';

import { CLASS_SKILLS_DATA } from './data/skillsData';

const WIKI_CATEGORIES = [
  {
    title: "Hướng dẫn cơ bản",
    items: [
      { name: "Chào mừng", id: "home" },
      { name: "Hướng dẫn tân thủ", id: "newbie" },
      { name: "Hệ thống Class", id: "classes" },
    ]
  },
  {
    title: "NHÂN VẬT",
    items: [
      { name: "Kỹ năng (Skill)", id: "skills" },
      { name: "Cây kỹ năng", id: "skill_tree" },
      { name: "Cách tăng điểm Status", id: "stats" },
      { name: "Nghề nghiệp bậc 2", id: "adv_classes" },
      { name: "Nghề nghiệp bậc 3", id: "master_classes" },
    ]
  },
  {
    title: "TRANG BỊ",
    items: [
      { name: "Vũ khí", id: "weapons" },
      { name: "Giáp trụ", id: "armor" },
      { name: "Phụ kiện", id: "accessories" },
      { name: "Medal", id: "medals" },
      { name: "Cường hóa trang bị", id: "enhance" },
    ]
  },
  {
    title: "Thế giới Izanagi",
    items: [
      { name: "Bản đồ thế giới", id: "maps" },
      { name: "Danh sách Boss", id: "boss_list" },
      { name: "Hầm ngục (Dungeon)", id: "dungeons" },
    ]
  },
  {
    title: "Cộng đồng",
    items: [
      { name: "Sự kiện hiện tại", id: "events" },
      { name: "Diễn đàn thảo luận", id: "forum" },
      { name: "Báo lỗi hệ thống", id: "report" },
    ]
  },
  {
    title: "THÔNG TIN",
    items: [
      { name: "Về chúng tôi", id: "about" },
    ]
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showSuggestModal, setShowSuggestModal] = useState(false);
  const [suggestionType, setSuggestionType] = useState("item");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const [selectedFiles, setSelectedFiles] = useState([]);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getPageTitle = (id) => {
    for (const cat of WIKI_CATEGORIES) {
      const item = cat.items.find(i => i.id === id);
      if (item) return item.name;
    }
    return "Nội dung";
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = files.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      preview: URL.createObjectURL(file),
      type: file.type.startsWith('video') ? 'video' : 'image'
    }));
    setSelectedFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (id) => {
    setSelectedFiles(prev => prev.filter(f => f.id !== id));
  };

  const handleSuggestSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowSuggestModal(false);
        setSelectedFiles([]);
      }, 2000);
    }, 2000);
  };

  const renderContent = () => {
    switch (currentPage) {
      case "home":
        return (
          <div className="animate-in fade-in duration-700">
            <div className="relative w-full rounded-3xl overflow-hidden mb-12 border border-white/5 shadow-2xl group/hero">
              <div 
                className="absolute inset-0 bg-cover bg-right md:bg-center transition-transform duration-1000 group-hover/hero:scale-105"
                style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop')`, 
                  backgroundColor: '#0a0a0a'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
              
              <div className="relative p-8 md:p-16 flex flex-col justify-center min-h-[480px]">
                <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-600/30 px-3 py-1 rounded-full mb-6 w-fit">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Version 2.5.0 Live</span>
                </div>
                <h1 className="text-5xl md:text-8xl font-black text-white mb-4 italic tracking-tighter drop-shadow-2xl">
                  IZANAGI <br/>
                  <span className="text-red-600 not-italic">DATABASE</span>
                </h1>
                <p className="text-zinc-400 max-w-lg text-sm md:text-lg leading-relaxed font-semibold mb-8">
                  Hệ thống tra cứu dữ liệu (DB) toàn diện nhất cho Ninja Izanagi. 
                  Phân tích chỉ số, so sánh trang bị và tối ưu hóa sức mạnh nhân vật của bạn.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setCurrentPage('classes')} 
                    className="px-8 py-4 bg-red-600 text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl hover:bg-red-700 transition-all shadow-xl shadow-red-900/40 active:scale-95 flex items-center gap-2 cursor-pointer"
                  >
                    KHÁM PHÁ DB
                  </button>
                  <button 
                    onClick={() => setCurrentPage('about')} 
                    className="px-8 py-4 bg-zinc-900/80 hover:bg-zinc-800 text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all border border-white/10 active:scale-95 backdrop-blur-sm cursor-pointer"
                  >
                    VỀ CHÚNG TÔI
                  </button>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-12">
                <section>
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black text-white flex items-center gap-4 tracking-tighter italic uppercase">
                      <div className="w-2.5 h-8 bg-red-600 skew-x-[-20deg] shadow-[0_0_15px_rgba(220,38,38,0.6)]"></div> 
                      Dữ liệu cập nhật
                    </h2>
                    <div className="h-px flex-1 mx-6 bg-gradient-to-r from-zinc-800 to-transparent"></div>
                  </div>
                  
                  <div className="grid gap-4">
                    {[
                      { date: "2024.05.10", title: "Cấu trúc dữ liệu Lvl 80 Cap", type: "DB Update", desc: "Đã cập nhật toàn bộ thông số trang bị và quái vật cho vùng đất vĩnh hằng." },
                      { date: "2024.05.05", title: "Sự kiện Golden Week - Data Analysis", type: "Event", desc: "Phân tích tỷ lệ rớt vật phẩm thực tế trong tuần lễ vàng." },
                      { date: "2024.04.28", title: "Phân tích Skill Class Assassin", type: "DB Guide", desc: "Cập nhật bảng sát thương thực tế của bộ kỹ năng Ẩn sát bậc 2." },
                    ].map((news, idx) => (
                      <div key={idx} className="flex flex-col md:flex-row md:items-center gap-6 p-6 bg-zinc-900/30 hover:bg-zinc-900/60 border border-white/5 hover:border-red-600/30 rounded-2xl transition-all cursor-pointer group shadow-sm">
                        <div className="flex items-center gap-4 min-w-[140px]">
                          <span className="text-[10px] font-mono text-zinc-600">{news.date}</span>
                          <span className="bg-red-950/40 text-red-500 text-[9px] px-2 py-1 rounded border border-red-900/50 font-black uppercase tracking-tighter">{news.type}</span>
                        </div>
                        <div className="flex-1">
                          <div className="text-base font-bold text-zinc-100 group-hover:text-white transition-colors">{news.title}</div>
                          <div className="text-[13px] text-zinc-500 mt-1 font-medium leading-relaxed">{news.desc}</div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-red-500 transition-all hidden md:block group-hover:translate-x-1" />
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="space-y-8">
                 <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-3xl">
                    <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                      <Bell className="w-4 h-4 text-red-600" />
                      THÔNG BÁO NHANH
                    </h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-red-600/5 border border-red-600/20 rounded-xl">
                        <p className="text-[11px] text-zinc-400 font-medium leading-relaxed italic">
                          "Hệ thống sẽ bảo trì dữ liệu vào 2h sáng Chủ Nhật để đồng bộ các Item Lvl 85 mới."
                        </p>
                      </div>
                      <div className="flex items-center gap-3 px-1">
                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-black text-xs">AD</div>
                        <div>
                          <p className="text-xs font-bold text-white">Admin Team</p>
                          <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-tight">Vừa xong</p>
                        </div>
                      </div>
                    </div>
                 </div>

                 <div className="bg-gradient-to-br from-zinc-900 to-black border border-white/5 p-6 rounded-3xl relative overflow-hidden group">
                    <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                      <Sword className="w-24 h-24 text-red-600" />
                    </div>
                    <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">Top Tra Cứu</h3>
                    <div className="space-y-3 relative z-10">
                      {['Muramasa Katana', 'Shadow Armor Set', 'Orochi Heart', 'Lvl 80 Skill Tree'].map((item, i) => (
                        <div key={i} className="flex items-center justify-between group/item cursor-pointer">
                          <span className="text-[13px] text-zinc-500 group-hover/item:text-red-500 transition-colors">#{i+1} {item}</span>
                          <ChevronRight className="w-3 h-3 text-zinc-800 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        </div>
                      ))}
                    </div>
                 </div>
              </div>
            </div>
          </div>
        );
        

      case "about":
        return (
          <div className="animate-in fade-in duration-700 max-w-4xl mx-auto pb-20">
            <div className="text-center mb-16 pt-10">
              <div className="inline-block px-4 py-1.5 bg-red-600/10 border border-red-600/20 rounded-full text-red-500 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                Thông tin dự án
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-6 italic tracking-tighter uppercase">CHÚNG TÔI LÀ AI?</h1>
              <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-medium leading-relaxed">
                Izanagi DB không chỉ là một trang web tra cứu, mà là thành quả của sự đam mê và nỗ lực từ cộng đồng Ninja Izanagi tại Việt Nam.
              </p>
            </div>

            <div className="grid gap-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section className="bg-zinc-900/40 border border-white/5 p-10 rounded-[2.5rem] relative overflow-hidden group hover:bg-zinc-900/60 transition-all">
                  <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Target className="w-32 h-32 text-white" />
                  </div>
                  <div className="bg-red-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-red-900/20">
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="text-2xl font-black text-white mb-4 italic uppercase">Sứ mệnh</h2>
                  <p className="text-zinc-400 leading-relaxed font-medium">
                    Hệ thống hóa toàn bộ dữ liệu từ các phiên bản Japan, cung cấp thông tin về chỉ số trang bị, kỹ năng và cơ chế game để người chơi Việt Nam dễ dàng tra cứu.
                  </p>
                </section>

                <section className="bg-zinc-900/40 border border-white/5 p-10 rounded-[2.5rem] relative overflow-hidden group hover:bg-zinc-900/60 transition-all">
                  <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <History className="w-32 h-32 text-white" />
                  </div>
                  <div className="bg-zinc-800 w-14 h-14 rounded-2xl flex items-center justify-center mb-8">
                    <History className="w-7 h-7 text-zinc-400" />
                  </div>
                  <h2 className="text-2xl font-black text-white mb-4 italic uppercase">Hành trình</h2>
                  <p className="text-zinc-400 leading-relaxed font-medium">
                    Bắt đầu từ một bảng Excel chia sẻ trong nhóm Facebook, chúng tôi đã phát triển thành một hệ thống Database chuyên nghiệp nhằm hỗ trợ dễ dàng hơn cho mọi người.
                  </p>
                </section>
              </div>

              <div className="bg-gradient-to-br from-red-700 to-red-900 rounded-[3.5rem] p-12 text-white flex flex-col md:flex-row items-center gap-10 shadow-2xl shadow-red-900/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="flex-1 text-center md:text-left relative z-10">
                  <h3 className="text-4xl font-black italic mb-4 uppercase tracking-tighter">Bạn muốn đóng góp?</h3>
                  <p className="text-red-100 font-bold opacity-90 leading-relaxed max-w-md">
                    Dữ liệu luôn cần được cập nhật và làm mới. Nếu bạn phát hiện sai sót hoặc muốn bổ sung kinh nghiệm cá nhân vào DB, hãy liên hệ ngay.
                  </p>
                  <button 
                    onClick={() => setShowSuggestModal(true)}
                    className="mt-8 px-10 py-4 bg-white text-red-600 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-zinc-100 transition-all active:scale-95 shadow-xl hover:shadow-2xl cursor-pointer"
                  >
                    GỬI ĐỀ XUẤT NGAY
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  <div className="bg-black/20 backdrop-blur-md p-8 rounded-[2rem] text-center border border-white/10 min-w-[140px]">
                 <div className="text-4xl font-black mb-1 italic">12</div>
                 <div className="text-[10px] font-black uppercase opacity-60 tracking-[0.2em]">Staff</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

  default:
    // Các trang chưa có nội dung sẽ hiển thị mặc định cái này
    return (
      <div className="py-40 text-center animate-in fade-in duration-500 flex flex-col items-center">
        <div className="w-24 h-24 bg-zinc-900/50 rounded-full flex items-center justify-center mb-8 border border-white/5 relative">
               <div className="absolute inset-0 bg-red-600/10 rounded-full blur-xl animate-pulse"></div>
               <LayoutGrid className="w-10 h-10 text-zinc-700 relative z-10" />
            </div>
            <h2 className="text-white font-black text-3xl uppercase tracking-tighter mb-3 italic">Data đang được xử lý</h2>
            <p className="text-zinc-600 text-[11px] uppercase tracking-[0.3em] font-black max-w-xs leading-relaxed">
              Module "{getPageTitle(currentPage)}" đang được đồng bộ nội dung từ Server JP.
            </p>
            <button 
              onClick={() => setCurrentPage('home')} 
              className="mt-10 px-8 py-3 rounded-full border border-zinc-800 text-xs text-zinc-400 font-black hover:text-red-500 hover:border-red-600/50 transition-all uppercase tracking-widest flex items-center gap-2 cursor-pointer"
            >
               Quay về trang chủ <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans selection:bg-red-600 selection:text-white w-full overflow-x-hidden">
      
      {/* SUGGESTION MODAL */}
      {showSuggestModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4 overflow-y-auto pt-20 pb-10">
          <div className="fixed inset-0 bg-black/95 backdrop-blur-md transition-opacity" onClick={() => !isSubmitting && setShowSuggestModal(false)}></div>
          
          <div className="relative bg-[#0a0a0a] border border-white/5 w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(220,38,38,0.15)] animate-in zoom-in-95 duration-300 flex flex-col">
            {submitSuccess ? (
              <div className="p-16 text-center flex flex-col items-center animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-8 border border-green-500/20">
                  <ShieldCheck className="w-12 h-12 text-green-500" />
                </div>
                <h3 className="text-3xl font-black text-white italic uppercase mb-3 tracking-tighter">Gửi thành công!</h3>
                <p className="text-zinc-500 text-sm font-medium leading-relaxed">Cảm ơn Ninja! Thông tin đã được chuyển tới hòm thư quản trị để kiểm duyệt.</p>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-zinc-900 flex items-center justify-between bg-zinc-900/30">
                  <div>
                    <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Đóng góp Database</h3>
                    <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] mt-1">Gửi bằng chứng & thông số mới</p>
                  </div>
                  <button onClick={() => setShowSuggestModal(false)} className="p-2 hover:bg-zinc-800 rounded-full transition-colors cursor-pointer">
                    <X className="w-6 h-6 text-zinc-500" />
                  </button>
                </div>

                <form onSubmit={handleSuggestSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block px-1">Danh mục đề xuất</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'item', label: 'Vật phẩm', icon: Sword },
                        { id: 'boss', label: 'Quái vật', icon: Skull },
                        { id: 'bug', label: 'Lỗi DB', icon: AlertCircle },
                      ].map(type => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setSuggestionType(type.id)}
                          className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all cursor-pointer ${
                            suggestionType === type.id 
                            ? 'bg-red-600/10 border-red-600/40 text-red-500 shadow-[0_0_15px_rgba(220,38,38,0.1)]' 
                            : 'bg-zinc-900/50 border-white/5 text-zinc-500 hover:border-white/10 hover:bg-zinc-900'
                          }`}
                        >
                          <type.icon className="w-5 h-5" />
                          <span className="text-[10px] font-black uppercase tracking-tight">{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <input 
                      required
                      type="text" 
                      placeholder="Tên đối tượng (VD: Orochi Blade Lvl 80)" 
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 px-5 text-sm focus:outline-none focus:border-red-600 transition-all text-white font-medium placeholder:text-zinc-700"
                    />
                    <textarea 
                      required
                      placeholder="Mô tả chi tiết các chỉ số, nơi rớt hoặc lỗi bạn phát hiện..." 
                      rows={4}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-[2rem] py-4 px-5 text-sm focus:outline-none focus:border-red-600 transition-all text-white font-medium resize-none placeholder:text-zinc-700"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block px-1">Ảnh / Video minh chứng (Max 8)</label>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {selectedFiles.map((file) => (
                        <div key={file.id} className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 group">
                           {file.type === 'video' ? (
                             <div className="w-full h-full flex items-center justify-center bg-zinc-900">
                               <Film className="w-6 h-6 text-zinc-700" />
                               <span className="absolute bottom-2 left-2 text-[8px] font-black text-zinc-500 uppercase">Video</span>
                             </div>
                           ) : (
                             <img src={file.preview} alt="preview" className="w-full h-full object-cover" />
                           )}
                           <button 
                             type="button"
                             onClick={() => removeFile(file.id)}
                             className="absolute top-2 right-2 p-1.5 bg-black/60 backdrop-blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500 cursor-pointer"
                           >
                             <Trash2 className="w-3.5 h-3.5" />
                           </button>
                        </div>
                      ))}
                      
                      {selectedFiles.length < 8 && (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current.click()}
                          className="aspect-square rounded-2xl border-2 border-dashed border-zinc-800 hover:border-red-600/40 hover:bg-red-600/5 transition-all flex flex-col items-center justify-center gap-2 text-zinc-600 hover:text-red-500 cursor-pointer"
                        >
                          <Paperclip className="w-6 h-6" />
                          <span className="text-[9px] font-black uppercase tracking-widest">Thêm tệp</span>
                        </button>
                      )}
                    </div>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      multiple 
                      accept="image/*,video/*"
                      className="hidden" 
                    />
                  </div>

                  <div className="flex items-center gap-4 p-5 bg-red-600/5 border border-red-600/10 rounded-2xl">
                    <Mail className="w-6 h-6 text-red-600 shrink-0" />
                    <p className="text-[11px] text-zinc-400 font-medium leading-relaxed">Dữ liệu của bạn giúp xây dựng cộng đồng vững mạnh. Cảm ơn vì đã đồng hành cùng Izanagi DB.</p>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full py-5 bg-red-600 hover:bg-red-700 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.3em] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl shadow-red-900/30 active:scale-95 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>XÁC NHẬN GỬI <Send className="w-4 h-4" /></>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* HEADER NAVBAR */}
      <header className="fixed top-0 w-full h-20 bg-black/80 backdrop-blur-xl border-b border-zinc-900 z-[100] px-6 lg:px-10 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2.5 hover:bg-zinc-800 rounded-xl lg:hidden transition-all active:scale-90 cursor-pointer">
            {sidebarOpen ? <X className="w-6 h-6 text-zinc-400" /> : <Menu className="w-6 h-6 text-zinc-400" />}
          </button>
          
          <div 
            role="button"
            tabIndex={0}
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-3 cursor-pointer group select-none outline-none"
          >
             <div className="bg-red-600 text-white font-black px-3 py-2 rounded-lg text-sm italic group-hover:bg-red-700 group-active:scale-90 transition-all shadow-[0_0_15px_rgba(220,38,38,0.4)] group-hover:shadow-[0_0_25px_rgba(220,38,38,0.6)]">DB</div>
             <div className="flex flex-col">
               <span className="font-black text-white tracking-tighter hidden sm:inline-block uppercase text-xl leading-none group-hover:text-red-500 transition-colors">IZANAGI</span>
               <span className="text-[10px] text-zinc-600 font-bold tracking-[0.3em] hidden sm:inline-block leading-none mt-1 uppercase">Ninja Community</span>
             </div>
          </div>
        </div>

        <div className="flex-1 max-w-2xl mx-12 hidden md:block">
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-red-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Tra cứu: Vũ khí, Kỹ năng, Boss..." 
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-3.5 pl-14 pr-6 text-sm focus:outline-none focus:border-red-600/40 focus:bg-zinc-900 transition-all text-zinc-200 placeholder:text-zinc-700 font-medium"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 lg:gap-6">
          <button 
            onClick={() => setShowSuggestModal(true)}
            className="text-[11px] font-black text-zinc-500 hover:text-white flex items-center gap-2 transition-all uppercase tracking-widest group px-4 py-2.5 rounded-xl hover:bg-zinc-900 cursor-pointer"
          >
             <Edit3 className="w-4 h-4 text-red-600 group-hover:scale-110 transition-transform" /> <span className="hidden lg:inline">Đóng góp</span>
          </button>
          <div className="h-6 w-px bg-zinc-900 hidden sm:block"></div>
          <button className="text-[11px] font-black text-zinc-500 hover:text-white transition-all uppercase tracking-[0.2em] border border-zinc-900 px-5 py-2.5 rounded-xl hover:border-red-600/30 bg-zinc-900/20 cursor-pointer">Đăng nhập</button>
        </div>
      </header>

      {/* MAIN LAYOUT WRAPPER */}
      <div className="pt-20 flex w-full max-w-[1920px] mx-auto min-h-screen">
        
        {/* LEFT SIDEBAR (Menu) */}
        <aside className={`
          fixed lg:static top-20 lg:top-auto h-[calc(100vh-5rem)] lg:h-auto bg-[#0a0a0a] border-r border-zinc-900 
          w-72 lg:w-80 shrink-0 z-[90] transition-transform duration-500 ease-in-out overflow-y-auto lg:overflow-visible custom-scrollbar
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="p-8">
            {WIKI_CATEGORIES.map((cat, idx) => (
              <div key={`cat-${idx}`} className="mb-10">
                <h3 className="text-[11px] font-black text-zinc-500 uppercase tracking-[0.4em] mb-5 px-3 flex items-center justify-between border-b border-zinc-900 pb-3 italic">
                  {cat.title}
                  <div className="w-1.5 h-1.5 rounded-full bg-red-600"></div>
                </h3>
                <nav className="space-y-1.5">
                  {cat.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentPage(item.id);
                        if (window.innerWidth < 1024) setSidebarOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`
                        cursor-pointer w-full text-left px-4 py-3.5 text-[14px] rounded-2xl transition-all flex items-center justify-between group relative overflow-hidden
                        ${currentPage === item.id 
                          ? 'bg-red-600/10 text-red-500 font-black shadow-[inset_0_0_20px_rgba(220,38,38,0.05)]' 
                          : 'text-zinc-500 hover:bg-zinc-900 hover:text-white'}
                      `}
                    >
                      <span className="relative z-10 tracking-tight">{item.name}</span>
                      <ChevronRight className={`w-4 h-4 transition-all duration-300 ${currentPage === item.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`} />
                      {currentPage === item.id && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-red-600 rounded-full shadow-[0_0_12px_rgba(220,38,38,0.8)]"></div>
                      )}
                    </button>
                  ))}
                </nav>
              </div>
            ))}
            
            <div className="mt-20 pt-8 border-t border-zinc-900">
              <div className="p-6 bg-zinc-900/40 rounded-[2rem] border border-white/5">
                <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-4">Kết nối</p>
                <div className="flex gap-4">
                   <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-white/5 cursor-pointer hover:border-red-600/50 transition-colors">
                     <Users className="w-5 h-5 text-zinc-500" />
                   </div>
                   <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-white/5 cursor-pointer hover:border-red-600/50 transition-colors">
                     <MessageSquare className="w-5 h-5 text-zinc-500" />
                   </div>
                   <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-white/5 cursor-pointer hover:border-red-600/50 transition-colors">
                     <Mail className="w-5 h-5 text-zinc-500" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* CENTER CONTENT */}
        <main className="flex-1 min-w-0 flex flex-col bg-[#050505] w-full">
          <div className="px-8 py-6 flex items-center gap-3 text-[10px] text-zinc-600 uppercase tracking-[0.4em] font-black italic border-b border-zinc-900/30">
            <Home className="w-4 h-4" />
            <ChevronRight className="w-3 h-3 text-zinc-800" />
            <span className="cursor-pointer hover:text-red-500 transition-colors" onClick={() => setCurrentPage('home')}>IZANAGI DB</span>
            <ChevronRight className="w-3 h-3 text-zinc-800" />
            <span className="text-zinc-400 border-b border-red-600/40 pb-0.5">{getPageTitle(currentPage)}</span>
          </div>

          <div className="px-6 md:px-12 lg:px-20 py-8 flex-1">
            <div className="max-w-7xl mx-auto w-full">
              {renderContent()}
            </div>
          </div>

          {/* FOOTER */}
          <footer className="mt-32 border-t border-zinc-900 p-16 text-center text-zinc-700 bg-black">
              <div className="flex items-center justify-center gap-6 mb-8">
                <div className="h-px w-20 bg-zinc-900"></div>
                <div className="bg-zinc-900 p-3 rounded-full border border-white/5"><Skull className="w-6 h-6 text-zinc-800" /></div>
                <div className="h-px w-20 bg-zinc-900"></div>
              </div>
              <h4 className="text-sm font-black text-zinc-500 uppercase tracking-[0.5em] italic mb-4">Izanagi Online Community Database (DB)</h4>
              <p className="text-[10px] opacity-40 font-bold uppercase tracking-[0.3em] mb-2">Toàn bộ dữ liệu thuộc về cộng đồng Ninja Izanagi</p>
              <p className="text-[10px] opacity-20 font-bold uppercase tracking-[0.2em]">© 2024 IZANAGI DB • Developed with passion</p>
          </footer>
        </main>

        {/* RIGHT SIDEBAR (Discussions & Links) */}
        <aside className="hidden xl:block w-96 shrink-0 p-10 border-l border-zinc-900 bg-[#0a0a0a]">
           <div className="space-y-12">
              <div>
                 <h4 className="text-[12px] font-black text-white uppercase mb-8 flex items-center gap-3 tracking-[0.3em] italic">
                    <div className="w-1.5 h-5 bg-red-600"></div> THẢO LUẬN MỚI
                 </h4>
                 <div className="space-y-6">
                    {[
                      { user: "Kage_VN", topic: "Số liệu STR ảnh hưởng ntn đến Crit?", time: "10p trước", color: "bg-red-900/30" },
                      { user: "Ninja_Master", topic: "Drop rate Boss Lvl 60 thực tế", time: "2h trước", color: "bg-zinc-800" },
                      { user: "Ghost_User", topic: "So sánh Medals bậc 3 và 4", time: "5h trước", color: "bg-zinc-800" }
                    ].map((chat, i) => (
                      <div key={`chat-${i}`} className="hover:bg-zinc-900/50 p-5 rounded-3xl transition-all cursor-pointer group border border-transparent hover:border-white/5">
                          <span className="text-[14px] text-zinc-300 font-bold group-hover:text-red-500 block mb-4 leading-relaxed group-hover:translate-x-1 transition-transform">"{chat.topic}"</span>
                          <div className="flex items-center justify-between">
                             <div className="flex items-center gap-3">
                                <div className={`w-7 h-7 rounded-lg ${chat.color} flex items-center justify-center text-[10px] text-zinc-500 font-black`}>DB</div>
                                <span className="text-[11px] text-zinc-500 font-bold">{chat.user}</span>
                             </div>
                             <span className="text-[9px] text-zinc-800 font-black uppercase italic">{chat.time}</span>
                          </div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="text-center p-8 border border-dashed border-zinc-800 rounded-3xl">
                <p className="text-[10px] font-bold text-zinc-700 uppercase tracking-widest leading-relaxed">
                  Bạn muốn quảng cáo cộng đồng hoặc Guild tại đây? <br/>
                  <span className="text-red-900 cursor-pointer hover:text-red-600 transition-colors mt-2 block">LIÊN HỆ QUẢN TRỊ</span>
                </p>
              </div>
           </div>
        </aside>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #18181b;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3f3f46;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}} />
    </div>
  );
}