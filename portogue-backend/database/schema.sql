CREATE DATABASE IF NOT EXISTS porto CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE porto;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(120) NOT NULL,
  role ENUM('admin') NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS profile (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  headline VARCHAR(220) NOT NULL,
  summary TEXT NOT NULL,
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(80) NULL,
  location VARCHAR(160) NULL,
  avatar_url TEXT NULL,
  cv_url TEXT NULL,
  github_url TEXT NULL,
  linkedin_url TEXT NULL,
  instagram_url TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  slug VARCHAR(220) NOT NULL UNIQUE,
  description TEXT NOT NULL,
  image_url TEXT NULL,
  demo_url TEXT NULL,
  github_url TEXT NULL,
  tech_stack LONGTEXT NULL,
  status ENUM('draft', 'published') NOT NULL DEFAULT 'published',
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  subject VARCHAR(180) NOT NULL DEFAULT 'Pesan dari portfolio',
  message TEXT NOT NULL,
  status ENUM('unread', 'read', 'archived') NOT NULL DEFAULT 'unread',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO users (username, password_hash, name, role)
VALUES ('admin', 'e685e60141f44a3dbe9481eca97b347f3a417937acc429d2d5d2ea678d8eb6c3', 'Administrator', 'admin')
ON DUPLICATE KEY UPDATE username = username;

INSERT INTO profile (id, name, headline, summary, email, phone, location, avatar_url, cv_url, github_url, linkedin_url, instagram_url)
VALUES (
  1,
  'Danang Nurdiansyah',
  'Fullstack Developer yang membangun web app dari antarmuka React, REST API Node.js/Express, sampai database MySQL.',
  'Saya berfokus pada pengembangan website end-to-end: antarmuka yang bersih, pengalaman pengguna yang nyaman, backend yang terstruktur, integrasi REST API, dan penyimpanan data berbasis MySQL. Stack utama saya mencakup React, TypeScript, Tailwind CSS, Node.js, Express, REST API, MySQL, Git, dan Vite.',
  'danang@example.com',
  '+62 812-0000-0000',
  'Indonesia',
  'https://api.dicebear.com/9.x/notionists/svg?seed=Danang',
  '#',
  '#',
  '#',
  '#'
)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  headline = VALUES(headline),
  summary = VALUES(summary),
  email = VALUES(email),
  phone = VALUES(phone),
  location = VALUES(location),
  avatar_url = VALUES(avatar_url),
  cv_url = VALUES(cv_url),
  github_url = VALUES(github_url),
  linkedin_url = VALUES(linkedin_url),
  instagram_url = VALUES(instagram_url);

DELETE FROM projects
WHERE slug IN (
  'fullstack-portfolio-cms',
  'admin-dashboard-crud-system',
  'rest-api-mysql-backend',
  'interactive-landing-experience'
);

INSERT INTO projects (title, slug, description, image_url, demo_url, github_url, tech_stack, status, is_featured, sort_order)
VALUES
('Personal Portfolio Web App', 'personal-portfolio-web-app', 'Website portofolio fullstack dengan landing page interaktif, halaman profil, daftar proyek dinamis, form kontak, REST API, autentikasi, dan penyimpanan data menggunakan MySQL.', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80', '#', '#', '["React", "TypeScript", "Node.js", "Express", "MySQL"]', 'published', 1, 1),
('Product Catalog Web App', 'product-catalog-web-app', 'Aplikasi katalog produk berbasis web dengan daftar produk, halaman detail, pencarian, filter kategori, form inquiry, API produk, dan penyimpanan data agar konten mudah diperbarui.', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80', '#', '#', '["React", "Tailwind CSS", "Express", "MySQL"]', 'published', 1, 2),
('Content Management API Service', 'content-management-api-service', 'Backend service untuk mengelola data konten aplikasi, mulai dari endpoint publik, endpoint terproteksi, validasi request, autentikasi token, query MySQL, hingga response helper yang konsisten.', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80', '#', '#', '["Node.js", "Express", "JWT", "MySQL"]', 'published', 0, 3),
('Company Profile Landing Page', 'company-profile-landing-page', 'Landing page responsif untuk memperkenalkan layanan, menampilkan section hero, benefit, portfolio, CTA, dan contact form dengan visual clean serta animasi ringan.', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80', '#', '#', '["React", "TypeScript", "Tailwind CSS", "Framer Motion"]', 'published', 0, 4)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  description = VALUES(description),
  image_url = VALUES(image_url),
  demo_url = VALUES(demo_url),
  github_url = VALUES(github_url),
  tech_stack = VALUES(tech_stack),
  status = VALUES(status),
  is_featured = VALUES(is_featured),
  sort_order = VALUES(sort_order);
