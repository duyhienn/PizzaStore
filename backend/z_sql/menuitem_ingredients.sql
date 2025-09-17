-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 15, 2024 at 06:38 AM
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
-- Table structure for table `menuitem_ingredients`
--

CREATE TABLE `menuitem_ingredients` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `menu_item_id` varchar(255) NOT NULL,
  `ingredient_id` varchar(255) NOT NULL,
  `price` double NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `menuitem_ingredients`
--

INSERT INTO `menuitem_ingredients` (`id`, `menu_item_id`, `ingredient_id`, `price`, `created_at`, `updated_at`) VALUES
(11, '1', '7', 3, '2024-11-13 01:55:19', '2024-11-13 01:55:19'),
(12, '1', '6', 3, '2024-11-13 01:55:19', '2024-11-13 01:55:19'),
(13, '1', '4', 2, '2024-11-13 04:41:48', '2024-11-13 04:41:48'),
(14, '39', '7', 1, '2024-11-15 05:04:48', '2024-11-15 05:04:48'),
(15, '39', '5', 2, '2024-11-15 05:04:48', '2024-11-15 05:04:48'),
(16, '39', '9', 3, '2024-11-15 05:04:48', '2024-11-15 05:04:48'),
(17, '38', '11', 1, '2024-11-15 05:09:12', '2024-11-15 05:09:12'),
(18, '38', '6', 2, '2024-11-15 05:09:12', '2024-11-15 05:09:12'),
(19, '38', '2', 3, '2024-11-15 05:09:12', '2024-11-15 05:09:12');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `menuitem_ingredients`
--
ALTER TABLE `menuitem_ingredients`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `menuitem_ingredients`
--
ALTER TABLE `menuitem_ingredients`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
