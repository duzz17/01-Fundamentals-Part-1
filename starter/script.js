// //=============================================
// // 12.        CONST LET AND VAR
// //=============================================

// /*
// SỬ DỤNG LET ĐỂ KHAI BÁO MỘT BIẾN
// MÀ TRONG TƯƠNG LAI TA CÓ THỂ THAY ĐỔI GIÁ TRỊ CỦA BIẾN ĐÓ
// VÍ DỤ BIẾN LET PHÙ HỢP ĐỂ GÁN GIÁ TRỊ CHO TUỔI BỞI VÌ THEO TỪNG NĂM TUỔI CÓ THỂ TĂNG LÊN
// NGOÀI RA CÓ THỂ KHAI BÁO MÀ KHÔNG GÁN GIÁ TRỊ CHO BIẾN KHI SỬ DỤNG LET
// */
// let number;
// let age = 30;
// age = 31;
// /*
// TA SỬ DỤNG CONST ĐỂ KHAI BÁO MỘT BIẾN
// MÀ TA KHÔNG THỂ THAY ĐỔI ĐƯỢC VÀ KHÔNG THỂ GÁN GIÁ TRỊ KHÁC CHO BIẾN ĐÓ
// VÍ DỤ NHƯ NĂM SINH CỦA MỘT NGƯỜI
// KHI SỬ DỤNG CONST ĐỂ KHAI BÁO BIẾN TA PHẢI GÁN GIÁ TRỊ CHO CHÚNG KHÔNG ĐƯỢC ĐỂ RỖNG
// */
// const birthYear = 1991;
// // birthYear = 1990;// sai vì không thể gán giá trị cho một biến sử dụng const
// // const job;// sai vì không gán giá trị ban đầu cho biến
// /*
// NÊN SỬ DỤNG LET HAY CONST
// THÔNG THƯỜNG NÊN SỬ DỤNG CONST
// CÒN NẾU CÓ BIẾN CẦN THAY ĐỔI TẠI MỘT THỜI ĐIỂM THÌ MỚI SỬ DỤNG LET
// */

// var job = "programer";
// job = "teacher";
// /*
// KHÔNG KHUYẾN KHÍCH SỬ DỤNG VAR
// */

// //========================================================
// //        13. BASIC OPERATOR(THUẬT TOÁN CƠ BẢN)
// // =======================================================
// const now = 2037;
// const ageJonas = now - 1991;
// const ageSarah = now - 2018;
// console.log(ageJonas, ageSarah);
// console.log(ageJonas * 2, ageJonas / 2);
// console.log(2 ** 3);
// // 2**3 = 2*2*2
// const firstName = "Jonas";
// const lastName = "Schmedtmann";
// console.log(firstName + " " + lastName);
// let x = 10 + 5; //15
// x += 10;
// x *= 4;
// console.log(x);
// console.log(ageJonas > ageSarah);

//===========================================================
// //   14. OPERATOR PRECEDENCE(THỨ TỰ ƯU TIÊN THUẬT TOÁN)
// //===========================================================
// const now = 2037;
// const ageJonas = now - 1991;
// const ageSarah = now - 2018;
// console.log(now - 1991 > now - 2018);
// // console.log(25 - 10 - 5);
// let x, y;
// x = y = 25 - 10 - 5;
// console.log(x, y);

// // ===========================================================
// //          15. String and Template Literals
// // ===========================================================
// const firstName = "Jonas";
// const job = "teacher";
// const birthYear = 1991;
// const year = 2037;
// const Jonas =
//   "I'm " +
//   firstName +
//   ", a " +
//   job +
//   ", age: " +
//   (year - birthYear) +
//   " years old";
// console.log(Jonas);
// // DÙNG DẤU NHÁY ĐƠN NGƯỢC ĐỂ TRUYỀN BIẾN VÀO CHUỖI
// const JonasNew = `I'm ${firstName}`;
// console.log(JonasNew);
// console.log(`I'm ${firstName},a ${year - birthYear} years old`);
// // VIẾT XUỐNG DÒNG BẰNG 2 CÁCH
// console.log(
//   "String with \n\
//     multiple\n\
//     lines",
// );
// console.log(`String with
//     multiple
//     lines`);

// // ============================================
// //     TAKING DECISION : IF ELSE STATEMENTS
// // ============================================

// const age = 16;
// if (age >= 18) {
//   console.log("Sarah can start driving license");
// } else {
//   const yearLeft = 18 - age;
//   console.log(`Sarah is too young. Wait another ${yearLeft} years `);
// }

// const birthYear = 1991;
// let century;
// if (birthYear <= 2000) {
//   century = 20;
// } else {
//   century = 21;
// }
// console.log(century);

// //==================================================================
// //  CHALLENGE 2:
// //==================================================================
// const massMark = 78;
// const heightMark = 1.69;
// const massJohn = 92;
// const heightJohn = 1.95;

