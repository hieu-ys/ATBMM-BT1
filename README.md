# ATBMM-BT1
BÀI TẬP 1:
TÌM HIỂU CÁC PHƯƠNG PHÁP MÃ HOÁ CỔ ĐIỂN

Caesar

Affine

Hoán vị

Vigenère

Playfair

Với mỗi phương pháp, hãy tìm hiểu:

1 affine

<img width="588" height="379" alt="image" src="https://github.com/user-attachments/assets/e9a0551e-5fe6-4529-9889-21971714dcc8" />

-Thuật toán mã hoá, thuật toán giải mã

<img width="369" height="104" alt="Ảnh chụp màn hình 2025-09-28 160743" src="https://github.com/user-attachments/assets/81412659-6a8f-4d7c-8621-a6aa7d394bc6" />

-Không gian khóa
Cách phá mã (mà không cần khoá)
Cài đặt thuật toán mã hoá và giải mã bằng code C++ và bằng html+css+javascript
Tên gọi
Affine cipher (mật mã affine / tuyến tính).

-Thuật toán mã hoá
Với chữ cái x ∈ {0..25} (A = 0):
y = (a * x + b) mod 26
Yêu cầu: gcd(a, 26) = 1.

-Thuật toán giải mã

Tìm a^{-1} sao cho a * a^{-1} ≡ 1 (mod 26). Với ký tự mã y:
x = a^{-1} * (y - b) mod 26

Không gian khóa

a có 12 giá trị khả dĩ: {1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25}.
b có 26 giá trị: 0..25.

Tổng: 312 khóa.

- phá mã (không cần khóa)

Brute-force: thử tất cả 312 cặp (a, b).

Phân tích tần suất: dùng mapping của hai chữ cái phổ biến để giải hệ phương trình tuyến tính modulo 26, sau đó kiểm tra kết quả.

Kết quả mã hóa:

<img width="267" height="404" alt="image" src="https://github.com/user-attachments/assets/44e849c4-77b6-48da-b734-48cba0b26c5b" />

Kết quả giải mã :

<img width="246" height="391" alt="image" src="https://github.com/user-attachments/assets/d4cb0d4a-4b42-4940-8f04-de25dd65a896" />

c++:

mã hóa:

<img width="400" height="392" alt="image" src="https://github.com/user-attachments/assets/a59a1bab-706d-4630-b7a3-963b34bf8b9c" />

giải mã :

<img width="300" height="355" alt="image" src="https://github.com/user-attachments/assets/fd9127a4-f704-43c2-9b4a-d171c10a06ec" />

2 caesar

<img width="639" height="352" alt="image" src="https://github.com/user-attachments/assets/8b398183-9ca6-4087-9f69-6be6df5fe985" />


-thuật toán mã hóa: dịch mỗi chữ cái trong bản rõ sang phải k vị trí trong bảng chữ cái.

-thuật toán giải mã: dịch ngược lại sang trái k vị trí.

-không gian khóa: 26 (k = 0..25).

-cách phá mã: thử hết 26 khóa (brute force) hoặc phân tích tần suất chữ cái.

Kết quả mã hóa (hình ảnh)

<img width="824" height="558" alt="image" src="https://github.com/user-attachments/assets/733e1595-c26f-489a-ae10-87fd887734df" />

giải mã 

<img width="806" height="559" alt="image" src="https://github.com/user-attachments/assets/d3b0ad7d-e2ec-4a05-a8e3-2cc50cde540d" />

c++

mã hóa 

<img width="325" height="314" alt="image" src="https://github.com/user-attachments/assets/57fd9372-3d84-4691-944b-5fce4a2c5639" />

giải mã 

<img width="319" height="331" alt="image" src="https://github.com/user-attachments/assets/a31dec66-6e1e-42f7-990d-e980f49f0cb0" />

3 hoán vị:

<img width="396" height="305" alt="image" src="https://github.com/user-attachments/assets/89ca23c3-7353-48dc-bcab-d75c00377494" />

-tên gọi: permutation cipher (mã hoán vị)

