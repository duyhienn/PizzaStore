-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 15, 2024 at 06:31 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `laraveldb`
--

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `order_id` varchar(255) NOT NULL,
  `menu_item_id` varchar(255) NOT NULL,
  `size` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`size`)),
  `ingredients` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`ingredients`)),
  `image` varchar(255) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` double NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `menu_item_id`, `size`, `ingredients`, `image`, `quantity`, `price`, `created_at`, `updated_at`) VALUES
(1, '1', '39', '{\"size_id\":1,\"size_name\":\"Small\",\"price\":21}', '[{\"id\":14,\"menu_item_id\":\"39\",\"ingredient_id\":\"7\",\"price\":1,\"ingredient\":{\"id\":7,\"name\":\"Tomato\",\"image\":\"http:\\/\\/127.0.0.1:8000\\/storage\\/images\\/ingredients\\/tomato-1731298240.png\"}},{\"id\":15,\"menu_item_id\":\"39\",\"ingredient_id\":\"5\",\"price\":2,\"ingredient\":{\"id\":5,\"name\":\"Roasted red onion\",\"image\":\"http:\\/\\/127.0.0.1:8000\\/storage\\/images\\/ingredients\\/roasted-red-onion-1731298192.png\"}},{\"id\":16,\"menu_item_id\":\"39\",\"ingredient_id\":\"9\",\"price\":3,\"ingredient\":{\"id\":9,\"name\":\"Shrimp\",\"image\":\"http:\\/\\/127.0.0.1:8000\\/storage\\/images\\/ingredients\\/shrimp-1731298275.png\"}}]', 'http://127.0.0.1:8000/storage/images/order-items/39-shicken-teriyaki-1731648515.png', 1, 27, '2024-11-15 05:28:35', '2024-11-15 05:28:35'),
(2, '1', '32', NULL, '[]', 'http://127.0.0.1:8000/storage/images/order-items/32-spaghetti-with-pesto-seafood-1731648515.png', 1, 9, '2024-11-15 05:28:35', '2024-11-15 05:28:35'),
(3, '1', '29', NULL, '[]', 'http://127.0.0.1:8000/storage/images/order-items/29-ranch-sauce-1731648515.png', 1, 6, '2024-11-15 05:28:35', '2024-11-15 05:28:35'),
(4, '2', '38', '{\"size_id\":1,\"size_name\":\"Small\",\"price\":12}', '[{\"id\":18,\"menu_item_id\":\"38\",\"ingredient_id\":\"6\",\"price\":2,\"ingredient\":{\"id\":6,\"name\":\"Pepperoni\",\"image\":\"http:\\/\\/127.0.0.1:8000\\/storage\\/images\\/ingredients\\/pepperoni-1731298226.png\"}},{\"id\":19,\"menu_item_id\":\"38\",\"ingredient_id\":\"2\",\"price\":3,\"ingredient\":{\"id\":2,\"name\":\"Green bell pepper\",\"image\":\"http:\\/\\/127.0.0.1:8000\\/storage\\/images\\/ingredients\\/green-bell-pepper-1731010033.png\"}}]', 'http://127.0.0.1:8000/storage/images/order-items/38-veggie-1731648552.png', 1, 17, '2024-11-15 05:29:12', '2024-11-15 05:29:12'),
(5, '2', '31', NULL, '[]', 'http://127.0.0.1:8000/storage/images/order-items/31-sausage-spaghetti-1731648552.png', 1, 7, '2024-11-15 05:29:12', '2024-11-15 05:29:12'),
(6, '2', '27', NULL, '[]', 'http://127.0.0.1:8000/storage/images/order-items/27-spicy-cheese-sauce-1731648552.png', 1, 3, '2024-11-15 05:29:12', '2024-11-15 05:29:12'),
(7, '3', '38', '{\"size_id\":1,\"size_name\":\"Small\",\"price\":12}', '[{\"id\":18,\"menu_item_id\":\"38\",\"ingredient_id\":\"6\",\"price\":2,\"ingredient\":{\"id\":6,\"name\":\"Pepperoni\",\"image\":\"http:\\/\\/127.0.0.1:8000\\/storage\\/images\\/ingredients\\/pepperoni-1731298226.png\"}},{\"id\":19,\"menu_item_id\":\"38\",\"ingredient_id\":\"2\",\"price\":3,\"ingredient\":{\"id\":2,\"name\":\"Green bell pepper\",\"image\":\"http:\\/\\/127.0.0.1:8000\\/storage\\/images\\/ingredients\\/green-bell-pepper-1731010033.png\"}}]', 'http://127.0.0.1:8000/storage/images/order-items/38-veggie-1731648572.png', 1, 17, '2024-11-15 05:29:32', '2024-11-15 05:29:32'),
(8, '3', '31', NULL, '[]', 'http://127.0.0.1:8000/storage/images/order-items/31-sausage-spaghetti-1731648572.png', 1, 7, '2024-11-15 05:29:32', '2024-11-15 05:29:32');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
