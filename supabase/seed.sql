-- Vexio Dummy Seed Data (Indonesia)

INSERT INTO users (id, name, email, password_hash, phone, role) VALUES
  ('11111111-1111-1111-1111-111111111101', 'Andi Pratama', 'andi@komunitas.id', 'hashed_demo_123', '081234567890', 'CUSTOMER'),
  ('11111111-1111-1111-1111-111111111102', 'Budi Santoso', 'budi@bandunggarment.id', 'hashed_demo_123', '081398765432', 'VENDOR'),
  ('11111111-1111-1111-1111-111111111103', 'Rina Wijaya', 'rina@surabayaapparel.id', 'hashed_demo_123', '085712349876', 'VENDOR'),
  ('11111111-1111-1111-1111-111111111104', 'Bagus Setiawan', 'bagus@jogjasandang.id', 'hashed_demo_123', '081223344556', 'VENDOR'),
  ('11111111-1111-1111-1111-111111111105', 'Hendra Siregar', 'hendra@medankonveksi.id', 'hashed_demo_123', '081377889900', 'VENDOR'),
  ('11111111-1111-1111-1111-111111111106', 'Fajar Daeng', 'fajar@makassarapparel.id', 'hashed_demo_123', '085244556677', 'VENDOR'),
  ('11111111-1111-1111-1111-111111111199', 'Admin Vexio', 'admin@vexio.id', 'hashed_demo_123', '081100009999', 'SUPER_ADMIN')
ON CONFLICT (id) DO NOTHING;

