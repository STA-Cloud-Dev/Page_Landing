import supplements from '@/lib/i18n/dictionaries/policy-supplements.json';
import expiryPolicy from '@/lib/i18n/dictionaries/server-expiry.json';

export type LegalSubsection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalSection = {
  id?: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: LegalSubsection[];
  examples?: { caption: string; headers: string[]; rows: string[][] };
};

export const termsLastUpdated = '26/12/2026';
export const legalLastUpdated = '26/12/2026';
export const slaLastUpdated = '26/12/2026';
export const partnerLastUpdated = '26/12/2026';

export const termsSections: LegalSection[] = [
  { title: 'Phạm vi dịch vụ nhóm FREE', bullets: ["Free DEV và Free Gamming + AI dành cho tài khoản đã xác minh, Free Forever, giá 0 Credit / chu kỳ quản lý 5 ngày và gia hạn 0đ. Cấu hình có thể thay đổi trong tương lai.", "Quy định Activity, xóa server không hoạt động và gia hạn/hết hạn được nêu trong các mục tương ứng của Điều khoản này.", "Điều kiện và số Credit được hoàn của nhóm FREE xem Chính sách hoàn Credit tại /refund/. Quyền lợi sao lưu, bảo toàn dữ liệu và phí lấy bản sao còn tồn tại xem Bảo mật máy chủ tại /security/."] },
  {
    title: '1. Thanh toán',
    bullets: [
      'Dịch vụ sẽ được kích hoạt sau khi chúng tôi nhận đủ thanh toán của bạn.',
      'Chính sách thanh toán và hoàn trả được quy định tại /refund. STACloud không hỗ trợ hoàn tiền mặt về ngân hàng hoặc ví điện tử; khoản hoàn trả hợp lệ được cộng vào số dư Credit Portal, trừ trường hợp pháp luật bắt buộc khác.',
      'Chúng tôi có thể giới hạn hoặc tạm ngưng dịch vụ miễn phí hoặc trả phí nếu phát hiện hành vi lạm dụng.',
    ],
  },
  {
    title: '2. Chấm dứt dịch vụ',
    bullets: [
      'STA Cloud có thể tạm ngưng hoặc chấm dứt tài khoản theo quy định vi phạm, an ninh và quy trình khóa dịch vụ/khiếu nại đã công bố trong Điều khoản này.',
      'Nếu tài khoản của bạn bị chấm dứt, bạn sẽ mất quyền truy cập và dữ liệu của bạn có thể bị xóa.',
    ],
  },
  {
    title: '3. Trách nhiệm pháp lý và bảo đảm',
    bullets: [
      'Dịch vụ được cung cấp theo hiện trạng và theo khả năng sẵn có. Chúng tôi không thể bảo đảm dịch vụ sẽ luôn hoàn hảo hoặc không bị gián đoạn.',
      'Trách nhiệm dữ liệu và giới hạn hỗ trợ thực hiện theo Bảo mật máy chủ tại /security/. Quy định này không loại bỏ quyền hoàn Credit hoặc bồi hoàn SLA đủ điều kiện đã công bố tại /refund/ và /sla/.',
    ],
  },
  {
    id: 'account-policy',
    title: '4. Tài khoản & trách nhiệm sử dụng',
    bullets: [
      'Mỗi người chỉ được đăng ký và sử dụng 01 tài khoản STA Cloud, trừ trường hợp được đội ngũ chấp thuận trước. Không tạo hoặc sử dụng nhiều tài khoản để nhận thêm ưu đãi, vượt giới hạn gói FREE, né giới hạn tài nguyên hoặc tránh quyết định khóa tài khoản.',
      'Tài khoản Partner riêng do STA Cloud cấp qua ticket là ngoại lệ được chấp thuận trước. Partner không tự đăng ký thêm tài khoản hoặc dùng tài khoản này để nhận thêm slot FREE.',
      'Quy định 01 tài khoản không đồng nghĩa chỉ được mua 01 server. Số server và số lần mua áp dụng theo giới hạn của từng gói.',
      'Khi có dấu hiệu nhiều tài khoản cùng một người, STA Cloud có thể tạm hạn chế các tài khoản liên quan để xác minh. Không coi việc trùng IP là đủ bằng chứng vi phạm, vì người cùng nhà, ký túc xá hoặc công ty có thể dùng chung mạng.',
      'Trường hợp xác nhận cố tình vi phạm quy định nhiều tài khoản có thể bị khóa các tài khoản và dịch vụ liên quan. Chủ tài khoản có thể gửi ticket yêu cầu kiểm tra lại nếu cho rằng xử lý nhầm, theo quy trình khóa dịch vụ và khiếu nại.',
      'Bạn có trách nhiệm giữ an toàn cho tài khoản của mình.',
      'Chúng tôi không chịu trách nhiệm cho các truy cập trái phép do mật khẩu yếu hoặc do sự bất cẩn của người dùng.',
      'Nếu bạn cho rằng có người đang sử dụng tài khoản của mình mà không được phép, hãy liên hệ với chúng tôi ngay lập tức.',
    ],
  },
  {
    title: '5. Sử dụng dịch vụ',
    bullets: [
      'Không thực hiện bất kỳ hành vi nào gây nghẽn mạng hoặc ảnh hưởng tiêu cực tới người dùng khác.',
      'Các tài khoản vi phạm quy định này hoặc gây rủi ro cho hệ thống có thể bị tạm ngưng vĩnh viễn mà không cần thông báo thêm.',
    ],
  },
  {
    title: '6. Quy định về nội dung',
    bullets: [
      'Không được phép đăng tải nội dung bất hợp pháp, vi phạm bản quyền, khiêu dâm hoặc phỉ báng.',
      'Chúng tôi có thể yêu cầu bạn hỗ trợ xác minh một số nội dung khi cần thiết.',
      'Nếu bạn không hợp tác, chúng tôi có thể hạn chế nội dung hoặc tài khoản của bạn.',
    ],
  },
  {
    title: '7. Fair Use: Điều gì được phép và điều gì không',
    paragraphs: [
      'Thông báo Fair Use: Tất cả các gói trả phí đều áp dụng chính sách sử dụng hợp lý. Vui lòng sử dụng ở mức phù hợp và không ảnh hưởng tới chất lượng dịch vụ của người khác.',
    ],
    subsections: [
      {
        title: '7.1 Những gì được phép',
        bullets: [
          'Tuân thủ pháp luật: Sử dụng dịch vụ hợp pháp và có trách nhiệm.',
          'Công bằng: Không chiếm dụng quá mức tài nguyên hoặc gây ảnh hưởng đến hiệu năng hay bảo mật của người khác.',
          'Tôn trọng: Tôn trọng nền tảng, đội ngũ vận hành và cộng đồng của chúng tôi.',
        ],
      },
      {
        title: '7.2 Những gì không được phép',
        bullets: [
          'Lạm dụng tài nguyên: Không sử dụng băng thông quá mức, gây quá tải máy chủ hoặc làm gián đoạn mạng lưới của chúng tôi.',
          'Bot và công cụ trái phép: Không sử dụng spam bot, selfbot, crypto-mining, tunnel hoặc proxy trái quy định tại mục Quy định về Tunnel, Proxy, VPN và Remote Access, hay bất kỳ công cụ nào gây quá tải cho máy chủ hoặc mạng, đặc biệt trên gói miễn phí.',
          'Bot game trên free tier: Free Fire Bot và Minecraft Bot không được phép trên gói miễn phí.',
          'Mã bị làm rối: Không được tải lên hoặc chạy mã bị obfuscate, mã hóa hoặc cố tình làm cho khó đọc trên free tier.',
        ],
      },
      {
        title: '7.3 Quy định về nội dung',
        bullets: [
          'Không được phép có nội dung bị cấm: Nội dung bất hợp pháp, độc hại hoặc phản cảm đều không được chấp nhận.',
          'Gỡ bỏ nội dung: STACloud có quyền gỡ bỏ bất kỳ nội dung nào vi phạm các quy định này hoặc quyền của bên thứ ba.',
        ],
      },
      {
        title: '7.4 Bảo mật',
        bullets: [
          'Giữ an toàn cho hệ thống: Không hack, không phát tán mã độc và không truy cập trái phép.',
          'Nếu bạn phát hiện lỗ hổng bảo mật, vui lòng báo cho chúng tôi.',
        ],
      },
      {
        title: '7.5 Thực thi',
        bullets: [
          'Giám sát: Chúng tôi có thể giám sát việc sử dụng để giữ môi trường công bằng và an toàn.',
          'Phát hiện lạm dụng tự động: Chúng tôi sử dụng hệ thống tự động để phát hiện hành vi lạm dụng như crypto mining, selfbot hoặc lạm dụng proxy. Tài khoản và máy chủ có thể bị hạn chế tạm thời để bảo vệ hệ thống khi bị gắn cờ; khách hàng có thể yêu cầu kiểm tra lại kết quả. Hãy bảo đảm script của bạn tuân thủ quy định.',
          'Hợp tác từ người dùng: Vui lòng hỗ trợ nếu chúng tôi cần điều tra một vấn đề nào đó.',
          'Vi phạm: Chúng tôi có thể gỡ bỏ nội dung, tạm ngưng hoặc chấm dứt tài khoản nếu các quy định này bị vi phạm.',
        ],
      },
      {
        title: '7.6 Điều khoản riêng cho hosting FREE',
        bullets: [
          'STA Cloud Free Gamming + AI: 75% CPU, 2048 MB RAM, 3072 MB ổ đĩa. STA Cloud Free DEV: 50% CPU, 1024 MB RAM, 1024 MB ổ đĩa. Cả hai đều Free Forever, không thu phí; cấu hình có thể điều chỉnh trong tương lai.',
          'Free DEV và Free Gamming + AI có giá 0 Credit. Các gói cộng đồng khác trong nhóm FREE áp dụng mức Credit công bố trên Portal.',
          'Slot FREE mở ngày 1 và 15 hằng tháng theo giờ Việt Nam; xem giờ mở, số slot trên Portal hoặc kênh chính thức. Có thể tạo ticket Discord để được hỗ trợ.',
          'Hosting FREE không bao gồm backup hoặc bảo đảm dữ liệu. Nếu còn bản sao có thể cung cấp, phí lấy backup là 5.000 Credit/GB, làm tròn lên mỗi GB bắt đầu, theo ticket. Người dùng phải tự giữ bản sao độc lập.',
          'Nghiêm cấm DDoS, mining, scan port, botnet, mã độc, nội dung độc hại hoặc vi phạm pháp luật. Tài khoản có vi phạm nghiêm trọng đã được xác minh bị khóa vĩnh viễn và không hỗ trợ mở lại; chủ tài khoản có thể yêu cầu kiểm tra lại nếu cho rằng quyết định nhầm lẫn.',
        ],
      },
    ],
  },
  {
    title: '8. Thay đổi điều khoản',
    paragraphs: [
      'Việc cập nhật và áp dụng điều khoản tuân theo mục Hiệu lực và thông báo thay đổi bên dưới; quy định riêng chỉ được ưu tiên trong đúng phạm vi.',
    ],
  },
  {
    title: '9. Dịch vụ miễn phí và Free Forever',
    bullets: [
      'Free Forever mô tả chính sách giá 0 Credit của hosting FREE tại thời điểm công bố, không phải cam kết tài nguyên vô hạn hoặc không bao giờ thay đổi cấu hình.',
      'STACloud có thể giới hạn số lượng plan, thời gian cấp phát hoặc tạm dừng đăng ký mới khi hạ tầng không còn đủ tài nguyên.',
      'Dịch vụ miễn phí không thuộc phạm vi bồi hoàn SLA và được cung cấp theo khả năng hiện có. Điều kiện bản sao dữ liệu còn tồn tại được quy định riêng tại /security/.',
    ],
  },
  {
    title: '10. Hạ tầng trong nước và ngoài nước',
    bullets: [
      'Dịch vụ hosting được cấp theo khu vực và slot đã xác nhận, gồm Hà Nội, TP. Hồ Chí Minh, Singapore hoặc khu vực phù hợp từng gói. Danh mục region Oracle không phải cam kết tồn kho; VPS/GPU do ICS cung cấp.',
      'Các dịch vụ trả phí đủ điều kiện tại cả location trong nước và ngoài nước có mục tiêu uptime tối thiểu 99% theo tháng, theo phạm vi và loại trừ của SLA.',
      'Độ trễ phụ thuộc khoảng cách địa lý, tuyến mạng, nhà mạng người dùng và trạng thái Internet quốc tế; ping hiển thị trên website chỉ mang tính tham khảo.',
    ],
  },
  {
    title: '11. Dịch vụ và liên kết bên thứ ba',
    bullets: [
      'Portal, Discord, Zalo, Messenger, DNS, domain, API AI hoặc dịch vụ nhà cung cấp hạ tầng có thể chịu điều khoản và sự cố riêng của bên thứ ba.',
      'STACloud không kiểm soát và không chịu trách nhiệm cho nội dung, thời gian hoạt động hoặc thay đổi chính sách của nền tảng bên thứ ba.',
    ],
  },
  {
    title: '12. Liên hệ',
    paragraphs: ['Nếu cần hỗ trợ, vui lòng liên hệ qua email: stacloud.dev@gmail.com hoặc ticket Discord chính thức.'],
  },
];

