# RoadmapWorkbook v5

Ứng dụng quản lý lộ trình học Robotics & Physical AI, kết hợp Personal LMS, Research Workspace và Career Portfolio. Website và workbook Excel dùng chung catalog, ưu tiên simulation và dataset replay; hardware là phần mở rộng tùy chọn.

## Tính năng

- **Lộ trình phân nhánh:** 27 capstone, prerequisite và lựa chọn theo mục tiêu học tập.
- **Kế hoạch và tiến độ:** 148 work duy nhất, checklist, ghi chú, thời gian thực tế và evidence. Work dùng chung chỉ được tính một lần.
- **Học liệu và nghiên cứu:** 47 mục học liệu hợp nhất từ 53 bản ghi nguồn, 40 assignment paper-to-code, experiment log và so sánh kết quả.
- **Đánh giá và portfolio:** skill assessment, benchmark protocols, gate review và xuất CV theo evidence.
- **Sử dụng hằng ngày:** tìm kiếm, bộ lọc, deep link, giao diện responsive, dark mode và JSON backup/restore.

Ứng dụng không tự đánh dấu hoàn thành hoặc tạo kết quả thực nghiệm. Gate cần review riêng; nội dung planned, pilot và simulation được ghi rõ phạm vi.

## Chạy tại máy

Yêu cầu: Git, Node.js 22 và Python 3. Không cần cài dependency để chạy, test hoặc build.

Thay `<repository-url>` bằng URL repository cần clone.

```bash
git clone <repository-url> roadmap-workbook
cd roadmap-workbook
npm run dev
```

Mở <http://127.0.0.1:4173>. Website cần HTTP để tải dữ liệu JSON, không mở trực tiếp bằng `file://`.

```bash
npm test
npm run build
```

Build tạo thư mục `dist/` dùng cho static hosting. Bộ kiểm tra bao gồm dữ liệu nguồn, tính toán kế hoạch, lưu trữ và khôi phục tiến độ, deep link, học liệu và tính toàn vẹn workbook.

## Workbook Excel

[Tải workbook v5](data/Robotics_PhysicalAI_Portfolio_Roadmap_v5.xlsx), hoặc mở mục **Workbook** trên website.

Workbook gồm 16 sheet theo mục đích sử dụng:

| Nhóm | Sheet |
| --- | --- |
| Kế hoạch | Tong quan, Ke hoach, Capstone, Lo trinh |
| Thực hành | Cong viec, Thuc hanh, Hoc lieu |
| Nghiên cứu và đánh giá | Nghien cuu, Thuc nghiem, Ky nang, Danh gia |
| Portfolio và tham khảo | Nghe nghiep, Chuyen sau, Kien truc, Quy trinh, Huong dan |

Chọn capstone tại **Ke hoach**, ghi trạng thái và thời gian tại **Cong viec**, tra bước thực hiện và tiêu chí bàn giao tại **Thuc hanh**. Các ô màu vàng là đầu vào; prerequisite và tổng thời gian được tính bằng công thức.

**Excel và website là hai tracker độc lập, không đồng bộ hai chiều.** Workbook tải xuống không chứa tiến độ lưu trong trình duyệt. Dùng JSON backup để chuyển dữ liệu website.

## Cách sử dụng

1. Mở **Hướng dẫn** và **Syllabus nền tảng** để xác định đầu vào cần có.
2. Chọn hướng tại **Lộ trình**, xem scope và artifact của từng **Capstone**.
3. Trong **Kế hoạch**, xem trước prerequisite, thời gian và compute rồi áp dụng lựa chọn.
4. Ghi trạng thái, phút thực tế, notes và evidence tại **Công việc**. Dùng **Nghiên cứu**, **Thí nghiệm** và **Đánh giá** để kiểm chứng kết quả.
5. Đối chiếu JD và chọn sản phẩm tại **Portfolio & nghề nghiệp**. Xuất backup tại **Dữ liệu & thiết lập** trước khi đổi thiết bị hoặc nhập dữ liệu.

Bộ lọc và deep link nằm trong hash URL. Phím `/` tập trung ô tìm kiếm; `Escape` đóng menu hoặc xóa tìm kiếm.

## Dữ liệu và sao lưu

- Tiến độ lưu trong `localStorage`, riêng theo trình duyệt, profile và origin. Không có backend hoặc đồng bộ tài khoản.
- Bỏ chọn capstone chỉ thay phạm vi tính; trạng thái, ghi chú và evidence vẫn được giữ.
- Import JSON có preview, validation và xử lý xung đột. Các bản backup tương thích tiếp tục dùng được nhờ canonical IDs ổn định.
- Snapshots hỗ trợ khôi phục revision. Xuất JSON backup định kỳ và trước khi xóa dữ liệu trình duyệt.
- Cập nhật giao diện chỉ cần tải lại trang, không cần xóa site data. Không commit backup tiến độ vào repository.

## Cấu trúc project

| Thành phần | Vai trò |
| --- | --- |
| `app.js`, `index.html`, `styles.css` | Shell, điều hướng và giao diện chung |
| `v5-ui.mjs`, `unified-ui.mjs` | Các màn hình học tập, nghiên cứu và portfolio |
| `v5-model.mjs`, `v5-store.mjs` | Kế hoạch, tiến độ, prerequisite, gate và backup |
| `curriculum-view.mjs` | Nhãn hiển thị, nhóm học liệu và deep link compatibility |
| `model.mjs`, `learning.mjs`, `guided-*.mjs` | Adapter dữ liệu và hướng dẫn nền tảng |
| `data/` | Catalog, workbook và dữ liệu tham chiếu |
| `scripts/` | Biên soạn dữ liệu, kiểm tra và build |
| `.github/workflows/deploy-pages.yml` | Kiểm tra và deploy GitHub Pages |

`npm run catalog` tái tạo nội dung hợp nhất từ nguồn hiện có. Khi cập nhật nội dung, cần xuất lại XLSX, kiểm tra công thức và bố cục, cập nhật checksum rồi chạy test/build. Script biên soạn XLSX cần `@oai/artifact-tool`; dependency này không cần cho việc chạy ứng dụng hoặc deploy.

Giữ canonical IDs ổn định khi đổi nhãn hiển thị. Thay đổi schema hoặc ID cần migration tương ứng để bảo toàn backup.

## Deploy GitHub Pages

1. Trong repository, chọn **Settings → Pages → Source: GitHub Actions**.
2. Push lên nhánh `main`, hoặc chạy workflow thủ công tại **Actions**.
3. Workflow chạy test/build và deploy `dist/`.

Website dùng đường dẫn tương đối và hash routing, phù hợp cả Pages ở thư mục con. Build chỉ đóng gói các tài nguyên được chỉ định; `docs/`, `outputs/` và backup riêng không được deploy.

## Giới hạn

Skill assessment, evidence và gate do người học tự kiểm chứng. Nguồn course, paper và JD chưa xác minh giữ nhãn tương ứng; JD tham chiếu không xác nhận đang tuyển. Benchmark và CV chỉ sử dụng kết quả do người học ghi nhận.