INSERT INTO convections (id, user_id, shop_name, province, city, address, description, bank_account, is_verified) VALUES
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111102', 'Bandung Velocity Garment', 'Jawa Barat', 'Bandung', 'Jl. Cigondewah Rahayu No. 45, Bandung', 'Spesialis jersey printing sublimasi, kaos combed 24s, dan jaket komunitas.', 'BCA 1390458821 a.n. Bandung Velocity', true),
  ('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111103', 'Surabaya Pro Stitch', 'Jawa Timur', 'Surabaya', 'Jl. Rungkut Industri III No. 12, Surabaya', 'Konveksi seragam kerja PDH/PDL, polo shirt bordir komputer, dan wearpack.', 'Mandiri 14200998123 a.n. Surabaya Pro Stitch', true),
  ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111104', 'Jogja Karya Sandang', 'DI Yogyakarta', 'Yogyakarta', 'Jl. Magelang KM 6, Sleman, Yogyakarta', 'Produksi kaos event kampus, totebag kanvas, dan hoodie fleece premium.', 'BNI 0821334455 a.n. Jogja Karya Sandang', true),
  ('22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111105', 'Medan Jaya Konveksi', 'Sumatera Utara', 'Medan', 'Jl. Gatot Subroto No. 88, Medan', 'Vendor konveksi Sumatera untuk jersey futsal, kemeja organisasi, dan jaket.', 'BRI 005101223344 a.n. Medan Jaya Konveksi', false),
  ('22222222-2222-2222-2222-222222222205', '11111111-1111-1111-1111-111111111106', 'Makassar Timur Apparel', 'Sulawesi Selatan', 'Makassar', 'Jl. Pettarani No. 21, Makassar', 'Melayani pemesanan kaos olahraga, seragam instansi, dan jersey tim Indonesia Timur.', 'BCA 7890123456 a.n. Makassar Timur', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO categories (id, name, slug) VALUES
  ('33333333-3333-3333-3333-333333333301', 'Jersey Sports', 'jersey-sports'),
  ('33333333-3333-3333-3333-333333333302', 'Kaos & Tee', 'kaos-tee'),
  ('33333333-3333-3333-3333-333333333303', 'Jaket & Hoodie', 'jaket-hoodie'),
  ('33333333-3333-3333-3333-333333333304', 'Kemeja PDH/PDL', 'kemeja-pdh')
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, convection_id, category_id, name, description, price, min_order, image_url, is_active) VALUES
  ('44444444-4444-4444-4444-444444444401', '22222222-2222-2222-2222-222222222201', '33333333-3333-3333-3333-333333333301', 'Jersey Pro Dryfit Full Printing', 'Bahan Milano / Brazil anti-UV, tinta sublimasi Epson original, jahitan rantai rapi.', 115000, 12, '/images/online-jersey-1.webp', true),
  ('44444444-4444-4444-4444-444444444402', '22222222-2222-2222-2222-222222222201', '33333333-3333-3333-3333-333333333301', 'Jersey Basket & Training Set', 'Dryfit breathable ringan dengan kerah V-neck rib elastis dan nomor punggung tajam.', 135000, 12, '/images/online-jersey-2.webp', true),
  ('44444444-4444-4444-4444-444444444403', '22222222-2222-2222-2222-222222222202', '33333333-3333-3333-3333-333333333304', 'Kemeja PDH Organisasi American Drill', 'Kain American Drill grade A, bordir komputer presisi hingga 3 titik, saku fungsional.', 125000, 20, '/images/online-jersey-3.webp', true),
  ('44444444-4444-4444-4444-444444444404', '22222222-2222-2222-2222-222222222203', '33333333-3333-3333-3333-333333333302', 'Kaos Event Cotton Combed 24s', '100% Cotton Combed 24s reaktif, sablon plastisol / DTF tahan cuci, cocok untuk panitia.', 68000, 24, '/images/athlete-action.webp', true),
  ('44444444-4444-4444-4444-444444444405', '22222222-2222-2222-2222-222222222201', '33333333-3333-3333-3333-333333333303', 'Tracktop & Jaket Tim Parasut Taslan', 'Outer Taslan waterproof dengan puring jala adem, resleting YKK, custom logo bordir.', 185000, 15, '/images/masked-athlete.webp', true),
  ('44444444-4444-4444-4444-444444444406', '22222222-2222-2222-2222-222222222205', '33333333-3333-3333-3333-333333333301', 'Jersey Futsal & Running Custom', 'Pengiriman cepat area Indonesia Timur, free konsultasi ukuran S sampai 3XL.', 110000, 10, '/images/workshop-craft.webp', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO orders (id, order_code, customer_id, convection_id, total_amount, notes, status) VALUES
  ('55555555-5555-5555-5555-555555555501', 'ORD-202611-001', '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222201', 2875000, 'Tim Futsal Informatika, tambah nama punggung masing-masing.', 'COMPLETED'),
  ('55555555-5555-5555-5555-555555555502', 'ORD-202611-002', '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222201', 2775000, 'Jaket panitia seminar nasional.', 'PROCESSING')
ON CONFLICT (id) DO NOTHING;

INSERT INTO order_items (id, order_id, product_id, size_detail, quantity, unit_price, subtotal) VALUES
  ('66666666-6666-6666-6666-666666666601', '55555555-5555-5555-5555-555555555501', '44444444-4444-4444-4444-444444444401', 'M: 10, L: 10, XL: 5', 25, 115000, 2875000),
  ('66666666-6666-6666-6666-666666666602', '55555555-5555-5555-5555-555555555502', '44444444-4444-4444-4444-444444444405', 'M: 5, L: 7, XL: 3', 15, 185000, 2775000)
ON CONFLICT (id) DO NOTHING;

INSERT INTO invoices (id, invoice_number, order_id, convection_id, total_amount, payment_status, payment_proof_url, paid_at) VALUES
  ('77777777-7777-7777-7777-777777777701', 'INV-2026-001', '55555555-5555-5555-5555-555555555501', '22222222-2222-2222-2222-222222222201', 2875000, 'PAID', '/images/workshop-craft.webp', now()),
  ('77777777-7777-7777-7777-777777777702', 'INV-2026-002', '55555555-5555-5555-5555-555555555502', '22222222-2222-2222-2222-222222222201', 2775000, 'WAITING_VERIFICATION', '/images/workshop-craft.webp', NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO financial_records (id, convection_id, invoice_id, type, category, amount, description, record_date) VALUES
  ('88888888-8888-8888-8888-888888888801', '22222222-2222-2222-2222-222222222201', '77777777-7777-7777-7777-777777777701', 'INCOME', 'Penjualan', 2875000, 'Pelunasan otomatis INV-2026-001 (Jersey Pro Dryfit)', '2026-11-18'),
  ('88888888-8888-8888-8888-888888888802', '22222222-2222-2222-2222-222222222201', NULL, 'EXPENSE', 'Bahan Baku', 1150000, 'Pembelian kain dryfit Milano 25 yard + kertas sublim', '2026-11-19'),
  ('88888888-8888-8888-8888-888888888803', '22222222-2222-2222-2222-222222222201', NULL, 'EXPENSE', 'Operasional', 420000, 'Ongkos jahit borongan & listrik workshop', '2026-11-21')
ON CONFLICT (id) DO NOTHING;