// const BMIMark = massMark / (heightMark * heightMark);
// const BMIJohn = massJohn / (heightJohn * heightJohn);
// console.log(BMIMark, BMIJohn);
// if (BMIMark > BMIMark) {
//   console.log(`Mark's BMI (${BMIMark}) is higher than John's (${BMIJohn})!`);
// } else {
//   console.log(`John's BMI (${BMIJohn}) is higher than Mark's (${BMIMark})!`);
// }

// // =======================================================
// //     TYPE CONVERSION AND COERCION (CHUYỂN ĐỔI GIỮA CÁC DỮ LIỆU)
// // =======================================================
// const inputYear = "1991";
// console.log(typeof inputYear); //string
// // chuyển đổi inputYear từ string sang number
// console.log(Number(inputYear));
// console.log(typeof Number(inputYear)); // number
// console.log(inputYear + 18); // 199118 do inputYear hiện tại đang là kiểu string
// console.log(Number(inputYear) + 18);
// // chuyển từ number sang string
// console.log(String(23), 23);
// // type coercion
// console.log("I'm " + 23 + " years old");
// /*
// NHÌN CÂU LỆNH ĐƠN GIẢN NHƯNG CHO TA THẤY ĐƯỢC SỨC MẠNH CỦA JAVASCRIPT
// ĐỐI VỚI HÀM CONSOLE.LOG()
// NGĂN CÁCH GIỮA CÁC CHUỖI LÀ DẤU CỘNG
// NHƯ VÍ DỤ TRÊN CÓ DẠNG: STRING + NUMBER + STRING
// JAVASCRIPT TỰ ĐỘNG CHUYỂN ĐỔI DỮ LIỆU NUMBER THÀNH STRING
// */
// console.log("23" - "10" - 3);
// console.log("23" * 2);
// console.log("24" / 4);
// /*
// TA THẤY CÁC HÀM BÊN TRONG CONSOLE.LOG()  CÓ DẠNG STRING - STRING - NUMBER
// ĐỐI VỚI CÁC HÀM BÊN TRÊN SỬ DỤNG CÁC PHÉP TOÁN -, *, /
// DO GIỮA CÁC PHÉP TOÁN CHỈ CÓ THỂ THỰC HIỆN KHI KIỂU DỮ LIỆU LÀ NUMBER NÊN
// JAVASCRIPT TỰ ĐỘNG CHUYỂN ĐỔI KIỂU DỮ LIỆU STRING SANG NUMBER
// */

// // LẤY VÍ DỤ QUA PHÉP TOÁN BÊN DƯỚI
// let n = "1" + 1; // "11"
// /*
// ĐỐI VỚI HÀM TRÊN TA THẤY PHÉP CỘNG CHO NÊN SỐ 1 BÊN PHẢI
// ĐƯỢC JAVASCRIPT TỰ ĐỘNG CHUYỂN ĐỔI SANG KIỂU DỮ LIỆU STRING
// VÀ GHÉP 2 CHUỖI TA ĐƯỢC "11" KIỂU DỮ LIỆU STRING
// */
// n = n - 1; //10
// /*
// ĐỐI VỚI HÀM BÊN TRÊN TA THẤY PHÉP TỪ
// MÀ TRƯỚC ĐẤY N LÀ KIỂU DỮ LIỆU STRING
// KHI GẶP PHÉP TRỪ JAVASCRIPT TỰ ĐỘNG CHUYỂN ĐỔI
// N VỚI KIỂU DỮ LIỆU LÀ STRING SANG KIỂU DỮ LIỆU NUMBER
// KHI ĐÓ TA ĐƯỢC 2 KIỂU DỮ LIỆU NUMBER TỪ CHO NHAU = 10
// */
// console.log(n); //10
// //=========================================================================
// //         Truthy and Falsy Values(giá trị đúng và sai)
// //=========================================================================
// /*
// TRONG JAVASCRIPT CHỈ CÓ 5 GIÁ TRỊ SAI KHI
// ÉP KIỂU DỮ LIỆU SANG BOOLEAN: 0 , '', UNDEFINED, NULL , NaN

// */
// console.log(Boolean(0)); //false
// console.log(Boolean(1)); //true
// console.log(Boolean("")); //false
// console.log(Boolean("nguyen xuan duc")); //true
// console.log(Boolean(undefined)); //false
// console.log(Boolean(null)); //false
// console.log(Boolean(NaN)); //false
// const money = 0;
// if (money) {
//   //true
//   console.log("Don't spend it all!");
// } else {
//   // false
//   console.log("You should get a job!");
// }

// let height;
// if (height) {
//   // true
//   console.log("Yay! Height is defined!");
// } else {
//   // false
//   console.log("Height is UNDEFINED!");
// }

