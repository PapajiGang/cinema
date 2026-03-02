import React, { useState, useEffect } from 'react';
import {
  Home,
  Ticket,
  User,
  ChevronLeft,
  Star,
  Clock,
  CalendarDays,
  MapPin,
  Search,
  CreditCard,
  Printer,
  CheckCircle,
  Armchair,
  Film,
  Wallet,
  PlayCircle,
  FileText,
  Trash2,
  Loader,
  ShieldCheck,
  ScanLine,
  X // Tambahkan ikon X untuk tombol clear
} from 'lucide-react';

// ==========================================
// 1. DATA FILM
// ==========================================
const moviesData = [
  {
    id: 1,
    title: "SCREAM 7",
    genre: "Thriller, Mystery",
    rating: 4.8,
    duration: "120 Menit",
    price: 45000,
    poster: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26SCM7.jpg?auto=format&fit=crop&q=80&w=400&h=600",
    synopsis: "Ketika seorang pembunuh Ghostface baru muncul di kota yang tenang tempat Sidney Prescott (Neve Campbell) membangun kehidupan baru, ketakutan tergelapnya menjadi kenyataan saat putrinya menjadi target berikutnya. Bertekad untuk melindungi keluarganya, Sidney harus menghadapi kengerian masa lalunya untuk mengakhiri pertumpahan darah sekali lagi dan untuk selamanya.",
    director: "Kevin Williamson",
    times: ["10:00", "13:30", "17:00", "20:30"]
  },
  {
    id: 2,
    title: "SETAN ALAS!",
    genre: "Horror",
    rating: 4.9,
    duration: "154 Menit",
    price: 50000,
    poster: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/16SALS.jpg?auto=format&fit=crop&q=80&w=400&h=600",
    synopsis: "SETAN ALAS! BUDI (Haydar Salishz), ANI (Putri Anggi), IWAN (Adhin Abdul Hakim), WATI (Anastasia Herzigova), dan AMIR (Winner Wijaya), sekelompok mahasiswa, memutuskan menghabiskan akhir pekan di villa tua. Namun, situasi berubah drastis ketika salah satu dari mereka dibunuh secara misterius. Mereka berusaha menembus hutan mencari pertolongan, tapi jalan keluar seolah-olah ditutup dengan cara supernatural. AMIR yakin ada kekuatan gelap yang mengendalikan semuanya dan berusaha membunuh mereka satu per satu. Mereka harus berpikir cepat untuk bertahan hidup di tempat terkutuk itu. Fight for your fate!!",
    director: "Yusron Fuadi",
    times: ["11:00", "14:30", "18:00", "21:30"]
  },
  {
    id: 3,
    title: "THE BRIDE!",
    genre: "Gothic, Thriller",
    rating: 4.7,
    duration: "119 Menit",
    price: 40000,
    poster: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26BRIE.jpg?auto=format&fit=crop&q=80&w=400&h=600",
    synopsis: "Seorang Frankenstein yang kesepian (Christian Bale) melakukan perjalanan ke Chicago tahun 1930-an untuk meminta ilmuwan inovatif Dr. Euphronious (Annette Bening) menciptakan seorang pendamping baginya. Keduanya menghidupkan kembali seorang perempuan muda yang telah dibunuh, dan The Bride (Jessie Buckley) pun terlahir. Apa yang terjadi selanjutnya jauh melampaui bayangan mereka: Pembunuhan! Kesurupan! Sebuah gerakan budaya yang liar dan radikal! Dan sepasang kekasih buronan dalam sebuah romansa yang penuh gejolak dan berbahaya!",
    director: "Maggie Gyllenhaal",
    times: ["12:00", "15:30", "19:00", "22:00"]
  },
  {
    id: 4,
    title: "HOPPERS",
    genre: "Animation",
    rating: 4.8,
    duration: "130 Menit",
    price: 45000,
    poster: "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26HOPS.jpg?auto=format&fit=crop&q=80&w=400&h=600",
    synopsis: "Mahasiswa KKN menghadapi teror misterius di desa terpencil.",
    director: "Daniel Chong",
    times: ["09:00", "12:00", "15:00", "18:00"]
  }
];

const paymentMethods = ['GoPay', 'OVO', 'Dana', 'Transfer Bank', 'QRIS'];