termsSections.push({ id: 'renewal-expiration', title: 'Gia hạn, hết hạn và xóa server', bullets: [expiryPolicy.vi.text, 'Server có thể bị dừng và tạm ngưng ngay khi hết hạn. Mốc 3 ngày là thời hạn trước khi xóa, không phải thời gian được sử dụng miễn phí.', 'Quy tắc không có Activity sau 1 giờ chỉ áp dụng nhóm FREE, theo mục Server FREE — Activity và xóa server bên dưới.', 'Điều kiện hoàn Credit khi xóa server xem /refund/; quyền lợi sao lưu và yêu cầu lấy dữ liệu xem /security/.'] });

export const privacySections: LegalSection[] = [
  {
    title: '1. Thông tin chúng tôi thu thập',
    bullets: [
      'Thông tin tài khoản và liên hệ như email, tên người dùng, cũng như các thông tin bạn cung cấp khi tạo tài khoản hoặc liên hệ hỗ trợ.',
      'Thông tin thanh toán và giao dịch cần thiết để kích hoạt dịch vụ và xác nhận thanh toán. Tùy phương thức thanh toán, một phần dữ liệu thanh toán có thể được xử lý bởi nhà cung cấp bên thứ ba thay vì được chúng tôi lưu trữ trực tiếp.',
      'Thông tin kỹ thuật và vận hành như địa chỉ IP, trình duyệt hoặc thiết bị, thời gian truy cập, nhật ký sử dụng, ticket hỗ trợ và dữ liệu cấu hình liên quan đến dịch vụ.',
    ],
  },
  {
    title: '2. Cách chúng tôi sử dụng thông tin',
    bullets: [
      'Để cung cấp, kích hoạt, vận hành và cải thiện dịch vụ.',
      'Để xử lý thanh toán, ngăn chặn lạm dụng và duy trì tính ổn định cũng như bảo mật của hệ thống.',
      'Để liên hệ với bạn về hỗ trợ, thông báo quan trọng, vấn đề tài khoản và cập nhật dịch vụ.',
    ],
  },
  {
    title: '3. Chia sẻ thông tin',
    bullets: [
      'Chúng tôi không bán thông tin cá nhân của bạn.',
      'Chúng tôi có thể chia sẻ một phần thông tin với nhà cung cấp dịch vụ hoặc đối tác hạ tầng khi việc đó là cần thiết để vận hành dịch vụ, xử lý thanh toán hoặc điều tra lạm dụng.',
      'Chúng tôi có thể tiết lộ thông tin nếu pháp luật yêu cầu, để thực thi quy định, hoặc để bảo vệ nền tảng, người dùng và quyền lợi của chúng tôi.',
    ],
  },
  {
    title: '4. Thời gian lưu trữ dữ liệu',
    bullets: [
      'Chúng tôi lưu giữ thông tin trong khoảng thời gian hợp lý cần thiết để cung cấp dịch vụ, tuân thủ nghĩa vụ pháp lý, giải quyết tranh chấp và thực thi chính sách.',
      'Nếu tài khoản hoặc dịch vụ bị chấm dứt, dữ liệu liên quan có thể bị xóa mà không cần thông báo thêm, dù một số log hoặc bản sao lưu có thể còn tồn tại tạm thời.',
    ],
  },
  {
    title: '5. Bảo mật',
    bullets: [
      'Chúng tôi áp dụng các biện pháp hợp lý để giúp bảo vệ thông tin của bạn, nhưng không có dịch vụ trực tuyến nào có thể được bảo đảm an toàn tuyệt đối.',
      'Bạn có trách nhiệm bảo vệ thông tin đăng nhập tài khoản của mình và tự duy trì bản sao lưu dữ liệu khi cần.',
    ],
  },
  {
    title: '6. Cookie và công nghệ tương tự',
    bullets: [
      'Chi tiết cookie thiết yếu, an ninh, phân tích và cách kiểm soát được công bố tại /cookies. Bộ lọc trên website công khai hiện dùng bộ nhớ trang, không dùng cookie để ghi nhớ lựa chọn.',
      'Quyền truy cập nội dung máy chủ để hỗ trợ, ứng phó sự cố hoặc đáp ứng yêu cầu hợp lệ được giới hạn theo /security. STACloud không chủ động thu thập nội dung mã nguồn và cơ sở dữ liệu bên trong máy chủ cho hoạt động tiếp thị.',
    ],
  },
  {
    title: '7. Trách nhiệm của người dùng',
    bullets: [
      'Vui lòng cung cấp thông tin chính xác và giữ cho thông tin tài khoản luôn được cập nhật.',
      'Không tải lên hoặc chạy nội dung vi phạm Điều khoản dịch vụ hoặc pháp luật hiện hành.',
      'Bạn vẫn chịu trách nhiệm đối với dữ liệu và nội dung mà bạn lưu trữ hoặc xử lý thông qua dịch vụ của chúng tôi.',
    ],
  },
  {
    title: '8. Quyền và yêu cầu của bạn',
    bullets: [
      'Bạn có thể liên hệ để yêu cầu truy cập, chỉnh sửa hoặc xóa thông tin của mình, tùy thuộc vào yêu cầu pháp lý, bảo mật và vận hành.',
      'Chúng tôi có thể cần xác minh danh tính của bạn trước khi xử lý một số yêu cầu nhất định.',
    ],
  },
  {
    title: '9. Quyền riêng tư của trẻ em',
    paragraphs: [
      'Dịch vụ của chúng tôi không dành cho trẻ em nếu không có sự cho phép hoặc giám sát phù hợp. Nếu bạn cho rằng chúng tôi đã thu thập thông tin cá nhân của trẻ em một cách không phù hợp, vui lòng liên hệ để chúng tôi xem xét và xử lý.',
    ],
  },
  {
    title: '10. Hạ tầng và truyền dữ liệu theo khu vực',
    bullets: [
      'Tùy dịch vụ, dữ liệu kỹ thuật có thể được xử lý hoặc lưu trữ tại Việt Nam, Singapore, Hong Kong, Thái Lan, EU, Canada hoặc khu vực của nhà cung cấp hạ tầng.',
      'Việc truyền dữ liệu giữa các khu vực chỉ được thực hiện khi cần cho vận hành, hỗ trợ, bảo mật hoặc cung cấp dịch vụ người dùng đã chọn.',
      'Người dùng chịu trách nhiệm bảo đảm dữ liệu tải lên được phép lưu trữ và xử lý tại location đã đăng ký.',
    ],
  },
  {
    title: '11. Phát hiện lạm dụng và xử lý tự động',
    bullets: [
      'STACloud có thể dùng hệ thống tự động để phân tích log kỹ thuật, mức sử dụng tài nguyên và dấu hiệu DDoS, mining, botnet, scan port, malware hoặc hành vi bất thường.',
      'Kết quả tự động có thể dẫn đến giới hạn tạm thời để bảo vệ hệ thống; người dùng có thể tạo ticket để yêu cầu kiểm tra lại.',
    ],
  },
  {
    title: '12. Dịch vụ bên thứ ba',
    bullets: [
      'Discord, Zalo, Messenger, nhà cung cấp thanh toán, DNS, domain và hạ tầng upstream có chính sách quyền riêng tư riêng.',
      'Khi truy cập liên kết bên thứ ba, dữ liệu của bạn được xử lý theo chính sách của nền tảng đó và nằm ngoài quyền kiểm soát trực tiếp của STACloud.',
    ],
  },
  {
    title: '13. Thay đổi chính sách này',
    paragraphs: [
      'Chúng tôi có thể cập nhật Chính sách quyền riêng tư này bất kỳ lúc nào. Việc bạn tiếp tục sử dụng dịch vụ sau khi có thay đổi đồng nghĩa với việc bạn chấp nhận phiên bản đã cập nhật.',
    ],
  },
  {
    title: '14. Liên hệ',
    paragraphs: ['Nếu bạn có câu hỏi về Chính sách quyền riêng tư này, vui lòng liên hệ: stacloud.dev@gmail.com.'],
  },
];

