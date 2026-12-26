import supplements from '@/lib/i18n/dictionaries/policy-supplements.json';
import { freePolicyBullets } from '@/components/shared/free-plans';
import type { LegalSection } from './legal-content';

export const policyUpdated = '26/12/2026';
export const securityUpdated = '26/12/2026';
export const refundUpdated = '26/12/2026';

export const refundSections: LegalSection[] = [
  { id: 'free-refunds', title: 'Chính sách riêng cho nhóm FREE', bullets: [freePolicyBullets[0], 'Điều kiện xóa xem /terms/#free-inactivity và /terms/#renewal-expiration.', freePolicyBullets[2], freePolicyBullets[3], 'Hoàn Credit không bao gồm khôi phục dữ liệu. Quyền lợi backup và phí lấy bản sao FREE còn tồn tại xem /security/#backup-restore.', freePolicyBullets[6]] },
  { title: '1. Nguyên tắc hoàn vào số dư Credit', bullets: [
    'Theo chính sách dịch vụ của STACloud, giao dịch đã hoàn tất không được hoàn bằng tiền mặt, chuyển khoản ngân hàng, ví điện tử hoặc cổng thanh toán bên ngoài. Ngoại lệ bắt buộc theo pháp luật áp dụng vẫn được thực hiện.',
    'Khoản hoàn trả hoặc bồi hoàn được chấp thuận được cộng vào số dư Credit của chính tài khoản Portal đã thanh toán tại portal.stacloud.eu.cc.',
    'STA Cloud đối chiếu giao dịch mua hoặc gia hạn đủ điều kiện theo số Credit thực trả sau giảm giá. Hoàn tài nguyên của server Custom khác với hoàn Credit của server Plan.',
    'Nếu chưa nhận khoản hoàn FREE, gửi mã giao dịch và chu kỳ bị ảnh hưởng qua ticket để đối soát.',
    'Credit hoàn dùng để mua mới, nâng cấp hoặc gia hạn dịch vụ, không hết hạn; không được rút thành tiền mặt, chuyển nhượng hay chuyển sang tài khoản khác.',
  ] },
  { id: 'paid-refunds', title: '2. Điều kiện xem xét', bullets: [
    'Khách chủ động yêu cầu xóa server trả phí ngoài nhóm FREE chỉ được xem xét hoàn khi yêu cầu refund hợp lệ trong 3 giờ đầu sau mua, có sự cố thuộc trách nhiệm STA Cloud hoặc điều kiện hoàn riêng đã công bố. Tự xóa server không tự động tạo yêu cầu hoàn Credit. Ngoài các điều kiện này, hủy vì không còn nhu cầu không được hoàn.',
    'Trong 3 giờ đầu kể từ thời điểm mua gói server trên Portal STA Cloud, khách hàng có thể yêu cầu hoàn Credit nếu chọn sai gói, gói không phù hợp nhu cầu hoặc mua nhầm. Khoản hoàn được cộng vào số dư Credit của chính tài khoản đã mua; không hoàn tiền mặt. Mốc 3 giờ được tính theo thời điểm gửi ticket hoặc email yêu cầu, không phải thời điểm đội ngũ phản hồi. Áp dụng cho gói server trả phí do STA Cloud trực tiếp cung cấp ngoài nhóm FREE; nhóm FREE theo chính sách riêng ở trên, sản phẩm ICS theo chính sách của ICS.',
    'Dịch vụ trả phí không khởi tạo thành công sau 24 giờ kể từ khi xác nhận thanh toán hợp lệ, trừ gói đặt trước đã công bố thời gian cấp phát 3 ngày hoặc thỏa thuận riêng.',
    'STACloud không còn tài nguyên hoặc không thể cấp phát đúng gói và khách hàng không đồng ý phương án thay thế.',
    'Trong 48 giờ đầu sau kích hoạt dịch vụ trả phí theo tháng, khách hàng có thể yêu cầu hủy khi dịch vụ không đáp ứng thông số kỹ thuật đã công bố. Các chu kỳ khác áp dụng điều kiện cấp phát và SLA tương ứng, không mặc nhiên có thời gian dùng thử 48 giờ.',
    'Gián đoạn thuộc trách nhiệm hạ tầng STACloud được xử lý theo phạm vi, loại trừ và tỷ lệ trong SLA.',
  ] },
  { title: '3. Cách tính số Credit được hoàn', paragraphs: [
    'Yêu cầu chọn sai gói, mua nhầm hoặc không phù hợp nhu cầu được gửi trong 3 giờ đầu: hoàn toàn bộ Credit thực trả cho gói server đủ điều kiện, không khấu trừ theo ngày sử dụng. Các khoản phí riêng không thuộc diện hoàn và các trường hợp loại trừ tại mục 4 vẫn áp dụng. Công thức theo ngày bên dưới áp dụng cho các yêu cầu hoàn theo tỷ lệ khác.',
    'Credit hoàn = max(0, Credit thực trả − đơn giá ngày × số ngày đã sử dụng − phí thiết lập đặc biệt đã công bố và được chấp thuận trước). Đơn giá ngày = Credit thực trả / số ngày của chu kỳ gói đã mua.',
    'Thời gian sử dụng được tính từ kích hoạt đến thời điểm dừng dịch vụ được xác nhận, làm tròn lên ngày nguyên. Dịch vụ chưa kích hoạt do không thể cấp phát được hoàn toàn bộ Credit thực trả. Không khấu trừ ngày chờ cấp phát do lỗi STACloud.',
    'Công thức theo ngày chỉ dùng cho hồ sơ đủ điều kiện hoàn theo tỷ lệ; không tạo quyền hủy hoàn theo nhu cầu cá nhân sau mốc 3 giờ. Sự cố đủ điều kiện theo SLA và điều kiện hoàn riêng vẫn được xét riêng.',
    'Không hoàn hai lần cho cùng phần phí hoặc cùng thiệt hại. Cách tính bồi hoàn theo phần phí đủ điều kiện trong tháng được quy định tại /sla/#sla-credit.',
  ] },
  { title: '4. Các trường hợp không thuộc diện hoàn', bullets: [
    'Vi phạm đã xác minh như dùng máy chủ hoặc proxy để tấn công DDoS, mining, botnet, scan trái phép, mã độc, phishing, nội dung vi phạm pháp luật hoặc quyền hợp pháp của bên thứ ba.',
    'OpenClaw Beta và dịch vụ có giá thực trả 0 không có khoản thanh toán để hoàn. Nhóm FREE có thanh toán Credit áp dụng chính sách hoàn 100% riêng ở trên.',
    'Sự cố do cấu hình, phần mềm, plugin, script, thao tác xóa dữ liệu hoặc lộ thông tin đăng nhập thuộc phía khách hàng.',
    'Tên miền đã đăng ký, IP riêng đã kích hoạt, lưu lượng Shield đã tiêu thụ và các khoản thiết lập đặc biệt không thu hồi được.',
    'Mức giảm Partner tiêu chuẩn 10% không thuộc ngoại lệ này. Gói Partner được giảm trên 20% theo thỏa thuận riêng không thuộc chính sách hủy hoàn Credit theo nhu cầu; sự cố đủ điều kiện vẫn được xét theo SLA và thỏa thuận riêng.',
  ] },
  { title: '5. Gửi và xử lý yêu cầu', paragraphs: [
    'Tạo Ticket Discord chính thức hoặc gửi email stacloud.dev@gmail.com, kèm ID tài khoản Portal, mã giao dịch, tên gói, thời điểm mua và kích hoạt, thời điểm gửi yêu cầu, lý do và log/ảnh lỗi đã che mật khẩu, khóa API hoặc dữ liệu riêng tư.',
    'STACloud xem xét hồ sơ đầy đủ trong 24–48 giờ làm việc. Kết quả, cách tính và thời điểm ghi Credit được xác nhận qua ticket; thời gian xử lý không phải cam kết tự động chấp thuận.',
  ] },
];

