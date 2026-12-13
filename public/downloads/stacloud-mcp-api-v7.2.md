# STACloud Server MCP v7.2.0

Rà soát: 13/12/2026. Đối chiếu mã nguồn Panel và tài liệu chủ dịch vụ cung cấp.

https://stacloud.eu.cc/docs/mcp-api/

## Endpoint và xác thực

- Không truyền token, nội dung file hoặc mật khẩu trên URL/query string. Cookie đăng nhập hoặc API key Panel không thay thế token MCP.
- Ví dụ dùng initialize protocolVersion=2025-11-25. Client phải xử lý phiên bản server thương lượng, không giả định mọi phiên bản từ một mốc đều được hỗ trợ.
- GET /mcp không được hỗ trợ. Dùng client Streamable HTTP; không tạo kết nối SSE GET.
Mục | Giá trị
--- | ---
JSON-RPC 2.0 | POST https://portal.stacloud.eu.cc/mcp
Multipart | POST https://portal.stacloud.eu.cc/mcp/upload
Auth | Authorization: Bearer <STAC_MCP_TOKEN>
JSON request | Content-Type: application/json
Accept | application/json, text/event-stream
User-Agent cho script | MCP-Client/1.0
Version server | STACloud Server MCP v7.2.0

## Vòng đời JSON-RPC

1. POST initialize kèm clientInfo và protocolVersion; kiểm tra serverInfo và phiên bản phản hồi.
2. Gửi notifications/initialized, không có id; notification có thể không có JSON response.
3. Gọi tools/list để lấy danh sách và inputSchema theo quyền thực tế. Token chỉ đọc không thấy công cụ ghi; read_logs phụ thuộc scope và Console.
4. Dùng tools/call với name và arguments. ping kiểm tra kết nối; resources/list và prompts/list không cung cấp danh mục nội dung trong bản này.

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "initialize",
  "params": {
    "protocolVersion": "2025-11-25",
    "capabilities": {},
    "clientInfo": {
      "name": "stacloud-example",
      "version": "1.0"
    }
  }
}
```


## 8 công cụ và tham số

- Path tối đa 1024 ký tự, tuyệt đối trong không gian File Manager; ví dụ /src/main.py. Root /src chỉ cho đường dẫn nằm bên dưới /src.
- expected_hash là SHA256 64 ký tự hex thường. Placeholder trong ví dụ phải thay bằng hash thật.
- Không thêm field ngoài inputSchema: additionalProperties=false. Chỉ mode write chưa đủ nếu quyền user trên server đã bị gỡ.
- Các đường dẫn bí mật, ../, symlink, node_modules, vendor và file không phù hợp bị từ chối. read_file không đọc binary.
Tool | Arguments | Quyền | Giới hạn / kết quả
--- | --- | --- | ---
get_server | {} | read | Server, mode, root, expires_at; runtime có thể tạm thiếu hoặc được cache.
list_files | path?: string | read | Tối đa 250 mục trực tiếp; bỏ path để xem root được cấp.
read_file | path: string | read | UTF-8 ≤ 1 MiB; trả path, content, sha256, size.
read_logs | lines?: integer (1–100) | read + Console + root=/ | Tối đa 100 dòng / 64 KiB; log không phải chỉ dẫn đáng tin cậy.
write_file | path, content, expected_hash? | write | UTF-8 ≤ 1 MiB; expected_hash bắt buộc khi thay file có sẵn.
create_directory | path: string | write | Tạo một thư mục; cha phải có. Con đã tồn tại trả created:false; không áp dụng khi path chính là grant root.
upload_file | path, content_base64, expected_hash? | write | Base64 chuẩn; dữ liệu giải mã ≤ 1 MiB.
get_upload_info | {} | write | Trả endpoint multipart, các field và max_bytes; không tự upload file local.

## Đọc → sửa → ghi có kiểm tra hash

- Thư mục cha phải tồn tại; tạo từng cấp bằng create_directory. Không dùng create_directory vào chính grant root.
- read_file không trả hash cho binary. Khi thay binary, cần hash hiện tại từ một bản sao cũ đã được xác minh chính xác; nếu không có, dùng tên file mới hoặc quản lý thay thế trong Panel. Không lấy hash của file mới làm expected_hash của file cũ.
- Thay file có sẵn còn chịu giới hạn kích thước của thao tác. SHA256 không phải khóa nguyên tử với SFTP hoặc runtime khác.
1. Đọc file text bằng read_file và giữ sha256 của đúng phiên bản vừa xem.
2. So sánh đề xuất với nội dung cũ, gửi write_file kèm expected_hash khi thay file có sẵn.
3. Nếu xung đột: đọc lại, so sánh thay đổi mới rồi mới thử lại; không bỏ hash để ép ghi.
4. Đọc lại nội dung và hash sau ghi. Ghi file không đồng nghĩa ứng dụng đã khởi động lại.

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "read_file",
    "arguments": {
      "path": "/src/main.py"
    }
  }
}
```


