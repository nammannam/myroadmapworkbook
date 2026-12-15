# Roadmap Studio — Robotics & Physical AI

Website LMS cá nhân từ `Robotics_PhysicalAI_Portfolio_Roadmap_v4.xlsx`. Giao diện tiếng Việt, giữ thuật ngữ kỹ thuật English khi cần. Đây là static site, không cần cài dependency hay backend.

## Chạy tại máy

```bash
cd /home/namng/RoadmapWorkbook
npm run dev
```

Mở <http://127.0.0.1:4173>. Không mở trực tiếp `index.html` bằng `file://`, vì trình duyệt cần tải `data/roadmap.json` qua HTTP.

## Kiểm tra và build

```bash
npm test
npm run build
```

Build tạo `dist/` để đưa lên static hosting. Không cần dịch vụ ngoài. Kiểm tra dữ liệu xác nhận 28 sheet, 717 hàng, checksum workbook, các ID task, mặc định 0 công việc hoàn thành và công thức tính giờ theo lựa chọn.

## Đưa lên GitHub Pages

Repository GitHub: [nammannam/myroadmapworkbook](https://github.com/nammannam/myroadmapworkbook).

Repository có workflow `.github/workflows/deploy-pages.yml`. Sau khi đẩy nhánh `main` lên GitHub, vào **Settings → Pages → Build and deployment → Source: GitHub Actions**. Workflow chạy `npm test`, `npm run build`, tải `dist/` và deploy. Có thể chạy lại bằng **Actions → Deploy Roadmap Studio to GitHub Pages → Run workflow**.

Website dùng đường dẫn tương đối và hash route, nên chạy được dưới URL dạng `https://<username>.github.io/<repository>/`. `dist/` được tạo tự động và không cần commit. Nếu tài khoản GitHub Free, repository cần public để dùng Pages.

**Lưu ý khi chuyển từ local:** tiến độ trong `localStorage` tại `127.0.0.1` không tự chuyển sang domain `github.io`. Trước khi đổi, xuất bản sao lưu JSON bằng nút tải; tại Pages, mở “Workbook gốc” → “Nhập bản sao lưu”. GitHub Pages sẽ công khai website và workbook đi kèm theo quyền truy cập của Pages/repository.

## Dữ liệu và tiến độ

- `data/Robotics_PhysicalAI_Portfolio_Roadmap_v4.xlsx` là bản workbook nguyên gốc.
- `data/roadmap.json` giữ tất cả 28 sheet: giá trị, tọa độ ô, công thức, giá trị cache và hyperlink. Màn “Workbook gốc” cho tra cứu; tệp XLSX tải được từ đó.
- `model.mjs` tạo project, task, mini-lab, course, paper, gate và competency matrix từ JSON. Các ước tính giờ cộng task đã chọn một lần; course không cộng riêng.
- Trạng thái, lựa chọn nhánh, giờ thực tế, evidence, đánh giá năng lực, paper workflow, experiment và giả định timeline nằm trong `localStorage` của trình duyệt. Ứng dụng không tự đánh dấu hoàn thành.
- Nút tải ở góc trên xuất bản sao lưu JSON. Màn “Workbook gốc” có nút nhập bản sao lưu. Nhập chỉ nhận bản sao lưu khớp checksum workbook và hỏi trước khi thay thế tiến độ hiện tại.

Để cập nhật dữ liệu từ một workbook XLSX mới, chạy:

```bash
python3 scripts/import_workbook.py /duong/dan/workbook.xlsx data
npm test
npm run build
```

Importer dùng Python standard library. Nếu workbook thay đổi cấu trúc sheet hoặc cột, hãy cập nhật `model.mjs` và test tương ứng. Sau khi đổi workbook, bản sao lưu tiến độ cũ không tự nhập vào workbook có checksum khác.

## Màn hình

Tổng quan; lộ trình phân nhánh và graph tiên quyết; task checklist và chi tiết milestone; knowledge map; học liệu; paper library và R1–R6; experiment log; competency matrix; benchmark/gate; timeline; tra cứu workbook. Deep link dùng hash URL, ví dụ `#tasks?id=0.1` hoặc `#papers?id=P10`.

## Giới hạn hiện tại

Tiến độ lưu trên một trình duyệt và một thiết bị; hãy xuất bản sao lưu trước khi xóa dữ liệu trình duyệt hoặc đổi máy. Các gate là mục tiêu đề xuất từ workbook, chưa phải kết quả thực nghiệm.

## Hướng dẫn học và syllabus P0 (v1.1)

- Mở `#start`: hướng dẫn bắt đầu, hồ sơ học, bản đồ đủ 28 sheet, chú giải và FAQ. Người mới chưa có dữ liệu được mở trang này; người đã có tiến độ vào dashboard như trước.
- Mở `#overview`: chọn project tập trung; xem task tiếp theo kèm lý do, next action và gate của project. Gợi ý không tự đổi trạng thái hay xác nhận gate.
- Mở `#paths`: chọn hướng nghề để xem tổ hợp biên soạn, so số task/giờ trước–sau, chọn thay phạm vi hoặc thêm vào phạm vi rồi chủ động áp dụng. Các task ngoài phạm vi vẫn giữ đầy đủ tiến độ khi chọn lại.
- Mở `#syllabus`: syllabus P0 gồm mục tiêu, đầu vào, 0.1–0.4, mini-lab V4-L01, gate và release. Trong chi tiết mỗi bài có phần học, tự kiểm tra, checklist bàn giao và lỗi thường gặp. Checklist tự đánh giá được lưu riêng, không tự đánh dấu task hoàn thành.
- Menu được nhóm theo công việc; mobile có danh sách tiên quyết thay graph rộng, nút đóng menu, Escape và điều hướng bàn phím.

`guided-content.mjs` chứa nội dung hướng dẫn bổ sung, nguồn tham khảo và mục đích từng sheet; `guided-ui.mjs` dựng các trang; `learning.mjs` quản lý hồ sơ, tổ hợp hướng nghề, gợi ý và đọc trạng thái tương thích bản cũ. Workbook/JSON nguồn không đổi. Các tổ hợp hướng nghề là đề xuất có thể điều chỉnh, không phải yêu cầu chính thức của MIT/Stanford hay nhà tuyển dụng.

### Bảo toàn tiến độ

Giữ nguyên key `roadmap-studio-v4-progress`, schemaVersion 1, ID task/project và checksum workbook. Đọc trạng thái cũ chỉ bổ sung `learner` khi cần; không đặt lại taskProgress, gateProgress, paperProgress, skillLevels, experiments hoặc settings. Bản sao lưu v1 cũ vẫn nhập được; bản mới chứa cả hồ sơ và checklist. Việc tải bản nâng cấp không tự thay đổi dữ liệu đã lưu. Vẫn cần cùng trình duyệt và domain để đọc tiến độ hiện có.

### Kiểm thử bổ sung

`npm test` và `npm run build` kiểm tra dữ liệu gốc, khả năng đọc/giữ tiến độ v1, preview sáu hướng nghề, đổi phạm vi rồi chọn lại, vòng xuất/nhập và đầy đủ bản đồ 28 sheet/P0.

Kiểm thử trình duyệt dùng Playwright trong context riêng với dữ liệu thử, không đụng tiến độ cá nhân. Cần cài Playwright trong môi trường kiểm thử và Chrome, phục vụ `dist/` bằng HTTP, rồi chạy:

```bash
TEST_BASE_URL=http://127.0.0.1:4187/ node scripts/browser-smoke.mjs
```

Nếu Playwright ở môi trường dùng chung, đặt `PLAYWRIGHT_MODULE` tới `playwright/index.mjs`. Có thể đặt `CHROME_PATH` nếu Chrome không ở `/usr/bin/google-chrome`. Script kiểm tra 15 route, reload, profile/checklist, JSON export/import cũ và file sai, preview/apply, tìm thuật ngữ và mobile 390px. Chạy trên bản local vì script tạo trạng thái thử và kiểm tra thao tác ghi.

Build tự tạo mã phiên bản từ nội dung assets và gắn vào URL CSS/JavaScript cùng mọi module import. Điều này giúp tránh trộn các file cũ/mới từ cache khi cập nhật Pages. Nếu tab đã mở trước khi deploy, tải lại trang để nhận HTML mới; không cần xóa dữ liệu trang web.