export const securitySections: LegalSection[] = [
  { title: '1. Cách ly tài nguyên và bảo vệ mạng', paragraphs: [
    'Máy chủ được phân tách theo cơ chế ảo hóa hoặc container tùy gói và hạ tầng được cấp. Không cố truy cập hoặc can thiệp môi trường của khách hàng khác. Việc cách ly là biện pháp bảo vệ, không phải bảo đảm tuyệt đối rằng không thể có lỗ hổng.',
    'Khả năng Anti-DDoS phụ thuộc location và nhà cung cấp. VPS Oracle Cloud cần xác nhận tính năng bảo vệ theo cấu hình và khu vực; không cam kết miễn nhiễm mọi cuộc tấn công hoặc lọc lớp ứng dụng nếu gói không công bố tính năng đó.',
  ] },
  { title: '2. Quyền quản trị và truy cập hỗ trợ', bullets: [
    'Quyền root/SSH hoặc console được cung cấp theo loại dịch vụ; máy chủ container không mặc nhiên có quyền quản trị host hoặc máy vật lý.',
    'Kỹ thuật viên không tự ý xem nội dung mã nguồn, tệp tin hay cơ sở dữ liệu của khách hàng. Truy cập phục vụ hỗ trợ phải có yêu cầu được xác nhận qua ticket và chỉ trong phạm vi cần thiết.',
    'Can thiệp có thể được thực hiện để cô lập nguy cơ an ninh nghiêm trọng hoặc đáp ứng yêu cầu hợp lệ của cơ quan có thẩm quyền. Việc xử lý được giới hạn ở phạm vi cần thiết và thông báo khi được phép.',
    'Ưu tiên thông tin đăng nhập tạm thời. Khách hàng nên thu hồi quyền, thay mật khẩu và xoay khóa sau khi hỗ trợ kết thúc.',
  ] },
  { title: '3. Trách nhiệm bảo mật của khách hàng', bullets: [
    'Dùng mật khẩu riêng tối thiểu 12 ký tự; ưu tiên khóa SSH, xác thực nhiều yếu tố khi hệ thống có hỗ trợ và giới hạn cổng quản trị công khai.',
    'Cập nhật hệ điều hành, thư viện, plugin; bảo vệ token bot, khóa API, tệp .env và thông tin thanh toán. Không gửi bí mật vào nhóm chat công khai.',
    'Khách hàng chịu trách nhiệm với người được mình chia sẻ quyền. Báo ngay khi phát hiện truy cập lạ để phối hợp khóa phiên, cô lập và khôi phục.',
  ] },
  supplements.vi.security.find(section => section.id === "backup-restore")!,
  { title: '5. Báo cáo lỗ hổng và ứng phó sự cố', paragraphs: [
    'Báo cáo riêng qua stacloud.dev@gmail.com hoặc Ticket Discord. Cung cấp phạm vi, cách tái hiện và tác động; không tải dữ liệu khách hàng, phá hoại, gây gián đoạn hoặc công khai chi tiết khai thác khi chưa phối hợp xử lý.',
    'STACloud bảo vệ thông tin người báo cáo trong phạm vi vận hành và pháp luật cho phép. Báo cáo có giá trị có thể được xem xét thưởng Credit sau xác nhận; đây không phải cam kết thưởng tự động hoặc cho phép kiểm thử trái phép.',
  ] },
];



