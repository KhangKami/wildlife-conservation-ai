/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-11.7.2-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: animal
-- ------------------------------------------------------
-- Server version	5.7.40

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `animalInformation`
--

DROP TABLE IF EXISTS `animalInformation`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `animalInformation` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `commonName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `scientificName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `iucnStatus` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `region` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `provinces` mediumtext COLLATE utf8mb4_unicode_ci,
  `lat` decimal(9,6) DEFAULT NULL,
  `lng` decimal(9,6) DEFAULT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` mediumtext COLLATE utf8mb4_unicode_ci,
  `threats` mediumtext COLLATE utf8mb4_unicode_ci,
  `conservation` mediumtext COLLATE utf8mb4_unicode_ci,
  `behavior` mediumtext COLLATE utf8mb4_unicode_ci,
  `habitat` mediumtext COLLATE utf8mb4_unicode_ci,
  `role` mediumtext COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=59 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `animalInformation`
--

LOCK TABLES `animalInformation` WRITE;
/*!40000 ALTER TABLE `animalInformation` DISABLE KEYS */;
INSERT INTO `animalInformation` VALUES
(1,'Sao La','Pseudoryx nghetinhensis','mammal','CR','central','[\"Quảng Nam\",\"Thừa Thiên Huế\"]',15.500000,107.500000,'/images/saola.webp','Sao La, hay kỳ lân châu Á, đang nguy cấp cực kỳ do mất môi trường sống và săn bắn.','Phá rừng, săn bắn trái phép','Khu bảo tồn ở dãy Trường Sơn','Sống đơn độc, ăn cỏ','Rừng núi','Phân tán hạt giống'),
(2,'Voọc mũi hếch Bắc Bộ','Rhinopithecus avunculus','mammal','CR','north','[\"Tuyên Quang\",\"Hà Giang\"]',22.500000,105.000000,'/images/voocMuiHechBacBo.jpg','Voọc mũi hếch Bắc Bộ là loài linh trưởng đặc hữu, nguy cấp do săn bắn và phá rừng.','Săn bắn, phá rừng','Khu bảo tồn ở Hà Giang, Tuyên Quang','Sống trên cây, bầy đàn','Rừng nhiệt đới','Tái tạo rừng'),
(3,'Voọc chà vá chân nâu','Pygathrix nemaeus','mammal','EN','central','[\"Quảng Nam\",\"Đà Nẵng\"]',15.500000,108.000000,'/images/voocChaVaChanNau.jpg','Loài linh trưởng đầy màu sắc bị đe dọa bởi săn bắn và phá rừng.','Săn bắn, phá rừng','Khu bảo tồn động vật hoang dã','Sống trên cây, bầy đàn','Rừng nhiệt đới','Tái tạo rừng'),
(4,'Voọc chà vá chân xám','Pygathrix cinerea','mammal','CR','central','[\"Kon Tum\",\"Gia Lai\"]',14.500000,108.000000,'/images/VoocChaVaChanXam.webp','Voọc chà vá chân xám là loài linh trưởng đặc hữu, nguy cấp do săn bắn và phá rừng.','Săn bắn, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống trên cây, bầy đàn','Rừng nhiệt đới','Tái tạo rừng'),
(5,'Voọc Hà Tĩnh','Trachypithecus hatinhensis','mammal','EN','central','[\"Quảng Bình\",\"Hà Tĩnh\"]',17.500000,106.000000,'/images/VoocHaTinh.jpg','Voọc Hà Tĩnh là loài linh trưởng đặc hữu, nguy cấp do mất môi trường sống.','Mất môi trường, săn bắn','Khu bảo tồn ở Quảng Bình, Hà Tĩnh','Sống trên cây, bầy đàn','Rừng núi','Tái tạo rừng'),
(6,'Voọc Cát Bà','Trachypithecus poliocephalus','mammal','CR','north','[\"Hải Phòng\"]',20.800000,107.000000,'/images/VoocCatBa.jpeg','Voọc Cát Bà là loài linh trưởng đặc hữu, nguy cấp cực kỳ do săn bắn và du lịch.','Săn bắn, du lịch quá mức','Khu bảo tồn Cát Bà','Sống trên cây, bầy đàn','Rừng núi đá vôi','Tái tạo rừng'),
(7,'Voọc đen má trắng','Trachypithecus delacouri','mammal','CR','north','[\"Ninh Bình\"]',20.300000,105.800000,'/images/VoocDenMaTrang.jpg','Voọc đen má trắng là loài linh trưởng đặc hữu, nguy cấp do săn bắn và phá rừng.','Săn bắn, phá rừng','Khu bảo tồn ở Ninh Bình','Sống trên cây, bầy đàn','Rừng núi đá vôi','Tái tạo rừng'),
(8,'Gấu ngựa','Ursus thibetanus','mammal','VU','north','[\"Lào Cai\",\"Yên Bái\"]',22.000000,104.500000,'/images/GauNgua.jpg','Gấu ngựa bị đe dọa do săn bắn lấy mật và mất môi trường sống.','Săn bắn, phá rừng','Khu bảo tồn ở miền núi phía Bắc','Sống đơn độc, ăn tạp','Rừng núi','Phân tán hạt giống'),
(9,'Gấu chó','Helarctos malayanus','mammal','VU','south','[\"Đắk Lắk\",\"Bình Phước\"]',12.500000,108.000000,'/images/GauCho.png','Gấu chó bị đe dọa do săn bắn và mất môi trường sống.','Săn bắn, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống đơn độc, ăn tạp','Rừng nhiệt đới','Phân tán hạt giống'),
(10,'Hổ Đông Dương','Panthera tigris corbetti','mammal','EN','central','[\"Nghệ An\",\"Quảng Nam\"]',16.000000,107.000000,'/images/HoDongDuong.jpg','Hổ Đông Dương là loài mèo lớn, nguy cấp do săn bắn và mất môi trường sống.','Săn bắn, phá rừng','Khu bảo tồn ở Nghệ An, Quảng Nam','Sống đơn độc, săn mồi','Rừng nhiệt đới','Kiểm soát quần thể động vật'),
(11,'Báo hoa mai','Panthera pardus','mammal','VU','central','[\"Quảng Bình\",\"Quảng Trị\"]',17.000000,106.500000,'/images/BaoHaoMai.jpg','Báo hoa mai là loài mèo lớn, bị đe dọa bởi săn bắn và mất môi trường sống.','Săn bắn, phá rừng','Khu bảo tồn ở miền Trung','Sống đơn độc, săn mồi','Rừng nhiệt đới','Kiểm soát quần thể động vật'),
(12,'Bò tót','Bos gaurus','mammal','VU','south','[\"Đắk Lắk\",\"Lâm Đồng\"]',12.000000,108.500000,'/images/BoTot.jpg','Bò tót là loài bò lớn, bị đe dọa bởi săn bắn và mất môi trường sống.','Săn bắn, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống bầy đàn, ăn cỏ','Rừng nhiệt đới','Duy trì hệ sinh thái rừng'),
(13,'Cầy vằn bắc','Chrotogale owstoni','mammal','EN','central','[\"Quảng Nam\",\"Quảng Trị\"]',16.000000,107.000000,'/images/CayVanBac.jpg','Cầy vằn bắc là loài đặc hữu, nguy cấp do săn bắn và mất môi trường sống.','Săn bắn, phá rừng','Khu bảo tồn ở miền Trung','Sống đơn độc, ăn tạp','Rừng nhiệt đới','Kiểm soát côn trùng'),
(14,'Cầy mực','Arctictis binturong','mammal','VU','south','[\"Đắk Lắk\",\"Đồng Nai\"]',11.500000,107.500000,'/images/caymuc.jpg','Cầy mực là loài động vật độc đáo, bị đe dọa bởi săn bắn và phá rừng.','Săn bắn, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống đơn độc, ăn tạp','Rừng nhiệt đới','Phân tán hạt giống'),
(15,'Cầy vòi mốc','Arctogalidia trivirgata','mammal','LC','south','[\"Bình Phước\",\"Tây Ninh\",\"Bình Dương\",\"Đồng Nai\",\"Bà Rịa - Vũng Tàu\",\"Long An\",\"Tiền Giang\",\"Bến Tre\",\"Trà Vinh\",\"Vĩnh Long\",\"Đồng Tháp\",\"An Giang\",\"Kiên Giang\",\"Cần Thơ\",\"Hậu Giang\",\"Sóc Trăng\",\"Bạc Liêu\",\"Cà Mau\"]',10.500000,106.500000,'/images/cayvoimoc.jpg','Cầy vòi mốc sinh sống ở Nam Bộ, bị đe dọa bởi phá rừng.','Phá rừng, mất môi trường','Khu bảo tồn ở Nam Bộ','Sống trên cây, ăn tạp','Rừng nhiệt đới','Kiểm soát côn trùng'),
(16,'Cầy vòi đốm','Prionodon linsang','mammal','LC','south','[\"Bình Phước\",\"Tây Ninh\",\"Bình Dương\",\"Đồng Nai\",\"Bà Rịa - Vũng Tàu\",\"Long An\",\"Tiền Giang\",\"Bến Tre\",\"Trà Vinh\",\"Vĩnh Long\",\"Đồng Tháp\",\"An Giang\",\"Kiên Giang\",\"Cần Thơ\",\"Hậu Giang\",\"Sóc Trăng\",\"Bạc Liêu\",\"Cà Mau\"]',10.500000,106.500000,'/images/cayvoidom.jpg','Cầy vòi đốm sinh sống ở Nam Bộ, bị đe dọa bởi phá rừng.','Phá rừng, mất môi trường','Khu bảo tồn ở Nam Bộ','Sống trên cây, ăn tạp','Rừng nhiệt đới','Kiểm soát côn trùng'),
(17,'Gà lôi lam mào trắng','Lophura edwardsi','bird','CR','central','[\"Quảng Trị\",\"Thừa Thiên Huế\"]',16.500000,107.000000,'/images/galoilammaotrang.jpg','Gà lôi lam mào trắng là loài chim đặc hữu miền Trung, bị đe dọa bởi mất môi trường sống.','Mất môi trường, bẫy bắt','Chương trình nhân giống','Sống dưới đất, ăn tạp','Rừng thấp','Phân tán hạt giống'),
(18,'Gà lôi lam mào đỏ','Lophura diardi','bird','LC','south','[\"Đắk Lắk\",\"Lâm Đồng\"]',12.000000,108.500000,'/images/galoilammaodo.jpg','Gà lôi lam mào đỏ sinh sống ở Tây Nguyên, bị đe dọa bởi bẫy bắt.','Bẫy bắt, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống dưới đất, ăn tạp','Rừng nhiệt đới','Phân tán hạt giống'),
(19,'Gà lôi lam mào đen','Lophura nycthemera','bird','LC','north','[\"Lạng Sơn\",\"Bắc Giang\"]',22.000000,106.500000,'/images/galoilammaoden.jpg','Gà lôi lam mào đen sinh sống ở miền núi phía Bắc, bị đe dọa bởi bẫy bắt.','Bẫy bắt, phá rừng','Khu bảo tồn ở miền Bắc','Sống dưới đất, ăn tạp','Rừng núi','Phân tán hạt giống'),
(20,'Gà lôi lam mào xanh','Lophura leucomelanos','bird','LC','north','[\"Lào Cai\",\"Yên Bái\"]',22.000000,104.500000,'/images/galoilammaoxanh.jpg','Gà lôi lam mào xanh sinh sống ở miền núi phía Bắc, bị đe dọ援助 bởi bẫy bắt.','Bẫy bắt, phá rừng','Khu bảo tồn ở miền Bắc','Sống dưới đất, ăn tạp','Rừng núi','Phân tán hạt giống'),
(21,'Gà lôi lam mào vàng','Lophura ignita','bird','LC','south','[\"Đắk Lắk\",\"Gia Lai\"]',13.000000,108.000000,'/images/galoilammaovang.jpg','Gà lôi lam mào vàng sinh sống ở Tây Nguyên, bị đe dọa bởi bẫy bắt.','Bẫy bắt, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống dưới đất, ăn tạp','Rừng nhiệt đới','Phân tán hạt giống'),
(22,'Gà lôi lam mào nâu','Lophura erythrophthalma','bird','LC','south','[\"Đắk Lắk\",\"Kon Tum\"]',14.000000,108.000000,'/images/anh26.png','Gà lôi lam mào nâu sinh sống ở Tây Nguyên, bị đe dọa bởi bẫy bắt.','Bẫy bắt, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống dưới đất, ăn tạp','Rừng nhiệt đới','Phân tán hạt giống'),
(23,'Gà lôi lam mào xám','Lophura inornata','bird','LC','south','[\"Đắk Lắk\",\"Lâm Đồng\"]',12.000000,108.500000,'/images/galoilammaoxam.jpg','Gà lôi lam mào xám sinh sống ở Tây Nguyên, bị đe dọa bởi bẫy bắt.','Bẫy bắt, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống dưới đất, ăn tạp','Rừng nhiệt đới','Phân tán hạt giống'),
(24,'Gà lôi lam mào cam','Lophura pyronota','bird','LC','south','[\"Đắk Lắk\",\"Gia Lai\"]',13.000000,108.000000,'/images/galoilammaocam.jpg','Gà lôi lam mào cam sinh sống ở Tây Nguyên, bị đe dọa bởi bẫy bắt.','Bẫy bắt, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống dưới đất, ăn tạp','Rừng nhiệt đới','Phân tán hạt giống'),
(25,'Gà lôi lam mào tím','Lophura imperialis','bird','LC','south','[\"Đắk Lắk\",\"Kon Tum\"]',14.000000,108.000000,'/images/galoilammaotim.jpg','Gà lôi lam mào tím sinh sống ở Tây Nguyên, bị đe dọa bởi bẫy bắt.','Bẫy bắt, phá rừng','Khu bảo tồn ở Tây Nguyên','Sống dưới đất, ăn tạp','Rừng nhiệt đới','Phân tán hạt giống'),
(26,'Voọc chà vá chân nâu','Pygathrix nemaeus','mammal','CR','central','[\"Hà Tĩnh\"]',18.000000,105.500000,'/images/voocchavachanvac.webp','Bộ lông có màu sắc rất đặc biệt với phần chân màu nâu đỏ.Mặt có màu vàng cam, thân có 3 màu rõ rệt: đen, trắng, nâu đỏ','Mất rừng do khai thác gỗ, săn bắt trái phép để làm thuốc hoặc thú cảnh','Khu bảo tồn thiên nhiên Kẻ Gỗ ở Hà Tĩnh','Sống trên cây, ăn tạp (lá, quả, hoa, chồi non)','Rừng thường xanh nhiệt đới, rừng núi đá vôi ở độ cao từ 200–1.200m','Giúp phát tán hạt giống, duy trì cân bằng sinh thái trong hệ sinh thái rừng'),
(27,'Rùa Hoàn Kiếm','Rafetus swinhoei','reptile','CR','north','[\"Hà Nội\"]',21.000000,105.800000,'/images/ruahoankiem.jpg','Rùa Hoàn Kiếm là loài rùa nước ngọt quý hiếm, gần như tuyệt chủng.','Ô nhiễm, săn bắt','Chương trình bảo tồn ở Hà Nội','Sống dưới nước, ăn tạp','Hồ nước ngọt','Kiểm soát hệ sinh thái hồ'),
(28,'Rùa Trung Bộ','Mauremys annamensis','reptile','CR','central','[\"Quảng Nam\",\"Quảng Ngãi\"]',15.000000,108.500000,'/images/ruatrungbo.jpg','Rùa Trung Bộ là loài rùa đặc hữu, nguy cấp do săn bắt và mất môi trường sống.','Săn bắt, phá rừng','Khu bảo tồn ở miền Trung','Sống dưới nước, ăn tạp','Sông và hồ','Kiểm soát hệ sinh thái nước'),
(29,'Rùa đất lớn','Manouria impressa','reptile','VU','central','[\"Quảng Bình\",\"Quảng Trị\"]',17.000000,106.500000,'/images/ruadatlon.jpg','Rùa đất lớn sinh sống ở miền Trung, bị đe dọa bởi săn bắt.','Săn bắt, phá rừng','Khu bảo tồn ở miền Trung','Sống trên cạn, ăn cỏ','Rừng núi','Phân tán hạt giống'),
(30,'Rùa đất nhỏ','Cuora galbinifrons','reptile','CR','central','[\"Quảng Bình\",\"Hà Tĩnh\"]',17.500000,106.000000,'/images/ruadatnho.jpg','Rùa đất nhỏ là loài rùa đặc hữu, nguy cấp do săn bắt.','Săn bắt, phá rừng','Khu bảo tồn ở miền Trung','Sống trên cạn, ăn tạp','Rừng núi','Kiểm soát côn trùng'),
(31,'Rùa đất vàng','Cuora bourreti','reptile','CR','central','[\"Quảng Bình\",\"Quảng Trị\"]',17.000000,106.500000,'/images/ruadatvang.jpg','Rùa đất vàng là loài rùa đặc hữu, nguy cấp do săn bắt.','Săn bắt, phá rừng','Khu bảo tồn ở miền Trung','Sống trên cạn, ăn tạp','Rừng núi','Kiểm soát côn trùng'),
(32,'Rùa đất đen','Cuora picturata','reptile','CR','central','[\"Quảng Bình\",\"Quảng Trị\"]',17.000000,106.500000,'/images/ruaDatDen.jpg','Rùa đất đen là loài rùa đặc hữu, nguy cấp do săn bắt.','Săn bắt, phá rừng','Khu bảo tồn ở miền Trung','Sống trên cạn, ăn tạp','Rừng núi','Kiểm soát côn trùng'),
(33,'Rùa đất đỏ','Cuora cyclornata','reptile','CR','central','[\"Quảng Bình\",\"Quảng Trị\"]',17.000000,106.500000,'/images/ruaDatDo.jpg','Rùa đất đỏ là loài rùa đặc hữu, nguy cấp do săn bắt.','Săn bắt, phá rừng','Khu bảo tồn ở miền Trung','Sống trên cạn, ăn tạp','Rừng núi','Kiểm soát côn trùng'),
(34,'Rùa đất xanh','Cuora mouhotii','reptile','EN','central','[\"Quảng Bình\",\"Quảng Trị\"]',17.000000,106.500000,'/images/ruaDatXanh.jpeg','Rùa đất xanh là loài rùa đặc hữu, nguy cấp do săn bắt.','Săn bắt, phá rừng','Khu bảo tồn ở miền Trung','Sống trên cạn, ăn tạp','Rừng núi','Kiểm soát côn trùng'),
(35,'Rùa đất trắng','Cuora trifasciata','reptile','CR','central','[\"Quảng Bình\",\"Quảng Trị\"]',17.000000,106.500000,'/images/ruaDatTrang.jpg','Rùa đất trắng là loài rùa đặc hữu, nguy cấp do săn bắt.','Săn bắt, phá rừng','Khu bảo tồn ở miền Trung','Sống trên cạn, ăn tạp','Rừng núi','Kiểm soát côn trùng'),
(36,'Rùa đất xám','Cuora amboinensis','reptile','VU','central','[\"Quảng Bình\",\"Quảng Trị\"]',17.000000,106.500000,'/images/ruaDatXam.jpg','Rùa đất xám sinh sống ở miền Trung, bị đe dọa bởi săn bắt.','Săn bắt, phá rừng','Khu bảo tồn ở miền Trung','Sống trên cạn, ăn tạp','Rừng núi','Kiểm soát côn trùng'),
(37,'Ếch cây Trường Sơn','Rhacophorus truongsonensis','amphibian','VU','central','[\"Quảng Bình\",\"Hà Tĩnh\",\"Nghệ An\",\"Quảng Trị\",\"Thừa Thiên Huế\",\"Quảng Nam\",\"Quảng Ngãi\",\"Bình Định\",\"Phú Yên\"]',17.500000,106.000000,'/images/echCayTruongSon.jpg','Ếch cây Trường Sơn là loài lưỡng cư đặc hữu, bị đe dọa bởi phá rừng.','Phá rừng, ô nhiễm','Khu bảo tồn ở dãy Trường Sơn','Sống trên cây, ăn côn trùng','Rừng nhiệt đới','Kiểm soát côn trùng'),
(38,'Rẽ mỏ thìa','Calidris pygmaea','bird','CR','coastal','[\"Thái Bình\",\"Nam Định\"]',20.400000,106.100000,'/images/reMoThia.jpg','Rẽ mỏ thìa là loài chim di cư quý hiếm, có mỏ hình thìa đặc trưng, thường xuất hiện vào mùa đông ở các bãi triều ven biển.','Mất môi trường ngập nước, ô nhiễm biển','Khu Ramsar Giao Thủy, bảo vệ bãi bồi ven biển','Tìm kiếm thức ăn theo đàn nhỏ, di cư dài ngày','Đầm lầy ven biển, bãi triều, cửa sông','Giúp kiểm soát sinh vật đáy, chỉ báo sức khỏe môi trường'),
(39,'Cò thìa','Platalea minor','bird','EN','coastal','[\"Nam Định\",\"Thái Bình\"]',20.300000,106.200000,'/images/coThia.jpg','Cò thìa là loài chim nước có mỏ dẹt như cái thìa, di cư qua Việt Nam vào mùa đông, thường kiếm ăn ở bãi bồi ngập nước.','Phá rừng ngập mặn, ô nhiễm nước, xáo trộn sinh cảnh','Khu dự trữ sinh quyển ven biển Đồng bằng sông Hồng','Sống theo đàn, vừa đi vừa sục mỏ tìm thức ăn','Bãi bồi, rừng ngập mặn, cửa sông','Góp phần cân bằng chuỗi thức ăn vùng bãi triều'),
(40,'Cá chình Nhật Bản','Anguilla japonica','fish','EN','north','[\"Quảng Ninh\",\"Hải Phòng\"]',21.000000,107.000000,'/images/caChinhNhatBan.jpg','Cá chình Nhật Bản là loài cá nước ngọt, nguy cấp do đánh bắt quá mức.','Đánh bắt, ô nhiễm','Khu bảo tồn ở miền Bắc','Di cư theo mùa','Sông và biển','Kiểm soát hệ sinh thái nước'),
(41,'Cá chình châu Á','Anguilla marmorata','fish','LC','central','[\"Quảng Bình\",\"Quảng Trị\"]',17.000000,106.500000,'/images/caChinhChauA.jpg','Cá chình châu Á sinh sống ở miền Trung, bị đe dọa bởi đánh bắt.','Đánh bắt, ô nhiễm','Khu bảo tồn ở miền Trung','Di cư theo mùa','Sông và biển','Kiểm soát hệ sinh thái nước'),
(42,'Cá chình lưng đen','Anguilla bicolor','fish','LC','south','[\"Bình Định\",\"Phú Yên\"]',13.500000,109.200000,'/images/caChinhLungDen.webp','Cá chình lưng đen sinh sống ở Nam Trung Bộ, bị đe dọa bởi đánh bắt.','Đánh bắt, ô nhiễm','Khu bảo tồn ở Nam Trung Bộ','Di cư theo mùa','Sông và biển','Kiểm soát hệ sinh thai nước'),
(43,'Cá chình lưng vàng','Anguilla anguilla','fish','CR','south','[\"Khánh Hòa\",\"Ninh Thuận\"]',12.000000,109.200000,'/images/caChinhLungVang.jpg','Cá chình lưng vàng là loài cá nước ngọt, nguy cấp do đánh bắt quá mức.','Đánh bắt, ô nhiễm','Khu bảo tồn ở Nam Trung Bộ','Di cư theo mùa','Sông và biển','Kiểm soát hệ sinh thái nước'),
(44,'Cá chình lưng xanh','Anguilla rostrata','fish','EN','south','[\"Bình Thuận\",\"Bà Rịa - Vũng Tàu\"]',11.000000,108.500000,'/images/caChinhLungXanh.jpg','Cá chình lưng xanh sinh sống ở Nam Bộ, bị đe dọa bởi đánh bắt.','Đánh bắt, ô nhiễm','Khu bảo tồn ở Nam Bộ','Di cư theo mùa','Sông và biển','Kiểm soát hệ sinh thái nước'),
(45,'Cá chình lưng đỏ','Anguilla dieffenbachii','fish','LC','south','[\"Đồng Nai\",\"Bình Dương\"]',11.000000,107.000000,'/images/caChinhLungDo.jpg','Cá chình lưng đỏ sinh sống ở Nam Bộ, bị đe dọa bởi đánh bắt.','Đánh bắt, ô nhiễm','Khu bảo tồn ở Nam Bộ','Di cư theo mùa','Sông và biển','Kiểm soát hệ sinh thái nước'),
(46,'Cá chình lưng trắng','Anguilla australis','fish','LC','south','[\"Long An\",\"Tiền Giang\"]',10.500000,106.500000,'/images/caChinhLungTrang.jpg','Cá chình lưng trắng sinh sống ở Nam Bộ, bị đe dọa bởi đánh bắt.','Đánh bắt, ô nhiễm','Khu bảo tồn ở Nam Bộ','Di cư theo mùa','Sông và biển','Kiểm soát hệ sinh thái nước'),
(47,'Cá chình lưng xám','Anguilla reinhardtii','fish','LC','south','[\"Bến Tre\",\"Trà Vinh\"]',10.000000,106.500000,'/images/caChinhLungXam.jpg','Cá chình lưng xám sinh sống ở Nam Bộ, bị đe dọa bởi đánh bắt.','Đánh bắt, ô nhiễm','Khu bảo tồn ở Nam Bộ','Di cư theo mùa','Sông và biển','Kiểm soát hệ sinh thái nước'),
(48,'Cá chình lưng nâu','Anguilla obscura','fish','LC','south','[\"Sóc Trăng\",\"Bạc Liêu\"]',9.500000,105.500000,'/images/caChinhLungNau.jpg','Cá chình lưng nâu sinh sống ở Nam Bộ, bị đe dọa bởi đánh bắt.','Đánh bắt, ô nhiễm','Khu bảo tồn ở Nam Bộ','Di cư theo mùa','Sông và biển','Kiểm soát hệ sinh thái nước'),
(49,'Bướm Phong Nha','Papilio phongnha','insect','VU','central','[\"Quảng Bình\"]',17.500000,106.000000,'/images/buomPhongNha.jpg','Bướm Phong Nha là loài bướm đặc hữu, bị đe dọa bởi phá rừng.','Phá rừng, ô nhiễm','Khu bảo tồn ở Phong Nha - Kẻ Bàng','Bay tự do, thụ phấn','Rừng nhiệt đới','Thụ phấn cho cây'),
(50,'Bướm Cát Bà','Papilio catbaensis','insect','VU','north','[\"Hải Phòng\"]',20.800000,107.000000,'/images/buomCatBa.jpg','Bướm Cát Bà là loài bướm đặc hữu, bị đe dọa bởi du lịch và phá rừng.','Phá rừng, du lịch','Khu bảo tồn Cát Bà','Bay tự do, thụ phấn','Rừng núi đá vôi','Thụ phấn cho cây'),
(51,'Báo gấm','Neofelis nebulosa','mammal','VU','northwest','[\"Lai Châu\",\"Điện Biên\",\"Sơn La\"]',22.300000,103.400000,'/images/baoGam.jpg','Báo gấm là loài mèo lớn quý hiếm với bộ lông vằn mây đặc trưng, sống trong rừng rậm núi cao ở Tây Bắc Việt Nam.','Mất rừng, săn bắt trái phép','Khu bảo tồn thiên nhiên Mường Tè, Tả Liên','Sống đơn độc, săn mồi ban đêm','Rừng rậm nguyên sinh, vùng núi cao','Cân bằng quần thể con mồi, duy trì hệ sinh thái'),
(52,'Trĩ sao','Rheinardia ocellata','bird','EN','northeast','[\"Cao Bằng\",\"Quảng Bình\",\"Quảng Trị\"]',22.600000,106.000000,'/images/triSao.jpg','Trĩ sao là loài chim lớn quý hiếm có bộ lông đẹp, đuôi dài với các đốm tròn như hình ngôi sao, sống trong rừng già nhiệt đới.','Phá rừng, săn bắt lấy lông và làm cảnh','Khu bảo tồn thiên nhiên Phja Oắc – Phja Đén, các khu rừng nguyên sinh miền Trung','Sống đơn lẻ hoặc theo cặp, hoạt động ban ngày','Rừng nhiệt đới rậm rạp, ít bị xáo trộn','Góp phần phát tán hạt, cân bằng quần thể côn trùng'),
(53,'Dơi tai ngắn Đông Dương','Mystacina tuberculata','mammal','VU','northeast','[\"Bắc Kạn\",\"Cao Bằng\",\"Lạng Sơn\"]',22.300000,105.800000,'/images/doiTaiNgan.jpg','Dơi tai ngắn Đông Dương là loài dơi quý hiếm, có khả năng bay và bò dưới mặt đất, thường sống trong các hang đá và rừng rậm nhiệt đới.','Phá rừng, mất nơi cư trú, ô nhiễm ánh sáng','Vườn Quốc gia Ba Bể và các khu rừng đá vôi','Hoạt động về đêm, săn côn trùng và hoa quả, có khả năng di chuyển linh hoạt trên mặt đất','Hang đá, rừng nhiệt đới rậm, gần nguồn nước','Kiểm soát quần thể côn trùng, hỗ trợ thụ phấn cho cây trồng'),
(54,'Tê tê Java','Manis javanica','mammal','CR','north','[\"Phú Thọ\",\"Thái Nguyên\",\"Vĩnh Phúc\"]',21.300000,105.500000,'/images/teTeJava.jpg','Tê tê Java là loài thú có vảy quý hiếm, sống đơn độc và chủ yếu hoạt động về đêm, chuyên ăn kiến và mối.','Săn bắt lấy vảy và thịt, buôn bán trái phép','Cấm săn bắt, nuôi bảo tồn tại các trung tâm cứu hộ','Sống đơn lẻ, ngủ ban ngày trong hang, đêm đi kiếm ăn','Rừng rậm, rừng thứ sinh, vùng đồi núi thấp','Kiểm soát côn trùng, cân bằng hệ sinh thái đất'),
(55,'Rắn hổ mang chúa','Ophiophagus hannah','reptile','VU','north','[\"Thái Nguyên\",\"Phú Thọ\",\"Hòa Bình\"]',21.500000,105.600000,'/images/ranHoMangChua.jpg','Rắn hổ mang chúa là loài rắn độc lớn nhất thế giới, thường sống trong rừng sâu, có tập tính bảo vệ tổ rất đặc biệt.','Mất rừng, săn bắt lấy nọc và da','Bảo tồn trong rừng đặc dụng và vườn quốc gia','Săn mồi vào ban ngày, đôi khi dựng thân lên khi đe dọa','Rừng nhiệt đới, rừng tre, gần suối','Kiểm soát quần thể rắn nhỏ và động vật gặm nhấm'),
(56,'Cóc mày Tam Đảo','Leptolalax tamdaoensis','amphibian','EN','north','[\"Vĩnh Phúc\",\"Thái Nguyên\"]',21.500000,105.600000,'/images/cocMayTamDao.jpg','Cóc mày Tam Đảo là loài lưỡng cư đặc hữu Việt Nam, chỉ được phát hiện tại rừng mưa Tam Đảo, có kích thước nhỏ và kêu vang vào ban đêm.','Mất môi trường sống, ô nhiễm nguồn nước','Bảo vệ sinh cảnh tự nhiên tại Vườn Quốc gia Tam Đảo','Ẩn nấp dưới lá mục, hoạt động mạnh khi trời ẩm','Rừng mưa nhiệt đới trên núi, gần suối nhỏ','Kiểm soát côn trùng, chỉ thị chất lượng môi trường'),
(57,'Bướm U Minh','Papilio uminhensis','insect','VU','south','[\"Cà Mau\"]',9.000000,105.000000,'/images/buomUMinh.jpg','Bướm U Minh là loài bướm đặc hữu, bị đe dọa bởi phá rừng.','Phá rừng, ô nhiễm','Khu bảo tồn U Minh','Bay tự do, thụ phấn','Rừng ngập mặn','Thụ phấn cho cây'),
(58,'Cá chép Mekong','Catlocarpio siamensis','fish','CR','south','[\"Đồng Tháp\",\"An Giang\",\"Kiên Giang\"]',10.500000,105.000000,'/images/caChepMekong.jpg','Cá chép Mekong là một loài cá lớn sống ở sông Mekong, đang nguy cấp do đánh bắt quá mức và mất môi trường sống.','Đánh bắt quá mức, xây dựng đập thủy điện','Các khu bảo tồn sông Mekong','Di cư theo mùa','Sông lớn, chảy xiết','Kiểm soát hệ sinh thái nước');
/*!40000 ALTER TABLE `animalInformation` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `comments`
--

DROP TABLE IF EXISTS `comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `comments` (
  `comment_id` int(11) NOT NULL AUTO_INCREMENT,
  `post_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `content` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`comment_id`),
  KEY `post_id` (`post_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `posts` (`post_id`) ON DELETE CASCADE,
  CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `comments`
--

LOCK TABLES `comments` WRITE;
/*!40000 ALTER TABLE `comments` DISABLE KEYS */;
INSERT INTO `comments` VALUES
(1,7,3,'hi','2025-06-14 02:53:07');
/*!40000 ALTER TABLE `comments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `likes`
--

DROP TABLE IF EXISTS `likes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `likes` (
  `like_id` int(11) NOT NULL AUTO_INCREMENT,
  `post_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`like_id`),
  UNIQUE KEY `post_id` (`post_id`,`user_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `likes_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `posts` (`post_id`) ON DELETE CASCADE,
  CONSTRAINT `likes_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `likes`
--

LOCK TABLES `likes` WRITE;
/*!40000 ALTER TABLE `likes` DISABLE KEYS */;
INSERT INTO `likes` VALUES
(1,5,3,'2025-06-14 01:02:19'),
(2,7,3,'2025-06-14 02:52:57');
/*!40000 ALTER TABLE `likes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `posts`
--

DROP TABLE IF EXISTS `posts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `posts` (
  `post_id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `content` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `status` enum('pending','approved','rejected') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  PRIMARY KEY (`post_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `posts`
--

LOCK TABLES `posts` WRITE;
/*!40000 ALTER TABLE `posts` DISABLE KEYS */;
INSERT INTO `posts` VALUES
(5,3,'chung tay bảo tồn động vật nguy cấp tại Việt Nam','/uploads/1749859456538-344340794-baovedongvat.jpg','2025-06-14 00:04:16','approved'),
(7,4,'hello','/uploads/1749869554830-821492404-Axis_porcinus9.jpg','2025-06-14 02:52:34','approved');
/*!40000 ALTER TABLE `posts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES
(1,'siu1','123456','nguyenvana@example.com','user'),
(2,'siu2','123456','tranthib@example.com','user'),
(3,'quy','123','quy@gmail.com','admin'),
(4,'khang','123','khang@gmail.com','user');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'animal'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-11-27 11:53:37
