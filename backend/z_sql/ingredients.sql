-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 11, 2024 at 05:14 AM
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
-- Table structure for table `ingredients`
--

CREATE TABLE `ingredients` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `ingredients`
--

INSERT INTO `ingredients` (`id`, `name`, `image`, `created_at`, `updated_at`) VALUES
(1, 'Blue Cheese', 'http://127.0.0.1:8000/storage/images/ingredients/blue-cheese-1731009880.png', '2024-11-07 19:25:28', '2024-11-07 20:04:40'),
(2, 'Green bell pepper', 'http://127.0.0.1:8000/storage/images/ingredients/green-bell-pepper-1731010033.png', '2024-11-07 19:25:28', '2024-11-07 20:07:13'),
(3, 'Smoked bacon', 'http://127.0.0.1:8000/storage/images/ingredients/smoked-bacon-1731298086.png', '2024-11-07 19:25:28', '2024-11-11 04:08:06'),
(4, 'Ham', 'http://127.0.0.1:8000/storage/images/ingredients/ham-1731298142.png', '2024-11-07 19:25:28', '2024-11-11 04:09:02'),
(5, 'Roasted red onion', 'http://127.0.0.1:8000/storage/images/ingredients/roasted-red-onion-1731298192.png', '2024-11-07 19:25:28', '2024-11-11 04:09:52'),
(6, 'Pepperoni', 'http://127.0.0.1:8000/storage/images/ingredients/pepperoni-1731298226.png', '2024-11-07 19:25:28', '2024-11-11 04:10:26'),
(7, 'Tomato', 'http://127.0.0.1:8000/storage/images/ingredients/tomato-1731298240.png', '2024-11-07 19:25:28', '2024-11-11 04:10:40'),
(8, 'Mushrooms', 'http://127.0.0.1:8000/storage/images/ingredients/mushrooms-1731298254.png', '2024-11-07 19:25:28', '2024-11-11 04:10:54'),
(9, 'Shrimp', 'http://127.0.0.1:8000/storage/images/ingredients/shrimp-1731298275.png', '2024-11-07 19:25:28', '2024-11-11 04:11:15'),
(10, 'Italian hard cheese', 'http://127.0.0.1:8000/storage/images/ingredients/italian-hard-cheese-1731298318.png', '2024-11-07 19:25:28', '2024-11-11 04:11:58'),
(11, 'Mozzarella', 'http://127.0.0.1:8000/storage/images/ingredients/mozzarella-1731298348.png', '2024-11-11 04:12:28', '2024-11-11 04:12:28');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `ingredients`
--
ALTER TABLE `ingredients`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `ingredients`
--
ALTER TABLE `ingredients`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
