// Editorial guidance augments the unchanged workbook; no learner results live here.
export const glossary = [
 ['Project / P0–P5','Một chặng tạo ra sản phẩm chạy được. P0 là nền tảng; P1 navigation; P2 perception; P3 tích hợp warehouse; P4 manipulation; P5 portfolio.'],
 ['Task','Một đầu việc có ID, giờ dự kiến, hướng dẫn và đầu ra. Tiến độ chung đếm task trong phạm vi đã chọn.'],
 ['Mini-lab','Bài thực hành bổ sung thuật toán hoặc kỹ năng cho task. Chỉ cộng giờ khi chọn; có ID V4-L…, V4-U…, V4-E… hoặc V4-R….'],
 ['Evidence','Bằng chứng bạn đã làm được: link repo/commit, lệnh chạy, log, test hoặc báo cáo. Có thể dán đường dẫn file vào ghi chú nếu chưa có URL.'],
 ['Gate / milestone','Mốc kiểm tra một release. Đọc protocol, chạy đánh giá, ghi kết quả và tự xác nhận. Hoàn thành task không tự làm gate đạt.'],
 ['Baseline','Phương pháp hoặc cấu hình gốc dùng để so sánh. Giữ cùng data split và protocol để so công bằng.'],
 ['Ablation','Thay một yếu tố mỗi lần để biết thành phần nào tạo ra khác biệt.'],
 ['ID / OOD','In-distribution: tình huống giống miền dữ liệu phát triển. Out-of-distribution: tình huống khác miền để kiểm tra khả năng tổng quát.'],
 ['Seed / split','Seed khởi tạo ngẫu nhiên; split chia train/validation/test. Ghi lại để tái lập và tránh dùng test để tuning.'],
 ['R1–R6','Đọc câu hỏi → phân tích toán/hệ thống → code lõi → reproduce baseline → ablation/stress test → tích hợp.'],
 ['L0–L4','Thang tự đánh giá gợi ý: L0 chưa học; L1 giải thích khái niệm; L2 làm theo ví dụ; L3 tự triển khai/debug; L4 so sánh phương pháp và phân tích giới hạn. Chọn “Chưa đánh giá” nếu chưa có bằng chứng.'],
 ['Ma trận 0–3','Mức liên quan của một kỹ năng với project: 0 không trọng tâm; 1 có dùng; 2 quan trọng; 3 trọng tâm sâu. Khác với mức thành thạo L0–L4.'],
 ['TF / SE(3) / FK','TF là quan hệ coordinate frames; SE(3) biểu diễn rigid transform 3D; forward kinematics (FK) tính pose từ cấu hình khớp.'],
 ['Ước tính thời gian','Tổng giờ các task đã chọn × (1 + dự phòng) ÷ giờ mỗi tuần. Giờ course đã nằm trong task. Giờ thực tế do bạn ghi riêng.']
];
export const sheetGuide = {
 'Tong quan':['Tổng quan kế hoạch v3','Đọc để hiểu bản kế hoạch nền; dùng dashboard web để xem tiến độ cá nhân.','overview'],
 'Lo trinh':['Project và quan hệ v3','Tra scope, tiên quyết, giờ và gate của từng project.','paths'],
 'Cong viec':['Task lõi v3','Tra ID, giờ và đầu ra; cập nhật tiến độ cá nhân tại Công việc.','tasks'],
 'Khoa hoc':['Khóa học v3','Nguồn tham chiếu cũ; mã K có thể khác danh mục v4.','resources'],
 'JD va nang luc':['Vai trò và năng lực','Đối chiếu kỹ năng với hướng nghề; kiểm tra lại JD trước khi ứng tuyển.','competency'],
 'Mapping cu':['Mapping kế hoạch cũ','Tra quan hệ giữa nội dung các phiên bản; không dùng làm tiến độ hiện tại.','archive'],
 'Danh gia':['Protocol và mục tiêu đánh giá','Đọc trước khi benchmark; ngưỡng trong kế hoạch chưa phải kết quả đo.','gates'],
 'Ung tuyen':['Chuẩn bị ứng tuyển','Tham khảo checklist hồ sơ và evidence khi đóng gói portfolio.','archive'],
 'START.HERE':['Hướng dẫn workbook','Đọc giả định, nhịp học và cách cập nhật file Excel. Trên web dùng Bắt đầu và Timeline.','start'],
 'Mo rong':['Task mở rộng v3','Chọn thêm DOC, LLM, EDGE, IOT, RL hoặc warehouse theo mục tiêu.','tasks'],
 'Huong dan':['Hướng dẫn từng task v3','Tra cùng ID với Công việc: các bước, bàn giao và xong khi nào.','tasks'],
 'Du an hop nhat':['Hồ sơ project hợp nhất','Đọc mô tả scope chi tiết và quan hệ lõi/mở rộng.','archive'],
 'v2 Portfolio Summary':['Lưu trữ v2 · mô tả portfolio','Tra ý tưởng và scope gốc; các trạng thái v2 không phải tiến độ web.','archive'],
 'v2 E2E Checklist':['Lưu trữ v2 · checklist end-to-end','Tham khảo vòng đời ML project khi đóng gói sản phẩm.','archive'],
 'v2 Roadmap':['Lưu trữ v2 · lộ trình','Tra định hướng simulation-first của bản cũ.','archive'],
 'v2 Skill Matrix':['Lưu trữ v2 · mức liên quan kỹ năng','Ma trận 0–3 mô tả project, không đo năng lực cá nhân.','competency'],
 'v2 Flagship Architecture':['Lưu trữ v2 · kiến trúc warehouse','Tra module, input/output và luồng tích hợp flagship.','archive'],
 'V4 Tong quan':['Tổng quan v4','Đọc nguyên tắc chọn nhánh và cộng giờ một lần.','overview'],
 'V4 Gia dinh':['Giả định phạm vi v4','Tra tùy chọn project và compute; trên web chọn phạm vi ở Lộ trình.','paths'],
 'V4 Nhanh nghe':['Sáu hướng nghề','So chặng đầu, hướng chuyên sâu, điều kiện và evidence ưu tiên.','paths'],
 'V4 Tien quyet':['Kiến thức theo lần sử dụng','Tự đánh giá nền tảng và tìm bài bù trước project.','knowledge'],
 'V4 Hoc lieu':['Học liệu v4','Tìm phần cần học ngay cho task; không cộng cả khóa học vào lịch.','resources'],
 'V4 Paper':['Paper và bài áp dụng','Chọn paper liên quan project; tra paper và official code.','papers'],
 'V4 R1-R6':['Quy trình paper-to-code','Dùng checklist sáu bước khi nghiên cứu một paper.','papers'],
 'V4 Mini labs':['Bài thực hành bổ sung','Chọn bài phù hợp; mỗi bài có giờ học/build/eval và task liên quan.','tasks'],
 'V4 Gate':['Gate từng release','Tra deliverable, protocol, mục tiêu rồi ghi kết quả thực đo trên web.','gates'],
 'V4 Tien do':['Bảng theo dõi ID v3 trong workbook','Tham chiếu cấu trúc theo dõi Excel. Tiến độ web được lưu riêng trong trình duyệt.','tasks'],
 'V4 Thi nghiem':['Template experiment log','Ghi giả thuyết, split, commit, seed, baseline và kết quả, kể cả kết quả âm tính.','experiments']
};
export const faq = [
 ['Tôi nên mở màn hình nào đầu tiên?','Điền hồ sơ ở Bắt đầu, xem hướng nghề tại Lộ trình, mở syllabus P0 rồi chọn một task. Trong mỗi buổi học: mở task → đọc hướng dẫn → làm một đầu ra nhỏ → ghi giờ, evidence và next action.'],
 ['Tôi chưa biết ROS 2 hoặc chưa có GPU?','Bắt đầu 0.1 với cấu hình thật và một simulation nhỏ. Với 0.4, chọn dataset/model nhỏ chạy CPU trước. Nếu chưa đủ Python/C++ hoặc toán, tăng thời gian ôn nền tảng và ghi vào next action; ước tính ban đầu không bao gồm mọi nhu cầu học bù.'],
 ['Tôi có phải học hết mọi course và mọi nhánh?','Chọn phần phục vụ task hiện tại. Mỗi lần tập trung một project. Hướng nghề là tổ hợp đề xuất có thể chỉnh; mini-lab và nhánh chuyên sâu là lựa chọn.'],
 ['Tôi đánh dấu hoàn thành khi nào?','Sau khi kiểm tra “Xong khi nào?” và lưu bằng chứng chạy được. Xem video hoặc đọc tài liệu chưa đủ để xác nhận task. Gate có trạng thái riêng do bạn ghi nhận.'],
 ['Đổi nhánh có làm mất công việc đã làm?','Thay đổi phạm vi chỉ thay các mục được tính trong dashboard và timeline. Trạng thái, giờ, ghi chú và evidence của task vẫn được giữ khi bỏ chọn rồi chọn lại.'],
 ['Website có sửa file Excel hoặc đồng bộ giữa các máy không?','Không có đồng bộ hai chiều với Excel. Web đọc bản workbook đóng gói; tiến độ cá nhân nằm trong trình duyệt trên domain này. Khi đổi máy/trình duyệt, xuất JSON rồi nhập tại máy mới.'],
 ['Sao lưu và khôi phục như thế nào?','Nhấn “Sao lưu” để tải JSON. Nhấn “Nhập sao lưu”, chọn JSON đã xuất và kiểm tra thông báo trước khi thay thế dữ liệu hiện tại. Tải workbook .xlsx chỉ tải nguồn kế hoạch, không chứa tiến độ cá nhân trên web.'],
 ['Tôi có ít thời gian hoặc bị kẹt?','Chọn một đầu ra nhỏ cho buổi học. Ghi lỗi, điều đã thử và next action trong task; điều chỉnh giờ mỗi tuần ở Timeline. Sau mỗi sprint hai tuần, xem giờ thực tế để cắt scope hoặc bổ sung thời gian.']
];
export const p0Lessons = {
 '0.1': {goal:'Tự build và chạy một ROS 2 package C++/Python, ghi đủ môi trường để chạy lại.',prepare:'Terminal, Git, Python/C++ cơ bản và dung lượng cho simulator. Ghi OS/CPU/RAM/GPU trước khi chọn cặp ROS 2/Gazebo tương thích.',read:[['ROS 2 tutorials','https://docs.ros.org/','Chọn đúng distribution đã cài; đọc beginner CLI, workspace, package, publisher/subscriber. Để Nav2 sang P1.']],checks:['Từ terminal mới, build package và chạy được publisher/subscriber.','Giải thích node, topic, source môi trường và build dependency.'],mistakes:'Quên source workspace; trộn distribution; dependency khác README. Ghi lỗi và phiên bản thực tế thay vì đổi nhiều biến cùng lúc.',next:'0.2',artifacts:['environment.md: OS, version, cách cài','src/ và launch/; lệnh build/chạy','README quickstart và log lỗi setup']},
 '0.2': {goal:'Chuyển điểm/pose giữa các frame đúng chiều, đúng đơn vị và kiểm chứng độc lập.',prepare:'Vector, matrix và radian. Vẽ frame map/base/camera trước khi viết công thức.',read:[['Modern Robotics','https://modernrobotics.northwestern.edu/nu-gm-book-resource/','Ch. 3: rigid-body motions, rotation, homogeneous transforms; học phần cần cho frame/pose trước.']],checks:['Identity giữ nguyên điểm; quay 90° có kết quả tính tay.','T × inverse(T) gần identity theo tolerance đã ghi.','So chiều transform với TF/RViz và giải thích active/passive convention.'],mistakes:'Nhầm độ/radian, thứ tự nhân, chiều frame hoặc thứ tự quaternion. Ghi convention vào frames.md.',next:'0.3',artifacts:['frames.md: frame, chiều và đơn vị','Module transform thuận/nghịch','Tests identity, 90°, round-trip với expected value độc lập']},
 '0.3': {goal:'Phân biệt sai số tracking, odom drift và tác động của delay bằng log và plot.',prepare:'0.1 chạy được; hiểu frame và timestamp từ 0.2. Chọn đường ngắn, lưu cùng goal set để so.',read:[['MIT Underactuated Robotics','https://underactuated.mit.edu/','Đọc ý tưởng feedback/dynamics phù hợp bài toy; phần pendulum dùng để hiểu mô hình. Không cần học toàn bộ khóa cho task này.']],checks:['Log target, odom và simulator ground truth với timestamp.','So cùng cấu hình trước/sau inject delay; báo control error riêng odom drift.','Giải thích overshoot và giới hạn của thí nghiệm.'],mistakes:'So hai run khác waypoint hoặc clock; dùng ground truth làm đầu vào rồi gọi đó là estimation. Cố định protocol trước.',next:'0.4',artifacts:['Controller config và waypoint','Trajectory CSV có timestamp','Tracking-error plot và ghi chú delay/failure']},
 '0.4': {goal:'Train, lưu/khôi phục và eval model nhỏ với split và config tái lập.',prepare:'Python, tensor và gradient cơ bản. Bắt đầu CPU với dataset/model nhỏ; ghi seed và cách chia dữ liệu.',read:[['PyTorch Learn the Basics','https://docs.pytorch.org/tutorials/beginner/basics/intro.html','Datasets/DataLoaders → build model → optimization → save/load.']],checks:['Train/validation/test tách biệt và không tuning bằng test.','Phân biệt train()/eval(), gradient và no_grad().','Reload checkpoint rồi eval cùng input; kết quả trong tolerance đã công bố.'],mistakes:'Data leakage; quên eval(); chỉ lưu weights khi cần resume optimizer; chỉ báo best run. Ghi split, seed, config và giới hạn.',next:'',artifacts:['train.py, eval.py và config','Checkpoint cùng hướng dẫn load','Learning curve và kết quả kiểm tra khôi phục']},
 'V4-L01': {goal:'Mở rộng 0.2 bằng FK 2-link và test SE(3); đo phần bổ sung riêng.',prepare:'Có transform và unit tests của 0.2; hiểu sin/cos, độ dài link và joint angle.',read:[['Modern Robotics','https://modernrobotics.northwestern.edu/nu-gm-book-resource/','Ch. 3–4: homogeneous transforms và forward kinematics.']],checks:['FK tại góc 0 và 90° khớp kết quả tính tay.','So một vài pose với thư viện/simulator và ghi tolerance.'],mistakes:'Cộng lại toàn bộ giờ 0.2; dùng cùng công thức lỗi để sinh expected value. Tách phần FK mới.',next:'0.3',artifacts:['Geometry notebook','FK 2-link với expected values độc lập','README nêu phần thêm so với 0.2']}
};
export const syllabusSources=[
 ['MIT Underactuated Robotics · Spring 2024','https://underactuated.csail.mit.edu/Spring2024/','Tham khảo cách nêu prerequisites, bài tập và project.'],
 ['Stanford CS231n · Project Spring 2026','https://cs231n.stanford.edu/project.html','Tham khảo trình tự proposal, approach, kết quả và report.']
];