// ==========================================
// 2. MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [page, setPage] = useState('home');

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [myTickets, setMyTickets] = useState(() => {
    const saved = localStorage.getItem('cinemaTickets');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Semua');

  const [selectedTime, setSelectedTime] = useState('');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [occupiedSeats, setOccupiedSeats] = useState(new Set());
  const [currentBooking, setCurrentBooking] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(paymentMethods[0]);
  
  // State untuk UI
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // State untuk Validasi Staf
  const [validationInput, setValidationInput] = useState('');
  const [validationResult, setValidationResult] = useState(null);

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 10;
  const maxSeats = 5;
  const serviceFee = 2000;

  // ==========================================
  // 3. LOGIC FUNCTIONS
  // ==========================================

  useEffect(() => {
    localStorage.setItem('cinemaTickets', JSON.stringify(myTickets));
  }, [myTickets]);

  const generateOccupiedSeats = () => {
    const occupied = new Set();
    const count = Math.floor(Math.random() * 15) + 5;
    for (let i = 0; i < count; i++) {
      const row = rows[Math.floor(Math.random() * rows.length)];
      const seat = Math.floor(Math.random() * seatsPerRow) + 1;
      occupied.add(`${row}${seat}`);
    }
    return occupied;
  };

  const openMovieDetail = (movie) => {
    setSelectedMovie(movie);
    setSelectedTime('');
    setPage('detail');
  };

  const startBooking = () => {
    if (!selectedTime) {
        alert("Pilih jam tayang terlebih dahulu!");
        return;
    }
    const simulatedOccupied = generateOccupiedSeats();
    myTickets.forEach((ticket) => {
      if (ticket.movie.id === selectedMovie.id && ticket.time === selectedTime) {
        ticket.seats.forEach((seat) => {
          simulatedOccupied.add(seat);
        });
      }
    });
    setOccupiedSeats(simulatedOccupied);
    setSelectedSeats([]);
    setPage('seats');
  };

  const toggleSeat = (seatId) => {
    if (occupiedSeats.has(seatId)) return;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length >= maxSeats) {
        alert(`Maksimal pembelian ${maxSeats} kursi!`);
        return;
      }
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const calculateTotal = () => {
    if (!selectedMovie || selectedSeats.length === 0) return { ticketPrice: 0, fee: 0, total: 0 };
    const ticketPrice = selectedMovie.price * selectedSeats.length;
    const fee = serviceFee * selectedSeats.length;
    const total = ticketPrice + fee;
    return { ticketPrice, fee, total };
  };

  const proceedToPayment = () => {
    if (selectedSeats.length === 0 || !selectedTime) {
      alert("Harap pilih jam tayang dan minimal 1 kursi!");
      return;
    }
    setPage('payment');
  };

  // Simulasi Proses Pembayaran
  const finishPayment = () => {
    setIsProcessingPayment(true);
    
    setTimeout(() => {
      const prices = calculateTotal();
      const booking = {
        id: `TX-${Date.now().toString(36).toUpperCase()}`,
        movie: selectedMovie,
        seats: [...selectedSeats].sort(),
        time: selectedTime,
        date: new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        ...prices,
        paymentMethod: selectedPaymentMethod,
        timestamp: new Date().toISOString()
      };
      setMyTickets(prev => [booking, ...prev]);
      setCurrentBooking(booking);
      setIsProcessingPayment(false);
      setPage('success');
    }, 2000);
  };

  const handleFinishClick = () => setShowConfirmModal(true);
  const handleCancelModal = () => setShowConfirmModal(false);
  const confirmAndGoHome = () => {
    setShowConfirmModal(false);
    setPage('home');
    setActiveTab('home');
    setSelectedMovie(null);
    setCurrentBooking(null);
  };

  const goBack = () => {
    switch(page) {
      case 'seats': setPage('detail'); break;
      case 'payment': setPage('seats'); break;
      case 'detail': setPage('home'); break;
      default: setPage('home');
    }
  };

  const deleteTicket = (id) => {
    const confirmDelete = window.confirm("Apakah Anda yakin ingin menghapus tiket ini dari riwayat?");
    if (confirmDelete) {
      setMyTickets(prev => prev.filter(ticket => ticket.id !== id));
    }
  };

  // Fungsi Validasi Tiket (Staf)
  const handleValidation = () => {
    if (!validationInput) return;
    const found = myTickets.find(t => t.id.toLowerCase() === validationInput.toLowerCase());
    setValidationResult(found || 'NOT_FOUND');
  };

  // Fungsi untuk generate URL QR Code
  const getQrCodeUrl = (text) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${text}`;
  };

  // --- Fungsi Cetak ---
  const handlePrintTicket = () => {
    if (!currentBooking) return;
    const printWindow = window.open('', '_blank');
    const qrUrl = getQrCodeUrl(currentBooking.id);
    const html = `
      <html>
        <head><title>Tiket - ${currentBooking.movie.title}</title>
          <style>
            body { font-family: 'Segoe UI', sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; background: #f1f5f9; }
            .ticket { background: white; width: 320px; padding: 0; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); overflow: hidden; text-align: center; }
            .header { background: #d97706; color: white; padding: 20px; }
            .body { padding: 20px; border-bottom: 2px dashed #e2e8f0; }
            .qr-code { margin: 15px auto; width: 100px; height: 100px; }
          </style>
        </head>
        <body>
          <div class="ticket">
            <div class="header"><h1>CineTiket</h1><p>E-Ticket</p></div>
            <div class="body">
              <div style="font-size: 20px; font-weight: bold; color: #1e293b; margin-bottom: 5px;">${currentBooking.movie.title}</div>
              <div style="color: #64748b; font-size: 14px; margin-bottom: 15px;">${currentBooking.movie.genre}</div>
              <div style="display: flex; justify-content: space-between; text-align: left; margin-bottom: 8px; font-size: 14px;">
                <span style="color: #94a3b8;">Tanggal</span><span style="color: #334155; font-weight: 600;">${currentBooking.date}</span>
              </div>
              <div style="display: flex; justify-content: space-between; text-align: left; margin-bottom: 8px; font-size: 14px;">
                <span style="color: #94a3b8;">Jam Tayang</span><span style="color: #334155; font-weight: 600;">${currentBooking.time}</span>
              </div>
              <div style="display: flex; justify-content: space-between; text-align: left; margin-bottom: 8px; font-size: 14px;">
                <span style="color: #94a3b8;">Kursi</span><span style="color: #d97706; font-weight: bold;">${currentBooking.seats.join(', ')}</span>
              </div>
              <div style="margin-top:20px;"><img src="${qrUrl}" class="qr-code" alt="QR Code" /></div>
            </div>
            <div style="padding: 15px; background: #f8fafc;">
              <div style="font-size: 10px; color: #94a3b8;">ID BOOKING</div>
              <div style="font-family: monospace; letter-spacing: 2px; font-weight: bold; color: #334155;">${currentBooking.id}</div>
            </div>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `;
    printWindow.document.write(html);
    printWindow.document.close();
  };

  const handlePrintNota = () => {
    if (!currentBooking) return;
    const printWindow = window.open('', '_blank');
    const html = `
      <html>
        <head>
          <title>Nota Pembayaran - ${currentBooking.id}</title>
          <style>
            body { font-family: 'Courier New', monospace; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; background: #e2e8f0; }
            .nota { background: white; width: 300px; padding: 25px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); position: relative; }
            .header { text-align: center; border-bottom: 2px dashed #334155; padding-bottom: 15px; margin-bottom: 15px; }
            .header h2 { margin: 0; text-transform: uppercase; letter-spacing: 2px; }
            .row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; }
            .label { color: #64748b; }
            .value { font-weight: bold; text-align: right; }
            .separator { border-top: 1px dashed #cbd5e1; margin: 10px 0; }
            .total-row { display: flex; justify-content: space-between; margin-top: 15px; font-size: 18px; font-weight: bold; border-top: 2px solid #334155; padding-top: 10px; }
            .total-row span:last-child { color: #16a34a; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #94a3b8; }
            .logo { font-weight: bold; color: #d97706; font-size: 18px; margin-bottom: 5px; display: block;}
          </style>
        </head>
        <body>
          <div class="nota">
            <div class="header">
              <span class="logo">CineTiket</span>
              <h2>NOTA PEMBAYARAN</h2>
            </div>
            
            <div class="row">
              <span class="label">ID Transaksi</span>
              <span class="value">${currentBooking.id}</span>
            </div>
            <div class="row">
              <span class="label">Tanggal</span>
              <span class="value" style="font-size: 12px;">${currentBooking.date}</span>
            </div>
            
            <div class="separator"></div>
            
            <div class="row" style="font-weight: bold;">
              <span>${currentBooking.movie.title}</span>
            </div>
            <div class="row">
              <span class="label">Jam ${currentBooking.time}</span>
              <span class="value">${currentBooking.seats.length} Tiket</span>
            </div>
            <div class="row">
              <span class="label">Kursi: ${currentBooking.seats.join(', ')}</span>
            </div>
            
            <div class="separator"></div>
            
            <div class="row">
              <span class="label">Subtotal Tiket</span>
              <span class="value">Rp ${currentBooking.ticketPrice.toLocaleString('id-ID')}</span>
            </div>
            <div class="row">
              <span class="label">Biaya Layanan</span>
              <span class="value">Rp ${currentBooking.fee.toLocaleString('id-ID')}</span>
            </div>
            
            <div class="total-row">
              <span>TOTAL</span>
              <span>Rp ${currentBooking.total.toLocaleString('id-ID')}</span>
            </div>
            
            <div class="row" style="margin-top: 10px; font-size: 12px;">
              <span class="label">Metode Bayar</span>
              <span class="value">${currentBooking.paymentMethod}</span>
            </div>
            
            <div class="footer">
              <p>Terima kasih telah bertransaksi!</p>
              <p>Simpan nota ini sebagai bukti pembayaran.</p>
            </div>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `;
    printWindow.document.write(html);
    printWindow.document.close();
  };

  // --- PERBAIKAN LOGIC PENCARIAN ---
  // Logika: Filter berdasarkan Genre (tombol) DAN (Judul ATAU Genre pada input teks)
  const allGenres = ['Semua', ...new Set(moviesData.flatMap(movie => movie.genre.split(',').map(g => g.trim())))];
  
  const filteredMovies = moviesData.filter(movie => {
    // Cek apakah input search cocok dengan judul ATAU genre
    const lowerCaseQuery = searchQuery.toLowerCase();
    const matchSearch = searchQuery === '' || 
                       movie.title.toLowerCase().includes(lowerCaseQuery) || 
                       movie.genre.toLowerCase().includes(lowerCaseQuery);

    // Cek apakah tombol genre cocok
    const matchGenre = selectedGenre === 'Semua' || movie.genre.includes(selectedGenre);

    return matchSearch && matchGenre;
  });

  // ==========================================
  // 4. RENDER COMPONENTS
  // ==========================================

  const MovieCard = ({ movie }) => (
    <div onClick={() => openMovieDetail(movie)} className="cursor-pointer group">
      <div className="relative h-64 md:h-80 rounded-xl overflow-hidden mb-3 shadow-lg bg-slate-800 border border-slate-700">
        <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <span className="text-white text-sm font-semibold flex items-center gap-2"><PlayCircle size={18} /> Lihat Detail</span>
        </div>
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
          <Star size={12} className="text-yellow-400 fill-yellow-400" />
          <span className="text-white text-xs font-bold">{movie.rating}</span>
        </div>
      </div>
      <h3 className="text-white font-semibold text-base truncate">{movie.title}</h3>
      <p className="text-slate-400 text-sm">{movie.genre}</p>
    </div>
  );

  const HomePage = () => (
    <div className="flex-1 overflow-y-auto pb-24 md:pb-8 scrollbar-hide">
      <div className="p-5 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 md:bg-transparent">
        <div>
          <p className="text-slate-400 text-sm">Selamat datang,</p>
          <h1 className="text-white text-2xl md:text-3xl font-bold">Sobat Bioskop</h1>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="flex-1 md:w-64 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari judul atau genre..." 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-10 pr-10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" 
            />
            {/* Tombol Clear Search */}
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="px-5 md:px-8 mb-4">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {allGenres.map(genre => (
            <button 
              key={genre} 
              onClick={() => setSelectedGenre(genre)} 
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all border ${selectedGenre === genre ? 'bg-amber-500 text-black border-amber-500' : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-amber-500'}`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>
      <div className="px-5 md:px-8 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white font-bold text-xl">Sedang Tayang</h2>
          <span className="text-slate-400 text-sm">{filteredMovies.length} Film</span>
        </div>
        {filteredMovies.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <Film size={48} className="mx-auto mb-4 opacity-50" />
            <p>Tidak ada film ditemukan.</p>
            <button onClick={() => { setSearchQuery(''); setSelectedGenre('Semua'); }} className="mt-4 text-amber-500 underline">Reset Pencarian</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">{filteredMovies.map(movie => <MovieCard key={movie.id} movie={movie} />)}</div>
        )}
      </div>
    </div>
  );

  // --- Komponen Halaman Lainnya (Sama seperti kode sebelumnya) ---
  
  const DetailPage = () => (
    <div className="flex-1 overflow-y-auto pb-32 md:pb-24 scrollbar-hide">
       <div className="md:hidden relative h-80">
        <img src={selectedMovie.poster} className="w-full h-full object-cover" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        <button onClick={goBack} className="absolute top-4 left-4 bg-black/30 backdrop-blur-sm p-2 rounded-full text-white z-10"><ChevronLeft size={24} /></button>
      </div>
      <div className="px-5 md:px-8 md:pt-8 relative z-10">
        <button onClick={goBack} className="hidden md:flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition"><ChevronLeft size={20} /> Kembali</button>
        <div className="md:flex gap-8">
          <div className="hidden md:block w-1/3 flex-shrink-0"><img src={selectedMovie.poster} className="w-full h-auto rounded-2xl shadow-2xl border border-slate-700" alt="" /></div>
          <div className="flex-1">
            <div className="flex gap-4 md:hidden -mt-16 mb-6">
              <img src={selectedMovie.poster} className="w-24 h-36 rounded-xl object-cover shadow-xl border-2 border-slate-800" alt="" />
              <div className="pt-12">
                <h1 className="text-white text-xl font-bold mb-1">{selectedMovie.title}</h1>
                <p className="text-slate-400 text-sm mb-2">{selectedMovie.genre}</p>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <span className="flex items-center gap-1"><Star size={14} className="text-amber-400 fill-amber-400" /> {selectedMovie.rating}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {selectedMovie.duration}</span>
                </div>
              </div>
            </div>
            <div className="hidden md:block mb-6">
              <h1 className="text-white text-3xl font-bold mb-2">{selectedMovie.title}</h1>
              <p className="text-slate-400 text-lg mb-4">{selectedMovie.genre}</p>
              <div className="flex items-center gap-6 text-sm text-slate-300">
                <span className="flex items-center gap-2"><Star size={18} className="text-amber-400 fill-amber-400" /> {selectedMovie.rating}</span>
                <span className="flex items-center gap-2"><Clock size={18} /> {selectedMovie.duration}</span>
              </div>
            </div>
            <div className="mb-6"><h3 className="text-white font-bold text-lg mb-2">Sinopsis</h3><p className="text-slate-400 text-sm leading-relaxed">{selectedMovie.synopsis}</p></div>
            <div className="mb-6">
              <h3 className="text-white font-bold text-lg mb-3">Jadwal Tayang</h3>
              <div className="flex flex-wrap gap-3">
                {selectedMovie.times.map(time => (
                  <button key={time} onClick={() => setSelectedTime(time)} className={`px-6 py-3 rounded-xl border transition-all font-semibold ${selectedTime === time ? 'bg-amber-500 border-amber-500 text-black' : 'bg-slate-800 border-slate-700 text-white hover:border-amber-500'}`}>{time}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent z-20 md:relative md:bg-transparent md:mt-4">
        <div className="max-w-4xl mx-auto">
          <button onClick={startBooking} disabled={!selectedTime} className="w-full py-4 rounded-2xl font-bold text-lg bg-amber-500 text-black hover:bg-amber-400 disabled:bg-slate-600 disabled:text-slate-400 transition-all shadow-lg">Pesan Tiket</button>
        </div>
      </div>
    </div>
  );

  const SeatPage = () => (
    <div className="flex-1 flex flex-col bg-slate-800 md:bg-slate-900 md:rounded-xl md:m-4 min-h-0">
       <div className="p-4 flex items-center gap-3 border-b border-slate-700 bg-slate-800 rounded-t-xl flex-shrink-0">
        <button onClick={goBack} className="text-white"><ChevronLeft size={24} /></button>
        <div>
          <h2 className="text-white font-bold">{selectedMovie.title}</h2>
          <p className="text-amber-500 text-sm">{selectedTime}</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col items-center justify-start min-h-0">
        <div className="w-1/2 md:w-1/3 h-2 bg-gradient-to-b from-slate-300 to-transparent rounded-t-full mb-2 opacity-50"></div>
        <p className="text-slate-400 text-xs uppercase tracking-widest mb-8">Layar Bioskop</p>
        <div className="flex flex-col items-center gap-2 mb-6">
          {rows.map(row => (
            <div key={row} className="flex items-center gap-1 md:gap-2">
              <span className="w-6 text-center text-slate-400 text-sm font-bold">{row}</span>
              <div className="flex gap-1 md:gap-2">
                {Array.from({ length: 10 }).map((_, i) => {
                  const seatId = `${row}${i + 1}`;
                  const isOccupied = occupiedSeats.has(seatId);
                  const isSelected = selectedSeats.includes(seatId);
                  const marginClass = (i === 4 || i === 5) ? 'mx-1 md:mx-2' : '';
                  return (
                    <button key={seatId} onClick={() => toggleSeat(seatId)} disabled={isOccupied}
                      className={`w-6 h-6 md:w-8 md:h-8 rounded-t-md text-[10px] md:text-xs font-semibold transition-all ${marginClass}
                        ${isOccupied ? 'bg-slate-600 text-slate-500 cursor-not-allowed line-through'
                          : isSelected ? 'bg-amber-500 text-black scale-105'
                          : 'bg-slate-600 text-slate-300 hover:bg-amber-400 hover:text-black'}
                      `}>
                      {i + 1}
                    </button>
                  );
                })}
              </div>
              <span className="w-6 text-center text-slate-400 text-sm font-bold">{row}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-6 text-xs text-slate-300 mt-4 bg-slate-700/50 p-3 rounded-lg flex-shrink-0">
          <div className="flex items-center gap-2"><div className="w-4 h-4 bg-slate-600 rounded-t-md"></div> Tersedia</div>
          <div className="flex items-center gap-2"><div className="w-4 h-4 bg-amber-500 rounded-t-md"></div> Dipilih</div>
          <div className="flex items-center gap-2"><div className="w-4 h-4 bg-slate-700 rounded-t-md opacity-50 line-through"></div> Terisi</div>
        </div>
      </div>
      <div className="bg-slate-900 p-4 border-t border-slate-700 md:rounded-b-xl flex-shrink-0">
        <div className="flex justify-between items-center mb-3">
          <div><p className="text-slate-400 text-xs">Kursi Terpilih</p><p className="text-white font-bold">{selectedSeats.length > 0 ? selectedSeats.sort().join(', ') : 'Pilih kursi'}</p></div>
          <div className="text-right"><p className="text-slate-400 text-xs">Jumlah</p><p className="text-white font-bold">{selectedSeats.length} / {maxSeats}</p></div>
        </div>
        <button onClick={proceedToPayment} disabled={selectedSeats.length === 0} className="w-full py-3 rounded-xl font-bold bg-amber-500 text-black hover:bg-amber-400 disabled:bg-slate-700 disabled:text-slate-400 transition">Lanjut Pembayaran</button>
      </div>
    </div>
  );

  const PaymentPage = () => {
    const prices = calculateTotal();
    return (
      <div className="flex-1 bg-slate-900 flex flex-col min-h-0">
        <div className="p-4 md:p-6 flex items-center gap-3 border-b border-slate-700 flex-shrink-0">
          <button onClick={goBack} className="text-white"><ChevronLeft size={24} /></button>
          <h2 className="text-white font-bold text-lg">Pembayaran</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 max-w-2xl mx-auto w-full min-h-0">
           <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 space-y-2">
            <h3 className="text-white font-semibold mb-2">Rincian Harga</h3>
            <div className="flex justify-between text-sm"><span className="text-slate-400">Tiket ({selectedSeats.length}x)</span><span className="text-white">Rp {selectedMovie.price.toLocaleString('id-ID')}</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-400">Biaya Layanan ({selectedSeats.length}x)</span><span className="text-white">Rp {prices.fee.toLocaleString('id-ID')}</span></div>
            <div className="border-t border-slate-700 pt-3 mt-3 flex justify-between items-center"><span className="text-white font-semibold">Total</span><span className="text-amber-500 font-bold text-xl">Rp {prices.total.toLocaleString('id-ID')}</span></div>
          </div>
          
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2"><Wallet size={18} /> Metode Pembayaran</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {paymentMethods.map((method) => (
                <div key={method} onClick={() => setSelectedPaymentMethod(method)} className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all border ${selectedPaymentMethod === method ? 'bg-amber-500/10 border-amber-500' : 'bg-slate-700 border-transparent hover:border-slate-600'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${selectedPaymentMethod === method ? 'bg-amber-500 text-black' : 'bg-slate-600 text-white'}`}>{method.charAt(0)}</div>
                    <span className="text-white text-sm">{method}</span>
                  </div>
                  {selectedPaymentMethod === method && <CheckCircle size={18} className="text-amber-500" />}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-4 bg-slate-800 border-t border-slate-700 flex-shrink-0">
          <div className="max-w-2xl mx-auto">
            <button onClick={finishPayment} disabled={isProcessingPayment} className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${isProcessingPayment ? 'bg-slate-600 cursor-wait' : 'bg-green-500 hover:bg-green-600 text-white'}`}>
              {isProcessingPayment ? (<><Loader className="animate-spin" size={20} /> Memproses...</>) : (<><CreditCard size={20} /> Bayar Sekarang</>)}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const SuccessPage = () => (
    <div className="flex-1 bg-slate-900 flex flex-col items-center justify-start p-6 overflow-y-auto">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center pt-4">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <CheckCircle size={32} className="text-white" />
            </div>
            <h2 className="text-white text-xl font-bold">Pembayaran Berhasil</h2>
            <p className="text-slate-400 text-sm">Simpan QR Code berikut untuk masuk studio</p>
        </div>
        <div className="bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl animate-fade-in">
          <div className="bg-gradient-to-r from-amber-600 to-orange-500 p-5 text-center relative overflow-hidden">
            <h2 className="text-white font-bold text-xl relative z-10">CineTiket</h2>
          </div>
          <div className="p-6 text-center">
             <div className="bg-white p-3 rounded-xl inline-block mb-4 shadow-inner">
                <img src={getQrCodeUrl(currentBooking?.id)} alt="QR Code" className="w-32 h-32" />
             </div>
             <h3 className="text-white font-bold text-lg">{currentBooking?.movie.title}</h3>
             <p className="text-slate-400 text-sm mb-4">{currentBooking?.movie.genre}</p>
            <div className="grid grid-cols-2 gap-4 text-sm mb-4 text-left bg-slate-700/30 p-3 rounded-lg">
              <div><p className="text-slate-400 text-xs">Tanggal</p><p className="text-white font-semibold">{currentBooking?.date}</p></div>
              <div><p className="text-slate-400 text-xs">Jam</p><p className="text-white font-semibold">{currentBooking?.time}</p></div>
              <div className="col-span-2"><p className="text-slate-400 text-xs">Kursi</p><p className="text-amber-500 font-bold text-lg">{currentBooking?.seats.join(', ')}</p></div>
            </div>
            <div className="bg-slate-900 p-2 rounded-lg inline-block">
              <p className="text-slate-500 text-xs">ID BOOKING</p>
              <p className="text-white font-mono">{currentBooking?.id}</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 w-full">
          <button onClick={handlePrintTicket} className="py-3 rounded-xl font-semibold bg-slate-700 text-white hover:bg-slate-600 flex items-center justify-center gap-2 transition"><Ticket size={18} /> Cetak Tiket</button>
          <button onClick={handlePrintNota} className="py-3 rounded-xl font-semibold bg-blue-600 text-white hover:bg-blue-500 flex items-center justify-center gap-2 transition"><FileText size={18} /> Cetak Nota</button>
        </div>
        <button onClick={handleFinishClick} className="w-full py-3 rounded-xl font-semibold bg-amber-500 text-black hover:bg-amber-400 transition">Selesai</button>
      </div>
    </div>
  );

  const HistoryPage = () => (
    <div className="flex-1 overflow-y-auto p-5 md:p-8 pb-24">
      <h1 className="text-white text-2xl font-bold mb-6">Riwayat Pembelian</h1>
      {myTickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-slate-400 bg-slate-800 rounded-2xl border border-slate-700 border-dashed">
            <Ticket size={48} className="mb-4 opacity-50" /><p>Belum ada riwayat.</p>
        </div>
      ) : (
        <div className="space-y-4 max-w-4xl">
          {myTickets.map(ticket => (
            <div key={ticket.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex gap-4 relative group items-center">
              <button onClick={() => deleteTicket(ticket.id)} className="absolute top-3 right-3 p-2 rounded-full bg-slate-700 text-slate-400 hover:bg-red-500 hover:text-white md:opacity-0 group-hover:opacity-100 transition-all z-10"><Trash2 size={16} /></button>
              <div className="hidden sm:block w-20 h-20 bg-white p-1 rounded-lg flex-shrink-0"><img src={getQrCodeUrl(ticket.id)} alt="QR" className="w-full h-full" /></div>
              <div className="flex-1 pr-8 md:pr-0">
                <h3 className="text-white font-semibold">{ticket.movie.title}</h3>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-1"><CalendarDays size={12} /> {ticket.date}</div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-1"><Clock size={12} /> Jam {ticket.time}</div>
                <div className="flex items-center gap-2 text-xs text-amber-500 font-bold mt-1"><Armchair size={12} /> {ticket.seats.join(', ')}</div>
                <div className="mt-2 text-xs text-green-400 font-mono">ID: {ticket.id}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const ValidationPage = () => (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 pb-24">
      <h1 className="text-white text-2xl font-bold mb-2 flex items-center gap-3"><ShieldCheck className="text-amber-500" /> Validasi Tiket (Staf)</h1>
      <p className="text-slate-400 mb-6 text-sm">Gunakan halaman ini untuk memvalidasi ID Booking pelanggan.</p>
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 max-w-lg mx-auto">
        <div className="flex gap-3 mb-6">
          <input type="text" placeholder="Masukkan ID Booking..." value={validationInput} onChange={(e) => setValidationInput(e.target.value)} className="flex-1 bg-slate-700 border border-slate-600 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500" />
          <button onClick={handleValidation} className="px-6 py-3 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-400 transition flex items-center gap-2"><ScanLine size={20} /> Cek</button>
        </div>
        {validationResult && (
          <div className={`p-5 rounded-xl border ${validationResult === 'NOT_FOUND' ? 'bg-red-500/10 border-red-500/30' : 'bg-green-500/10 border-green-500/30'}`}>
            {validationResult === 'NOT_FOUND' ? (
              <div className="text-center text-red-400">
                <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-3"><Ticket className="opacity-50" /></div>
                <h3 className="font-bold text-lg">Tiket Tidak Ditemukan</h3>
                <p className="text-sm mt-1">ID Booking tidak valid.</p>
              </div>
            ) : (
              <div className="text-center text-green-400">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3"><CheckCircle /></div>
                <h3 className="font-bold text-lg text-white mb-4">Tiket Valid</h3>
                <div className="bg-slate-900 p-4 rounded-lg text-left text-white space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">Film</span><span className="font-bold">{validationResult.movie.title}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Jam</span><span>{validationResult.time}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Kursi</span><span className="text-amber-500 font-bold">{validationResult.seats.join(', ')}</span></div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const renderContent = () => {
    if (page === 'detail') return <DetailPage />;
    if (page === 'seats') return <SeatPage />;
    if (page === 'payment') return <PaymentPage />;
    if (page === 'success') return <SuccessPage />;
    switch(activeTab) {
      case 'history': return <HistoryPage />;
      case 'validation': return <ValidationPage />;
      case 'profile': return (<div className="flex-1 p-8 flex flex-col items-center justify-center text-slate-400"><User size={48} className="mb-4 opacity-50" /><p>Halaman Profil</p></div>);
      default: return <HomePage />;
    }
  };

  return (
    <div className="h-screen bg-slate-900 flex flex-col font-sans">
      <div className="flex-1 flex flex-col md:flex-row w-full overflow-hidden relative min-h-0">
        <div className="hidden md:flex flex-col w-64 bg-slate-800 border-r border-slate-700 p-6 flex-shrink-0">
          <h1 className="text-2xl font-bold text-amber-500 mb-10 flex items-center gap-2"><Film /> CineTiket</h1>
          <nav className="flex flex-col gap-4">
            <button onClick={() => {setActiveTab('home'); setPage('home');}} className={`text-left flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'home' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-300 hover:bg-slate-700'}`}><Home size={20} /> Beranda</button>
            <button onClick={() => {setActiveTab('history'); setPage('history');}} className={`text-left flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'history' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-300 hover:bg-slate-700'}`}><Ticket size={20} /> Riwayat</button>
            <button onClick={() => setActiveTab('validation')} className={`text-left flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'validation' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-300 hover:bg-slate-700'}`}><ShieldCheck size={20} /> Validasi Tiket</button>
            <button onClick={() => setActiveTab('profile')} className={`text-left flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'profile' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-300 hover:bg-slate-700'}`}><User size={20} /> Profil</button>
          </nav>
        </div>
        <div className="flex-1 flex flex-col overflow-hidden min-h-0">{renderContent()}</div>
        
        {page === 'home' && (
          <div className="md:hidden sticky bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 flex justify-around py-3 z-50">
            <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'home' ? 'text-amber-500' : 'text-slate-400'}`}><Home size={24} /><span className="text-xs font-semibold">Beranda</span></button>
            <button onClick={() => setActiveTab('history')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'history' ? 'text-amber-500' : 'text-slate-400'}`}><Ticket size={24} /><span className="text-xs font-semibold">Riwayat</span></button>
            <button onClick={() => setActiveTab('validation')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'validation' ? 'text-amber-500' : 'text-slate-400'}`}><ShieldCheck size={24} /><span className="text-xs font-semibold">Validasi</span></button>
            <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'profile' ? 'text-amber-500' : 'text-slate-400'}`}><User size={24} /><span className="text-xs font-semibold">Profil</span></button>
          </div>
        )}
      </div>

      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-3xl p-8 max-w-sm w-full text-center border border-slate-700 shadow-2xl animate-scale-in">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg relative">
               <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-30"></div>
               <CheckCircle className="text-white w-10 h-10 relative z-10" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Selesai!</h3>
            <p className="text-slate-400 mb-8">Tiket tersimpan di riwayat.</p>
            <div className="grid grid-cols-2 gap-3 w-full">
              <button onClick={handleCancelModal} className="py-3 rounded-xl font-semibold bg-slate-700 text-white hover:bg-slate-600 transition">Batal</button>
              <button onClick={confirmAndGoHome} className="py-3 rounded-xl font-semibold bg-amber-500 text-black hover:bg-amber-400 transition-all">OK</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}