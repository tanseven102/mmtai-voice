---
name: mmtai-long-tieng
description: "Lồng tiếng cả kịch bản video bằng MMTAI.APP qua MCP: chọn giọng hợp kênh, chia kịch bản dài thành từng đoạn dưới 5.000 chữ đúng ranh giới câu, báo trước số ký tự sẽ trừ, đọc từng đoạn ra MP3 đánh số thứ tự, rồi (nếu cần) tạo thêm nhạc nền và tiếng động. Dùng khi người dùng nói \"lồng tiếng kịch bản này\", \"đọc bài này thành giọng\", \"làm voice cho video\", \"tạo giọng đọc + nhạc nền\", \"voiceover this script\", hoặc dán một kịch bản dài và muốn có file giọng. Cần connector MCP của MMTAI.APP (tool list_voices, create_speech…)."
---

# Lồng tiếng kịch bản với MMTAI.APP

Quy trình này ghi lại cách dân làm YouTube vẫn tự làm tay trên voice.mmtai.app mỗi ngày: chọn giọng, dán từng khúc kịch bản, bấm đọc, tải về rồi ghép. Ở đây AI làm hộ qua MCP.

## Cần có

- Connector MCP của MMTAI.APP đã kết nối (hướng dẫn: https://voice.mmtai.app/ket-noi-ai.html), tài khoản gói Pro.
- Kịch bản (người dùng dán vào, hoặc file đính kèm).

## Các bước

1. **Hỏi 2 điều nếu người dùng chưa nói:** ngôn ngữ đọc, và kiểu kênh (tin tức, kể chuyện, quảng cáo, tài liệu, thư giãn…). Không hỏi gì thêm.
2. **Chọn giọng.** Gọi `list_voices` lọc theo `lang` (và `gender` nếu người dùng muốn). Chọn giọng có `style` khớp kiểu kênh. Người dùng muốn giọng của chính họ thì gọi `list_my_voices` và dùng `voice_id`. Nói tên giọng đã chọn trong một dòng.
3. **Chia kịch bản.** Bỏ phần không đọc (tiêu đề cảnh, ghi chú trong ngoặc vuông, mốc thời gian). Cắt thành các đoạn **dưới 5.000 chữ**, chỉ cắt ở cuối câu hoặc cuối đoạn văn, không cắt giữa câu.
4. **Báo giá trước khi đọc.** Gọi `get_balance`. Tính: tổng số chữ × 2 = số ký tự sẽ trừ. Báo người dùng: số đoạn, số ký tự sẽ trừ, số ký tự còn lại sau khi đọc. Không đủ ký tự thì dừng, đưa link nạp `top_up`, không đọc dở dang. Kịch bản trên 20.000 chữ thì chờ người dùng gõ đồng ý mới đọc.
5. **Đọc từng đoạn theo thứ tự.** Gọi `create_speech` cho đoạn 1, 2, 3… với cùng giọng và cùng `lang`. Gặp lỗi `warming` thì chờ khoảng 1 phút rồi gọi lại đúng đoạn đó (ký tự đã được hoàn). Gặp `no_credits` thì dừng và báo.
6. **Trả kết quả** thành bảng: số thứ tự · mấy chữ đầu của đoạn · thời lượng (giây) · link tải. Nhắc: link sống 24 giờ, tải về đặt tên `01.mp3`, `02.mp3`… rồi ghép theo thứ tự.
7. **Nhạc nền / tiếng động (chỉ khi người dùng muốn).** Nhạc: `create_music` với mô tả tiếng Anh hợp không khí kịch bản, `seconds` bằng tổng thời lượng giọng (tối đa 240), `instrumental: true`. Tiếng động: `create_sfx`, mỗi tiếng một lần gọi. Sau đó gọi `get_task` mỗi 5–10 giây tới khi `done`, đưa link tải.

## Thế nào là đúng

- Số file MP3 = số đoạn, đúng thứ tự, không đoạn nào bị cắt giữa câu.
- Tổng ký tự đã trừ = tổng chữ đã đọc × 2 (cộng phí nhạc/SFX nếu có), khớp với số đã báo ở bước 4.
- Không đọc khi người dùng chưa biết giá; không đọc dở khi thiếu ký tự.

## Chỗ hay sai

- Cắt đúng 5.000 chữ giữa câu → giọng ngắt lửng. Luôn lùi về dấu chấm gần nhất.
- Quên `lang` khi dùng giọng nước ngoài → đọc sai giọng. Lấy `send_lang` từ `list_voices`.
- Đổi giọng giữa chừng → video nghe như hai người. Giữ một giọng cho cả kịch bản.
- Link tải hết hạn sau 24 giờ: nhắc người dùng tải ngay.

## Ví dụ

> Người dùng: "Lồng tiếng giọng nam miền Bắc kiểu tin tức cho kịch bản này, thêm nhạc nền nhẹ" + kịch bản 8.200 chữ.
>
> AI: chọn **Minh Đức** (vi, tin tức). Chia 2 đoạn (4.900 + 3.300 chữ). Báo: trừ 16.400 ký tự giọng + nhạc 120 giây × 400 = 48.000 ký tự, tổng 64.400, còn 1.035.600 sau khi làm. Đọc 2 đoạn → bảng 2 link. Tạo nhạc "soft corporate news background, light piano and strings, calm" 120 giây → chờ `get_task` → link nhạc.