-thuật toán mã hóa: chia bản rõ thành các khối có độ dài n, sau đó sắp xếp lại thứ tự các ký tự trong khối theo một khóa hoán vị p.
ví dụ: n=4, p = (3,1,4,2) nghĩa là ký tự thứ 1 → vị trí 3, ký tự thứ 2 → vị trí 1,...

-thuật toán giải mã: áp dụng hoán vị ngược p⁻¹ để đưa các ký tự trở về vị trí cũ.

-không gian khóa: n! (giai thừa của n). ví dụ n=5 → 120 khóa, n=10 → 3,628,800 khóa.

-cách phá mã:

brute force thử các hoán vị (chỉ với n nhỏ).

phân tích tần suất + nhận diện mẫu từ vựng (n lớn).

known plaintext: nếu biết 1 phần bản rõ, dễ tìm được khóa.

Kết quả mã hóa 

<img width="613" height="260" alt="image" src="https://github.com/user-attachments/assets/853b3bde-6bc8-41b3-baca-e30dbe56cadc" />

giải mã

<img width="778" height="435" alt="image" src="https://github.com/user-attachments/assets/2c443cdf-2271-4933-aed0-15026846834e" />

c++

mã hóa 

<img width="358" height="349" alt="image" src="https://github.com/user-attachments/assets/8c8ba046-bc64-4e74-9a18-1800650a7413" />

giải mã

<img width="373" height="335" alt="image" src="https://github.com/user-attachments/assets/96528201-f5e5-46b6-a494-7035bbf8ffea" />

4 Vigenère

thuật toán mã hóa:

dùng một từ khóa k = k₁k₂…kₘ (chữ cái).

mỗi chữ cái kᵢ quy thành số (a=0,…,z=25).

bản rõ pᵢ được mã hóa: cᵢ = (pᵢ + kⱼ) mod 26, với j lặp theo độ dài từ khóa.

thuật toán giải mã:

pᵢ = (cᵢ - kⱼ + 26) mod 26.

không gian khóa: rất lớn (26^m với m = độ dài từ khóa).

cách phá mã:

phân tích chu kỳ từ khóa (kasiski test, friedman test).

sau đó tách thành nhiều caesar cipher và phá từng cái bằng tần suất.

Kết quả mã hóa 

<img width="736" height="388" alt="image" src="https://github.com/user-attachments/assets/66b92b15-4f16-4a63-8963-719f89b4babd" />

giải mã

<img width="736" height="388" alt="image" src="https://github.com/user-attachments/assets/c3ebdd95-f10b-4bd1-b444-8d322e547b1d" />

c++

mã hóa 

<img width="328" height="331" alt="image" src="https://github.com/user-attachments/assets/d317f4e5-e298-42b0-af61-a83528defc9b" />

giải mã

<img width="347" height="321" alt="image" src="https://github.com/user-attachments/assets/3010922b-f14b-454e-a81b-c077c2c4b8dc" />

5 playfair

thuật toán mã hóa

chuẩn hóa: bỏ ký tự lạ, j→i, chia cặp, thêm x khi cần.

cùng hàng → dịch phải, cùng cột → dịch xuống, khác hàng/cột → lấy chữ ở góc chữ nhật.

thuật toán giải mã

ngược lại: cùng hàng → dịch trái, cùng cột → dịch lên, chữ nhật giữ quy tắc.

không gian khóa

dựa trên bảng 5×5 (25 chữ), ≈25! hoán vị → rất lớn.

cách phá mã

phân tích tần suất digram, known plaintext, heuristic (hill-climb, genetic), kiểm tra từ điển.

c++ (ngắn):

kết quả mã hóa 

<img width="433" height="319" alt="image" src="https://github.com/user-attachments/assets/1f75701b-410f-4458-97a8-f242418b975a" />

giải mã

<img width="444" height="338" alt="image" src="https://github.com/user-attachments/assets/08fba9fc-d4de-4789-93ab-a9a3bb7c3292" />

c++

mã hóa 

<img width="326" height="333" alt="image" src="https://github.com/user-attachments/assets/139353d1-a2c5-47a9-8242-c92a035453b5" />

giải mã

<img width="394" height="346" alt="image" src="https://github.com/user-attachments/assets/b57f1b63-8295-4e95-9f2f-ad47f4d16446" />