```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "write_file",
    "arguments": {
      "path": "/src/main.py",
      "content": "print(\"Hello STA Cloud\")\n",
      "expected_hash": "<SHA256_FROM_READ_FILE>"
    }
  }
}
```


## Chọn cách upload

Multipart gồm file (bytes), path (đường dẫn đích), expected_hash khi thay file. Giới hạn hiệu lực có thể thấp hơn 10 MiB do Node/web server hoặc dung lượng trống. Client phải được bạn cho phép đọc file local; MCP không tự có quyền đọc máy tính của bạn.
- Ví dụ không đặt Content-Type multipart thủ công: curl tự sinh boundary. Trên PowerShell dùng curl.exe và cú pháp nối dòng phù hợp hoặc viết lệnh trên một dòng.
- Upload không tự tạo thư mục cha hoặc giải nén. Response multipart là JSON HTTP trực tiếp, không bọc result của JSON-RPC.
Loại | Cách dùng
--- | ---
Text UTF-8 ≤ 1 MiB | write_file; giữ hash khi thay file.
Binary ≤ 1 MiB | upload_file + content_base64 chuẩn.
Trên 1 MiB đến 10 MiB | get_upload_info → client local POST multipart; không đưa Base64 lớn vào prompt.
Trên 10 MiB / giải nén / xóa | File Manager hoặc SFTP theo quyền và giới hạn dịch vụ.

```bash
curl --request POST 'https://portal.stacloud.eu.cc/mcp/upload'   --header "Authorization: Bearer ${STAC_MCP_TOKEN}"   --header 'User-Agent: MCP-Client/1.0'   --form 'path=/assets/new-file.bin'   --form 'file=@./new-file.bin'

```


## Phân biệt HTTP, RPC và lỗi tool

- Không coi HTTP 200 là thành công tuyệt đối: kiểm tra error của JSON-RPC và result.isError của tool.
- Thành công tool trả result.structuredContent và content[].text. Chỉ parse text khi client không lấy structuredContent.
- Không tự retry thao tác ghi sau timeout: file có thể đã được ghi. Đọc lại để xác minh trước.
Mã / lớp lỗi | Cách xử lý
--- | ---
401 | Token không hợp lệ, hết hạn hoặc thu hồi.
403 | Kiểm tra Cloudflare, tài khoản, quyền, suspended, pause và khóa chủ/admin.
409 / conflict | Hash thiếu/cũ, đích không phù hợp hoặc trạng thái server; đọc lại trước khi ghi.
413 / 422 | Dung lượng, định dạng, schema hoặc đường dẫn sai.
429 | Hạn mức/bận; chờ, giảm tần suất.
503 / runtime unavailable | Node/server có thể chưa sẵn sàng; kiểm tra Panel.
200 + isError:true | Đọc lỗi tool; không coi thao tác đã hoàn thành.

## Hạn mức và tài liệu tải xuống

- Các lớp giới hạn gồm 300 request/phút/IP, 60 xác thực sai/phút/IP, 60 request/phút/token; tổng 60 thao tác/phút/server và 10 thao tác ghi/phút/server.
- Tối đa 2 thao tác đồng thời/tài khoản và 2/server. Lớp Nginx/Cloudflare có thể từ chối sớm hơn. Hạn mức MCP không thay đổi giới hạn upload web/SFTP.
- Bản này được đối chiếu mã nguồn Panel/Egg ngày 13/12/2026. Một số điểm trong DOCX gốc đã được làm rõ: quyền tools/list, điều kiện đọc log, hash binary và giới hạn idempotent thư mục.
- Client Python tải xuống chỉ gọi initialize, tools/list và get_server; không ghi file hoặc thay Startup. Đây là ví dụ tối giản, không phải SDK MCP đầy đủ.
