// Learner-facing descriptions follow the catalog's scope and benchmark for each CP.
export const capstoneDescriptions = {
  CP01: {
    summary: 'Xây bộ mô phỏng robot hai bánh để kiểm tra robot có đi đúng lệnh và dừng đúng lúc hay không.',
    purpose: 'Trước khi ghép hệ thống tự hành, cần biết robot hiểu đúng hệ tọa độ, thực hiện đúng lệnh vận tốc và dừng khi mất lệnh. Bộ mô phỏng này giúp cô lập lỗi điều khiển ngay từ đầu.',
    goals: [
      'Kết nối lệnh vận tốc, hệ tọa độ TF và odometry để quan sát chuyển động của robot.',
      'Viết bộ điều khiển PID và kiểm thử hành vi dừng khi lệnh đến quá hạn.',
    ],
    deliverable: 'Một demo khởi chạy bằng launch file, kèm unit test C++/Python, sơ đồ hệ tọa độ và biểu đồ bám quỹ đạo.',
    evaluation: 'So sánh điều khiển vòng hở với PID trên các quỹ đạo và mức nhiễu đã định trong protocol. Ghi sai số bám, độ vượt lố, thời gian ổn định và kết quả kiểm thử timeout.',
  },
  CP02: {
    summary: 'Cho robot di động tự tìm đường đến đích, tránh va chạm và phục hồi khi bị kẹt trong môi trường mô phỏng.',
    purpose: 'Một robot giao hàng trong nhà cần định vị trên bản đồ và tự đến điểm nhận hàng dù bố trí hành lang thay đổi. Bài này ghép các thành phần điều hướng thành một chu trình chạy được từ đầu đến cuối.',
    goals: [
      'Dùng LiDAR mô phỏng để tạo bản đồ, định vị với AMCL và gửi đích đến cho Nav2.',
      'Viết hành vi phục hồi bằng C++ và phát lại ROS bag để tái hiện lần chạy lỗi.',
    ],
    deliverable: 'Bản đồ, cấu hình Nav2, node phục hồi, log và báo cáo chạy trên các tình huống quen thuộc lẫn tình huống mới.',
    evaluation: 'So cấu hình Nav2 mặc định với cấu hình đã tinh chỉnh trên cùng tập nhiệm vụ. Ghi tỷ lệ đến đích, va chạm, độ dài đường đi, thời gian và sai số định vị theo protocol.',
  },
  CP03: {
    summary: 'Kết hợp cảm biến bánh xe và IMU để ước lượng vị trí robot ổn định hơn khi dữ liệu nhiễu hoặc bị mất.',
    purpose: 'Odometry bánh xe có thể tích lũy sai số khi robot trượt. IMU bổ sung thông tin về chuyển động nhưng gửi dữ liệu với tần số và thời điểm khác. Bài này dùng bộ lọc Kalman mở rộng (EKF) để kết hợp hai nguồn.',
    goals: [
      'Căn thời gian đo và xử lý dữ liệu cảm biến đến không đồng bộ hoặc bị gián đoạn.',
      'Triển khai EKF và kiểm tra cách bộ lọc ước lượng độ bất định của vị trí.',
    ],
    deliverable: 'Node hoặc plugin ước lượng vị trí, bộ kiểm thử covariance, dữ liệu ROS bag để chạy lại và biểu đồ sai số.',
    evaluation: 'So quỹ đạo từ EKF với quỹ đạo tính từ chuyển động trước đó (dead reckoning) ở các mức nhiễu và mất dữ liệu. Đo sai số vị trí, độ trôi và độ trễ xử lý.',
  },
  CP04: {
    summary: 'Đo thuật toán nào tìm đường và bám đường phù hợp hơn khi robot phải đi qua bản đồ có vật cản.',
    purpose: 'Một đường đi ngắn có thể khó bám khi robot phải cua gấp. Bài này giúp phân biệt vai trò của planner tìm đường và controller bám đường, rồi chọn cấu hình dựa trên kết quả đo.',
    goals: [
      'Triển khai hoặc tích hợp A*, Dijkstra, Pure Pursuit và DWA để thử các cách tìm và bám đường.',
      'Tạo bộ tình huống dùng chung với cùng bản đồ, đích đến và giới hạn chuyển động.',
    ],
    deliverable: 'Gói thuật toán, cấu hình chạy, hình minh họa đường đi và các tình huống bám lệch hoặc va chạm.',
    evaluation: 'Dùng cùng điều kiện để so chi phí đường đi, thời gian tính toán, sai số bám và số va chạm. Giải thích khi nào một cấu hình phù hợp hơn cấu hình còn lại.',
  },
  CP05: {
    summary: 'Biến ảnh màu và ảnh chiều sâu thành vị trí vật thể hoặc mã nhãn mà robot có thể sử dụng.',
    purpose: 'Robot cần biết vật nằm ở đâu trong không gian và thông tin còn đủ mới để hành động. Bài này xây chuỗi xử lý từ camera RGB-D đến dữ liệu vị trí 3D có thời điểm đo và độ tin cậy.',
    goals: [
      'Đồng bộ ảnh màu với ảnh chiều sâu, kiểm tra hiệu chuẩn và chiếu từ điểm ảnh sang tọa độ 3D.',
      'Đọc nhãn bằng OCR hoặc phát hiện vật thể, rồi trả kết quả qua ROS hoặc API kèm cơ chế từ chối khi không chắc chắn.',
    ],
    deliverable: 'Dịch vụ nhận diện có kiểm thử phép chiếu, thẻ mô tả dataset và bộ ảnh phân tích lỗi.',
    evaluation: 'So với detector hoặc OCR baseline. Đo tỷ lệ đọc đúng mã, xác nhận nhầm, sai số vị trí 3D và độ trễ p95, mốc mà 95% lượt xử lý hoàn tất.',
  },
  CP06: {
    summary: 'Dùng câu mô tả như “hộp màu đỏ” để tìm đúng vùng ảnh, kể cả khi nhãn vật thể chưa có sẵn trong bộ nhận diện.',
    purpose: 'Người dùng thường mô tả vật bằng lời thay vì tên lớp đã định nghĩa. Bài này học cách nối cụm từ với vùng ảnh bằng CLIP, detector nhận nhãn mở hoặc mô hình thị giác–ngôn ngữ (VLM).',
    goals: [
      'Chuyển truy vấn văn bản thành kết quả nhận diện có cấu trúc và tọa độ vùng ảnh.',
      'Thử các cách diễn đạt khác nhau và giữ riêng một tập nhãn chưa dùng để điều chỉnh hệ thống.',
    ],
    deliverable: 'Bộ câu truy vấn, demo tìm vật trong ảnh, thẻ mô hình và báo cáo đánh giá.',
    evaluation: 'So với phương pháp dùng danh sách nhãn cố định hoặc OCR. Đo độ khớp vùng dự đoán, xác nhận nhầm, tỷ lệ truy vấn có câu trả lời, độ trễ và bộ nhớ GPU.',
  },
  CP07: {
    summary: 'Tạo bộ dữ liệu gán nhãn bán tự động và đo xem nhãn do mô hình đề xuất tiết kiệm được bao nhiêu công rà soát.',
    purpose: 'Khi có nhiều ảnh hoặc cảnh mô phỏng, người học cần biết phần nào có thể giao cho mô hình gán nhãn sơ bộ và phần nào cần xem lại bằng tay.',
    goals: [
      'Dùng foundation model để tạo pseudo-label và đưa mẫu có độ tin cậy thấp vào bước rà soát.',
      'Tạo manifest, quản lý phiên bản dataset và chia tập theo cảnh để tránh rò rỉ dữ liệu sang tập kiểm tra.',
    ],
    deliverable: 'Pipeline gán nhãn, quy trình kiểm tra chất lượng, thẻ dataset/mô hình và báo cáo huấn luyện detector trên dữ liệu tạo ra.',
    evaluation: 'Kiểm tra một phần nhãn bằng tay, đo precision/recall của nhãn, thời gian rà soát và mAP của detector trên các cảnh dành riêng để đánh giá.',
  },
  CP08: {
    summary: 'Dựng robot kho mô phỏng nhận yêu cầu bằng lời, đi tìm kiện hàng và báo lại kết quả đã kiểm tra.',
    purpose: 'Một yêu cầu như “tìm kiện hàng mã A12 ở dãy B” cần được đổi thành các hành động mà robot có thể thực hiện và xác nhận. Đây là bài tích hợp giữa ngôn ngữ, điều hướng và nhận diện.',
    goals: [
      'Xây luồng tìm và báo kết quả bằng luật hoặc state machine, rồi thử planner ngôn ngữ với tập hành động giới hạn.',
      'Kiểm tra hành động có khả thi và xử lý timeout, mất kết nối hoặc nhận diện không chắc chắn.',
    ],
    deliverable: 'Demo nhiệm vụ kho, sơ đồ tích hợp, test giao diện giữa các module và replay cho tình huống lỗi.',
    evaluation: 'So luồng theo luật với planner ngôn ngữ và kiểm tra khả thi. Ghi tỷ lệ hoàn thành nhiệm vụ, lệnh không hợp lệ, xác nhận nhầm và khả năng phục hồi trên các tập thử của protocol.',
  },
  CP09: {
    summary: 'Lập trình cánh tay robot mô phỏng gắp và đặt vật lặp lại được trong giới hạn khớp và môi trường có vật cản.',
    purpose: 'Bài này xây một quy trình gắp đặt có thể kiểm tra từng bước. Quỹ đạo từ chương trình điều khiển theo luật cũng có thể dùng làm demonstration cho các bài robot learning.',
    goals: [
      'Dùng động học thuận, động học nghịch và Jacobian để liên hệ góc khớp với tư thế đầu gắp.',
      'Lập đường đi tới điểm gắp và điểm đặt trong planning scene, kiểm tra giới hạn khớp và va chạm.',
    ],
    deliverable: 'Mô tả robot, cấu hình lập đường, bộ kiểm thử, quỹ đạo của scripted expert và demo gắp đặt.',
    evaluation: 'So chuyển động trực tiếp theo kịch bản với planner có ràng buộc. Đo sai số tư thế, tỷ lệ gắp đặt thành công, va chạm và vi phạm giới hạn khớp theo gate.',
  },
  CP10: {
    summary: 'Dạy robot gắp vật từ demonstration và so sánh hai cách học hành động từ hình ảnh là BC và ACT.',
    purpose: 'Khi khó viết quy tắc cho từng trạng thái của vật, người học có thể cho robot học từ lần gắp mẫu. Bài này kiểm tra liệu policy đã học có hoàn thành nhiệm vụ khi tự điều khiển robot hay không.',
    goals: [
      'Thu và kiểm tra demonstration, chuẩn hóa quan sát và hành động để dùng cùng dữ liệu cho hai mô hình.',
      'Huấn luyện Behavior Cloning (BC) và Action Chunking Transformer (ACT), rồi chạy policy trong vòng điều khiển có phản hồi.',
    ],
    deliverable: 'Dataset card, checkpoint, lệnh train/eval, video từng loại lỗi và báo cáo BC so với ACT.',
    evaluation: 'So với scripted expert trên cùng nhiệm vụ và tập thử. Đo tỷ lệ thành công qua các seed và mức dữ liệu, đồng thời ghi lỗi do lệnh hành động đến trễ.',
  },
  CP11: {
    summary: 'Thử Diffusion Policy cho bài gắp đặt để đo ảnh hưởng của chuỗi hành động được sinh ra đến độ ổn định và độ trễ.',
    purpose: 'Robot có thể đi theo nhiều quỹ đạo hợp lệ để hoàn thành cùng thao tác. Bài này đánh giá liệu mô hình diffusion sinh chuỗi hành động có hữu ích trên nhiệm vụ đã dùng để thử BC hoặc ACT hay không.',
    goals: [
      'Huấn luyện một Diffusion Policy nhỏ trên tập dữ liệu và tập kiểm tra đã chốt.',
      'Thay đổi số bước hành động mà policy dự đoán mỗi lượt để quan sát tác động đến thao tác thực tế trong mô phỏng.',
    ],
    deliverable: 'Cấu hình train/eval, checkpoint, bảng so sánh các độ dài chuỗi và ghi chép kết quả âm tính.',
    evaluation: 'So với BC hoặc ACT cùng dữ liệu và điều kiện compute. Báo tỷ lệ thành công vòng kín, hiệu quả trên tình huống mới, độ trễ suy luận p95 và bộ nhớ GPU.',
  },
  CP12: {
    summary: 'Kiểm tra robot có đổi thao tác theo câu lệnh khác nhau trong cùng một cảnh bằng mô hình Vision-Language-Action.',
    purpose: 'Nếu trên bàn có hai vật, một policy hiểu lệnh phải chọn đúng vật khi yêu cầu thay đổi. Bài này dùng hình ảnh và câu lệnh để kiểm tra mô hình Vision-Language-Action (VLA) ở phạm vi nhỏ.',
    goals: [
      'Tích hợp một VLA đã huấn luyện sẵn với simulator và chuẩn bị demonstration cho nhiều lệnh thao tác.',
      'So lần chạy dùng trọng số gốc với phiên bản đã thích nghi, rồi hoán đổi câu lệnh trên cùng cảnh để kiểm tra tác động.',
    ],
    deliverable: 'Adapter, dataset kèm câu lệnh, checkpoint và giấy phép, demo suy luận và báo cáo pilot.',
    evaluation: 'Đo tỷ lệ thành công theo từng lệnh so với BC hoặc ACT, kiểm tra lệnh hoán đổi và ghi độ trễ hành động cũng như kết quả trên tình huống mới.',
  },
  CP13: {
    summary: 'Học mô hình dự đoán trạng thái tiếp theo của robot để thử các hành động trước khi chọn kế hoạch.',
    purpose: 'Khi robot đẩy một vật, vị trí sau lần đẩy phụ thuộc vào trạng thái hiện tại và lệnh tác động. Bài này học động lực học từ dữ liệu cho một nhiệm vụ nhỏ rồi dùng dự đoán để lập kế hoạch.',
    goals: [
      'Học biểu diễn trạng thái và dự đoán diễn biến qua một hoặc nhiều bước từ dữ liệu mô phỏng.',
      'Đưa dự đoán và độ bất định vào planner để thử các chuỗi hành động ứng viên.',
    ],
    deliverable: 'Mã huấn luyện mô hình động lực, biểu đồ dự đoán, planner và báo cáo phân tích lỗi.',
    evaluation: 'So sai số dự đoán một bước và nhiều bước với giả định trạng thái giữ nguyên hoặc mô hình tuyến tính. Đo thêm tỷ lệ lập kế hoạch thành công và chi phí tính toán.',
  },
  CP14: {
    summary: 'Ghép robot di động với cánh tay để đi tới kệ, tìm vật và thực hiện chuỗi gắp đặt trong kho mô phỏng.',
    purpose: 'Một thao tác lấy hàng đòi hỏi robot đến đúng vị trí, xác định đúng vật và đưa cánh tay vào tư thế gắp. Bài này tập trung vào cách các module phối hợp và phục hồi khi một bước bị lỗi.',
    goals: [
      'Nối điều hướng, nhận diện và điều khiển cánh tay qua các giao diện có điều kiện đầu vào và đầu ra rõ ràng.',
      'Điều phối nhiệm vụ nhiều bước và chủ động gây lỗi mô phỏng để kiểm tra khả năng phục hồi.',
    ],
    deliverable: 'Repo tích hợp có demo nhiệm vụ kho, tình huống gây lỗi và báo cáo phân tích lỗi theo module.',
    evaluation: 'So kỹ năng theo kịch bản với kỹ năng đã học ở bước phù hợp. Đo tỷ lệ hoàn thành toàn chuỗi, va chạm, thời gian và lỗi ở từng module.',
  },
  CP15: {
    summary: 'Lập nhiệm vụ bay qua các waypoint và kiểm tra UAV mô phỏng phản ứng thế nào khi mất lệnh.',
    purpose: 'Một nhiệm vụ bay tự động cần đường bay, dữ liệu trạng thái và hành vi an toàn khi bộ điều phối ngừng gửi lệnh. PX4 SITL cho phép kiểm tra các tình huống đó bằng phần mềm mô phỏng.',
    goals: [
      'Gửi nhiệm vụ waypoint, đọc telemetry và kiểm tra phép đổi giữa hai quy ước tọa độ NED và ENU.',
      'Mô phỏng mất setpoint, kiểm tra chế độ dự phòng và phát lại log để phân tích diễn biến.',
    ],
    deliverable: 'Cấu hình SITL có thể chạy lại, bộ test hệ tọa độ, log nhiệm vụ và video mô phỏng.',
    evaluation: 'Chạy các nhiệm vụ kiểm tra nhanh theo E9. Đối chiếu sai số bám đường, khả năng hoàn thành và chế độ dự phòng với kết quả mong đợi.',
  },
  CP16: {
    summary: 'Xây bộ ước lượng trạng thái và bộ điều khiển để quadrotor mô phỏng bám quỹ đạo khi IMU có nhiễu.',
    purpose: 'Bộ điều khiển phải ra lệnh từ trạng thái ước lượng, trong khi cảm biến có thể báo lệch. Mô hình quadrotor đơn giản giúp quan sát sai số ước lượng ảnh hưởng thế nào đến đường bay.',
    goals: [
      'Mô phỏng động lực học và dữ liệu IMU có nhiễu, rồi thiết kế bộ ước lượng trạng thái.',
      'Viết bộ điều khiển bám quỹ đạo và thử đáp ứng khi thay đổi nhiễu hoặc tham số mô hình.',
    ],
    deliverable: 'Mã mô hình động lực, kiểm thử estimator/controller, đồ thị trạng thái và quỹ đạo.',
    evaluation: 'So với bộ ước lượng hoặc điều khiển baseline. Đo sai số trạng thái, sai số bám, thời gian ổn định và độ nhạy với nhiễu.',
  },
  CP17: {
    summary: 'Dùng camera trên UAV mô phỏng để hỗ trợ khảo sát công trình dân sự và kiểm tra độ phủ quan sát.',
    purpose: 'Bay qua đủ waypoint chưa bảo đảm camera đã quan sát đúng khu vực cần kiểm tra. Bài này đưa kết quả nhận diện vào quyết định quan sát lại hoặc phục hồi nhiệm vụ trong SITL.',
    goals: [
      'Dựng môi trường khảo sát mô phỏng, nối camera với nhiệm vụ waypoint và ghi log mức độ quan sát.',
      'Thiết kế cách tiếp tục hoặc thử lại khi nhận diện thất bại hay thông tin vị trí thiếu tin cậy.',
    ],
    deliverable: 'World mô phỏng, mã nhiệm vụ, telemetry, danh mục lỗi và báo cáo kết quả trong SITL.',
    evaluation: 'So nhiệm vụ chỉ dùng waypoint với cách dùng thêm nhận diện. Đo độ phủ, sai số định vị, mức hoàn thành kiểm tra và va chạm trên các tập tình huống của E9.',
  },
  CP18: {
    summary: 'Xây dịch vụ phát hiện lỗi bề mặt rồi đo khả năng chạy nhanh và nhẹ hơn sau khi tối ưu mô hình.',
    purpose: 'Trong kiểm tra chất lượng, hệ thống cần phát hiện mẫu lỗi trong giới hạn thời gian và bộ nhớ. Bài này giúp cân nhắc đánh đổi giữa độ chính xác và tài nguyên xử lý.',
    goals: [
      'Dựng pipeline suy luận cho ảnh kiểm tra sản phẩm và xuất hoặc lượng tử hóa mô hình.',
      'Đo bản FP32 và bản tối ưu trên cùng tập kiểm tra và cấu hình máy đã ghi rõ.',
    ],
    deliverable: 'Dịch vụ suy luận, thẻ dataset/mô hình, bảng benchmark và hướng dẫn chạy trên môi trường đã kiểm thử.',
    evaluation: 'Đo F1, tỷ lệ loại nhầm sản phẩm đạt, bỏ sót sản phẩm lỗi, độ trễ p95, dung lượng mô hình và bộ nhớ. Ghi rõ kết quả chạy trên PC hoặc thiết bị tùy chọn.',
  },
  CP19: {
    summary: 'Xây dịch vụ chạy mô hình ngôn ngữ nhỏ và đo cách tái sử dụng phép tính hoặc gom yêu cầu ảnh hưởng đến tốc độ trả lời.',
    purpose: 'Khi nhiều người gửi yêu cầu, thời gian chờ token đầu và tốc độ trả lời có thể thay đổi theo cách phục vụ. Bài này giúp thấy chi phí của từng bước suy luận trong một dịch vụ nhỏ có thể đo lại.',
    goals: [
      'Nối tokenizer, attention, vòng sinh token và API thành dịch vụ chạy được với một mô hình nhỏ.',
      'Thử KV cache để tái sử dụng phép tính và batching để gom yêu cầu, rồi lập tải thử nghiệm nhất quán.',
    ],
    deliverable: 'Dịch vụ suy luận, kịch bản load test, báo cáo profiling và demo có lệnh tái lập.',
    evaluation: 'So bản tuần tự với bản dùng cache hoặc batching. Đo thời gian đến token đầu, token mỗi giây, độ trễ p95 và bộ nhớ, đồng thời kiểm tra tính tương đương của đầu ra.',
  },
  CP20: {
    summary: 'Chuyển ảnh hóa đơn hoặc biểu mẫu công khai thành JSON có cấu trúc và ghi rõ trường nào cần kiểm tra lại.',
    purpose: 'Khi cần nhập chứng từ vào hệ thống, đọc được chữ mới là bước đầu. Bài này tìm đúng trường theo bố cục tài liệu và kiểm tra kiểu dữ liệu trước khi trả kết quả.',
    goals: [
      'Xây luồng OCR và trích xuất trường trên tài liệu công khai hoặc tổng hợp theo JSON schema đã chọn.',
      'Kiểm tra dữ liệu đầu ra và dùng mô hình đa phương thức khi luồng chính không đọc được hoặc thiếu chắc chắn.',
    ],
    deliverable: 'Thẻ dataset, API trích xuất, demo với biểu mẫu mẫu và báo cáo lỗi theo trường.',
    evaluation: 'So luồng OCR theo luật với luồng có mô hình. Đo tỷ lệ trường đúng hoàn toàn, F1, JSON không hợp lệ, tỷ lệ cần rà soát và độ trễ.',
  },
  CP21: {
    summary: 'Phát hiện dấu hiệu máy móc xuống cấp từ dữ liệu cảm biến phát lại hoặc tổng hợp để hỗ trợ quyết định bảo trì.',
    purpose: 'Đội bảo trì cần cảnh báo đủ sớm và có thể xử lý được số lượng cảnh báo. Bài này mô phỏng việc theo dõi tín hiệu máy theo thời gian và đánh giá đánh đổi đó.',
    goals: [
      'Dựng pipeline telemetry, tạo đặc trưng và chia tập theo thời gian để đánh giá như khi gặp dữ liệu mới.',
      'So ngưỡng cảnh báo với mô hình phát hiện bất thường hoặc phân loại và hiển thị tín hiệu trên dashboard.',
    ],
    deliverable: 'Pipeline phát lại dữ liệu, dashboard theo dõi, thẻ mô hình và báo cáo cảnh báo.',
    evaluation: 'So precision/recall, số cảnh báo giả, thời gian trễ phát hiện và thay đổi phân phối dữ liệu theo thời gian.',
  },
  CP22: {
    summary: 'Huấn luyện robot mô phỏng tự điều hướng bằng reinforcement learning và so với planner cổ điển trên cùng bản đồ.',
    purpose: 'Bài này tìm hiểu khi nào policy học từ thử và sai có thể đến đích ổn định. So sánh trên cùng tình huống giúp nhìn rõ chi phí dữ liệu và giới hạn của phương pháp.',
    goals: [
      'Thiết kế observation, hành động, reward và điều kiện kết thúc theo tín hiệu robot có thể quan sát.',
      'Huấn luyện policy nhỏ và kiểm thử trên bản đồ đã gặp lẫn bản đồ mới, dùng các seed đã chốt.',
    ],
    deliverable: 'Cấu hình môi trường và reward, policy, đường cong học, regression test và các lần chạy thất bại.',
    evaluation: 'So với planner cổ điển trên cùng bản đồ và đích đến. Ghi lượng dữ liệu huấn luyện, tỷ lệ đến đích, va chạm và mức suy giảm trên tình huống mới.',
  },
  CP23: {
    summary: 'Tạo bộ kiểm thử mô phỏng tự động để phát hiện hành vi robot bị hỏng sau một lần sửa code.',
    purpose: 'Một demo chạy tay khó lặp lại hàng chục tình huống khi code thay đổi. Bài này chuyển các tình huống mô phỏng thành test có thể chạy nhanh và lưu bằng chứng trong CI.',
    goals: [
      'Định nghĩa tình huống, seed, nhiễu và điều kiện đạt để kiểm thử có thể phát lại.',
      'Viết runner chạy không cần giao diện và đưa các test nhỏ vào CI, kèm log cho lần chạy lỗi.',
    ],
    deliverable: 'Schema tình huống, CLI, workflow CI và báo cáo có log hoặc bản ghi để tái hiện lỗi.',
    evaluation: 'So chạy tay với tự động hóa về khả năng lặp lại, thời gian, tỷ lệ test lúc đạt lúc lỗi và khả năng phát hiện lỗi được đưa vào.',
  },
  CP24: {
    summary: 'Tổ chức dữ liệu từng lượt robot hoạt động để có thể kiểm tra chất lượng, huấn luyện và phát lại nhất quán.',
    purpose: 'Một mô hình robot có thể học sai do frame camera lệch thời gian hoặc một lượt chạy lọt vào cả tập train và test. Bài này tạo hạ tầng để phát hiện lỗi đó và truy lại dữ liệu dùng cho từng lần huấn luyện.',
    goals: [
      'Nhập episode, quản lý phiên bản schema, căn đồng bộ và kiểm tra dữ liệu thiếu hoặc không hợp lệ.',
      'Theo dõi nguồn gốc dữ liệu, tạo split và manifest cho mỗi job train để tái lập kết quả.',
    ],
    deliverable: 'Registry dữ liệu, công cụ kiểm tra chất lượng và replay, thẻ dataset và báo cáo job huấn luyện.',
    evaluation: 'So luồng nhập thô với luồng có validation. Đưa lỗi mẫu vào dữ liệu để đo khả năng phát hiện, tốc độ xử lý và khả năng tạo lại đúng split, manifest.',
  },
  CP25: {
    summary: 'Điều phối nhiều robot giao hàng trong kho mô phỏng để phân việc và xử lý khi chúng chặn đường nhau.',
    purpose: 'Khi hai robot cùng đến một lối hẹp hoặc tài nguyên dùng chung, chọn robot gần nhất có thể gây kẹt lối đi. Bài này nghiên cứu cách phân công và phối hợp phương tiện ở cấp đội xe.',
    goals: [
      'Mô phỏng ít nhất hai robot với hàng đợi nhiệm vụ và cơ chế chia sẻ lối đi hoặc điểm phục vụ.',
      'Viết logic phân công, phát hiện bế tắc và thử cách thoát bế tắc trong cùng các tình huống.',
    ],
    deliverable: 'Mô phỏng đội robot, bộ lập lịch, timeline từng nhiệm vụ và demo phục hồi bế tắc.',
    evaluation: 'So cách giao việc cho robot gần nhất với cách có điều phối. Đo thời gian hoàn thành cả lô, số nhiệm vụ mỗi đơn vị thời gian, số bế tắc và tỷ lệ phục hồi.',
  },
  CP26: {
    summary: 'Kiểm tra robot còn làm được nhiệm vụ trong mô phỏng khi điều kiện khác giả định, rồi lập danh sách cần xác minh trước khi thử phần cứng.',
    purpose: 'Một policy có thể hoạt động ổn định trong mô phỏng chuẩn nhưng nhạy với nhiễu cảm biến, độ trễ hay sai số hiệu chuẩn. Bài này giúp tìm các giả định dễ vỡ và chuẩn bị bước kiểm thử tiếp theo.',
    goals: [
      'Thay đổi có kiểm soát các tham số môi trường, nhiễu và độ trễ để đo độ nhạy của hệ thống.',
      'Xác định giao diện phần cứng và checklist hiệu chuẩn, giới hạn vận hành, tình huống lỗi cần kiểm thử.',
    ],
    deliverable: 'Báo cáo khả năng chuyển môi trường, giao diện adapter và checklist. Nếu có lượt thử phần cứng, ghi bằng chứng trong báo cáo riêng.',
    evaluation: 'So điều kiện chuẩn với các điều kiện được biến thiên. Đo tỷ lệ thành công trên điều kiện mới, độ nhạy và phản ứng khi lỗi, kèm phạm vi kiểm chứng của từng kết quả.',
  },
  CP27: {
    summary: 'Thử policy học tăng cường cho nhiệm vụ waypoint hoặc khảo sát dân sự bằng UAV mô phỏng có giới hạn hành động.',
    purpose: 'Trong mô phỏng, có thể đánh giá một policy đã học điều chỉnh hướng đi thế nào khi điều kiện quan sát thay đổi. Bài này đối chiếu policy với nhiệm vụ bay cổ điển trên bài toán nhỏ và có thể lặp lại.',
    goals: [
      'Xác định tín hiệu quan sát, không gian hành động và giới hạn an toàn cho nhiệm vụ mô phỏng.',
      'Huấn luyện pilot với nhiều seed và chạy đánh giá cùng kịch bản với cách bay cổ điển.',
    ],
    deliverable: 'Cấu hình train/eval, demo mô phỏng, đường cong học và báo cáo các tình huống policy thất bại.',
    evaluation: 'Đo lượng dữ liệu cần để học, độ phủ nhiệm vụ, số lần vi phạm giới hạn và độ ổn định khi điều kiện mô phỏng thay đổi.',
  },
};

export function capstoneSearchText(capstone) {
  const { summary, purpose, goals, deliverable, evaluation } = capstoneDescriptions[capstone.id];
  return [capstone.id, capstone.title, capstone.scope, summary, purpose, ...goals, deliverable, evaluation].join(' ');
}