export const slaSections: LegalSection[] = [
  {
    title: '1. Phạm vi áp dụng',
    paragraphs: [
      'SLA này áp dụng cho các dịch vụ trả phí do STACloud trực tiếp vận hành và cấp phát cho khách hàng, bao gồm các gói compute trả phí và quyền truy cập panel đi kèm dịch vụ đó.',
    ],
    bullets: [
      'Không áp dụng cho các gói miễn phí như hosting FREE, OpenClaw Beta hoặc bất kỳ dịch vụ community nào được ghi chú là free/sponsored.',
      'Không áp dụng cho Discord, Zalo, email support hoặc các nền tảng cộng đồng của bên thứ ba.',
      'SLA chỉ áp dụng cho thời gian sau khi dịch vụ đã được kích hoạt hợp lệ và thanh toán đầy đủ.',
    ],
  },
  {
    title: '2. Cam kết uptime',
    bullets: [
      'STACloud cam kết mục tiêu uptime hàng tháng tối thiểu 99% cho các dịch vụ trả phí đủ điều kiện tại location trong nước và ngoài nước.',
      'Uptime tháng = (thời gian dịch vụ đủ điều kiện trong tháng − thời gian gián đoạn hợp lệ) / thời gian dịch vụ đủ điều kiện trong tháng × 100%.',
      'Nếu sự cố kéo dài qua hai tháng, xét tính liên tục của toàn bộ sự cố trước rồi chia thời gian gián đoạn thực tế cho từng tháng.',
      'Downtime hợp lệ là khoảng thời gian dịch vụ không thể truy cập do lỗi phía STACloud kéo dài liên tục từ 5 phút trở lên.',
    ],
  },
  {
    title: '3. Bảo trì và gián đoạn có kế hoạch',
    bullets: [
      'Các đợt bảo trì có kế hoạch sẽ được thông báo trước khi có thể, thông qua portal, ticket hoặc kênh cộng đồng phù hợp.',
      'Bảo trì khẩn cấp có thể được thực hiện mà không cần báo trước nếu việc trì hoãn gây rủi ro cho hệ thống hoặc dữ liệu.',
      'Thời gian bảo trì có kế hoạch hoặc bảo trì khẩn cấp hợp lý sẽ không được tính vào downtime hợp lệ của SLA.',
    ],
  },
  {
    title: '4. Trường hợp loại trừ',
    bullets: [
      'Lỗi do cấu hình, mã nguồn, container, game server, bot hoặc ứng dụng của chính người dùng.',
      'Sự cố do hành vi lạm dụng, vượt fair use, vi phạm Terms of Service hoặc bị tạm ngưng vì lý do bảo mật/vận hành.',
      'Sự cố từ nhà cung cấp upstream, mạng Internet công cộng, DNS bên thứ ba, tấn công DDoS quy mô lớn, hoặc sự kiện bất khả kháng.',
      'Mất dữ liệu, lỗi backup hoặc gián đoạn phát sinh trên các gói miễn phí, sponsored hoặc tester.',
    ],
  },
  {
    title: '5. Yêu cầu kiểm tra SLA',
    bullets: [
      'Nếu cho rằng dịch vụ đã vi phạm SLA, bạn cần mở ticket hoặc gửi email trong vòng 7 ngày kể từ thời điểm sự cố kết thúc.',
      'Yêu cầu cần nêu rõ dịch vụ bị ảnh hưởng, khung thời gian xảy ra sự cố, mức độ tác động và thông tin để STACloud đối chiếu log.',
      'STACloud có quyền xác minh lại log hệ thống trước khi xác nhận một yêu cầu SLA.',
    ],
  },
  {
    id: 'sla-credit', title: '6. Bồi hoàn SLA vào ví Credit',
    paragraphs: [
      'Nếu vi phạm SLA được xác nhận, khoản service credit được cộng vào số dư Credit của tài khoản Portal đã thanh toán, theo quy trình xác minh tại /refund; không quy đổi thành tiền mặt, trừ trường hợp pháp luật bắt buộc khác.',
    ],
    bullets: [
      'Với từng dịch vụ, lấy phí thực trả sau giảm giá của mỗi chu kỳ nhân với thời gian đủ điều kiện trong tháng rồi chia cho toàn bộ thời lượng chu kỳ. Cộng các phần phí này để tính giá trị dịch vụ trong tháng, kể cả gói 12 hoặc 28 ngày.',
      'Nhân giá trị dịch vụ trong tháng với tỷ lệ tương ứng. Uptime từ 99% trở lên được bồi hoàn 0%, từ 98% đến dưới 99% được 10%, từ 95% đến dưới 98% được 25%, dưới 95% được 50%.',
      'Ví dụ, nếu 14 ngày của gói 28 ngày thuộc tháng đang xét và uptime đạt 97%, khoản bồi hoàn cho phần này bằng 25% của nửa phí chu kỳ.',
      'Không bồi hoàn hai lần cho cùng sự cố và khoản phí.',
      'Tổng service credit tối đa cho một chu kỳ không vượt quá phí của chính chu kỳ đó.',
    ],
  },
  {
    title: '7. Giới hạn trách nhiệm',
    bullets: [
      'Service credit theo SLA là biện pháp khắc phục duy nhất cho downtime thuộc phạm vi SLA.',
      'SLA này không tạo ra nghĩa vụ hoàn tiền mặt và không thay thế các giới hạn trách nhiệm đã nêu trong Terms of Service.',
      'STACloud có thể cập nhật SLA này khi cần thiết để phù hợp với thay đổi hạ tầng hoặc chính sách vận hành.',
    ],
  },
  {
    title: '8. Liên hệ',
    paragraphs: [
      'Mọi yêu cầu liên quan đến SLA vui lòng liên hệ qua email stacloud.dev@gmail.com hoặc ticket support chính thức trên Discord của STACloud.',
    ],
  },
];

