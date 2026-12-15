# RoadmapWorkbook v5

Một Personal LMS, Research Workspace và Career Portfolio Manager cho Robotics & Physical AI. Website và workbook Excel dùng cùng catalog: **27 capstone, 148 work duy nhất, 47 học liệu hợp nhất, 40 assignment**. Simulation/dataset replay là baseline; hardware là mở rộng tùy chọn.

[Website GitHub Pages](https://nammannam.github.io/myroadmapworkbook/)

## Workbook thống nhất

[data/Robotics_PhysicalAI_Portfolio_Roadmap_v5.xlsx](data/Robotics_PhysicalAI_Portfolio_Roadmap_v5.xlsx) là file XLSX hiện tại, cũng tải được tại mục **Workbook** trên website.

16 sheet theo mục đích sử dụng: Tong quan, Ke hoach, Capstone, Cong viec, Thuc hanh, Lo trinh, Hoc lieu, Nghien cuu, Thuc nghiem, Ky nang, Danh gia, Nghe nghiep, Chuyen sau, Kien truc, Quy trinh, Huong dan.

- Chọn CP ở **Ke hoach**. Prerequisite và các work dùng chung được tính bằng công thức; một work chỉ tính giờ một lần. Có thể chọn riêng work tùy chọn ở **Cong viec**.
- Nhập trạng thái, phút thực tế, notes và evidence ở **Cong viec**. Các ô màu vàng là đầu vào. Không có tiến độ cá nhân giả được điền sẵn.
- Xem **Thuc hanh** để biết học phần nào, bàn giao gì và xong khi nào. **Hoc lieu** gộp 53 bản ghi thành 47 mục, giữ các phần học và URL liên quan.
- Dùng **Nghien cuu**, **Thuc nghiem**, **Danh gia** và **Nghe nghiep** để ghi evidence. Task done không tự thông qua gate.
- File XLSX là tracker độc lập, không tự đồng bộ với localStorage của website. File tải từ site chưa chứa tiến độ riêng trong Chrome/Edge; JSON backup mới dùng để chuyển tiến độ website.

## Dùng website

Menu chỉ có một luồng hiện tại, theo công việc: Hướng dẫn, Tổng quan, Lộ trình, Capstone, Công việc, Kế hoạch, Syllabus nền tảng, Học liệu, Nghiên cứu, Thí nghiệm, Kỹ năng, Đánh giá, Portfolio, Workbook và Dữ liệu.

1. **Hướng dẫn**: điền hồ sơ, đọc chú giải và cách dùng. **Syllabus nền tảng** giữ nội dung ROS 2, geometry, control, PyTorch và checklist đã có.
2. **Lộ trình → Kế hoạch**: chọn hướng và CP, xem prerequisite/giờ/compute, chủ động áp dụng preview.
3. **Capstone → Learn / Build / Research / Eval**: học đúng phần, làm artifact, ghi trạng thái và kết quả đo. Work shared có một record tiến độ.
4. **Portfolio & nghề nghiệp**: đối chiếu JD tham chiếu, chọn 3–5 CP và xuất CV. Planned giữ nhãn DRAFT, pilot giữ scope và simulation có nhãn riêng. JD không xác nhận đang tuyển.
5. **Dữ liệu & thiết lập**: xuất backup JSON sau mỗi sprint và trước khi đổi browser hoặc nhập dữ liệu.

Deep link cũ được nối về màn hình tương ứng. Ví dụ `#tasks?id=0.1` mở work hiện tại; `#paths?id=P4` mở CP10; `#papers?id=P04` mở paper chung; `#timeline` mở Kế hoạch. Bộ lọc hiện tại nằm trong hash URL và dùng được Back. `/` tập trung ô tìm kiếm; Escape đóng menu hoặc xóa tìm kiếm.

## Bảo toàn tiến độ

ID hiển thị được làm gọn (ví dụ LAB-L01, CP19-L01, C01), còn canonical IDs, checksum nguồn, storage keys và schema được giữ để đọc các backup đã có. Không đổi tên/xóa record khi gộp giao diện.

- Nếu đã có workspace hoạt động, tiếp tục dùng tiến độ hiện tại. Nếu có dữ liệu trước nâng cấp cần kết nối, website hiển thị preview; hãy xuất JSON và xác nhận trước khi áp dụng. Không tự đánh dấu task hay CP hoàn thành.
- Browser mới không có dữ liệu bắt đầu bằng kế hoạch trống và tiến độ chưa ghi.
- Ghi chú paper, workflow đọc chung, các assignment độc lập, checklist nền tảng, tự đánh giá, kết quả gate và nhật ký dạng văn bản đều được giữ. Ghi chép cũ không tự thành metric số hoặc run completed.
- Snapshots được ghi/validate trước khi đổi active pointer; quota/error/concurrent tab giữ bản đang dùng. Có thể khôi phục revision tại Settings.
- Import JSON có dry-run, validate và xử lý xung đột. Mặc định giữ hiện tại. Không cộng trùng giờ từ hai bản nhập.
- Giữ nguyên domain Pages và browser/profile để đọc tiến độ. Không xóa site data để cập nhật giao diện. Tiến độ không đồng bộ bằng tài khoản GitHub.

## Chạy và kiểm tra

Cần Node.js 22 và Python 3; không cần `npm install` để chạy, test hoặc build.

```bash
cd /home/namng/RoadmapWorkbook
npm run dev
```

Mở <http://127.0.0.1:4173>. Không mở bằng `file://`.

```bash
npm test
npm run build
```

Build tạo `dist/`, pin cùng revision cho CSS/JS/JSON và chỉ đóng gói public allowlist. XLSX công khai chỉ có bản v5. `docs/`, outputs và backup riêng không được deploy. Test kiểm tra nguồn, migration/store, union không trùng, route hợp nhất, học liệu, backup compatibility và file XLSX đã lưu.

## Cấu trúc nội dung và cập nhật

| File / module | Trách nhiệm |
|---|---|
| `data/curriculum-v5.json` | Catalog và canonical IDs ổn định |
| `data/workbook-v5.json` | Nội dung hợp nhất, group học liệu, map nhãn và metadata XLSX |
| `curriculum-view.mjs` | Nhãn hiển thị, grouping và deep link compatibility |
| `v5-model.mjs`, `v5-store.mjs` | Kế hoạch, tiến độ, prerequisites, gate, backup và snapshots |
| `v5-ui.mjs`, `unified-ui.mjs` | Giao diện duy nhất hiện tại |
| `model.mjs`, `learning.mjs`, `guided-*.mjs` | Adapter dữ liệu, hồ sơ và hướng dẫn đã có |
| `scripts/consolidate-v5.mjs` | Biên soạn JSON hợp nhất từ catalog và nguồn đã giữ |
| `scripts/export-v5-workbook.mjs` | Authoring XLSX bằng Artifact Tool; chỉ dùng khi cập nhật workbook |
| `scripts/finalize-v5-workbook.py` | Native hyperlinks bổ sung sau export |
| `scripts/verify-workbook.py` | Kiểm chứng file XLSX bằng Python standard library |

`npm run catalog` tái tạo metadata/nội dung hợp nhất. Khi thay nội dung, cần xuất lại XLSX, áp dụng định dạng/print settings, render và kiểm tra công thức + tương tác đầu vào, cập nhật checksum manifest rồi chạy test/build. Authoring dùng `@oai/artifact-tool` từ môi trường công cụ; build GitHub Pages chỉ dùng file JSON/XLSX đã được commit.

Nguồn lịch sử được giữ nguyên byte trong repo làm adapter và đối chiếu, không xuất hiện như một bản roadmap khác trong menu hay trang tải workbook. Chưa thay checksum nguồn đang gắn với tiến độ. Nếu cần thay canonical catalog/ID, phải có migration riêng; không đổi ID chỉ để sửa nhãn hiển thị.

## Deploy

Workflow `.github/workflows/deploy-pages.yml` chạy test/build và deploy `dist/` sau khi push `main`. Pages Source là **GitHub Actions**. Sau deploy tải lại tab để nhận giao diện mới; dữ liệu browser không cần xóa.

## Giới hạn

Không có backend sync hoặc đồng bộ Excel hai chiều. Evidence và gate do người học tự kiểm chứng. Course/paper/JD chưa kiểm tra trực tiếp hiện tại giữ nhãn chưa xác minh/candidate; không suy diễn trạng thái tuyển. Kết quả benchmark và CV chỉ có khi người học ghi dữ liệu thực tế.
