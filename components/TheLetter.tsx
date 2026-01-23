
import React, { useEffect, useRef, useState } from 'react';

export const TheLetter: React.FC = () => {
  const [visibleParagraphs, setVisibleParagraphs] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleParagraphs((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.2 }
    );

    const paragraphs = sectionRef.current?.querySelectorAll('.reveal-para');
    paragraphs?.forEach((p) => observer.observe(p));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-black text-white py-40 px-6 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-2xl mx-auto relative z-10">
        <div className="mb-24 text-center">
            <div className="w-px h-24 bg-gradient-to-b from-transparent to-white/20 mx-auto mb-8"></div>
            <h2 className="text-[10px] uppercase tracking-[0.8em] text-gray-600">Satu Ruang yang Tak Pernah Kosong</h2>
        </div>

        <div className="space-y-16 font-serif text-lg md:text-xl leading-relaxed text-gray-300 italic font-light">
          {[
            "selamat ulang tahun, nayla.",
            "maaf ya hadiahnya nyusul. seperti yang pernah aku bilang, nanti aku kasih dan akhirnya bisa juga aku sampein, walaupun sederhana.",
            "di antara hadiahnya ada gantungan kecil berbentuk hati, yang bisa dibuka tutup. aku harap kamu bisa menyimpannya sebagai sesuatu yang punya arti sendiri, sesuatu yang gak harus selalu kelihatan, tapi cukup kamu jaga.",
            "selain itu, ada juga kalung mutiara. mutiaranya baru bisa diambil setelah kerangnya dibuka. aku memaknainya sebagai harapan kecil semoga setiap kali kamu melihat atau memakainya, kamu teringat padaku. bukan sebagai beban, tapi sebagai kenangan baik tentang seseorang yang pernah memilihmu dengan tulus.",
            "jangan liat hadiah dari harganya walaupun harganya gak seberapa, aku ngasihnya dengan niat yang penuh, dan maknanya jauh lebih besar dari sekadar angka.",
            "aku nggak tau bagaimana cara paling tepat untuk menyampaikannya, tapi aku ingin kamu tau… kalo kamu itu istimewa. bukan sekedar hadir dalam hidup aku, tapi kamu punya tempat sendiri di hati ini. tempat yang gak bisa sembarang orang duduki, tempat yang bahkan sejak lama sudah kamu miliki tanpa perlu aku izinkan.",
            "kamu berbeda. ada sesuatu dalam diri kamu yang membuat segalanya terasa lebih hangat, lebih hidup, lebih berarti. bahkan saat kamu tidak sedang berusaha melakukan apa-apa, kehadiranmu saja sudah cukup membuat semuanya jadi lebih ringan. kamu punya cara menenangkan tanpa harus berkata banyak. dan entah kenapa, aku selalu merasa lebih utuh saat kamu ada.",
            "mungkin kamu gak sadar, tapi kamu memberi warna di hari-hariku. di antara semua yang datang dan pergi, kamu adalah satu-satunya yang rasanya... ingin aku pertahankan lebih lama. bukan karena aku butuhmu sempurna, tapi karena bersamamu, aku bisa jadi aku yang sebenarnya. dan itu langka.",
            "kamu punya tempat yang gak bisa digeser oleh siapa pun. aku tahu dunia akan terus berjalan, orang-orang akan terus datang dan berlalu, tapi tempatmu di hati ini... tetap. aku gak bilang aku gak bisa melanjutkan hidup kalau kamu pergi, tapi aku tahu betul, jika kamu benar-benar hilang, tempat itu akan tetap kosong. dan tidak akan ada yang bisa mengisinya dengan cara yang sama.",
            "bukan karena aku menggantungkan kebahagiaanku padamu, tapi karena kamu adalah alasan dari banyak senyum diam-diamku. kamu membuatku belajar mencintai tanpa harus memiliki. membuatku mengerti bahwa rasa sayang sejati tidak harus ditunjukkan dengan pelukan, tapi cukup dengan keikhlasan untuk tetap ada",
            "kalau kamu pernah merasa tidak cukup, tidak penting, atau merasa biasa saja, tolong ingat satu hal ini: kamu punya satu tempat yang tak tergantikan di hati seseorang di hatiku. kamu mungkin bukan milikku, dan aku mungkin bukan siapa-siapamu. tapi itu tidak pernah mengubah rasaku",
            "aku tidak menuntut kamu untuk menetap. tidak akan memaksa kamu untuk tetap tinggal. tapi kalau suatu hari kamu merasa ingin pergi, tolong tahu bahwa kamu akan membawa sebagian dari aku bersamumu. bagian yang tak bisa aku ambil kembali, karena terlalu lekat dengan kehadiranmu",
            "aku hanya ingin kamu tahu, kamu berarti lebih dari yang bisa kamu bayangkan. kamu bukan hanya bagian dari hari-hariku, kamu adalah salah satu alasan kenapa aku belajar bertahan. dan meski aku gak bisa memelukmu, aku selalu menyimpanmu baik-baik dalam diamku.",
            "kalau waktu mengubah segalanya, biarkan aku menjadi satu hal yang tetap: seseorang yang selalu menyisakan tempat istimewa untukmu, terlepas dari sejauh apa kamu nanti pergi. karena bagi hatiku, kamu bukan cuma kenangan... kamu adalah ruang yang tidak pernah bisa diisi ulang.",
            "dan jika pada akhirnya kamu membaca ini entah sekarang atau entah kapan semoga kamu merasa cukup, semoga yang menjadikanmu istimewa. seseorang kamu tahu... bahwa pernah ada seseorang yang tak pernah melihatmu sebagai pilihan, karena sejak awal, kamu sudah jadi satu-satunya.",
            "di bulan desember kita jadi terasa asing, aku jujur sepenuhnya. aku egois. aku terlalu sibuk sama perasaanku sendiri sampai lupa buat benar-benar melihat kamu. aku gak cukup berusaha untuk memahami kamu lagi kenapa, lagi capek apa, dan lagi berjuang dengan apa. aku lebih sering minta dimengerti daripada berusaha mengerti.",
            "aku minta maaf atas sikap itu. karena keegoisanku, aku justru jadi sumber jarak, bukan tempat pulang. aku seharusnya bisa lebih peka, lebih sabar, dan lebih hadir bukan cuma saat semuanya terasa mudah.",
            "aku gak menulis ini untuk mencari pembenaran apa pun. aku hanya ingin jujur dan bertanggung jawab sepenuhnya. karena kamu pantas mendapatkan pengakuan yang utuh, bukan alasan setengah-setengah.",
            "dan kalau suatu hari nanti kamu masih memberi aku kesempatan, aku ingin kembali dengan cara yang benar. bukan sebagai orang yang sama, tapi sebagai seseorang yang sudah belajar, lebih siap, dan lebih mengerti bagaimana caranya menjaga kamu. aku masih menyimpan harapan itu bukan untuk menekanmu, tapi karena perasaanku belum selesai dan niatku masih utuh"
          ].map((text, idx) => (
            <p 
              key={idx}
              data-index={idx}
              className={`reveal-para transition-all duration-1000 ease-out transform 
                ${visibleParagraphs.has(idx) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {text}
            </p>
          ))}
        </div>

        <div className="mt-32 text-center opacity-40">
            <div className="w-8 h-px bg-white/40 mx-auto mb-4"></div>
            <p className="text-[9px] uppercase tracking-[0.5em]">Sampai Bertemu di Waktu Terbaik</p>
        </div>
      </div>
    </section>
  );
};
