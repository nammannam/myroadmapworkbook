# RoadmapWorkbook v5 — Robotics & Physical AI

Personal LMS, Research Workspace và Career Portfolio Manager bằng tiếng Việt. V5 bổ sung 27 capstone theo hướng **simulation-first**, giữ workbook v4, syllabus P0 và các màn hình cũ. Static HTML/CSS/ES modules, không có backend hoặc dependency runtime.

Website: [nammannam.github.io/myroadmapworkbook](https://nammannam.github.io/myroadmapworkbook/).

## Chạy và kiểm tra

Cần Node.js 22 và Python 3. Không cần `npm install`.

```bash
cd /home/namng/RoadmapWorkbook
npm run dev
```

Mở <http://127.0.0.1:4173>. Trình duyệt cần HTTP để tải JSON; không mở bằng `file://`.

```bash
npm test
npm run build
python3 -m http.server 4188 --bind 127.0.0.1 --directory dist
```

`dist/` là artifact deploy. Build kiểm tra syntax module, ba bộ test, rồi gắn cùng revision vào CSS/JS và module imports để tránh cache lẫn bản cũ/mới. Build không đọc `docs/`.

## Bắt đầu học trên v5

1. Mở **Bắt đầu** (`#start`) để đọc hướng dẫn, chú giải, hồ sơ và syllabus P0.
2. Mở **Dữ liệu & thiết lập** (`#settings`) trên đúng Chrome/Edge và domain đã lưu tiến độ. Xuất JSON v4, giữ file, đọc preview và ghi nhận nguồn workbook trước khi chủ động áp dụng migration. Chỉ tải giao diện mới không tự chuyển dữ liệu.
3. Mở **Learning paths** (`#roadmap`) để so các nhánh và graph prerequisite. Chọn tổ hợp rồi xem preview trong **Kế hoạch** (`#planner`). Kiểm tra scope v4 cũ, CP, work tùy chọn, giờ/tuần, dự phòng và compute trước khi áp dụng.
4. Mở capstone: **Learn → Build → Research → Eval / gate → Evidence / CV**. Work dùng chung có một record tiến độ; chỉ cộng giờ một lần. Ghi trạng thái, phút thực tế, notes/next action và evidence trong **Học & thực hành** (`#learn`). Blocked/skipped cần lý do, không tính là done.
5. Ghi paper R1–R6 theo từng assignment, đo và so sánh experiment. Giữ kết quả failed và metric unknown; không nhập số nếu chưa đo.
6. Review r3 thủ công. Task done không tự thông qua gate. Full cần work/prerequisite, mandatory checks, evidence và benchmark có protocol/version, split, commit, artifact, n/unit. Pilot giữ rõ phạm vi và giới hạn. Không có yêu cầu bắt buộc robot thật.
7. Trong **Career portfolio**, đối chiếu JD nguồn, chọn 3–5 CP và xuất Markdown CV theo evidence. Planned giữ nhãn DRAFT; pilot và simulation có nhãn riêng. Nguồn JD không xác nhận đang tuyển.
8. Xuất backup v5 sau mỗi sprint và trước khi đổi máy/trình duyệt. Cùng tài khoản GitHub không đồng bộ tiến độ học.

Deep link ví dụ: `#capstones?id=CP19&tab=build`, `#learn?id=legacy%3Awork%3A0.1`, `#capstones?q=CP19`, `#research?id=CP06%3Av4%3Apaper%3AP04`. Filter được giữ trên URL; có thể dùng Back. `/` tập trung tìm kiếm; Escape xóa tìm kiếm hoặc đóng menu/dialog. Graph có danh sách thay thế.

## Bảo toàn dữ liệu, backup và rollback

- Key v4 `roadmap-studio-v4-progress` giữ schemaVersion 1. Migration không ghi đè key này và lưu nguyên payload trong `legacyRaw` cùng backup riêng.
- V5 dùng key pointer `roadmap-studio-v5:active` và snapshots `roadmap-studio-v5:snapshot:*`, schemaVersion 5. Ghi snapshot → đọc lại/validate → chuyển pointer. Lỗi ghi giữ bản cũ. Tab đã cũ bị chặn ghi và yêu cầu reload.
- Dữ liệu v4 ngoài phạm vi đã chọn, ID chưa map, notes, evidence, giờ, paper, skills, experiments và checklist P0 vẫn được giữ. Không tự chọn 27 CP hoặc đánh dấu hoàn thành.
- Các màn v4 đọc/sửa hồ sơ legacy trong snapshot khi v5 active. Task chung được nối về work canonical. Scope v4 đổi sau migration cập nhật phần legacy trong plan; CP required vẫn do CP điều khiển.
- **Xuất backup v5 đầy đủ** gồm curriculum và toàn bộ state. **Xuất lại bản v4 nguyên gốc** là trạng thái trước migration, chưa chứa phần học mới sau đó.
- Nhập JSON luôn có dry-run, kiểm tra schema/hash/catalog/references và hiển thị xung đột. Mặc định giữ bản hiện tại. Có thể chọn bản nhập cho từng work/nhóm; quyết định work cũng phản ánh trên màn v4. Không cộng số giờ hai bản. Giới hạn 10 MB.
- **Khôi phục revision** tạo revision mới từ snapshot đã chọn. Giữ baseline migration và các revision gần nhất; đây không thay thế backup tải về.
- **Trở lại v4 (giữ v5)** trở lại payload v4 gốc. Để tiếp tục v5, mở Settings và khôi phục một snapshot đã giữ. Nếu vừa sửa v4, xuất JSON v4 rồi nhập qua preview để đối chiếu với v5.
- File lỗi/phiên bản lạ không được thay thế bằng tiến độ trắng. Dữ liệu thô có thể xuất để phục hồi. Không xóa site data để cập nhật ứng dụng.

Tiến độ nằm trong localStorage theo origin và browser profile. Chrome/Edge, local/Pages và các thiết bị là các kho riêng. Website/GitHub không nhận tiến độ; các file artifact local được lưu như tham chiếu, không tự upload hoặc thực thi.

## Cấu trúc và nguồn dữ liệu

| Thành phần | Trách nhiệm |
|---|---|
| `app.js`, `model.mjs` | Shell và tính năng workbook v4 được giữ lại |
| `guided-*.mjs`, `learning.mjs` | Hướng dẫn workbook, hồ sơ, syllabus P0 |
| `v5-model.mjs` | Schema, DAG, work union, thời gian, readiness, evidence/gate/CV |
| `v5-store.mjs`, `legacy-validation.mjs` | Migration, snapshots, concurrency, backup/import validation |
| `v5-ui.mjs` | Các route và thao tác LMS/research/career v5 |
| `data/roadmap.json` | Toàn bộ 28 sheet, ô/công thức/hyperlink, dữ liệu v4 nguyên vẹn |
| `data/source-v4-metadata.json` | Cell type/style/raw XML và merged ranges bổ sung |
| `data/curriculum-v5.json` | Catalog có cấu trúc: 27 CP, 148 work lá, học liệu, skills, assignments, protocols, gates, JD |
| `data/Robotics_PhysicalAI_Portfolio_Roadmap_v4.xlsx` | Workbook nguyên gốc, tải được tại Workbook v4 |

Nguồn đang chạy có SHA-256 `4a28c28001d031e1d28fcfa498482ef27dc4230c9e9488b19c475b3a6530fb18`. Spec ghi hash khác; audit đối chiếu giá trị hiển thị đủ 28 sheet với snapshot nhưng chưa khẳng định cùng binary. V5 giữ nguồn thực tế, ghi cả hai hash và hiển thị xác nhận khi migration. Không thay workbook để làm hash khớp.

`prepare_v5.py` là công cụ biên soạn từ bộ spec local trong `docs/roadmap_v5/` và nguồn v4; không chạy khi build/deploy. Catalog JSON đã được commit. `docs/` được gitignore theo yêu cầu; giữ bản spec local nếu muốn regenerate. Không cập nhật workbook/catalog trên site đang dùng mà chưa có mapping ID, backup và migration tương ứng.

## Kiểm thử

`npm test` chạy các bộ xác minh:

- Nguồn v4: 28 sheet, 717 hàng, checksum, ID, 644 giờ mặc định và 772.8 giờ gồm dự phòng.
- Hướng dẫn v1.1: legacy round-trip, sáu preset preview, lựa chọn phạm vi, hồ sơ/checklist và syllabus P0.
- V5: 27 CP, reference/DAG, union không trùng, branch độc lập, bỏ/chọn lại giữ tiến độ, trạng thái/giờ, migration opt-in/idempotent, lỗi pointer/quota/concurrent tab, rollback và import round-trip/conflicts.
- Research assignment độc lập; failed/null metric; không auto-pass/CV; full simulation fixture có review/evidence thực đo thử nghiệm; bảo toàn structured evidence khi sửa hồ sơ v4; từ chối catalog hỏng, URL nguy hiểm, file quá lớn/schema lạ.

QA trình duyệt dùng dữ liệu TEST ở origin local riêng: migration/reload, import origin trống, nguyên payload v4, rollback, các route cũ/mới, filter/back, graph/list, mobile 390px và dark mode. Không có quyền đọc tiến độ riêng trong Chrome/Edge của người dùng; cần thực hiện bước migration trên chính browser đó.

`scripts/browser-smoke.mjs` là script regression v4 tùy chọn, cần Playwright/Chrome riêng; không là dependency build. Chỉ chạy trên local test origin vì script tạo dữ liệu thử.

## Deploy GitHub Pages

Repo: [nammannam/myroadmapworkbook](https://github.com/nammannam/myroadmapworkbook). Workflow `.github/workflows/deploy-pages.yml` chạy test/build rồi deploy `dist/` khi push `main`. Pages Source là **GitHub Actions**. Không commit `dist/`, `docs/` hoặc backup tiến độ cá nhân. Website và workbook nguồn trong artifact là public; localStorage không nằm trong artifact.

Sau deploy tải lại tab để nhận HTML mới. Không cần xóa dữ liệu trang web. Giữ nguyên URL Pages để đọc được tiến độ tại origin cũ.

## Giới hạn

Đánh giá skill/gate/evidence là tự khai và tự kiểm chứng, không phải chứng nhận ngoài. Link course/paper/JD chưa live-verified có nhãn candidate/source-unverified; ngày/trạng thái chưa biết không được suy diễn. Giá GPU và phần ước tính chưa biết hiển thị unknown, không phải chi phí cam kết. Bản này chưa có backend đồng bộ hoặc xác minh file artifact từ xa.
