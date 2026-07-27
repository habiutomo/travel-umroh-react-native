const db = require('../config/database');
const bcrypt = require('bcryptjs');

async function seed() {
  try {
    const hashedPassword = await bcrypt.hash('password123', 10);

    await db.query('INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
      ['Admin Umrona', 'admin@umrona.com', '081288811459', hashedPassword, 'admin']);

    await db.query('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)',
      ['Umroh Grup (GIT)', 'umroh-grup', 'Program perjalanan umroh lengkap sesuai paket']);

    await db.query('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)',
      ['Umroh Plus', 'umroh-plus', 'Paket umroh dengan tambahan kunjungan wisata']);

    await db.query('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)',
      ['Haji Khusus', 'haji-khusus', 'Paket haji khusus dengan layanan premium']);

    const packages = [
      { name: 'PROGRAM UMROH AGUSTUS 2026', slug: 'program-umroh-agustus-2026', category_id: 1, price: 31900000, days: 9, nights: 8, featured: true },
      { name: 'PROGRAM UMROH SEPTEMBER 2026', slug: 'program-umroh-september-2026', category_id: 1, price: 31900000, days: 9, nights: 8, featured: true },
      { name: 'PROGRAM UMROH OKTOBER 2026', slug: 'program-umroh-oktober-2026', category_id: 1, price: 31900000, days: 9, nights: 8, featured: true },
      { name: 'PROGRAM UMROH DESEMBER 2026', slug: 'program-umroh-desember-2026', category_id: 1, price: 40000000, days: 10, nights: 9, featured: true },
      { name: 'UMROH PLUS TURKI', slug: 'umroh-plus-turki', category_id: 2, price: 45000000, days: 14, nights: 13, featured: true },
      { name: 'HAJI KHUSUS 2026', slug: 'haji-khusus-2026', category_id: 3, price: 250000000, days: 25, nights: 24, featured: true },
    ];

    for (const pkg of packages) {
      const [result] = await db.query(
        'INSERT INTO packages (category_id, name, slug, description, highlights, price, departure_city, duration_days, duration_nights, max_participants, hotel_makkah, hotel_madinah, airline, status, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [pkg.category_id, pkg.name, pkg.slug, `Paket ${pkg.name} dengan layanan lengkap`, 'Hotel bintang 5, Visa, Tiket Pesawat, City Tour, Muthawif', pkg.price, 'Jakarta', pkg.days, pkg.nights, 45, 'Hotel Makkah 5★', 'Hotel Madinah 5★', 'Saudi Airlines', 'active', pkg.featured]
      );

      await db.query(
        'INSERT INTO departure_dates (package_id, departure_date, return_date, available_slots) VALUES (?, ?, ?, ?)',
        [result.insertId, '2026-08-20', '2026-08-28', 45]
      );
      await db.query(
        'INSERT INTO departure_dates (package_id, departure_date, return_date, available_slots) VALUES (?, ?, ?, ?)',
        [result.insertId, '2026-09-02', '2026-09-10', 45]
      );
    }

    await db.query('INSERT INTO banners (title, image, sort_order) VALUES (?, ?, ?)', ['Umroh Agustus 2026', '/banner1.jpg', 1]);
    await db.query('INSERT INTO banners (title, image, sort_order) VALUES (?, ?, ?)', ['Umroh September 2026', '/banner2.jpg', 2]);

    await db.query('INSERT INTO branches (name, address, city, province, phone) VALUES (?, ?, ?, ?, ?)',
      ['Kantor Pusat Umrona', 'Greenwich Blok A no.7, Bsd, Kabupaten Tangerang, Banten 15331', 'Tangerang', 'Banten', '081288811459']);
    await db.query('INSERT INTO branches (name, address, city, province, phone) VALUES (?, ?, ?, ?, ?)',
      ['Kantor Perwakilan Jakarta', 'Jl. Sudirman No. 123, Jakarta Selatan', 'Jakarta', 'DKI Jakarta', '021-5551234']);

    await db.query('INSERT INTO faqs (category, question, answer, sort_order) VALUES (?, ?, ?, ?)',
      ['Umum', 'Apa itu Umrona?', 'Umrona adalah platform pemesanan umroh No 1 di Indonesia yang membantu mewujudkan impian perjalanan suci Anda.', 1]);
    await db.query('INSERT INTO faqs (category, question, answer, sort_order) VALUES (?, ?, ?, ?)',
      ['Umum', 'Bagaimana cara memesan umroh di Umrona?', 'Anda dapat memesan umroh di Umrona melalui aplikasi mobile atau website kami. Pilih paket yang diinginkan, pilih jadwal keberangkatan, lalu lakukan pemesanan.', 2]);
    await db.query('INSERT INTO faqs (category, question, answer, sort_order) VALUES (?, ?, ?, ?)',
      ['Pembayaran', 'Metode pembayaran apa yang diterima?', 'Kami menerima transfer bank, kartu kredit, dan e-wallet.', 3]);

    await db.query('INSERT INTO testimonials (name, rating, comment, is_active) VALUES (?, ?, ?, ?)',
      ['Ahmad Fauzi', 5, 'Alhamdulillah, perjalanan umroh dengan Umrona sangat nyaman dan terorganisir dengan baik. Hotel dan maskapai sesuai ekspektasi.', true]);
    await db.query('INSERT INTO testimonials (name, rating, comment, is_active) VALUES (?, ?, ?, ?)',
      ['Siti Rahmawati', 5, 'Pelayanan sangat memuaskan! Tour leader ramah dan muthawif membimbing dengan sabar. Pasti akan menggunakan Umrona lagi.', true]);
    await db.query('INSERT INTO testimonials (name, rating, comment, is_active) VALUES (?, ?, ?, ?)',
      ['Muhammad Rizky', 4, 'Harga terjangkau dengan fasilitas bintang 5. Proses pendaftaran mudah melalui aplikasi. Terima kasih Umrona!', true]);

    console.log('Seed data berhasil ditambahkan!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
