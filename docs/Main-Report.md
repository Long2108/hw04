# HW04 - AI Automation Testing

**Sinh viên:** Vũ Hoàng Long  
**MSSV:** 23120058  
**SUT:** EShop web  
**Framework:** Playwright Test, Chromium, Firefox, WebKit  
**Đề tham chiếu:** [`2026.HW04.Automation Testing_En.md`](../2026.HW04.Automation%20Testing_En.md)

## 1. Phạm vi

Theo HW02, ba feature web được giữ nguyên và lấy mỗi feature từ một pool: **FR-05 Product Listing & Search (Pool A)**, **FR-11 Order History View (Pool B)** và **FR-16 Product Import from CSV (Pool C)**. Phần Mobile FR-05 của HW02 bị loại vì đề HW04 yêu cầu web. FR-16 được kiểm tra qua giao diện admin; FR-05 và FR-11 qua giao diện khách hàng.

## 2. Cách tổ chức automation

Mỗi feature có test case trong JSON tách biệt khỏi mã kiểm thử. Tài khoản demo được đặt trong `data/environment.json`; CSV đầu vào FR-16 được lưu thành dữ liệu trong `data/fr16.json`, rồi truyền thành file upload cho trình duyệt. Playwright chạy tuần tự mỗi test trên ba engine để hạn chế dữ liệu dùng chung gây nhiễu. Mỗi lượt feature × browser tạo HTML report riêng tại `reports/<feature>-<browser>/index.html`. Footer của report hiển thị MSSV và timestamp ISO.

Test assertions dùng nhiều dạng: số lượng locator (`toHaveCount`), nội dung/hiển thị (`toContainText`, `toBeVisible`), thuộc tính (`toHaveAttribute`), CSS class (`toHaveClass`), URL/HTTP status và truy vấn dữ liệu API sau import. FR-11 dùng stub API có payload xác định cho ma trận UI/status; kiểm tra riêng quyền truy cập API dùng backend đang chạy.

## 3. Kết quả chạy

Tổng hợp chính thức nằm ở [`reports/execution-summary.json`](../reports/execution-summary.json); HTML là nguồn xem chi tiết từng test, trace và screenshot khi fail. Số lượng test được thiết kế: FR-05 = 12, FR-11 = 14, FR-16 = 20. Tổng = 46 test case × 3 browser = 138 lượt test.

| Feature | Số test case | Browser runs | Pass | Fail |
|---|---:|---:|---:|---:|
| FR-05 | 12 | 3 | 27 | 9 |
| FR-11 | 14 | 3 | 39 | 3 |
| FR-16 | 20 | 3 | 24 | 36 |
| **Tổng** | **46** | **9** | **90** | **48** |

Các assertion fail là bằng chứng quan sát trong lần chạy này, không được đổi expected để che lỗi sản phẩm. Nhóm lỗi HW02 có thể tái hiện gồm: markup search bị chèn vào DOM; ảnh product có alt rỗng; có hai h1; CSV extension/format không được kiểm tra đủ; giá âm/0 được nhận; dấu phẩy trong CSV không được parse theo chuẩn; import có thể commit một phần. FR-11 kiểm tra trực tiếp truy cập order endpoint và lịch sử UI.

## 4. Review mã do AI tạo

| Điểm AI ban đầu chưa đúng/thiếu | Điều chỉnh khi review |
|---|---|
| Dùng `locator('script')` toàn trang sẽ bắt cả script runtime của Vite | Giới hạn assertion vào `<main>`, đúng phạm vi nội dung do search render |
| Giả định locale định dạng tiền tệ luôn dùng dấu chấm | Dựa trên định dạng quan sát ở trình duyệt Chromium (`120,000`) |
| Giả định order ID 1 đã tồn tại cho test isolation | Tạo order qua API trong chính test rồi kiểm tra truy cập không xác thực |
| Kiểm tra loading bằng thời gian chờ cố định dễ flaky | Chặn request product, trì hoãn phản hồi có chủ đích và assert trạng thái giao diện ổn định |
| CSV parser trong ứng dụng dùng split dấu phẩy đơn giản; expected ban đầu chưa phân biệt các hậu quả | Kiểm tra kết quả preview/import và xác minh lại danh sách product/API |

Hạn chế còn lại: trường hợp CSV malformed và rollback phụ thuộc dữ liệu của database test; nhiều assertion có thể phát hiện regression nhưng chưa phải mọi message đều khẳng định được nguyên nhân gốc. Các case xác thực giao diện dùng API mock có chủ đích; chúng chứng minh rendering/state mapping, không chứng minh API production trả đúng payload.

## 5. Bug được xác nhận và GitHub Issues

HW02 đã ghi nhận 17 bug cho các feature tương ứng. Lần automation này sinh report và screenshot cục bộ cho assertion fail; chi tiết phát hiện HW04 có trong [`Bug-Report.md`](Bug-Report.md). Tạo 9 issue tại [Long2108/hw04](https://github.com/Long2108/hw04/issues): #1–#3 (FR-05), #4 (FR-11), #5–#9 (FR-16). Screenshot Playwright được đính kèm vào cả 9 issue; các report HTML cục bộ cũng giữ screenshot và trace.

## 6. Demo video, repository, commit log

Yêu cầu demo là video YouTube unlisted tối thiểu 5 phút, lời thuyết minh tiếng Việt do sinh viên tự thu, và phải có face-cam hoặc terminal chạy `whoami` cùng `hostname`. Video chưa được quay nên chưa có link. Repo [Long2108/hw04](https://github.com/Long2108/hw04) có mã nguồn, dữ liệu, reports và evidence. Lịch sử tại [`git-commit-log.txt`](../git-commit-log.txt) ghi nhận 9 commit test-script, vượt yêu cầu tối thiểu 8. Video cần sinh viên tự quay; không tạo video/giọng đọc giả.

## 7. Summary và tự đánh giá

| Chỉ số | Giá trị |
|---|---:|
| Feature | 3 |
| Test case đã tự động hóa | 46 |
| Test case thực thi | 138 |
| Pass / Fail | 90 / 48 |
| Browser run | 9 (mỗi feature chạy 3 browser) |
| GitHub issues | 9 issues created with screenshots attached |
| Demo link | Chưa có - video cần sinh viên tự quay |

| Tiêu chí | Điểm tối đa | Tự đánh giá |
|---|---:|---:|
| Task 1 - FR-05 | 25 | 22 |
| Task 1 - FR-11 | 25 | 20 |
| Task 1 - FR-16 | 25 | 22 |
| Demo video | 15 | 0 |
| Agent Skill | 10 | 8 |
| **Tổng** | **100** | **72** |

Điểm tự đánh giá là ước lượng bảo thủ; video demo do sinh viên tự thu vẫn còn thiếu, nên chưa chấm mục demo và chưa thể đạt 90 khi chưa có video.