// // ========================================================
// //           22. Equality Operators: == vs. ===
// // ========================================================
// const age = 18;
// if (age === 18) console.log("You just became a adult(strict)");
// // SỬ DỤNG === LÀ MỘT TOÁN TỬ NGHIÊM NGẶT BỞI NÓ KHÔNG THỰC HIỆN ÉP BUỘC KIỂU
// // VÀ CHỈ ĐÚNG KHI 2 GIÁ TRỊ GIỐNG HỆT NHAU
// if (age == 18) console.log("You just became a adult(loose)");
// // CÒN SỬ DỤNG == LÀ MỘT TOÁN TỬ LỎNG LẺO BỚI NÓ TỰ ĐỘNG THỰC HIỆN ÉP BUỘC KIỂU
// // VÍ DỤ
// const ageNow = "21"; //string
// if (ageNow === 21) console.log("Nghiêm ngặt"); // không thực thi(false) do không ép kiểu
// if (ageNow == 21) console.log("Lỏng lẻo"); // true do tự động ép kiểu string to number

// // HÀM LẤY GIÁ TRỊ TỪ TRANG WEB
// const favourite = prompt("What's your favourite numbers?");
// console.log(favourite);
// console.log(typeof favourite); // kiểu dữ liệu string
// // // CHẶT CHẼ
// // if (favourite === 23) {
// //   console.log("Cool! 23 is amazing number!");
// // } else if (favourite === 7) {
// //   console.log("7 is also amazing number!7");
// // } else {
// //   console.log("Number is not 7 or 23!");
// // }
// // LỎNG LẺO
// if (favourite == 23) {
//   console.log("Cool! 23 is amazing number!");
// } else if (favourite == 7) {
//   console.log("7 is also amazing number!7");
// } else {
//   console.log("Number is not 7 or 23!");
// }

// if (favourite !== 23) console.log("Why not 23!");

// ============================================================
//                    Boolean Logic
// ============================================================

// // ============================================================
// //                    Logical Operators
// // ============================================================
// const hasDriverLicense = true; //A
// const hasGoodVersion = false; //B

// console.log(hasDriverLicense && hasGoodVersion);
// console.log(hasDriverLicense || hasGoodVersion);
// console.log(!hasDriverLicense);
// // const shouldDriver = hasDriverLicense && hasGoodVersion;
// // if (shouldDriver) {
// //   console.log("Sarah is able to drive");
// // } else {
// //   console.log("Sarah else should drive...");
// // }
// const isTired = true; //C
// console.log(hasDriverLicense && hasGoodVersion && isTired);
// const shouldDriver = hasDriverLicense && hasGoodVersion;
// if (shouldDriver && !isTired) {
//   console.log("Sarah is able to drive");
// } else {
//   console.log("Sarah else should drive...");
// }

// // ============================================================
// //                    CHALLENGE #3
// // ============================================================
// const dolphinsTime1 = 96;
// const dolphinsTime2 = 108;
// const dolphinsTime3 = 89;
// const KoalasTime1 = 88;
// const KoalasTime2 = 91;
// const KoalasTime3 = 110;
// const scoreDolphins = (dolphinsTime1 + dolphinsTime2 + dolphinsTime3) / 3;
// const scoreKoalas = (KoalasTime1 + KoalasTime2 + KoalasTime3) / 3;
// if (scoreDolphins == scoreKoalas) {
//   console.log("Both win the trophy");
// } else if (scoreDolphins > scoreKoalas) {
//   console.log("Dolphins win the trophy");
// } else {
//   console.log("Koalas win the trophy");
// }

// // ==========================================================
// //                    The switch Statement
// // ==========================================================
// const day = "monday";
// switch (day) {
//   case "monday":
//     console.log("Plan course structure");
//     console.log("Go to the meeting");
//     break;
//   case "tuesday":
//     console.log("Prepare theory videos");
//     break;
//   case "wednesday":
//   case "thurday":
//     console.log("Write code examples");
//     break;
//   case "friday":
//     console.log("record videos");
//     break;
//   case "saturday":
//   case "sunday":
//     console.log("enjoy the weekend");
//     break;
//   default:
//     console.log("not a valid day!");
// }
//===============================================================
//                     Statements and Expressions
//===============================================================
// //===============================================================
// //                The Conditional (Ternary) Operator
// //===============================================================
// const age = 23;

// // toán tử 3 ngôi
// age >= 18
//   ? console.log("i like to drink wine!")
//   : console.log("I like to drink water!");

// // lệnh if/else tương đương
// let drink2;
// if (age >= 18) {
//   console.log("I like drink to wine!");
// } else {
//   console.log("I like drink to water!");
// }
// console.log(drink2);
// console.log(
//   `I like drink to ${age >= 18 ? console.log("I like drink to wine!") : console.log("I like drink to water!")}`,
// );
// //===================================================================
// //                           CHALLENGE #4
// //===================================================================

// const bill = 275;
// const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
// console.log(
//   `The bill was ${bill}, the tip was ${tip}, and the total value ${bill + tip}`,
// );