export const partnerSections: LegalSection[] = [
  {
    title: '1. Mục đích chương trình',
    paragraphs: [
      'STACloud Partner Program dành cho cộng đồng Discord, nhóm người dùng, máy chủ game, team phát triển, creator hoặc cá nhân có nhu cầu hợp tác lâu dài với STACloud.',
      'Khi tham gia chương trình, Partner đồng ý tuân thủ các điều khoản Partner này, Điều khoản dịch vụ, Chính sách quyền riêng tư, SLA và các thông báo vận hành chính thức của STACloud.',
      'Nếu có hợp đồng hoặc thỏa thuận riêng được STACloud xác nhận bằng văn bản, nội dung trong thỏa thuận riêng sẽ được ưu tiên áp dụng trong phạm vi có mâu thuẫn.',
    ],
  },
  {
    title: '2. Tư cách Partner',
    bullets: [
      'Cộng đồng đăng ký mới cần có trên 200 thành viên thực (từ 201 người) tại thời điểm xét duyệt và có bài đăng hoặc tương tác gần đây. Không tính bot, tài khoản giả hoặc tài khoản tạo chỉ để đạt ngưỡng.',
      'Gửi liên kết cộng đồng và thống kê tổng hợp về số thành viên, hoạt động gần đây qua ticket Discord chính thức. Không cần gửi danh sách thành viên, mật khẩu hay thông tin cá nhân không cần thiết.',
      'Đủ số lượng không đồng nghĩa được duyệt. STA Cloud thông báo và rà soát riêng với Partner hiện tại, không tự động thu hồi tư cách vì ngưỡng mới.',
      'Partner là bên hợp tác cộng đồng với STACloud, không mặc nhiên là nhân viên, đại lý pháp lý, nhà phân phối chính thức hoặc người đại diện có quyền cam kết thay STACloud.',
      'Partner không được tự ý sử dụng tên, logo, thương hiệu, hình ảnh hoặc thông tin dịch vụ của STACloud theo cách gây hiểu nhầm rằng Partner có quyền đại diện pháp lý cho STACloud.',
      'STACloud có quyền xét duyệt, từ chối hoặc thu hồi tư cách Partner dựa trên mức độ phù hợp, uy tín cộng đồng, lịch sử sử dụng dịch vụ và mức độ tuân thủ quy định.',
      'Tư cách Partner chỉ có hiệu lực sau khi được STACloud xác nhận qua ticket, Discord, email hoặc kênh liên hệ chính thức.',
    ],
  },
  {
    title: '3. Quyền lợi Partner',
    bullets: [
      'Partner được giảm 10% khi mua mới hoặc gia hạn hosting trả phí đủ điều kiện do STA Cloud trực tiếp cung cấp.',
      'Partner được ưu tiên hỗ trợ qua ticket hoặc kênh hỗ trợ riêng nếu STACloud có bố trí.',
      'Partner được ưu tiên tiếp nhận thông báo về thay đổi dịch vụ, bảo trì, chương trình thử nghiệm, thay đổi giá hoặc các gói mới.',
      'Partner có thể được hỗ trợ tư vấn cấu hình phù hợp cho VPS, server game, bot, web, proxy, OpenClaw hoặc các nhu cầu vận hành cộng đồng.',
      'Ưu tiên hỗ trợ không đồng nghĩa với cam kết xử lý ngay lập tức trong mọi trường hợp, nhất là khi sự cố đến từ nhà cung cấp hạ tầng, cấu hình người dùng, DDoS, lỗi phần mềm bên thứ ba hoặc vấn đề ngoài phạm vi kiểm soát hợp lý của STACloud.',
    ],
  },
  {
    id: 'partner-voucher', title: '4. Tài khoản và voucher Partner 10%',
    bullets: [
      'Khi muốn mua dịch vụ, Partner mở ticket chính thức để STA Cloud xác nhận và cấp một tài khoản Partner riêng. Sử dụng đúng tài khoản đã cấp cho các lần mua và gia hạn sau.',
      'Chỉ được dùng voucher Partner 10% trên tài khoản riêng do STA Cloud cấp. Không dùng trên tài khoản cá nhân, tài khoản của thành viên hoặc bất kỳ tài khoản nào khác. Không chia sẻ mã.',
      'Nhập voucher khi mua mới hoặc gia hạn gói đủ điều kiện. Kiểm tra mức giảm và số Credit phải trả trước khi xác nhận. Nếu giá chưa đúng, liên hệ qua ticket để đối soát.',
      'Ưu đãi 10% chỉ áp dụng cho phí gói hosting chính trên tài khoản Partner đã được duyệt.',
      'Ưu đãi không áp dụng cho nhóm FREE, OpenClaw Beta miễn phí, sản phẩm ICS, phí lấy backup, phí setup riêng, phí khôi phục dữ liệu, phí xử lý khẩn cấp, phụ phí tài nguyên, dịch vụ tùy chỉnh hoặc các khoản phí phát sinh khác nếu không có thỏa thuận trước.',
      'Ưu đãi không được cộng dồn với mã giảm giá, chương trình khuyến mãi hoặc thỏa thuận riêng khác, trừ khi STACloud xác nhận bằng văn bản.',
      'STACloud có quyền điều chỉnh danh sách dịch vụ được áp dụng ưu đãi nếu chi phí hạ tầng, chính sách nhà cung cấp hoặc tình trạng vận hành thay đổi.',
      'Ưu đãi Partner không có giá trị quy đổi thành tiền mặt, không hoàn lại và không chuyển nhượng cho bên thứ ba nếu chưa được STACloud đồng ý.',
    ],
  },
  {
    title: '5. Thanh toán và duy trì ưu đãi',
    bullets: [
      'Partner cần thanh toán đúng hạn để duy trì dịch vụ và ưu đãi.',
      'Nếu Partner thanh toán trễ, STACloud có quyền tạm dừng ưu đãi, tạm dừng dịch vụ hoặc chuyển dịch vụ về mức giá thông thường.',
      'Trường hợp Partner muốn áp dụng ưu đãi cho nhiều dịch vụ, STACloud có quyền yêu cầu xác minh rằng các dịch vụ đó phục vụ đúng mục đích hợp tác đã đăng ký.',
      'Các khoản phí đã thanh toán không mặc nhiên được hoàn lại nếu Partner vi phạm điều khoản, chấm dứt hợp tác hoặc ngừng sử dụng dịch vụ trước thời hạn.',
      'Mọi tranh chấp về hóa đơn, thời hạn, giá hoặc ưu đãi cần được gửi qua ticket trong thời gian hợp lý để STACloud kiểm tra log và lịch sử thanh toán.',
    ],
  },
  {
    title: '6. Trách nhiệm của Partner',
    bullets: [
      'Partner cần sử dụng dịch vụ đúng mục đích, đúng pháp luật và không gây ảnh hưởng đến hệ thống, người dùng khác hoặc uy tín của STACloud.',
      'Partner cần cung cấp thông tin chính xác khi mở ticket, gồm mã dịch vụ, mô tả lỗi, thời điểm phát sinh, log nếu có, ảnh chụp màn hình nếu cần và các bước đã thử.',
      'Partner có trách nhiệm tự backup dữ liệu quan trọng, đặc biệt với hosting FREE, dịch vụ miễn phí, Beta hoặc dịch vụ thử nghiệm.',
      'Partner không được công khai token, mật khẩu, thông tin đăng nhập, dữ liệu khách hàng, IP nhạy cảm, log riêng tư hoặc thông tin bảo mật trên kênh công cộng.',
      'Partner cần thông báo sớm cho STACloud nếu phát hiện lỗi bảo mật, lạm dụng tài nguyên, truy cập trái phép hoặc vấn đề có thể ảnh hưởng đến hạ tầng.',
    ],
  },
  {
    title: '7. Quy tắc tôn trọng và giao tiếp',
    bullets: [
      'Hai bên cần giữ thái độ tôn trọng, rõ ràng và hợp tác khi trao đổi.',
      'STACloud có quyền từ chối hỗ trợ ưu tiên nếu Partner hoặc thành viên đại diện có hành vi xúc phạm, đe dọa, spam ticket, gây áp lực không phù hợp hoặc đưa thông tin sai lệch.',
      'Partner không được kích động cộng đồng tấn công, phá hoại, review sai sự thật, spam hoặc gây rối nhằm ép STACloud xử lý ngoài phạm vi cam kết.',
      'Mọi tranh chấp nên được xử lý qua ticket hoặc kênh liên hệ chính thức trước khi công khai ra cộng đồng.',
      'Nếu Partner có nhiều người đại diện, Partner cần chỉ định đầu mối chính để tránh trùng lặp ticket, sai lệch thông tin hoặc yêu cầu mâu thuẫn.',
    ],
  },
  {
    title: '8. Hành vi bị cấm',
    bullets: [
      'Không dùng dịch vụ cho spam, phishing, scam, malware, botnet, DDoS, quét lỗ hổng trái phép, phát tán nội dung vi phạm pháp luật hoặc hoạt động gây hại đến hệ thống khác.',
      'Không bán lại dịch vụ STACloud dưới danh nghĩa chính thức nếu chưa có thỏa thuận reseller riêng.',
      'Không tự ý cam kết uptime, giá, chính sách hoàn tiền, thời gian xử lý hoặc quyền lợi ngoài những gì STACloud đã công bố.',
      'Không lợi dụng ưu đãi để gom dịch vụ cho người khác sử dụng sai mục đích, né giới hạn hoặc trục lợi.',
      'Không sử dụng dịch vụ để lưu trữ, phát tán hoặc xử lý dữ liệu mà Partner không có quyền hợp pháp để sử dụng.',
    ],
  },
  {
    title: '9. SLA hỗ trợ Partner',
    paragraphs: [
      'SLA hỗ trợ Partner là cam kết về thời gian phản hồi ban đầu, không phải cam kết thời gian xử lý hoàn tất. Thời gian phản hồi có thể thay đổi tùy mức độ sự cố, giờ online của đội ngũ và thông tin Partner cung cấp trong ticket.',
    ],
    subsections: [
      {
        title: 'P1 - Nghiêm trọng',
        bullets: [
          'Áp dụng khi dịch vụ trả phí không truy cập được hoàn toàn, nhiều người dùng bị ảnh hưởng và chưa có hướng khắc phục tạm thời.',
          'Thời gian phản hồi mục tiêu: 15-30 phút khi đội ngũ đang online.',
        ],
      },
      {
        title: 'P2 - Cao',
        bullets: [
          'Áp dụng khi dịch vụ hoạt động chập chờn, giảm hiệu năng rõ rệt hoặc ảnh hưởng một phần đến vận hành.',
          'Thời gian phản hồi mục tiêu: trong 2 giờ.',
        ],
      },
      {
        title: 'P3 - Trung bình',
        bullets: [
          'Áp dụng cho yêu cầu chỉnh cấu hình, kiểm tra lỗi không khẩn cấp, tư vấn vận hành hoặc hỗ trợ thông thường.',
          'Thời gian phản hồi mục tiêu: trong 24 giờ.',
        ],
      },
      {
        title: 'P4 - Thấp',
        bullets: [
          'Áp dụng cho câu hỏi chung, yêu cầu tư vấn, góp ý hoặc thay đổi không ảnh hưởng trực tiếp đến dịch vụ đang chạy.',
          'Thời gian phản hồi mục tiêu: trong 48 giờ.',
        ],
      },
    ],
  },
  {
    title: '10. Phạm vi SLA hỗ trợ',
    bullets: [
      'SLA hỗ trợ ưu tiên áp dụng cho dịch vụ trả phí ổn định và đủ điều kiện của Partner.',
      'SLA hỗ trợ ưu tiên không áp dụng cho hosting FREE, OpenClaw Beta miễn phí hoặc dịch vụ thử nghiệm, trừ khi STACloud có thông báo riêng.',
      'Các yêu cầu không có đủ thông tin, gửi sai kênh, gửi trùng lặp hoặc thay đổi nội dung liên tục có thể làm chậm thời gian xử lý.',
      'STACloud có thể hạ mức ưu tiên nếu sự cố được xác định đến từ cấu hình, mã nguồn, plugin, bot, game server, domain, DNS hoặc phần mềm bên thứ ba do Partner quản lý.',
    ],
  },
  {
    title: '11. SLA dịch vụ',
    bullets: [
      'STACloud cam kết mục tiêu uptime tối thiểu 99% theo tháng cho các dịch vụ trả phí đủ điều kiện tại location trong nước và ngoài nước.',
      'Uptime được tính dựa trên hệ thống giám sát của STACloud hoặc dữ liệu từ nhà cung cấp hạ tầng nếu có.',
      'Các trường hợp không tính là vi phạm SLA gồm bảo trì đã thông báo, lỗi từ nhà cung cấp hạ tầng, lỗi mạng quốc tế, DDoS, cấu hình sai từ phía người dùng, phần mềm người dùng gây treo máy, hành vi vi phạm điều khoản, sự cố bất khả kháng hoặc lỗi nằm ngoài phạm vi kiểm soát hợp lý của STACloud.',
      'Điều kiện và mức bồi hoàn áp dụng theo mục 6 của Cam kết SLA. Sau xác minh, Credit được cộng vào ví Portal của tài khoản đã thanh toán.',
    ],
  },
  {
    title: '12. Bảo trì và thay đổi hạ tầng',
    bullets: [
      'STACloud có thể bảo trì định kỳ hoặc khẩn cấp để đảm bảo an toàn, ổn định và hiệu năng hệ thống.',
      'Với bảo trì định kỳ, STACloud sẽ cố gắng thông báo trước qua Discord, website, ticket hoặc kênh liên hệ phù hợp.',
      'Với bảo trì khẩn cấp liên quan đến bảo mật, lỗi nghiêm trọng hoặc nguy cơ mất ổn định hệ thống, STACloud có thể thực hiện ngay mà không cần thông báo trước.',
      'Partner có trách nhiệm theo dõi thông báo và chủ động backup dữ liệu trước các thay đổi quan trọng nếu được thông báo.',
      'Việc thay đổi node, IP, location hoặc nhà cung cấp hạ tầng có thể được thực hiện khi cần thiết để duy trì dịch vụ, tối ưu chi phí hoặc xử lý rủi ro vận hành.',
    ],
  },
  {
    title: '13. Dữ liệu và backup',
    bullets: [
      'STACloud vận hành hạ tầng theo khả năng kỹ thuật hợp lý, nhưng Partner vẫn là bên chịu trách nhiệm chính với dữ liệu của mình.',
      'Partner cần duy trì bản backup riêng đối với dữ liệu quan trọng, bao gồm website, bot, server game, database, file cấu hình và dữ liệu người dùng.',
      'STACloud không chịu trách nhiệm với mất mát dữ liệu trên hosting FREE hoặc dịch vụ Beta.',
      'Với dịch vụ trả phí, STACloud sẽ hỗ trợ kiểm tra và khôi phục trong khả năng có thể, nhưng không cam kết khôi phục thành công nếu Partner không có backup hoặc dữ liệu đã bị ghi đè, xóa, mã hóa, lỗi do phần mềm hoặc lỗi do người dùng.',
      'Partner cần kiểm tra định kỳ khả năng khôi phục backup, vì việc có file backup nhưng không thể restore vẫn được xem là rủi ro vận hành của Partner.',
    ],
  },
  {
    title: '14. OpenClaw Beta',
    bullets: [
      'OpenClaw hiện là dịch vụ Beta miễn phí cho cộng đồng, vì vậy có thể thay đổi, giới hạn, tạm dừng hoặc gián đoạn trong quá trình thử nghiệm.',
      'OpenClaw hiện không cần domain riêng để sử dụng trong giai đoạn Beta miễn phí.',
      'Nếu cần hỗ trợ cấu hình hoặc xử lý sự cố OpenClaw, Partner hoặc người dùng có thể liên hệ qua Discord, Zalo hoặc Messenger Group.',
      'STACloud khuyến nghị chọn vị trí Singapore hoặc Việt Nam cho OpenClaw, đặc biệt với workload liên quan đến AI. Một số vị trí như Hong Kong có thể bị hạn chế bởi chính sách mạng hoặc dịch vụ bên thứ ba.',
      'OpenClaw Beta không nằm trong phạm vi uptime, bồi hoàn hoặc khôi phục dữ liệu của SLA Partner, trừ khi có thỏa thuận riêng.',
    ],
  },
  {
    title: '15. Bảo mật và xử lý lạm dụng',
    bullets: [
      'STACloud có quyền tạm khóa, giới hạn hoặc cô lập dịch vụ nếu phát hiện dấu hiệu gây hại, bị khai thác, phát tán mã độc, spam, DDoS, quét mạng trái phép hoặc ảnh hưởng nghiêm trọng đến hạ tầng.',
      'Trong trường hợp khẩn cấp, STACloud có thể hành động trước và thông báo sau để bảo vệ hệ thống và người dùng khác.',
      'Partner có trách nhiệm phối hợp cung cấp thông tin, xử lý mã độc, đổi mật khẩu, vá lỗi phần mềm hoặc gỡ bỏ nội dung vi phạm khi được yêu cầu.',
      'Nếu Partner không hợp tác hoặc tiếp tục để dịch vụ gây hại, STACloud có quyền chấm dứt hỗ trợ Partner và xử lý dịch vụ theo điều khoản sử dụng chung.',
      'Việc STACloud tạm khóa dịch vụ vì lý do bảo mật hoặc lạm dụng không được xem là vi phạm SLA.',
    ],
  },
  {
    title: '16. Thương hiệu và truyền thông',
    bullets: [
      'Partner có thể giới thiệu mình là Partner của STACloud sau khi được chấp thuận.',
      'Partner không được sử dụng thương hiệu STACloud cho nội dung sai lệch, gây hiểu nhầm, lừa đảo, quảng cáo quá mức hoặc cam kết vượt quá chính sách công bố.',
      'Nếu Partner đăng thông tin về giá, chương trình khuyến mãi hoặc quyền lợi, nội dung đó cần đúng với thông báo hiện hành của STACloud.',
      'STACloud có quyền yêu cầu chỉnh sửa hoặc gỡ nội dung nếu nội dung đó gây hiểu nhầm, ảnh hưởng đến uy tín thương hiệu hoặc không còn chính xác.',
      'Partner chỉ phải đặt logo hoặc liên kết STA Cloud khi hai bên đã thống nhất hình thức quảng bá.',
      'Partner không được dùng logo, ảnh, banner hoặc nội dung của STACloud cho mục đích thương mại ngoài phạm vi hợp tác nếu chưa được đồng ý.',
    ],
  },
  {
    title: '17. Bảo mật thông tin và dữ liệu cá nhân',
    bullets: [
      'Hai bên cần giữ bí mật các thông tin không công khai nhận được trong quá trình hợp tác, bao gồm thông tin tài khoản, thông tin kỹ thuật, giá riêng, cấu hình hệ thống, log, dữ liệu khách hàng và nội dung ticket.',
      'Partner cần có quyền hợp pháp khi thu thập, xử lý hoặc chuyển dữ liệu cá nhân của người dùng lên dịch vụ STACloud.',
      'Partner không được yêu cầu STACloud truy cập, xuất, chia sẻ hoặc xử lý dữ liệu của người dùng cuối nếu Partner không có căn cứ hợp lệ.',
      'STACloud có thể từ chối yêu cầu liên quan đến dữ liệu nếu yêu cầu đó thiếu căn cứ xác minh, có rủi ro vi phạm quyền riêng tư hoặc trái với quy định pháp luật hiện hành.',
    ],
  },
  {
    title: '18. Chuyển nhượng và bán lại',
    bullets: [
      'Không cho mượn tài khoản Partner hoặc dùng ưu đãi để mua hộ, bán lại dịch vụ khi chưa có thỏa thuận riêng được STA Cloud xác nhận.',
      'Partner không được chuyển nhượng tư cách Partner, ưu đãi Partner hoặc quyền hỗ trợ ưu tiên cho bên thứ ba nếu chưa có sự đồng ý của STACloud.',
      'Việc giới thiệu người dùng mới được khuyến khích, nhưng Partner không được tự thu tiền, tự cấp cam kết hoặc tự đứng ra bán lại dịch vụ STACloud nếu chưa có thỏa thuận reseller riêng.',
      'Nếu Partner vận hành cộng đồng nhiều thành viên, Partner vẫn chịu trách nhiệm với các dịch vụ đăng ký dưới danh nghĩa của mình.',
      'STACloud có quyền từ chối áp dụng ưu đãi cho dịch vụ có dấu hiệu được dùng để bán lại, chia sẻ trái phép hoặc né giới hạn chính sách.',
    ],
  },
  {
    title: '19. Tạm dừng hoặc chấm dứt hợp tác',
    bullets: [
      'STACloud có quyền tạm dừng hoặc chấm dứt tư cách Partner nếu Partner vi phạm điều khoản dịch vụ, lạm dụng ưu đãi, không thanh toán đúng hạn, gây ảnh hưởng đến hệ thống hoặc làm tổn hại đến cộng đồng.',
      'STACloud cũng có quyền chấm dứt hợp tác nếu Partner có hành vi thiếu tôn trọng, đe dọa, xúc phạm, công kích cá nhân, phát tán thông tin sai lệch hoặc gây áp lực không phù hợp.',
      'Nếu cộng đồng không còn đáp ứng điều kiện, STA Cloud thông báo và dành thời gian để Partner phản hồi, bổ sung thông tin trước khi quyết định. Vi phạm nghiêm trọng vẫn được xử lý theo Điều khoản dịch vụ.',
      'Khi hợp tác kết thúc, quyền hỗ trợ ưu tiên chấm dứt. Thay đổi ưu đãi áp dụng từ chu kỳ tiếp theo, không tính lại phí chu kỳ đã thanh toán.',
      'Partner có thể chủ động dừng hợp tác bất cứ lúc nào bằng cách thông báo qua ticket hoặc kênh liên hệ chính thức.',
      'Việc chấm dứt tư cách Partner không tự động xóa nghĩa vụ thanh toán, nghĩa vụ bảo mật, trách nhiệm với dữ liệu hoặc trách nhiệm xử lý vi phạm đã phát sinh trước đó.',
    ],
  },
  {
    title: '20. Giới hạn trách nhiệm',
    bullets: [
      'STACloud không chịu trách nhiệm cho thiệt hại gián tiếp, mất doanh thu, mất dữ liệu, mất người dùng, gián đoạn cộng đồng hoặc thiệt hại phát sinh từ việc Partner không backup, cấu hình sai, dùng phần mềm lỗi hoặc vi phạm điều khoản.',
      'Trong mọi trường hợp, mức bồi hoàn tối đa nếu có sẽ không vượt quá phí dịch vụ mà Partner đã thanh toán cho dịch vụ bị ảnh hưởng trong chu kỳ xảy ra sự cố.',
      'Hosting FREE và OpenClaw Beta không có cam kết uptime hay khôi phục dữ liệu. Điều kiện hoàn của nhóm FREE được quy định tại /refund/.',
      'Service credit, nếu được áp dụng, là biện pháp khắc phục duy nhất cho sự cố downtime thuộc phạm vi SLA.',
    ],
  },
  {
    title: '21. Thay đổi điều khoản',
    bullets: [
      'STACloud có quyền cập nhật điều khoản Partner khi mô hình dịch vụ, chi phí hạ tầng, chính sách nhà cung cấp hoặc yêu cầu vận hành thay đổi.',
      'Các thay đổi quan trọng sẽ được thông báo trước khi áp dụng qua website, Discord, ticket hoặc kênh phù hợp.',
      'Mức giảm 10% áp dụng từ lần mua mới hoặc gia hạn tiếp theo sau thông báo. Chu kỳ đã thanh toán giữ mức ưu đãi đã hưởng. Thỏa thuận riêng đã được xác nhận bằng văn bản được ưu tiên trong phạm vi đã thống nhất.',
      'Việc Partner tiếp tục sử dụng quyền lợi Partner sau khi điều khoản mới được công bố được xem là đồng ý với điều khoản cập nhật.',
      'Partner nên kiểm tra định kỳ trang này để nắm phiên bản điều khoản mới nhất.',
    ],
  },
  {
    title: '22. Liên hệ',
    paragraphs: [
      'Mọi yêu cầu đăng ký Partner, xác minh ưu đãi, khiếu nại SLA hoặc xử lý tranh chấp vui lòng liên hệ qua ticket support chính thức trên Discord của STACloud hoặc email stacloud.dev@gmail.com.',
    ],
  },
];

termsSections.push(...supplements.vi.terms);
privacySections.push(...supplements.vi.privacy);
slaSections.push(...supplements.vi.sla);
