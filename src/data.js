import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/photoshop.png";
import Tools2 from "/assets/tools/after-effects.png";
import Tools3 from "/assets/tools/premiere-pro.png";


export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Adobe Photoshop",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "Adobe After Effects",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Adobe Premiere Pro",
    ket: "Framework",
    dad: "300",
  },
 
];

import Proyek1 from "/assets/proyek/proyek1.webp";
import Proyek2 from "/assets/proyek/proyek2.webp";
import Proyek3 from "/assets/proyek/proyek3.webp";
import Proyek4 from "/assets/proyek/proyek4.webp";


export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Medinfo di Kegubernuran Mu'tah",
    desk: "Mengelola konten meedia informasi untuk kegiatan dan publikasi di Keegubernuran Mu'tah.",
    tools: ["Adobe Photoshop"],
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "After Movie Ormaba 2024/2025",
    desk: "Membuat dan menyunting video after movie kegiatan ormaba 2024/2025. Fokus pada storytelling visual dan komposisi sinematik yang menggambarkan suasana acara.",
    tools: ["Adobe After Effect", "Adobe Premiere Pro"],
    dad: "300",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "After Movie Amman Gala 2024",
    desk: "Proyek video after movie eksklusif yang menampilkan rangkaian acara Amman Gala 2024. Dikerjakan atas permintaan pribadi Koordinator PPI Dunia, dengan penekanan pada nuansa elegan, emosi acara, dan atmosfer kebersamaan antar delegasi.",
    tools: ["Adobe After Effect", "Adobe Premiere Pro"],
    dad: "400",
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Media Ruang Harapan",
    desk: "Berkontribusi dalam pembuatan desain seperti Desain Logo, Banner dan Standing Banner Ruang Harapan.",
    tools: ["Adobe Photoshop"],
    dad: "500",
  },

];
