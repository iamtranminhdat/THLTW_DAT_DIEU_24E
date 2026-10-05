// DỮ LIỆU TĨNH - thay bằng fetch tới API Laravel (/api/product, /api/category, /api/brand) khi nối backend
export const categories = [
 {
  "id": 1,
  "name": "Cơm thịt",
  "slug": "com-thit",
  "image": "/images/categories/com-thit.jpg",
  "description": "Cơm với thịt kho, thịt rang, sườn nướng, thịt luộc chấm mắm tôm."
 },
 {
  "id": 2,
  "name": "Cơm gà",
  "slug": "com-ga",
  "image": "/images/categories/com-ga.jpg",
  "description": "Gà kho gừng, gà rang sả ớt, gà chiên nước mắm ăn cùng cơm nóng."
 },
 {
  "id": 3,
  "name": "Cơm cá",
  "slug": "com-ca",
  "image": "/images/categories/com-ca.jpg",
  "description": "Cá kho tộ, cá chiên sốt cà, cá thu sốt cà chua ăn kèm cơm."
 },
 {
  "id": 4,
  "name": "Cơm trứng - đậu hũ",
  "slug": "com-trung-dau-hu",
  "image": "/images/categories/com-trung-dau-hu.jpg",
  "description": "Trứng chiên, đậu hũ sốt cà, đậu hũ nhồi thịt - bình dân, dễ ăn."
 },
 {
  "id": 5,
  "name": "Cơm chay",
  "slug": "com-chay",
  "image": "/images/categories/com-chay.jpg",
  "description": "Món chay thanh đạm cho ngày rằm, mùng một hoặc người ăn kiêng."
 },
 {
  "id": 6,
  "name": "Combo cơm gia đình",
  "slug": "combo-com-gia-dinh",
  "image": "/images/categories/combo.jpg",
  "description": "Phần ăn cho 3-4 người: cơm, 3 món mặn, canh và rau."
 },
 {
  "id": 7,
  "name": "Canh & Rau",
  "slug": "canh-rau",
  "image": "/images/categories/canh-rau.jpg",
  "description": "Canh chua, canh rau củ, rau xào ăn kèm bữa cơm."
 },
 {
  "id": 8,
  "name": "Đồ uống",
  "slug": "do-uong",
  "image": "/images/categories/do-uong.jpg",
  "description": "Trà đá, nước sâm, nước ép giải khát."
 },
 {
  "id": 9,
  "name": "Cơm chiên",
  "slug": "com-chien",
  "image": "/images/categories/com-chien.jpg",
  "description": "Cơm chiên dương châu, cơm chiên trứng, cơm chiên cá mặn."
 },
 {
  "id": 10,
  "name": "Cơm tấm",
  "slug": "com-tam",
  "image": "/images/categories/com-tam.jpg",
  "description": "Cơm tấm sườn bì chả, cơm tấm sườn trứng kiểu Sài Gòn."
 },
 {
  "id": 11,
  "name": "Cơm bò",
  "slug": "com-bo",
  "image": "/images/categories/com-bo.jpg",
  "description": "Bò xào, bò lúc lắc, bò kho ăn cùng cơm nóng."
 },
 {
  "id": 12,
  "name": "Cơm hải sản",
  "slug": "com-hai-san",
  "image": "/images/categories/com-hai-san.jpg",
  "description": "Tôm rim, mực xào, tôm rang muối ăn với cơm trắng."
 },
 {
  "id": 13,
  "name": "Món ăn kèm",
  "slug": "mon-an-kem",
  "image": "/images/categories/mon-an-kem.jpg",
  "description": "Chả trứng, dưa chua, cà pháo, đồ chua ăn kèm cơm."
 },
 {
  "id": 14,
  "name": "Tráng miệng",
  "slug": "trang-mieng",
  "image": "/images/categories/trang-mieng.jpg",
  "description": "Chè, sữa chua, trái cây tráng miệng sau bữa cơm."
 }
];
export const brands = [
 {
  "id": 1,
  "name": "Bếp Mẹ Nấu",
  "slug": "bep-me-nau",
  "description": "Món cơm nấu theo kiểu truyền thống của mẹ, đậm đà, vừa miệng cả nhà.",
  "image": "/images/brands/bep-me-nau.png"
 },
 {
  "id": 2,
  "name": "Cơm Nhà Sài Gòn",
  "slug": "com-nha-sai-gon",
  "description": "Hương vị miền Nam: kho quẹt, canh chua, cá kho tộ, thịt kho trứng.",
  "image": "/images/brands/com-nha-sai-gon.png"
 },
 {
  "id": 3,
  "name": "Hương Vị Miền Trung",
  "slug": "huong-vi-mien-trung",
  "description": "Các món cay nhẹ, đậm vị: cá kho riềng, rau muống xào tỏi, canh hến.",
  "image": "/images/brands/huong-vi-mien-trung.png"
 },
 {
  "id": 4,
  "name": "Bếp Chay An Lạc",
  "slug": "bep-chay-an-lac",
  "description": "Món chay thanh đạm, nấu từ đậu hũ, nấm và rau củ tươi.",
  "image": "/images/brands/bep-chay-an-lac.png"
 }
];
export const products = [
 {
  "id": 1,
  "categoryId": 1,
  "brandId": 1,
  "name": "Cơm thịt kho trứng",
  "slug": "com-thit-kho-trung",
  "priceBuy": 28000,
  "priceSale": 45000,
  "image": "/images/products/thit-kho-trung.jpg",
  "qty": 100,
  "detail": "Thịt ba rọi kho nước dừa mềm rục cùng trứng vịt, ăn kèm cơm trắng dẻo và dưa chua.",
  "description": "Thịt kho trứng kiểu miền Nam"
 },
 {
  "id": 2,
  "categoryId": 1,
  "brandId": 1,
  "name": "Cơm sườn nướng",
  "slug": "com-suon-nuong",
  "priceBuy": 30000,
  "priceSale": 50000,
  "image": "/images/products/suon-nuong.jpg",
  "qty": 80,
  "detail": "Sườn cốt lết ướp sả mật ong, nướng than thơm lừng, kèm trứng ốp la, dưa leo và nước mắm.",
  "description": "Sườn nướng sả thơm"
 },
 {
  "id": 3,
  "categoryId": 1,
  "brandId": 1,
  "name": "Cơm thịt rang cháy cạnh",
  "slug": "com-thit-rang-chay-canh",
  "priceBuy": 26000,
  "priceSale": 42000,
  "image": "/images/products/thit-rang.jpg",
  "qty": 90,
  "detail": "Thịt ba chỉ rang mặn ngọt cháy cạnh, ăn với cơm nóng và rau luộc.",
  "description": "Thịt rang đậm đà"
 },
 {
  "id": 4,
  "categoryId": 1,
  "brandId": 3,
  "name": "Cơm thịt luộc mắm tôm",
  "slug": "com-thit-luoc-mam-tom",
  "priceBuy": 25000,
  "priceSale": 40000,
  "image": "/images/products/thit-luoc.jpg",
  "qty": 60,
  "detail": "Thịt luộc thái mỏng chấm mắm tôm chanh ớt, kèm rau sống và bún.",
  "description": "Món dân dã miền Bắc"
 },
 {
  "id": 5,
  "categoryId": 2,
  "brandId": 1,
  "name": "Cơm gà kho gừng",
  "slug": "com-ga-kho-gung",
  "priceBuy": 30000,
  "priceSale": 48000,
  "image": "/images/products/ga-kho-gung.jpg",
  "qty": 80,
  "detail": "Đùi gà kho gừng đậm vị, thấm sốt, ăn kèm cơm trắng và dưa leo.",
  "description": "Gà kho gừng truyền thống"
 },
 {
  "id": 6,
  "categoryId": 2,
  "brandId": 3,
  "name": "Cơm gà rang sả ớt",
  "slug": "com-ga-rang-sa-ot",
  "priceBuy": 30000,
  "priceSale": 48000,
  "image": "/images/products/ga-rang-sa-ot.jpg",
  "qty": 70,
  "detail": "Gà ta rang sả ớt thơm cay nhẹ, da giòn, thịt ngọt, ăn kèm canh rau.",
  "description": "Gà rang sả ớt miền Trung"
 },
 {
  "id": 7,
  "categoryId": 2,
  "brandId": 2,
  "name": "Cơm gà chiên nước mắm",
  "slug": "com-ga-chien-nuoc-mam",
  "priceBuy": 31000,
  "priceSale": 50000,
  "image": "/images/products/ga-chien-nuoc-mam.jpg",
  "qty": 75,
  "detail": "Cánh gà chiên giòn tẩm nước mắm tỏi ớt, ăn cùng cơm và đồ chua.",
  "description": "Gà chiên nước mắm tỏi"
 },
 {
  "id": 8,
  "categoryId": 3,
  "brandId": 2,
  "name": "Cơm cá kho tộ",
  "slug": "com-ca-kho-to",
  "priceBuy": 32000,
  "priceSale": 52000,
  "image": "/images/products/ca-kho-to.jpg",
  "qty": 60,
  "detail": "Cá basa kho tộ nước màu dừa, tiêu xanh, ăn kèm canh chua và cơm nóng.",
  "description": "Cá kho tộ đậm đà"
 },
 {
  "id": 9,
  "categoryId": 3,
  "brandId": 3,
  "name": "Cơm cá kho riềng",
  "slug": "com-ca-kho-rieng",
  "priceBuy": 30000,
  "priceSale": 50000,
  "image": "/images/products/ca-kho-rieng.jpg",
  "qty": 55,
  "detail": "Cá trích kho riềng sả, vị cay nồng đặc trưng miền Trung, ăn rất đưa cơm.",
  "description": "Cá kho riềng"
 },
 {
  "id": 10,
  "categoryId": 3,
  "brandId": 1,
  "name": "Cơm cá thu sốt cà",
  "slug": "com-ca-thu-sot-ca",
  "priceBuy": 34000,
  "priceSale": 55000,
  "image": "/images/products/ca-thu-sot-ca.jpg",
  "qty": 50,
  "detail": "Cá thu chiên vàng rim sốt cà chua, thơm chua ngọt, kèm rau muống luộc.",
  "description": "Cá thu sốt cà chua"
 },
 {
  "id": 11,
  "categoryId": 4,
  "brandId": 1,
  "name": "Cơm trứng chiên hành",
  "slug": "com-trung-chien-hanh",
  "priceBuy": 15000,
  "priceSale": 30000,
  "image": "/images/products/trung-chien.jpg",
  "qty": 120,
  "detail": "Trứng gà chiên hành lá vàng ươm, ăn kèm canh rau và nước mắm tỏi.",
  "description": "Món nhanh gọn, tiết kiệm"
 },
 {
  "id": 12,
  "categoryId": 4,
  "brandId": 2,
  "name": "Cơm đậu hũ sốt cà",
  "slug": "com-dau-hu-sot-ca",
  "priceBuy": 16000,
  "priceSale": 32000,
  "image": "/images/products/dau-hu-sot-ca.jpg",
  "qty": 100,
  "detail": "Đậu hũ chiên giòn sốt cà chua hành lá, ăn cùng cơm trắng.",
  "description": "Đậu hũ sốt cà chua"
 },
 {
  "id": 13,
  "categoryId": 4,
  "brandId": 1,
  "name": "Cơm đậu hũ nhồi thịt",
  "slug": "com-dau-hu-nhoi-thit",
  "priceBuy": 20000,
  "priceSale": 38000,
  "image": "/images/products/dau-hu-nhoi-thit.jpg",
  "qty": 70,
  "detail": "Đậu hũ nhồi thịt heo bằm rim sốt cà, thơm mềm đậm đà.",
  "description": "Đậu hũ nhồi thịt sốt cà"
 },
 {
  "id": 14,
  "categoryId": 5,
  "brandId": 4,
  "name": "Cơm chay nấm kho tiêu",
  "slug": "com-chay-nam-kho-tieu",
  "priceBuy": 22000,
  "priceSale": 40000,
  "image": "/images/products/chay-nam-kho-tieu.jpg",
  "qty": 60,
  "detail": "Nấm đùi gà kho tiêu cay nhẹ, kèm đậu hũ chiên và rau xào chay.",
  "description": "Nấm kho tiêu chay"
 },
 {
  "id": 15,
  "categoryId": 5,
  "brandId": 4,
  "name": "Cơm chay đậu hũ kho nấm",
  "slug": "com-chay-dau-hu-kho-nam",
  "priceBuy": 20000,
  "priceSale": 38000,
  "image": "/images/products/chay-dau-hu-kho-nam.jpg",
  "qty": 60,
  "detail": "Đậu hũ non kho nấm rơm, nước sốt sánh, ăn kèm cải xào.",
  "description": "Đậu hũ kho nấm chay"
 },
 {
  "id": 16,
  "categoryId": 6,
  "brandId": 1,
  "name": "Combo gia đình 3 người",
  "slug": "combo-gia-dinh-3-nguoi",
  "priceBuy": 100000,
  "priceSale": 159000,
  "image": "/images/products/combo-3.jpg",
  "qty": 40,
  "detail": "Cơm trắng, thịt kho trứng, cá kho tộ, rau muống xào tỏi, canh chua cho 3 người.",
  "description": "Combo 3 món + canh"
 },
 {
  "id": 17,
  "categoryId": 6,
  "brandId": 1,
  "name": "Combo gia đình 4 người",
  "slug": "combo-gia-dinh-4-nguoi",
  "priceBuy": 130000,
  "priceSale": 209000,
  "image": "/images/products/combo-4.jpg",
  "qty": 40,
  "detail": "Cơm trắng, sườn nướng, gà kho gừng, đậu hũ sốt cà, canh rau củ cho 4 người.",
  "description": "Combo 4 món + canh"
 },
 {
  "id": 18,
  "categoryId": 7,
  "brandId": 2,
  "name": "Canh chua cá lóc",
  "slug": "canh-chua-ca-loc",
  "priceBuy": 25000,
  "priceSale": 40000,
  "image": "/images/products/canh-chua.jpg",
  "qty": 50,
  "detail": "Canh chua cá lóc thơm, dọc mùng, cà chua, bạc hà, nấu theo kiểu miền Tây.",
  "description": "Canh chua miền Nam"
 },
 {
  "id": 19,
  "categoryId": 7,
  "brandId": 1,
  "name": "Rau muống xào tỏi",
  "slug": "rau-muong-xao-toi",
  "priceBuy": 12000,
  "priceSale": 25000,
  "image": "/images/products/rau-muong-xao-toi.jpg",
  "qty": 100,
  "detail": "Rau muống xanh giòn xào tỏi lửa lớn, thơm nồng.",
  "description": "Rau xanh ăn kèm"
 },
 {
  "id": 20,
  "categoryId": 8,
  "brandId": 1,
  "name": "Nước sâm mát",
  "slug": "nuoc-sam-mat",
  "priceBuy": 6000,
  "priceSale": 15000,
  "image": "/images/products/nuoc-sam.jpg",
  "qty": 150,
  "detail": "Nước sâm nấu từ rễ tranh, lá dứa, la hán quả, giải nhiệt.",
  "description": "Nước giải khát"
 },
 {
  "id": 21,
  "categoryId": 8,
  "brandId": 1,
  "name": "Trà đá",
  "slug": "tra-da",
  "priceBuy": 2000,
  "priceSale": 5000,
  "image": "/images/products/tra-da.jpg",
  "qty": 300,
  "detail": "Trà đá truyền thống, miễn phí tại quán, bán lẻ khi mua mang đi.",
  "description": "Trà đá"
 },
 {
  "id": 22,
  "categoryId": 9,
  "brandId": 1,
  "name": "Cơm chiên dương châu",
  "slug": "com-chien-duong-chau",
  "priceBuy": 24000,
  "priceSale": 40000,
  "image": "/images/products/com-chien-duong-chau.jpg",
  "qty": 90,
  "detail": "Cơm chiên tôm, xúc xích, trứng, đậu Hà Lan và cà rốt, hạt cơm tơi vàng.",
  "description": "Cơm chiên dương châu"
 },
 {
  "id": 23,
  "categoryId": 9,
  "brandId": 2,
  "name": "Cơm chiên cá mặn",
  "slug": "com-chien-ca-man",
  "priceBuy": 25000,
  "priceSale": 42000,
  "image": "/images/products/com-chien-ca-man.jpg",
  "qty": 70,
  "detail": "Cơm chiên cùng cá mặn thơm, trứng và hành lá, ăn kèm dưa leo.",
  "description": "Cơm chiên cá mặn"
 },
 {
  "id": 24,
  "categoryId": 10,
  "brandId": 2,
  "name": "Cơm tấm sườn bì chả",
  "slug": "com-tam-suon-bi-cha",
  "priceBuy": 32000,
  "priceSale": 52000,
  "image": "/images/products/com-tam-suon-bi-cha.jpg",
  "qty": 80,
  "detail": "Sườn nướng, bì thính và chả trứng hấp ăn với cơm tấm và nước mắm chua ngọt.",
  "description": "Cơm tấm đầy đủ"
 },
 {
  "id": 25,
  "categoryId": 10,
  "brandId": 2,
  "name": "Cơm tấm sườn trứng",
  "slug": "com-tam-suon-trung",
  "priceBuy": 28000,
  "priceSale": 46000,
  "image": "/images/products/com-tam-suon-trung.jpg",
  "qty": 80,
  "detail": "Sườn nướng mật ong và trứng ốp la trên đĩa cơm tấm, kèm đồ chua.",
  "description": "Cơm tấm sườn trứng"
 },
 {
  "id": 26,
  "categoryId": 11,
  "brandId": 1,
  "name": "Cơm bò xào hành tây",
  "slug": "com-bo-xao-hanh-tay",
  "priceBuy": 35000,
  "priceSale": 58000,
  "image": "/images/products/bo-xao-hanh-tay.jpg",
  "qty": 60,
  "detail": "Bò xào hành tây lửa lớn mềm ngọt, ăn kèm cơm và canh rau.",
  "description": "Bò xào hành tây"
 },
 {
  "id": 27,
  "categoryId": 11,
  "brandId": 2,
  "name": "Cơm bò lúc lắc",
  "slug": "com-bo-luc-lac",
  "priceBuy": 40000,
  "priceSale": 65000,
  "image": "/images/products/bo-luc-lac.jpg",
  "qty": 50,
  "detail": "Bò cắt hạt lúc lắc tỏi, ớt chuông, ăn cùng cơm và rau xà lách.",
  "description": "Bò lúc lắc"
 },
 {
  "id": 28,
  "categoryId": 12,
  "brandId": 2,
  "name": "Cơm tôm rim thịt",
  "slug": "com-tom-rim-thit",
  "priceBuy": 36000,
  "priceSale": 58000,
  "image": "/images/products/tom-rim-thit.jpg",
  "qty": 55,
  "detail": "Tôm rim mặn ngọt cùng thịt ba rọi, nước sốt sánh, rất đưa cơm.",
  "description": "Tôm rim thịt"
 },
 {
  "id": 29,
  "categoryId": 12,
  "brandId": 3,
  "name": "Cơm mực xào sa tế",
  "slug": "com-muc-xao-sa-te",
  "priceBuy": 38000,
  "priceSale": 60000,
  "image": "/images/products/muc-xao-sa-te.jpg",
  "qty": 45,
  "detail": "Mực tươi xào sa tế cay nhẹ, hành tây và ớt chuông, ăn kèm cơm trắng.",
  "description": "Mực xào sa tế"
 },
 {
  "id": 30,
  "categoryId": 13,
  "brandId": 1,
  "name": "Chả trứng hấp",
  "slug": "cha-trung-hap",
  "priceBuy": 10000,
  "priceSale": 20000,
  "image": "/images/products/cha-trung.jpg",
  "qty": 100,
  "detail": "Chả trứng thịt heo bằm hấp mềm, ăn kèm cơm hoặc cơm tấm.",
  "description": "Chả trứng"
 },
 {
  "id": 31,
  "categoryId": 13,
  "brandId": 3,
  "name": "Dưa chua cà pháo",
  "slug": "dua-chua-ca-phao",
  "priceBuy": 5000,
  "priceSale": 12000,
  "image": "/images/products/dua-chua.jpg",
  "qty": 150,
  "detail": "Dưa cải chua và cà pháo muối giòn, giúp bữa cơm đỡ ngấy.",
  "description": "Đồ chua ăn kèm"
 },
 {
  "id": 32,
  "categoryId": 14,
  "brandId": 1,
  "name": "Chè đậu xanh",
  "slug": "che-dau-xanh",
  "priceBuy": 8000,
  "priceSale": 18000,
  "image": "/images/products/che-dau-xanh.jpg",
  "qty": 80,
  "detail": "Chè đậu xanh nấu mềm, nước cốt dừa béo nhẹ, dùng lạnh.",
  "description": "Chè đậu xanh"
 },
 {
  "id": 33,
  "categoryId": 14,
  "brandId": 1,
  "name": "Sữa chua nếp cẩm",
  "slug": "sua-chua-nep-cam",
  "priceBuy": 10000,
  "priceSale": 22000,
  "image": "/images/products/sua-chua-nep-cam.jpg",
  "qty": 60,
  "detail": "Sữa chua tự làm ăn cùng nếp cẩm dẻo thơm.",
  "description": "Sữa chua nếp cẩm"
 }
];
export const orders = [
 {
  "id": 1,
  "userId": 5,
  "name": "Phạm Minh Tuấn",
  "phone": "0944567890",
  "email": "tuan.pham@gmail.com",
  "address": "9 Điện Biên Phủ, Bình Thạnh, TP.HCM",
  "note": "Khách hủy đơn",
  "status": 0,
  "createdAt": "2026-09-20 11:13:00",
  "items": [
   {
    "productId": 11,
    "price": 30000,
    "qty": 3
   },
   {
    "productId": 6,
    "price": 48000,
    "qty": 1
   }
  ]
 },
 {
  "id": 2,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-09-20 10:28:00",
  "items": [
   {
    "productId": 2,
    "price": 50000,
    "qty": 3
   }
  ]
 },
 {
  "id": 3,
  "userId": 5,
  "name": "Phạm Minh Tuấn",
  "phone": "0944567890",
  "email": "tuan.pham@gmail.com",
  "address": "9 Điện Biên Phủ, Bình Thạnh, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-09-20 18:43:00",
  "items": [
   {
    "productId": 17,
    "price": 209000,
    "qty": 3
   }
  ]
 },
 {
  "id": 4,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": "Không hành",
  "status": 3,
  "createdAt": "2026-09-21 12:04:00",
  "items": [
   {
    "productId": 3,
    "price": 42000,
    "qty": 2
   },
   {
    "productId": 14,
    "price": 40000,
    "qty": 3
   },
   {
    "productId": 21,
    "price": 5000,
    "qty": 1
   }
  ]
 },
 {
  "id": 5,
  "userId": 2,
  "name": "Nguyễn Thị Lan",
  "phone": "0901234567",
  "email": "lan.nguyen@gmail.com",
  "address": "12 Nguyễn Huệ, Quận 1, TP.HCM",
  "note": "Không hành",
  "status": 3,
  "createdAt": "2026-09-21 12:42:00",
  "items": [
   {
    "productId": 32,
    "price": 18000,
    "qty": 2
   },
   {
    "productId": 19,
    "price": 25000,
    "qty": 3
   }
  ]
 },
 {
  "id": 6,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Để ở bảo vệ tòa nhà",
  "status": 3,
  "createdAt": "2026-09-22 11:36:00",
  "items": [
   {
    "productId": 10,
    "price": 55000,
    "qty": 2
   },
   {
    "productId": 21,
    "price": 5000,
    "qty": 1
   }
  ]
 },
 {
  "id": 7,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Không hành",
  "status": 3,
  "createdAt": "2026-09-22 18:32:00",
  "items": [
   {
    "productId": 16,
    "price": 159000,
    "qty": 3
   },
   {
    "productId": 6,
    "price": 48000,
    "qty": 1
   }
  ]
 },
 {
  "id": 8,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": "Giao trước 12h",
  "status": 3,
  "createdAt": "2026-09-22 19:41:00",
  "items": [
   {
    "productId": 20,
    "price": 15000,
    "qty": 1
   },
   {
    "productId": 26,
    "price": 58000,
    "qty": 2
   }
  ]
 },
 {
  "id": 9,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": "Gọi trước khi giao",
  "status": 3,
  "createdAt": "2026-09-23 12:49:00",
  "items": [
   {
    "productId": 22,
    "price": 40000,
    "qty": 1
   },
   {
    "productId": 16,
    "price": 159000,
    "qty": 2
   },
   {
    "productId": 24,
    "price": 52000,
    "qty": 3
   },
   {
    "productId": 3,
    "price": 42000,
    "qty": 2
   }
  ]
 },
 {
  "id": 10,
  "userId": 5,
  "name": "Phạm Minh Tuấn",
  "phone": "0944567890",
  "email": "tuan.pham@gmail.com",
  "address": "9 Điện Biên Phủ, Bình Thạnh, TP.HCM",
  "note": "Thêm đồ chua",
  "status": 3,
  "createdAt": "2026-09-23 11:02:00",
  "items": [
   {
    "productId": 27,
    "price": 65000,
    "qty": 3
   },
   {
    "productId": 25,
    "price": 46000,
    "qty": 3
   },
   {
    "productId": 32,
    "price": 18000,
    "qty": 2
   }
  ]
 },
 {
  "id": 11,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-09-24 12:19:00",
  "items": [
   {
    "productId": 22,
    "price": 40000,
    "qty": 3
   },
   {
    "productId": 5,
    "price": 48000,
    "qty": 3
   }
  ]
 },
 {
  "id": 12,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-09-24 19:00:00",
  "items": [
   {
    "productId": 26,
    "price": 58000,
    "qty": 2
   },
   {
    "productId": 19,
    "price": 25000,
    "qty": 3
   },
   {
    "productId": 18,
    "price": 40000,
    "qty": 2
   },
   {
    "productId": 29,
    "price": 60000,
    "qty": 2
   }
  ]
 },
 {
  "id": 13,
  "userId": 5,
  "name": "Phạm Minh Tuấn",
  "phone": "0944567890",
  "email": "tuan.pham@gmail.com",
  "address": "9 Điện Biên Phủ, Bình Thạnh, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-09-24 10:30:00",
  "items": [
   {
    "productId": 11,
    "price": 30000,
    "qty": 1
   }
  ]
 },
 {
  "id": 14,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-09-25 18:08:00",
  "items": [
   {
    "productId": 8,
    "price": 52000,
    "qty": 1
   }
  ]
 },
 {
  "id": 15,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Khách hủy đơn",
  "status": 0,
  "createdAt": "2026-09-25 10:35:00",
  "items": [
   {
    "productId": 4,
    "price": 40000,
    "qty": 1
   },
   {
    "productId": 12,
    "price": 32000,
    "qty": 1
   },
   {
    "productId": 22,
    "price": 40000,
    "qty": 1
   },
   {
    "productId": 20,
    "price": 15000,
    "qty": 1
   }
  ]
 },
 {
  "id": 16,
  "userId": 2,
  "name": "Nguyễn Thị Lan",
  "phone": "0901234567",
  "email": "lan.nguyen@gmail.com",
  "address": "12 Nguyễn Huệ, Quận 1, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-09-26 19:31:00",
  "items": [
   {
    "productId": 17,
    "price": 209000,
    "qty": 2
   },
   {
    "productId": 30,
    "price": 20000,
    "qty": 3
   },
   {
    "productId": 25,
    "price": 46000,
    "qty": 3
   }
  ]
 },
 {
  "id": 17,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": "Ít cay giúp mình",
  "status": 3,
  "createdAt": "2026-09-26 11:12:00",
  "items": [
   {
    "productId": 9,
    "price": 50000,
    "qty": 2
   },
   {
    "productId": 29,
    "price": 60000,
    "qty": 2
   }
  ]
 },
 {
  "id": 18,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Ít cay giúp mình",
  "status": 3,
  "createdAt": "2026-09-26 12:06:00",
  "items": [
   {
    "productId": 18,
    "price": 40000,
    "qty": 1
   },
   {
    "productId": 30,
    "price": 20000,
    "qty": 1
   }
  ]
 },
 {
  "id": 19,
  "userId": 5,
  "name": "Phạm Minh Tuấn",
  "phone": "0944567890",
  "email": "tuan.pham@gmail.com",
  "address": "9 Điện Biên Phủ, Bình Thạnh, TP.HCM",
  "note": "Ít cay giúp mình",
  "status": 3,
  "createdAt": "2026-09-27 18:37:00",
  "items": [
   {
    "productId": 10,
    "price": 55000,
    "qty": 1
   },
   {
    "productId": 3,
    "price": 42000,
    "qty": 3
   },
   {
    "productId": 12,
    "price": 32000,
    "qty": 1
   },
   {
    "productId": 11,
    "price": 30000,
    "qty": 1
   }
  ]
 },
 {
  "id": 20,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": "Gọi trước khi giao",
  "status": 3,
  "createdAt": "2026-09-27 12:30:00",
  "items": [
   {
    "productId": 22,
    "price": 40000,
    "qty": 1
   },
   {
    "productId": 17,
    "price": 209000,
    "qty": 2
   }
  ]
 },
 {
  "id": 21,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-09-28 10:15:00",
  "items": [
   {
    "productId": 15,
    "price": 38000,
    "qty": 2
   },
   {
    "productId": 24,
    "price": 52000,
    "qty": 2
   },
   {
    "productId": 33,
    "price": 22000,
    "qty": 1
   }
  ]
 },
 {
  "id": 22,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": "Khách hủy đơn",
  "status": 0,
  "createdAt": "2026-09-28 18:53:00",
  "items": [
   {
    "productId": 29,
    "price": 60000,
    "qty": 1
   },
   {
    "productId": 31,
    "price": 12000,
    "qty": 1
   },
   {
    "productId": 27,
    "price": 65000,
    "qty": 1
   }
  ]
 },
 {
  "id": 23,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Khách hủy đơn",
  "status": 0,
  "createdAt": "2026-09-28 19:01:00",
  "items": [
   {
    "productId": 5,
    "price": 48000,
    "qty": 3
   },
   {
    "productId": 24,
    "price": 52000,
    "qty": 3
   },
   {
    "productId": 13,
    "price": 38000,
    "qty": 3
   }
  ]
 },
 {
  "id": 24,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Khách hủy đơn",
  "status": 0,
  "createdAt": "2026-09-29 17:09:00",
  "items": [
   {
    "productId": 17,
    "price": 209000,
    "qty": 1
   },
   {
    "productId": 24,
    "price": 52000,
    "qty": 2
   }
  ]
 },
 {
  "id": 25,
  "userId": 5,
  "name": "Phạm Minh Tuấn",
  "phone": "0944567890",
  "email": "tuan.pham@gmail.com",
  "address": "9 Điện Biên Phủ, Bình Thạnh, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-09-29 12:55:00",
  "items": [
   {
    "productId": 10,
    "price": 55000,
    "qty": 1
   },
   {
    "productId": 25,
    "price": 46000,
    "qty": 1
   },
   {
    "productId": 2,
    "price": 50000,
    "qty": 2
   }
  ]
 },
 {
  "id": 26,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Giao trước 12h",
  "status": 3,
  "createdAt": "2026-09-30 19:49:00",
  "items": [
   {
    "productId": 9,
    "price": 50000,
    "qty": 3
   },
   {
    "productId": 15,
    "price": 38000,
    "qty": 3
   },
   {
    "productId": 23,
    "price": 42000,
    "qty": 3
   },
   {
    "productId": 7,
    "price": 50000,
    "qty": 1
   }
  ]
 },
 {
  "id": 27,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Thêm đồ chua",
  "status": 3,
  "createdAt": "2026-09-30 12:37:00",
  "items": [
   {
    "productId": 27,
    "price": 65000,
    "qty": 2
   },
   {
    "productId": 15,
    "price": 38000,
    "qty": 2
   }
  ]
 },
 {
  "id": 28,
  "userId": 2,
  "name": "Nguyễn Thị Lan",
  "phone": "0901234567",
  "email": "lan.nguyen@gmail.com",
  "address": "12 Nguyễn Huệ, Quận 1, TP.HCM",
  "note": "Thêm nước mắm",
  "status": 3,
  "createdAt": "2026-09-30 18:34:00",
  "items": [
   {
    "productId": 31,
    "price": 12000,
    "qty": 3
   },
   {
    "productId": 16,
    "price": 159000,
    "qty": 1
   }
  ]
 },
 {
  "id": 29,
  "userId": 2,
  "name": "Nguyễn Thị Lan",
  "phone": "0901234567",
  "email": "lan.nguyen@gmail.com",
  "address": "12 Nguyễn Huệ, Quận 1, TP.HCM",
  "note": "Thêm nước mắm",
  "status": 3,
  "createdAt": "2026-10-01 12:56:00",
  "items": [
   {
    "productId": 33,
    "price": 22000,
    "qty": 3
   }
  ]
 },
 {
  "id": 30,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Để ở bảo vệ tòa nhà",
  "status": 3,
  "createdAt": "2026-10-01 18:49:00",
  "items": [
   {
    "productId": 13,
    "price": 38000,
    "qty": 2
   },
   {
    "productId": 11,
    "price": 30000,
    "qty": 3
   },
   {
    "productId": 1,
    "price": 45000,
    "qty": 2
   }
  ]
 },
 {
  "id": 31,
  "userId": 2,
  "name": "Nguyễn Thị Lan",
  "phone": "0901234567",
  "email": "lan.nguyen@gmail.com",
  "address": "12 Nguyễn Huệ, Quận 1, TP.HCM",
  "note": "Không hành",
  "status": 3,
  "createdAt": "2026-10-02 11:42:00",
  "items": [
   {
    "productId": 28,
    "price": 58000,
    "qty": 1
   },
   {
    "productId": 13,
    "price": 38000,
    "qty": 2
   },
   {
    "productId": 8,
    "price": 52000,
    "qty": 3
   }
  ]
 },
 {
  "id": 32,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Ít cay giúp mình",
  "status": 3,
  "createdAt": "2026-10-02 18:14:00",
  "items": [
   {
    "productId": 28,
    "price": 58000,
    "qty": 3
   },
   {
    "productId": 10,
    "price": 55000,
    "qty": 3
   },
   {
    "productId": 33,
    "price": 22000,
    "qty": 3
   }
  ]
 },
 {
  "id": 33,
  "userId": 2,
  "name": "Nguyễn Thị Lan",
  "phone": "0901234567",
  "email": "lan.nguyen@gmail.com",
  "address": "12 Nguyễn Huệ, Quận 1, TP.HCM",
  "note": null,
  "status": 3,
  "createdAt": "2026-10-02 12:07:00",
  "items": [
   {
    "productId": 23,
    "price": 42000,
    "qty": 1
   },
   {
    "productId": 27,
    "price": 65000,
    "qty": 3
   }
  ]
 },
 {
  "id": 34,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": "Không hành",
  "status": 3,
  "createdAt": "2026-10-03 11:26:00",
  "items": [
   {
    "productId": 9,
    "price": 50000,
    "qty": 1
   },
   {
    "productId": 17,
    "price": 209000,
    "qty": 1
   },
   {
    "productId": 5,
    "price": 48000,
    "qty": 2
   }
  ]
 },
 {
  "id": 35,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Gọi trước khi giao",
  "status": 3,
  "createdAt": "2026-10-03 17:46:00",
  "items": [
   {
    "productId": 26,
    "price": 58000,
    "qty": 1
   },
   {
    "productId": 16,
    "price": 159000,
    "qty": 3
   }
  ]
 },
 {
  "id": 36,
  "userId": 2,
  "name": "Nguyễn Thị Lan",
  "phone": "0901234567",
  "email": "lan.nguyen@gmail.com",
  "address": "12 Nguyễn Huệ, Quận 1, TP.HCM",
  "note": "Để ở bảo vệ tòa nhà",
  "status": 3,
  "createdAt": "2026-10-04 10:06:00",
  "items": [
   {
    "productId": 27,
    "price": 65000,
    "qty": 1
   },
   {
    "productId": 28,
    "price": 58000,
    "qty": 2
   },
   {
    "productId": 31,
    "price": 12000,
    "qty": 2
   }
  ]
 },
 {
  "id": 37,
  "userId": 5,
  "name": "Phạm Minh Tuấn",
  "phone": "0944567890",
  "email": "tuan.pham@gmail.com",
  "address": "9 Điện Biên Phủ, Bình Thạnh, TP.HCM",
  "note": "Khách hủy đơn",
  "status": 0,
  "createdAt": "2026-10-04 18:24:00",
  "items": [
   {
    "productId": 20,
    "price": 15000,
    "qty": 2
   },
   {
    "productId": 7,
    "price": 50000,
    "qty": 1
   }
  ]
 },
 {
  "id": 38,
  "userId": 3,
  "name": "Trần Văn Hùng",
  "phone": "0912345678",
  "email": "hung.tran@gmail.com",
  "address": "45 Lê Lợi, Quận 3, TP.HCM",
  "note": "Giao trước 12h",
  "status": 2,
  "createdAt": "2026-10-04 10:36:00",
  "items": [
   {
    "productId": 3,
    "price": 42000,
    "qty": 3
   },
   {
    "productId": 17,
    "price": 209000,
    "qty": 2
   },
   {
    "productId": 5,
    "price": 48000,
    "qty": 2
   },
   {
    "productId": 12,
    "price": 32000,
    "qty": 1
   }
  ]
 },
 {
  "id": 39,
  "userId": 2,
  "name": "Nguyễn Thị Lan",
  "phone": "0901234567",
  "email": "lan.nguyen@gmail.com",
  "address": "12 Nguyễn Huệ, Quận 1, TP.HCM",
  "note": "Thêm nước mắm",
  "status": 2,
  "createdAt": "2026-10-05 12:07:00",
  "items": [
   {
    "productId": 33,
    "price": 22000,
    "qty": 3
   },
   {
    "productId": 21,
    "price": 5000,
    "qty": 3
   },
   {
    "productId": 17,
    "price": 209000,
    "qty": 3
   }
  ]
 },
 {
  "id": 40,
  "userId": 4,
  "name": "Lê Thu Hà",
  "phone": "0933456789",
  "email": "ha.le@gmail.com",
  "address": "78 Trần Hưng Đạo, Quận 5, TP.HCM",
  "note": "Thêm đồ chua",
  "status": 2,
  "createdAt": "2026-10-05 17:09:00",
  "items": [
   {
    "productId": 9,
    "price": 50000,
    "qty": 3
   },
   {
    "productId": 10,
    "price": 55000,
    "qty": 1
   }
  ]
 }
];
export const posts = [
 {
  "id": 1,
  "title": "Cách kho thịt trứng mềm rục, nước màu đẹp",
  "slug": "cach-kho-thit-trung",
  "description": "Bí quyết kho thịt trứng đúng điệu.",
  "topic": "Công thức nấu ăn",
  "type": "Bài viết",
  "image": "/images/posts/thit-kho-trung-post.jpg"
 },
 {
  "id": 2,
  "title": "5 mẹo giữ cơm nóng và dẻo khi giao hàng",
  "slug": "meo-giu-com-nong",
  "description": "Mẹo đóng gói cơm giao hàng.",
  "topic": "Mẹo vào bếp",
  "type": "Bài viết",
  "image": "/images/posts/meo-giu-com.jpg"
 },
 {
  "id": 3,
  "title": "Khai trương combo gia đình - giảm 20%",
  "slug": "khai-truong-combo",
  "description": "Ưu đãi trong tuần đầu.",
  "topic": "Tin tức & khuyến mãi",
  "type": "Bài viết",
  "image": "/images/posts/khuyen-mai.jpg"
 },
 {
  "id": 4,
  "title": "Giới thiệu Cơm Gia Đình",
  "slug": "gioi-thieu",
  "description": "Về chúng tôi.",
  "topic": "-",
  "type": "Trang",
  "image": "/images/posts/gioi-thieu.jpg"
 },
 {
  "id": 5,
  "title": "Chính sách giao hàng",
  "slug": "chinh-sach-giao-hang",
  "description": "Thông tin giao hàng.",
  "topic": "-",
  "type": "Trang",
  "image": "/images/posts/giao-hang.jpg"
 }
];
export const banners = [
 {
  "id": 1,
  "title": "Cơm nhà nấu - Ấm lòng cả nhà",
  "position": "Slideshow",
  "image": "/images/banners/banner-1.jpg"
 },
 {
  "id": 2,
  "title": "Combo gia đình giảm đến 20%",
  "position": "Slideshow",
  "image": "/images/banners/banner-2.jpg"
 },
 {
  "id": 3,
  "title": "Món chay thanh đạm ngày rằm",
  "position": "Slideshow",
  "image": "/images/banners/banner-3.jpg"
 },
 {
  "id": 4,
  "title": "Miễn phí giao hàng",
  "position": "Quảng cáo",
  "image": "/images/banners/ads-1.jpg"
 },
 {
  "id": 5,
  "title": "Cơm văn phòng theo tuần",
  "position": "Quảng cáo",
  "image": "/images/banners/ads-2.jpg"
 }
];
export const users = [
 {
  "id": 1,
  "name": "Quản trị viên",
  "email": "admin@comgiadinh.vn",
  "role": "Quản trị"
 },
 {
  "id": 2,
  "name": "Nguyễn Thị Lan",
  "email": "lan.nguyen@gmail.com",
  "role": "Khách"
 },
 {
  "id": 3,
  "name": "Trần Văn Hùng",
  "email": "hung.tran@gmail.com",
  "role": "Khách"
 },
 {
  "id": 4,
  "name": "Lê Thu Hà",
  "email": "ha.le@gmail.com",
  "role": "Khách"
 },
 {
  "id": 5,
  "name": "Phạm Minh Tuấn",
  "email": "tuan.pham@gmail.com",
  "role": "Khách"
 }
];
export const contacts = [
 {
  "id": 1,
  "name": "Nguyễn Thị Lan",
  "title": "Hỏi đặt cơm cho công ty",
  "date": "03/10/2026",
  "isNew": false
 },
 {
  "id": 2,
  "name": "Hoàng Anh",
  "title": "Góp ý món ăn",
  "date": "04/10/2026",
  "isNew": true
 },
 {
  "id": 3,
  "name": "Bùi Thanh",
  "title": "Hỏi về món chay",
  "date": "05/10/2026",
  "isNew": false
 }
];

export const ORDER_STATUS = {
  0: { label: "Đã hủy", color: "secondary" },
  1: { label: "Chờ xác nhận", color: "warning" },
  2: { label: "Đang giao", color: "info" },
  3: { label: "Hoàn thành", color: "success" },
};

export const fmt = (n) => Math.round(n).toLocaleString("vi-VN") + "đ";
export const findProduct = (id) => products.find((p) => p.id === id);
export const categoryName = (id) => categories.find((c) => c.id === id)?.name ?? "";
export const brandName = (id) => brands.find((b) => b.id === id)?.name ?? "";
export const orderTotal = (o) => o.items.reduce((s, i) => s + i.price * i.qty, 0);