export const cookieSections: LegalSection[] = [
  { title: '1. Phạm vi và khái niệm', paragraphs: [
    'Cookie là dữ liệu nhỏ mà website lưu trên trình duyệt. Chính sách này phân biệt website công khai stacloud.eu.cc với Portal tại portal.stacloud.eu.cc. Cơ chế lưu trữ phụ thuộc chức năng thực tế đang được bật trên từng hệ thống.',
  ] },
  { title: '2. Cookie thiết yếu và an ninh', bullets: [
    'Portal có thể dùng cookie phiên đăng nhập và token CSRF để xác thực, duy trì phiên và bảo vệ thao tác tài khoản. Thời hạn cụ thể theo cấu hình phiên của Portal.',
    'Khi Cloudflare Challenge/Turnstile được bật, nhà cung cấp có thể xử lý tín hiệu an ninh hoặc cookie xác minh như cf_clearance. Không phải mọi lần truy cập đều tạo loại cookie này.',
    'Chặn cookie thiết yếu có thể làm đăng nhập hoặc xác minh thất bại. Website giới thiệu và các văn bản công khai vẫn có thể đọc mà không cần tài khoản.',
  ] },
  { title: '3. Tùy chọn giao diện và phân tích', paragraphs: [
    'Bộ lọc catalog và bảng giá trên website công khai hiện được giữ trong bộ nhớ của trang, không cần cookie để lưu lựa chọn. Tải lại trang có thể đặt lại bộ lọc.',
    'Nếu công cụ phân tích hiệu năng được bật ở lớp hạ tầng, công cụ đó có thể nhận dữ liệu kỹ thuật như URL, trình duyệt, thời gian tải và lỗi. Không mặc nhiên coi mọi công cụ phân tích là dùng cookie hoặc mọi dữ liệu là ẩn danh.',
    'Khi triển khai cookie phân tích hoặc tùy chọn không thiết yếu cần sự đồng ý, STACloud sẽ cung cấp cơ chế lựa chọn phù hợp trước khi kích hoạt. Trang chính sách này không tự cấp sự đồng ý thay người dùng.',
  ] },
  { title: '4. Kiểm soát và xóa dữ liệu trình duyệt', paragraphs: [
    'Trong Chrome, Firefox, Safari hoặc Edge, mở phần Quyền riêng tư/Dữ liệu trang web, tìm stacloud.eu.cc và portal.stacloud.eu.cc để xem, chặn hoặc xóa cookie và dữ liệu lưu trữ. Sau khi xóa, bạn có thể phải đăng nhập hoặc xác minh lại.',
    'Cài đặt chặn cookie bên thứ ba và cửa sổ riêng tư có thể giới hạn một số tích hợp. Chỉ đăng nhập trên domain Portal chính thức.',
  ] },
  { title: '5. Liên hệ và chính sách liên quan', paragraphs: [
    'Gửi câu hỏi qua Ticket Discord hoặc stacloud.dev@gmail.com. Nội dung thu thập, sử dụng và chia sẻ dữ liệu được giải thích thêm tại Chính sách quyền riêng tư; biện pháp bảo vệ máy chủ nằm trong Điều khoản bảo mật.',
  ] },
];

refundSections.push(...supplements.vi.refund);
securitySections.push(...supplements.vi.security.filter(section => section.id !== "backup-restore"));
cookieSections.push(...supplements.vi.cookies);
