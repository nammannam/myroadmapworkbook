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
