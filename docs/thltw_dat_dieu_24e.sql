-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Oct 05, 2026 at 02:02 AM
-- Server version: 8.4.3
-- PHP Version: 8.3.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `thltw_dat_dieu_24e`
--

-- --------------------------------------------------------

--
-- Table structure for table `banners`
--

CREATE TABLE `banners` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `link` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` int UNSIGNED NOT NULL DEFAULT '1',
  `position` enum('slideshow','advertise') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'slideshow',
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `image` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_by` int UNSIGNED NOT NULL DEFAULT '1',
  `updated_by` int UNSIGNED DEFAULT NULL,
  `status` tinyint UNSIGNED NOT NULL DEFAULT '2',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `banners`
--

INSERT INTO `banners` (`id`, `name`, `link`, `sort_order`, `position`, `description`, `image`, `created_by`, `updated_by`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 'Cơm nhà nấu - Ấm lòng cả nhà', '/san-pham', 1, 'slideshow', 'Bữa cơm gia đình đủ đầy, giao tận nơi.', 'banner-1.jpg', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(2, 'Combo gia đình tiết kiệm đến 20%', '/danh-muc/combo-com-gia-dinh', 2, 'slideshow', 'Combo 3-4 người, đủ món mặn, canh, rau.', 'banner-2.jpg', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(3, 'Món chay thanh đạm ngày rằm', '/danh-muc/com-chay', 3, 'slideshow', 'Thực đơn chay tươi mới mỗi ngày.', 'banner-3.jpg', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(4, 'Miễn phí giao hàng đơn từ 150.000đ', '/chinh-sach-giao-hang', 1, 'advertise', 'Áp dụng nội thành TP.HCM.', 'ads-1.jpg', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(5, 'Đặt cơm văn phòng theo tuần', '/lien-he', 2, 'advertise', 'Ưu đãi cho nhóm từ 10 suất.', 'ads-2.jpg', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `brands`
--

CREATE TABLE `brands` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` int UNSIGNED NOT NULL DEFAULT '0',
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_by` int UNSIGNED NOT NULL DEFAULT '1',
  `updated_by` int UNSIGNED DEFAULT NULL,
  `status` tinyint UNSIGNED NOT NULL DEFAULT '2',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `brands`
--

INSERT INTO `brands` (`id`, `name`, `slug`, `sort_order`, `description`, `image`, `created_by`, `updated_by`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 'Bếp Mẹ Nấu', 'bep-me-nau', 1, 'Món cơm nấu theo kiểu truyền thống của mẹ, đậm đà, vừa miệng cả nhà.', 'bep-me-nau.png', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(2, 'Cơm Nhà Sài Gòn', 'com-nha-sai-gon', 2, 'Hương vị miền Nam: kho quẹt, canh chua, cá kho tộ, thịt kho trứng.', 'com-nha-sai-gon.png', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(3, 'Hương Vị Miền Trung', 'huong-vi-mien-trung', 3, 'Các món cay nhẹ, đậm vị: cá kho riềng, rau muống xào tỏi, canh hến.', 'huong-vi-mien-trung.png', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(4, 'Bếp Chay An Lạc', 'bep-chay-an-lac', 4, 'Món chay thanh đạm, nấu từ đậu hũ, nấm và rau củ tươi.', 'bep-chay-an-lac.png', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `parent_id` int UNSIGNED NOT NULL DEFAULT '0',
  `sort_order` int UNSIGNED NOT NULL DEFAULT '1',
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `created_by` int UNSIGNED NOT NULL DEFAULT '1',
  `updated_by` int UNSIGNED DEFAULT NULL,
  `status` tinyint UNSIGNED NOT NULL DEFAULT '2',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `slug`, `image`, `parent_id`, `sort_order`, `description`, `created_by`, `updated_by`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 'Cơm thịt', 'com-thit', 'com-thit.jpg', 0, 1, 'Cơm với thịt kho, thịt rang, sườn nướng, thịt luộc chấm mắm tôm.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(2, 'Cơm gà', 'com-ga', 'com-ga.jpg', 0, 2, 'Gà kho gừng, gà rang sả ớt, gà chiên nước mắm ăn cùng cơm nóng.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(3, 'Cơm cá', 'com-ca', 'com-ca.jpg', 0, 3, 'Cá kho tộ, cá chiên sốt cà, cá thu sốt cà chua ăn kèm cơm.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(4, 'Cơm trứng - đậu hũ', 'com-trung-dau-hu', 'com-trung-dau-hu.jpg', 0, 4, 'Trứng chiên, đậu hũ sốt cà, đậu hũ nhồi thịt - bình dân, dễ ăn.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(5, 'Cơm chay', 'com-chay', 'com-chay.jpg', 0, 5, 'Món chay thanh đạm cho ngày rằm, mùng một hoặc người ăn kiêng.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(6, 'Combo cơm gia đình', 'combo-com-gia-dinh', 'combo.jpg', 0, 6, 'Phần ăn cho 3-4 người: cơm, 3 món mặn, canh và rau.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(7, 'Canh & Rau', 'canh-rau', 'canh-rau.jpg', 0, 7, 'Canh chua, canh rau củ, rau xào ăn kèm bữa cơm.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(8, 'Đồ uống', 'do-uong', 'do-uong.jpg', 0, 8, 'Trà đá, nước sâm, nước ép giải khát.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(9, 'Cơm chiên', 'com-chien', 'com-chien.jpg', 0, 9, 'Cơm chiên dương châu, cơm chiên trứng, cơm chiên cá mặn.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(10, 'Cơm tấm', 'com-tam', 'com-tam.jpg', 0, 10, 'Cơm tấm sườn bì chả, cơm tấm sườn trứng kiểu Sài Gòn.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(11, 'Cơm bò', 'com-bo', 'com-bo.jpg', 0, 11, 'Bò xào, bò lúc lắc, bò kho ăn cùng cơm nóng.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(12, 'Cơm hải sản', 'com-hai-san', 'com-hai-san.jpg', 0, 12, 'Tôm rim, mực xào, tôm rang muối ăn với cơm trắng.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(13, 'Món ăn kèm', 'mon-an-kem', 'mon-an-kem.jpg', 0, 13, 'Chả trứng, dưa chua, cà pháo, đồ chua ăn kèm cơm.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(14, 'Tráng miệng', 'trang-mieng', 'trang-mieng.jpg', 0, 14, 'Chè, sữa chua, trái cây tráng miệng sau bữa cơm.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `contacts`
--

CREATE TABLE `contacts` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` int UNSIGNED DEFAULT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content` mediumtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `replay_id` int UNSIGNED NOT NULL DEFAULT '0',
  `updated_by` int UNSIGNED DEFAULT NULL,
  `status` tinyint UNSIGNED NOT NULL DEFAULT '2',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contacts`
--

INSERT INTO `contacts` (`id`, `user_id`, `name`, `email`, `phone`, `title`, `content`, `replay_id`, `updated_by`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 2, 'Nguyễn Thị Lan', 'lan.nguyen@gmail.com', '0901234567', 'Hỏi đặt cơm cho công ty', 'Công ty mình có 20 người, muốn đặt cơm trưa hằng ngày thì giá thế nào ạ?', 0, NULL, 2, NULL, '2026-10-03 02:00:00', NULL),
(2, NULL, 'Hoàng Anh', 'hoanganh@gmail.com', '0955667788', 'Góp ý món ăn', 'Cơm sườn nướng rất ngon, mong quán thêm món canh khổ qua.', 0, NULL, 1, NULL, '2026-10-04 08:20:00', NULL),
(3, NULL, 'Bùi Thanh', 'thanh.bui@gmail.com', '0966778899', 'Hỏi về món chay', 'Quán có phục vụ món chay vào ngày rằm không?', 0, NULL, 2, NULL, '2026-10-05 00:10:00', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` smallint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `menus`
--

CREATE TABLE `menus` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `link` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `table_id` int UNSIGNED DEFAULT NULL,
  `type` enum('category','brand','topic','page','custom') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'custom',
  `created_by` int UNSIGNED NOT NULL DEFAULT '1',
  `updated_by` int UNSIGNED DEFAULT NULL,
  `status` tinyint UNSIGNED NOT NULL DEFAULT '2',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `position` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `parent_id` int NOT NULL DEFAULT '0',
  `sort_order` int NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `menus`
--

INSERT INTO `menus` (`id`, `name`, `link`, `table_id`, `type`, `created_by`, `updated_by`, `status`, `deleted_at`, `created_at`, `updated_at`, `position`, `parent_id`, `sort_order`) VALUES
(1, 'Trang chủ', '/', NULL, 'custom', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'mainmenu', 0, 1),
(2, 'Thực đơn', '/san-pham', NULL, 'custom', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'mainmenu', 0, 2),
(3, 'Cơm thịt', '/danh-muc/com-thit', 1, 'category', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'mainmenu', 2, 1),
(4, 'Cơm gà', '/danh-muc/com-ga', 2, 'category', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'mainmenu', 2, 2),
(5, 'Cơm cá', '/danh-muc/com-ca', 3, 'category', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'mainmenu', 2, 3),
(6, 'Combo gia đình', '/danh-muc/combo-com-gia-dinh', 6, 'category', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'mainmenu', 2, 4),
(7, 'Bài viết', '/bai-viet', NULL, 'custom', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'mainmenu', 0, 3),
(8, 'Giới thiệu', '/gioi-thieu', 4, 'page', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'mainmenu', 0, 4),
(9, 'Liên hệ', '/lien-he', NULL, 'custom', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'mainmenu', 0, 5),
(10, 'Chính sách giao hàng', '/chinh-sach-giao-hang', 5, 'page', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'footermenu', 0, 1),
(11, 'Công thức nấu ăn', '/chu-de/cong-thuc-nau-an', 1, 'topic', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL, 'footermenu', 0, 2);

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `orderdetail`
--

CREATE TABLE `orderdetail` (
  `id` bigint UNSIGNED NOT NULL,
  `order_id` int UNSIGNED NOT NULL,
  `product_id` int UNSIGNED NOT NULL,
  `price` double NOT NULL,
  `qty` int UNSIGNED NOT NULL,
  `amount` double NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orderdetail`
--

INSERT INTO `orderdetail` (`id`, `order_id`, `product_id`, `price`, `qty`, `amount`) VALUES
(1, 1, 11, 30000, 3, 90000),
(2, 1, 6, 48000, 1, 48000),
(3, 2, 2, 50000, 3, 150000),
(4, 3, 17, 209000, 3, 627000),
(5, 4, 3, 42000, 2, 84000),
(6, 4, 14, 40000, 3, 120000),
(7, 4, 21, 5000, 1, 5000),
(8, 5, 32, 18000, 2, 36000),
(9, 5, 19, 25000, 3, 75000),
(10, 6, 10, 55000, 2, 110000),
(11, 6, 21, 5000, 1, 5000),
(12, 7, 16, 159000, 3, 477000),
(13, 7, 6, 48000, 1, 48000),
(14, 8, 20, 15000, 1, 15000),
(15, 8, 26, 58000, 2, 116000),
(16, 9, 22, 40000, 1, 40000),
(17, 9, 16, 159000, 2, 318000),
(18, 9, 24, 52000, 3, 156000),
(19, 9, 3, 42000, 2, 84000),
(20, 10, 27, 65000, 3, 195000),
(21, 10, 25, 46000, 3, 138000),
(22, 10, 32, 18000, 2, 36000),
(23, 11, 22, 40000, 3, 120000),
(24, 11, 5, 48000, 3, 144000),
(25, 12, 26, 58000, 2, 116000),
(26, 12, 19, 25000, 3, 75000),
(27, 12, 18, 40000, 2, 80000),
(28, 12, 29, 60000, 2, 120000),
(29, 13, 11, 30000, 1, 30000),
(30, 14, 8, 52000, 1, 52000),
(31, 15, 4, 40000, 1, 40000),
(32, 15, 12, 32000, 1, 32000),
(33, 15, 22, 40000, 1, 40000),
(34, 15, 20, 15000, 1, 15000),
(35, 16, 17, 209000, 2, 418000),
(36, 16, 30, 20000, 3, 60000),
(37, 16, 25, 46000, 3, 138000),
(38, 17, 9, 50000, 2, 100000),
(39, 17, 29, 60000, 2, 120000),
(40, 18, 18, 40000, 1, 40000),
(41, 18, 30, 20000, 1, 20000),
(42, 19, 10, 55000, 1, 55000),
(43, 19, 3, 42000, 3, 126000),
(44, 19, 12, 32000, 1, 32000),
(45, 19, 11, 30000, 1, 30000),
(46, 20, 22, 40000, 1, 40000),
(47, 20, 17, 209000, 2, 418000),
(48, 21, 15, 38000, 2, 76000),
(49, 21, 24, 52000, 2, 104000),
(50, 21, 33, 22000, 1, 22000),
(51, 22, 29, 60000, 1, 60000),
(52, 22, 31, 12000, 1, 12000),
(53, 22, 27, 65000, 1, 65000),
(54, 23, 5, 48000, 3, 144000),
(55, 23, 24, 52000, 3, 156000),
(56, 23, 13, 38000, 3, 114000),
(57, 24, 17, 209000, 1, 209000),
(58, 24, 24, 52000, 2, 104000),
(59, 25, 10, 55000, 1, 55000),
(60, 25, 25, 46000, 1, 46000),
(61, 25, 2, 50000, 2, 100000),
(62, 26, 9, 50000, 3, 150000),
(63, 26, 15, 38000, 3, 114000),
(64, 26, 23, 42000, 3, 126000),
(65, 26, 7, 50000, 1, 50000),
(66, 27, 27, 65000, 2, 130000),
(67, 27, 15, 38000, 2, 76000),
(68, 28, 31, 12000, 3, 36000),
(69, 28, 16, 159000, 1, 159000),
(70, 29, 33, 22000, 3, 66000),
(71, 30, 13, 38000, 2, 76000),
(72, 30, 11, 30000, 3, 90000),
(73, 30, 1, 45000, 2, 90000),
(74, 31, 28, 58000, 1, 58000),
(75, 31, 13, 38000, 2, 76000),
(76, 31, 8, 52000, 3, 156000),
(77, 32, 28, 58000, 3, 174000),
(78, 32, 10, 55000, 3, 165000),
(79, 32, 33, 22000, 3, 66000),
(80, 33, 23, 42000, 1, 42000),
(81, 33, 27, 65000, 3, 195000),
(82, 34, 9, 50000, 1, 50000),
(83, 34, 17, 209000, 1, 209000),
(84, 34, 5, 48000, 2, 96000),
(85, 35, 26, 58000, 1, 58000),
(86, 35, 16, 159000, 3, 477000),
(87, 36, 27, 65000, 1, 65000),
(88, 36, 28, 58000, 2, 116000),
(89, 36, 31, 12000, 2, 24000),
(90, 37, 20, 15000, 2, 30000),
(91, 37, 7, 50000, 1, 50000),
(92, 38, 3, 42000, 3, 126000),
(93, 38, 17, 209000, 2, 418000),
(94, 38, 5, 48000, 2, 96000),
(95, 38, 12, 32000, 1, 32000),
(96, 39, 33, 22000, 3, 66000),
(97, 39, 21, 5000, 3, 15000),
(98, 39, 17, 209000, 3, 627000),
(99, 40, 9, 50000, 3, 150000),
(100, 40, 10, 55000, 1, 55000);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` int UNSIGNED NOT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `address` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `note` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `updated_by` int UNSIGNED DEFAULT NULL,
  `status` tinyint UNSIGNED NOT NULL DEFAULT '2',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `name`, `phone`, `email`, `address`, `note`, `updated_by`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 5, 'Phạm Minh Tuấn', '0944567890', 'tuan.pham@gmail.com', '9 Điện Biên Phủ, Bình Thạnh, TP.HCM', 'Khách hủy đơn', NULL, 0, NULL, '2026-09-20 04:13:00', '2026-09-20 04:13:00'),
(2, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', NULL, NULL, 3, NULL, '2026-09-20 03:28:00', '2026-09-20 03:28:00'),
(3, 5, 'Phạm Minh Tuấn', '0944567890', 'tuan.pham@gmail.com', '9 Điện Biên Phủ, Bình Thạnh, TP.HCM', NULL, NULL, 3, NULL, '2026-09-20 11:43:00', '2026-09-20 11:43:00'),
(4, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', 'Không hành', NULL, 3, NULL, '2026-09-21 05:04:00', '2026-09-21 05:04:00'),
(5, 2, 'Nguyễn Thị Lan', '0901234567', 'lan.nguyen@gmail.com', '12 Nguyễn Huệ, Quận 1, TP.HCM', 'Không hành', NULL, 3, NULL, '2026-09-21 05:42:00', '2026-09-21 05:42:00'),
(6, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Để ở bảo vệ tòa nhà', NULL, 3, NULL, '2026-09-22 04:36:00', '2026-09-22 04:36:00'),
(7, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Không hành', NULL, 3, NULL, '2026-09-22 11:32:00', '2026-09-22 11:32:00'),
(8, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', 'Giao trước 12h', NULL, 3, NULL, '2026-09-22 12:41:00', '2026-09-22 12:41:00'),
(9, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', 'Gọi trước khi giao', NULL, 3, NULL, '2026-09-23 05:49:00', '2026-09-23 05:49:00'),
(10, 5, 'Phạm Minh Tuấn', '0944567890', 'tuan.pham@gmail.com', '9 Điện Biên Phủ, Bình Thạnh, TP.HCM', 'Thêm đồ chua', NULL, 3, NULL, '2026-09-23 04:02:00', '2026-09-23 04:02:00'),
(11, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', NULL, NULL, 3, NULL, '2026-09-24 05:19:00', '2026-09-24 05:19:00'),
(12, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', NULL, NULL, 3, NULL, '2026-09-24 12:00:00', '2026-09-24 12:00:00'),
(13, 5, 'Phạm Minh Tuấn', '0944567890', 'tuan.pham@gmail.com', '9 Điện Biên Phủ, Bình Thạnh, TP.HCM', NULL, NULL, 3, NULL, '2026-09-24 03:30:00', '2026-09-24 03:30:00'),
(14, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', NULL, NULL, 3, NULL, '2026-09-25 11:08:00', '2026-09-25 11:08:00'),
(15, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Khách hủy đơn', NULL, 0, NULL, '2026-09-25 03:35:00', '2026-09-25 03:35:00'),
(16, 2, 'Nguyễn Thị Lan', '0901234567', 'lan.nguyen@gmail.com', '12 Nguyễn Huệ, Quận 1, TP.HCM', NULL, NULL, 3, NULL, '2026-09-26 12:31:00', '2026-09-26 12:31:00'),
(17, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', 'Ít cay giúp mình', NULL, 3, NULL, '2026-09-26 04:12:00', '2026-09-26 04:12:00'),
(18, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Ít cay giúp mình', NULL, 3, NULL, '2026-09-26 05:06:00', '2026-09-26 05:06:00'),
(19, 5, 'Phạm Minh Tuấn', '0944567890', 'tuan.pham@gmail.com', '9 Điện Biên Phủ, Bình Thạnh, TP.HCM', 'Ít cay giúp mình', NULL, 3, NULL, '2026-09-27 11:37:00', '2026-09-27 11:37:00'),
(20, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', 'Gọi trước khi giao', NULL, 3, NULL, '2026-09-27 05:30:00', '2026-09-27 05:30:00'),
(21, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', NULL, NULL, 3, NULL, '2026-09-28 03:15:00', '2026-09-28 03:15:00'),
(22, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', 'Khách hủy đơn', NULL, 0, NULL, '2026-09-28 11:53:00', '2026-09-28 11:53:00'),
(23, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Khách hủy đơn', NULL, 0, NULL, '2026-09-28 12:01:00', '2026-09-28 12:01:00'),
(24, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Khách hủy đơn', NULL, 0, NULL, '2026-09-29 10:09:00', '2026-09-29 10:09:00'),
(25, 5, 'Phạm Minh Tuấn', '0944567890', 'tuan.pham@gmail.com', '9 Điện Biên Phủ, Bình Thạnh, TP.HCM', NULL, NULL, 3, NULL, '2026-09-29 05:55:00', '2026-09-29 05:55:00'),
(26, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Giao trước 12h', NULL, 3, NULL, '2026-09-30 12:49:00', '2026-09-30 12:49:00'),
(27, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Thêm đồ chua', NULL, 3, NULL, '2026-09-30 05:37:00', '2026-09-30 05:37:00'),
(28, 2, 'Nguyễn Thị Lan', '0901234567', 'lan.nguyen@gmail.com', '12 Nguyễn Huệ, Quận 1, TP.HCM', 'Thêm nước mắm', NULL, 3, NULL, '2026-09-30 11:34:00', '2026-09-30 11:34:00'),
(29, 2, 'Nguyễn Thị Lan', '0901234567', 'lan.nguyen@gmail.com', '12 Nguyễn Huệ, Quận 1, TP.HCM', 'Thêm nước mắm', NULL, 3, NULL, '2026-10-01 05:56:00', '2026-10-01 05:56:00'),
(30, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Để ở bảo vệ tòa nhà', NULL, 3, NULL, '2026-10-01 11:49:00', '2026-10-01 11:49:00'),
(31, 2, 'Nguyễn Thị Lan', '0901234567', 'lan.nguyen@gmail.com', '12 Nguyễn Huệ, Quận 1, TP.HCM', 'Không hành', NULL, 3, NULL, '2026-10-02 04:42:00', '2026-10-02 04:42:00'),
(32, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Ít cay giúp mình', NULL, 3, NULL, '2026-10-02 11:14:00', '2026-10-02 11:14:00'),
(33, 2, 'Nguyễn Thị Lan', '0901234567', 'lan.nguyen@gmail.com', '12 Nguyễn Huệ, Quận 1, TP.HCM', NULL, NULL, 3, NULL, '2026-10-02 05:07:00', '2026-10-02 05:07:00'),
(34, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', 'Không hành', NULL, 3, NULL, '2026-10-03 04:26:00', '2026-10-03 04:26:00'),
(35, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Gọi trước khi giao', NULL, 3, NULL, '2026-10-03 10:46:00', '2026-10-03 10:46:00'),
(36, 2, 'Nguyễn Thị Lan', '0901234567', 'lan.nguyen@gmail.com', '12 Nguyễn Huệ, Quận 1, TP.HCM', 'Để ở bảo vệ tòa nhà', NULL, 3, NULL, '2026-10-04 03:06:00', '2026-10-04 03:06:00'),
(37, 5, 'Phạm Minh Tuấn', '0944567890', 'tuan.pham@gmail.com', '9 Điện Biên Phủ, Bình Thạnh, TP.HCM', 'Khách hủy đơn', NULL, 0, NULL, '2026-10-04 11:24:00', '2026-10-04 11:24:00'),
(38, 3, 'Trần Văn Hùng', '0912345678', 'hung.tran@gmail.com', '45 Lê Lợi, Quận 3, TP.HCM', 'Giao trước 12h', NULL, 2, NULL, '2026-10-04 03:36:00', '2026-10-04 03:36:00'),
(39, 2, 'Nguyễn Thị Lan', '0901234567', 'lan.nguyen@gmail.com', '12 Nguyễn Huệ, Quận 1, TP.HCM', 'Thêm nước mắm', NULL, 2, NULL, '2026-10-05 05:07:00', '2026-10-05 05:07:00'),
(40, 4, 'Lê Thu Hà', '0933456789', 'ha.le@gmail.com', '78 Trần Hưng Đạo, Quận 5, TP.HCM', 'Thêm đồ chua', NULL, 2, NULL, '2026-10-05 10:09:00', '2026-10-05 10:09:00');

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `posts`
--

CREATE TABLE `posts` (
  `id` bigint UNSIGNED NOT NULL,
  `topic_id` int UNSIGNED DEFAULT NULL,
  `title` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `detail` mediumtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `post_type` enum('post','page') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'post',
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `created_by` int UNSIGNED NOT NULL DEFAULT '1',
  `updated_by` int UNSIGNED DEFAULT NULL,
  `status` tinyint UNSIGNED NOT NULL DEFAULT '2',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `posts`
--

INSERT INTO `posts` (`id`, `topic_id`, `title`, `slug`, `detail`, `image`, `post_type`, `description`, `created_by`, `updated_by`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 1, 'Cách kho thịt trứng mềm rục, nước màu đẹp', 'cach-kho-thit-trung', 'Dùng thịt ba rọi, thắng đường làm nước màu, kho lửa nhỏ với nước dừa tươi khoảng 45 phút. Cho trứng luộc vào khi thịt đã mềm để trứng thấm vị.', 'thit-kho-trung-post.jpg', 'post', 'Bí quyết kho thịt trứng đúng điệu.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(2, 2, '5 mẹo giữ cơm nóng và dẻo khi giao hàng', 'meo-giu-com-nong', 'Dùng hộp giữ nhiệt, đóng gói cơm riêng với thức ăn, thêm lớp lá chuối hoặc giấy bạc để giữ ẩm và mùi thơm.', 'meo-giu-com.jpg', 'post', 'Mẹo đóng gói cơm giao hàng.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(3, 3, 'Khai trương combo gia đình - giảm 20%', 'khai-truong-combo-gia-dinh', 'Từ ngày 05/10/2026, quán áp dụng ưu đãi 20% cho tất cả combo gia đình 3-4 người trong tuần đầu.', 'khuyen-mai.jpg', 'post', 'Ưu đãi combo gia đình.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(4, NULL, 'Giới thiệu', 'gioi-thieu', 'Cơm Gia Đình là quán cơm nhà nấu với nguyên liệu tươi mỗi ngày, mang hương vị bữa cơm của mẹ đến từng nhà.', 'gioi-thieu.jpg', 'page', 'Về chúng tôi.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(5, NULL, 'Chính sách giao hàng', 'chinh-sach-giao-hang', 'Giao hàng nội thành TP.HCM trong 30-45 phút. Miễn phí cho đơn từ 150.000đ, các đơn còn lại phí 15.000đ.', 'giao-hang.jpg', 'page', 'Thông tin giao hàng.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` bigint UNSIGNED NOT NULL,
  `category_id` int UNSIGNED NOT NULL,
  `brand_id` int UNSIGNED NOT NULL,
  `name` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `price_buy` double NOT NULL,
  `price_sale` double DEFAULT NULL,
  `image` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `qty` int UNSIGNED NOT NULL,
  `detail` mediumtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `created_by` int UNSIGNED NOT NULL DEFAULT '1',
  `updated_by` int UNSIGNED DEFAULT NULL,
  `status` tinyint UNSIGNED NOT NULL DEFAULT '2',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `category_id`, `brand_id`, `name`, `slug`, `price_buy`, `price_sale`, `image`, `qty`, `detail`, `description`, `created_by`, `updated_by`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 'Cơm thịt kho trứng', 'com-thit-kho-trung', 28000, 45000, 'thit-kho-trung.jpg', 100, 'Thịt ba rọi kho nước dừa mềm rục cùng trứng vịt, ăn kèm cơm trắng dẻo và dưa chua.', 'Thịt kho trứng kiểu miền Nam', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(2, 1, 1, 'Cơm sườn nướng', 'com-suon-nuong', 30000, 50000, 'suon-nuong.jpg', 80, 'Sườn cốt lết ướp sả mật ong, nướng than thơm lừng, kèm trứng ốp la, dưa leo và nước mắm.', 'Sườn nướng sả thơm', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(3, 1, 1, 'Cơm thịt rang cháy cạnh', 'com-thit-rang-chay-canh', 26000, 42000, 'thit-rang.jpg', 90, 'Thịt ba chỉ rang mặn ngọt cháy cạnh, ăn với cơm nóng và rau luộc.', 'Thịt rang đậm đà', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(4, 1, 3, 'Cơm thịt luộc mắm tôm', 'com-thit-luoc-mam-tom', 25000, 40000, 'thit-luoc.jpg', 60, 'Thịt luộc thái mỏng chấm mắm tôm chanh ớt, kèm rau sống và bún.', 'Món dân dã miền Bắc', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(5, 2, 1, 'Cơm gà kho gừng', 'com-ga-kho-gung', 30000, 48000, 'ga-kho-gung.jpg', 80, 'Đùi gà kho gừng đậm vị, thấm sốt, ăn kèm cơm trắng và dưa leo.', 'Gà kho gừng truyền thống', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(6, 2, 3, 'Cơm gà rang sả ớt', 'com-ga-rang-sa-ot', 30000, 48000, 'ga-rang-sa-ot.jpg', 70, 'Gà ta rang sả ớt thơm cay nhẹ, da giòn, thịt ngọt, ăn kèm canh rau.', 'Gà rang sả ớt miền Trung', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(7, 2, 2, 'Cơm gà chiên nước mắm', 'com-ga-chien-nuoc-mam', 31000, 50000, 'ga-chien-nuoc-mam.jpg', 75, 'Cánh gà chiên giòn tẩm nước mắm tỏi ớt, ăn cùng cơm và đồ chua.', 'Gà chiên nước mắm tỏi', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(8, 3, 2, 'Cơm cá kho tộ', 'com-ca-kho-to', 32000, 52000, 'ca-kho-to.jpg', 60, 'Cá basa kho tộ nước màu dừa, tiêu xanh, ăn kèm canh chua và cơm nóng.', 'Cá kho tộ đậm đà', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(9, 3, 3, 'Cơm cá kho riềng', 'com-ca-kho-rieng', 30000, 50000, 'ca-kho-rieng.jpg', 55, 'Cá trích kho riềng sả, vị cay nồng đặc trưng miền Trung, ăn rất đưa cơm.', 'Cá kho riềng', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(10, 3, 1, 'Cơm cá thu sốt cà', 'com-ca-thu-sot-ca', 34000, 55000, 'ca-thu-sot-ca.jpg', 50, 'Cá thu chiên vàng rim sốt cà chua, thơm chua ngọt, kèm rau muống luộc.', 'Cá thu sốt cà chua', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(11, 4, 1, 'Cơm trứng chiên hành', 'com-trung-chien-hanh', 15000, 30000, 'trung-chien.jpg', 120, 'Trứng gà chiên hành lá vàng ươm, ăn kèm canh rau và nước mắm tỏi.', 'Món nhanh gọn, tiết kiệm', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(12, 4, 2, 'Cơm đậu hũ sốt cà', 'com-dau-hu-sot-ca', 16000, 32000, 'dau-hu-sot-ca.jpg', 100, 'Đậu hũ chiên giòn sốt cà chua hành lá, ăn cùng cơm trắng.', 'Đậu hũ sốt cà chua', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(13, 4, 1, 'Cơm đậu hũ nhồi thịt', 'com-dau-hu-nhoi-thit', 20000, 38000, 'dau-hu-nhoi-thit.jpg', 70, 'Đậu hũ nhồi thịt heo bằm rim sốt cà, thơm mềm đậm đà.', 'Đậu hũ nhồi thịt sốt cà', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(14, 5, 4, 'Cơm chay nấm kho tiêu', 'com-chay-nam-kho-tieu', 22000, 40000, 'chay-nam-kho-tieu.jpg', 60, 'Nấm đùi gà kho tiêu cay nhẹ, kèm đậu hũ chiên và rau xào chay.', 'Nấm kho tiêu chay', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(15, 5, 4, 'Cơm chay đậu hũ kho nấm', 'com-chay-dau-hu-kho-nam', 20000, 38000, 'chay-dau-hu-kho-nam.jpg', 60, 'Đậu hũ non kho nấm rơm, nước sốt sánh, ăn kèm cải xào.', 'Đậu hũ kho nấm chay', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(16, 6, 1, 'Combo gia đình 3 người', 'combo-gia-dinh-3-nguoi', 100000, 159000, 'combo-3.jpg', 40, 'Cơm trắng, thịt kho trứng, cá kho tộ, rau muống xào tỏi, canh chua cho 3 người.', 'Combo 3 món + canh', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(17, 6, 1, 'Combo gia đình 4 người', 'combo-gia-dinh-4-nguoi', 130000, 209000, 'combo-4.jpg', 40, 'Cơm trắng, sườn nướng, gà kho gừng, đậu hũ sốt cà, canh rau củ cho 4 người.', 'Combo 4 món + canh', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(18, 7, 2, 'Canh chua cá lóc', 'canh-chua-ca-loc', 25000, 40000, 'canh-chua.jpg', 50, 'Canh chua cá lóc thơm, dọc mùng, cà chua, bạc hà, nấu theo kiểu miền Tây.', 'Canh chua miền Nam', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(19, 7, 1, 'Rau muống xào tỏi', 'rau-muong-xao-toi', 12000, 25000, 'rau-muong-xao-toi.jpg', 100, 'Rau muống xanh giòn xào tỏi lửa lớn, thơm nồng.', 'Rau xanh ăn kèm', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(20, 8, 1, 'Nước sâm mát', 'nuoc-sam-mat', 6000, 15000, 'nuoc-sam.jpg', 150, 'Nước sâm nấu từ rễ tranh, lá dứa, la hán quả, giải nhiệt.', 'Nước giải khát', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(21, 8, 1, 'Trà đá', 'tra-da', 2000, 5000, 'tra-da.jpg', 300, 'Trà đá truyền thống, miễn phí tại quán, bán lẻ khi mua mang đi.', 'Trà đá', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(22, 9, 1, 'Cơm chiên dương châu', 'com-chien-duong-chau', 24000, 40000, 'com-chien-duong-chau.jpg', 90, 'Cơm chiên tôm, xúc xích, trứng, đậu Hà Lan và cà rốt, hạt cơm tơi vàng.', 'Cơm chiên dương châu', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(23, 9, 2, 'Cơm chiên cá mặn', 'com-chien-ca-man', 25000, 42000, 'com-chien-ca-man.jpg', 70, 'Cơm chiên cùng cá mặn thơm, trứng và hành lá, ăn kèm dưa leo.', 'Cơm chiên cá mặn', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(24, 10, 2, 'Cơm tấm sườn bì chả', 'com-tam-suon-bi-cha', 32000, 52000, 'com-tam-suon-bi-cha.jpg', 80, 'Sườn nướng, bì thính và chả trứng hấp ăn với cơm tấm và nước mắm chua ngọt.', 'Cơm tấm đầy đủ', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(25, 10, 2, 'Cơm tấm sườn trứng', 'com-tam-suon-trung', 28000, 46000, 'com-tam-suon-trung.jpg', 80, 'Sườn nướng mật ong và trứng ốp la trên đĩa cơm tấm, kèm đồ chua.', 'Cơm tấm sườn trứng', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(26, 11, 1, 'Cơm bò xào hành tây', 'com-bo-xao-hanh-tay', 35000, 58000, 'bo-xao-hanh-tay.jpg', 60, 'Bò xào hành tây lửa lớn mềm ngọt, ăn kèm cơm và canh rau.', 'Bò xào hành tây', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(27, 11, 2, 'Cơm bò lúc lắc', 'com-bo-luc-lac', 40000, 65000, 'bo-luc-lac.jpg', 50, 'Bò cắt hạt lúc lắc tỏi, ớt chuông, ăn cùng cơm và rau xà lách.', 'Bò lúc lắc', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(28, 12, 2, 'Cơm tôm rim thịt', 'com-tom-rim-thit', 36000, 58000, 'tom-rim-thit.jpg', 55, 'Tôm rim mặn ngọt cùng thịt ba rọi, nước sốt sánh, rất đưa cơm.', 'Tôm rim thịt', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(29, 12, 3, 'Cơm mực xào sa tế', 'com-muc-xao-sa-te', 38000, 60000, 'muc-xao-sa-te.jpg', 45, 'Mực tươi xào sa tế cay nhẹ, hành tây và ớt chuông, ăn kèm cơm trắng.', 'Mực xào sa tế', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(30, 13, 1, 'Chả trứng hấp', 'cha-trung-hap', 10000, 20000, 'cha-trung.jpg', 100, 'Chả trứng thịt heo bằm hấp mềm, ăn kèm cơm hoặc cơm tấm.', 'Chả trứng', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(31, 13, 3, 'Dưa chua cà pháo', 'dua-chua-ca-phao', 5000, 12000, 'dua-chua.jpg', 150, 'Dưa cải chua và cà pháo muối giòn, giúp bữa cơm đỡ ngấy.', 'Đồ chua ăn kèm', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(32, 14, 1, 'Chè đậu xanh', 'che-dau-xanh', 8000, 18000, 'che-dau-xanh.jpg', 80, 'Chè đậu xanh nấu mềm, nước cốt dừa béo nhẹ, dùng lạnh.', 'Chè đậu xanh', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(33, 14, 1, 'Sữa chua nếp cẩm', 'sua-chua-nep-cam', 10000, 22000, 'sua-chua-nep-cam.jpg', 60, 'Sữa chua tự làm ăn cùng nếp cẩm dẻo thơm.', 'Sữa chua nếp cẩm', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `topics`
--

CREATE TABLE `topics` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` int UNSIGNED NOT NULL DEFAULT '1',
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `created_by` int UNSIGNED NOT NULL DEFAULT '1',
  `updated_by` int UNSIGNED DEFAULT NULL,
  `status` tinyint UNSIGNED NOT NULL DEFAULT '2',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `topics`
--

INSERT INTO `topics` (`id`, `name`, `slug`, `sort_order`, `description`, `created_by`, `updated_by`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 'Công thức nấu ăn', 'cong-thuc-nau-an', 1, 'Chia sẻ cách nấu các món cơm gia đình.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(2, 'Mẹo vào bếp', 'meo-vao-bep', 2, 'Mẹo nấu ăn, bảo quản thực phẩm.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL),
(3, 'Tin tức & khuyến mãi', 'tin-tuc-khuyen-mai', 3, 'Thông tin ưu đãi và hoạt động của quán.', 1, NULL, 1, NULL, '2026-10-05 01:00:00', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Quản trị viên', 'admin@comgiadinh.vn', '2026-10-05 01:00:00', '$2y$10$Bta2XF3Syzxc0SKf3ehQVOIKKfRhEdUsXAOYrNXOD1NrA6mX5VwGW', NULL, '2026-10-05 01:00:00', '2026-10-05 01:00:00'),
(2, 'Nguyễn Thị Lan', 'lan.nguyen@gmail.com', '2026-10-05 01:00:00', '$2y$10$Bta2XF3Syzxc0SKf3ehQVOIKKfRhEdUsXAOYrNXOD1NrA6mX5VwGW', NULL, '2026-10-05 01:00:00', '2026-10-05 01:00:00'),
(3, 'Trần Văn Hùng', 'hung.tran@gmail.com', '2026-10-05 01:00:00', '$2y$10$Bta2XF3Syzxc0SKf3ehQVOIKKfRhEdUsXAOYrNXOD1NrA6mX5VwGW', NULL, '2026-10-05 01:00:00', '2026-10-05 01:00:00'),
(4, 'Lê Thu Hà', 'ha.le@gmail.com', '2026-10-05 01:00:00', '$2y$10$Bta2XF3Syzxc0SKf3ehQVOIKKfRhEdUsXAOYrNXOD1NrA6mX5VwGW', NULL, '2026-10-05 01:00:00', '2026-10-05 01:00:00'),
(5, 'Phạm Minh Tuấn', 'tuan.pham@gmail.com', '2026-10-05 01:00:00', '$2y$10$Bta2XF3Syzxc0SKf3ehQVOIKKfRhEdUsXAOYrNXOD1NrA6mX5VwGW', NULL, '2026-10-05 01:00:00', '2026-10-05 01:00:00');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `banners`
--
ALTER TABLE `banners`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `brands`
--
ALTER TABLE `brands`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `brand_name_unique` (`name`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  ADD KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `menus`
--
ALTER TABLE `menus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orderdetail`
--
ALTER TABLE `orderdetail`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `topics`
--
ALTER TABLE `topics`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `banners`
--
ALTER TABLE `banners`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `brands`
--
ALTER TABLE `brands`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `menus`
--
ALTER TABLE `menus`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `orderdetail`
--
ALTER TABLE `orderdetail`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=101;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT for table `posts`
--
ALTER TABLE `posts`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `topics`
--
ALTER TABLE `topics`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
