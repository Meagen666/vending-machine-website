-- MySQL dump 10.13  Distrib 8.0.38, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: vending_machine
-- ------------------------------------------------------
-- Server version	8.0.39

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `item`
--

DROP TABLE IF EXISTS `item`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `item` (
  `item_id` int NOT NULL AUTO_INCREMENT,
  `item_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `item_cost` decimal(5,2) NOT NULL,
  `item_image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `availability` tinyint DEFAULT NULL,
  `item_quantity` int DEFAULT NULL,
  PRIMARY KEY (`item_id`)
) ENGINE=InnoDB AUTO_INCREMENT=175 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `item`
--

LOCK TABLES `item` WRITE;
/*!40000 ALTER TABLE `item` DISABLE KEYS */;
INSERT INTO `item` VALUES (1,'Type C Cable',12.00,'images/cable.png',1,3),(2,'Wireless Mouse',22.20,'images/mouse.png',1,2),(4,'Energizer battery pack of 4',5.80,'images/battery.png',1,10),(5,'Post-it Notes',2.30,'images/postit.png',1,5),(6,'Highlighter',10.80,'images/highlighter.png',1,4),(7,'Seaweed',1.80,'images/seaweed.png',1,6),(8,'Lay\'s Chips',1.20,'images/lays.png',1,3),(9,'Nissin Tom Yum Cup Noodle',1.80,'images/nissintomyum.png',1,6),(10,'Nongshim Kimchi Cup Noodle',1.80,'images/nongshimkimchi.png',1,5),(11,'Original Pringles',1.80,'images/pringles.png',1,6),(12,'Soymilk Can',1.10,'images/soymilk.png',1,5),(13,'Peach Oolong Tea Can',1.10,'images/peachoolongteacan.png',1,6),(14,'Peach Oolong Tea Bottle',1.50,'images/peachoolongteabottle.png',1,7),(15,'Milo Can',1.30,'images/milo.png',1,3),(16,'Matcha Milk Tea',1.20,'images/matchamilktea.png',1,12),(17,'Cappuccino',1.20,'images/cappuccino.png',1,15),(18,'Americano',1.20,'images/americano.png',1,20),(19,'Butter Chicken Pasta',5.00,'images/butterchickenpasta.png',1,7),(20,'Beef Lasagna',6.90,'images/beeflasagna.png',1,4),(21,'Pulled Beef Ragu Pasta',5.90,'images/pulledbeefragupasta.png',0,0),(22,'Coke Can',1.10,'images/coke.png',1,7),(23,'Pepsi Bottle',1.50,'images/pepsi.png',1,6),(24,'Pokka Green Tea Bottle',1.50,'images/greentea.png',1,5),(25,'Peanut M&Ms',1.50,'images/mnm.png',1,3),(26,'Chocolate Pocky',1.20,'images/pocky.png',1,4),(27,'Nissin Chilli Crab Cup Noodle',1.80,'images/nissinchillicrab.png',1,6),(28,'Snickers',1.50,'images/snickers.png',1,5),(29,'Hello Panda Strawberry',1.00,'images/hellopanda.png',1,9),(156,'Masking Tape',1.30,'images/tape.png',1,7),(161,'Stapler',4.00,'images/stapler.png',1,8),(171,'100 Plus',1.10,'images/100plus.png',1,6);
/*!40000 ALTER TABLE `item` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `location`
--

DROP TABLE IF EXISTS `location`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `location` (
  `location_id` int NOT NULL AUTO_INCREMENT,
  `school` varchar(45) COLLATE utf8mb4_unicode_ci NOT NULL,
  `block` int NOT NULL,
  `floor` int NOT NULL,
  PRIMARY KEY (`location_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `location`
--

LOCK TABLES `location` WRITE;
/*!40000 ALTER TABLE `location` DISABLE KEYS */;
INSERT INTO `location` VALUES (1,'Humanities and Social Sciences',1,3),(2,'Applied Science',5,3),(3,'Business',26,3),(4,'Design',28,1),(5,'Engineering',16,3);
/*!40000 ALTER TABLE `location` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payment_method`
--

DROP TABLE IF EXISTS `payment_method`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payment_method` (
  `payment_id` int NOT NULL AUTO_INCREMENT,
  `payment_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`payment_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payment_method`
--

LOCK TABLES `payment_method` WRITE;
/*!40000 ALTER TABLE `payment_method` DISABLE KEYS */;
INSERT INTO `payment_method` VALUES (1,'Card'),(2,'Cash'),(3,'Nets QR'),(4,'Google Pay'),(5,'Ali Pay'),(6,'Shopee Pay'),(7,'Grab Pay');
/*!40000 ALTER TABLE `payment_method` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `status`
--

DROP TABLE IF EXISTS `status`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `status` (
  `status_id` int NOT NULL AUTO_INCREMENT,
  `status_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`status_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `status`
--

LOCK TABLES `status` WRITE;
/*!40000 ALTER TABLE `status` DISABLE KEYS */;
INSERT INTO `status` VALUES (1,'Active'),(2,'Inactive');
/*!40000 ALTER TABLE `status` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vending_item`
--

DROP TABLE IF EXISTS `vending_item`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vending_item` (
  `vending_item_id` int NOT NULL AUTO_INCREMENT,
  `vending_machine_id` int DEFAULT NULL,
  `item_id` int DEFAULT NULL,
  PRIMARY KEY (`vending_item_id`),
  KEY `vending_machine_id_idx` (`vending_machine_id`),
  KEY `item_id_idx` (`item_id`),
  CONSTRAINT `item_id` FOREIGN KEY (`item_id`) REFERENCES `item` (`item_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `vending_machine_id` FOREIGN KEY (`vending_machine_id`) REFERENCES `vending_machine` (`vending_machine_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=175 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vending_item`
--

LOCK TABLES `vending_item` WRITE;
/*!40000 ALTER TABLE `vending_item` DISABLE KEYS */;
INSERT INTO `vending_item` VALUES (1,1,1),(2,1,2),(4,1,4),(5,1,5),(6,1,6),(7,2,7),(8,2,8),(9,2,9),(10,2,10),(11,2,11),(12,3,12),(13,3,13),(14,3,14),(15,3,15),(16,4,16),(17,4,17),(18,4,18),(19,5,19),(20,5,20),(21,5,21),(22,6,22),(23,6,23),(24,6,24),(25,7,25),(26,7,26),(27,7,27),(28,7,28),(29,3,29),(156,1,156),(161,1,161),(171,6,171);
/*!40000 ALTER TABLE `vending_item` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vending_machine`
--

DROP TABLE IF EXISTS `vending_machine`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vending_machine` (
  `vending_machine_id` int NOT NULL AUTO_INCREMENT,
  `location_id` int DEFAULT NULL,
  `vendor_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status_id` int DEFAULT NULL,
  PRIMARY KEY (`vending_machine_id`),
  KEY `location_id_idx` (`location_id`),
  KEY `status_id_idx` (`status_id`),
  CONSTRAINT `location_id` FOREIGN KEY (`location_id`) REFERENCES `location` (`location_id`) ON DELETE SET NULL ON UPDATE RESTRICT,
  CONSTRAINT `status_id` FOREIGN KEY (`status_id`) REFERENCES `status` (`status_id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vending_machine`
--

LOCK TABLES `vending_machine` WRITE;
/*!40000 ALTER TABLE `vending_machine` DISABLE KEYS */;
INSERT INTO `vending_machine` VALUES (1,1,'Yeo\'s',1),(2,1,'Le Tach Vending',1),(3,2,'Apac Vendings',1),(4,3,'Barista Uno',1),(5,3,'InstaChef',1),(6,4,'Apac Vendings',1),(7,5,'Le Tach Vending',1);
/*!40000 ALTER TABLE `vending_machine` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vending_payment`
--

DROP TABLE IF EXISTS `vending_payment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vending_payment` (
  `vending_payment_id` int NOT NULL AUTO_INCREMENT,
  `vending_id` int DEFAULT NULL,
  `payment_id` int DEFAULT NULL,
  PRIMARY KEY (`vending_payment_id`),
  KEY `vending_id_idx` (`vending_id`),
  KEY `payment_id_idx` (`payment_id`),
  CONSTRAINT `payment_id` FOREIGN KEY (`payment_id`) REFERENCES `payment_method` (`payment_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `vending_id` FOREIGN KEY (`vending_id`) REFERENCES `vending_machine` (`vending_machine_id`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vending_payment`
--

LOCK TABLES `vending_payment` WRITE;
/*!40000 ALTER TABLE `vending_payment` DISABLE KEYS */;
INSERT INTO `vending_payment` VALUES (1,1,1),(2,1,2),(3,1,3),(4,2,1),(5,2,2),(6,2,3),(7,3,1),(8,3,2),(9,3,3),(10,3,4),(11,4,1),(12,4,5),(13,4,6),(14,4,7),(15,5,1),(16,5,3),(17,6,1),(18,6,2),(19,6,3),(20,6,4),(21,7,1),(22,7,2),(23,7,3);
/*!40000 ALTER TABLE `vending_payment` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-01-24  2:20:01
