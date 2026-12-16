/* MMTAI.APP — dịch phần giao diện mới (menu trái, thanh trên, Nhạc/SFX, Bảng giá, API SFX/nhạc).
   Khoá = chữ tiếng Việt (gộp khoảng trắng). Tiếng Hindi/Hàn thiếu câu nào thì dùng tiếng Anh.
   Trang tự dịch lại khi <html lang> đổi. JS gọi window.uiT('câu Việt') để lấy câu đúng thứ tiếng. */
(function () {
  var M = {
    // ---- menu trái + thanh trên (đủ 3 thứ tiếng)
    'GIỌNG ĐỌC · NHẠC · SFX': ['VOICE · MUSIC · SFX', 'आवाज़ · संगीत · SFX', '음성 · 음악 · 효과음'],
    'Trang chủ': ['Home', 'होम', '홈'],
    'Công cụ giọng nói': ['Voice tools', 'वॉइस टूल्स', '음성 도구'],
    'Văn bản thành giọng nói': ['Text to speech', 'टेक्स्ट से आवाज़', '텍스트 음성 변환'],
    'Nhân bản giọng nói': ['Voice cloning', 'वॉइस क्लोनिंग', '음성 복제'],
    'Tạo hàng loạt': ['Batch create', 'बैच में बनाएँ', '일괄 생성'],
    'Âm nhạc': ['Music', 'संगीत', '음악'],
    'Hiệu ứng âm thanh': ['Sound effects', 'साउंड इफ़ेक्ट', '효과음'],
    'Tạo ảnh': ['Image generator', 'इमेज बनाएं', '이미지 생성'],
    'Bảng giá': ['Pricing', 'कीमतें', '요금제'],
    'Tiếp thị liên kết': ['Affiliate', 'एफिलिएट', '제휴 프로그램'],
    'Điều khoản': ['Terms', 'शर्तें', '이용약관'],
    'Tài khoản': ['Account', 'अकाउंट', '계정'],
    '🌍 Thanh toán bằng thẻ quốc tế': ['🌍 Pay by international card', '🌍 अंतरराष्ट्रीय कार्ड से भुगतान', '🌍 해외 카드로 결제'],
    'Cơ bản': ['Basic', 'बेसिक', '베이직'],
    '✅ Thanh toán thành công! Ký tự sẽ được cộng vào tài khoản trong giây lát.': ['✅ Payment successful! Characters will be added to your account in a moment.', '✅ भुगतान सफल! कैरेक्टर कुछ ही पलों में आपके अकाउंट में जुड़ जाएँगे।', '✅ 결제 완료! 잠시 후 글자가 계정에 추가됩니다.'],
    'hoặc thẻ quốc tế': ['or by card', 'या कार्ड से', '또는 카드'],
    'Kết nối AI': ['AI connect', 'AI कनेक्ट', 'AI 연결'],
    'Đăng nhập': ['Log in', 'लॉग इन', '로그인'],
    'MỚI': ['NEW', 'नया', '신규'],
    'KHÁCH': ['GUEST', 'गेस्ट', '게스트'],
    'Vào app': ['Open app', 'ऐप खोलें', '앱 열기'],
    'Mua': ['Buy', 'खरीदें', '구매'],
    'ký tự': ['characters', 'कैरेक्टर', '글자'],
    'Nhạc & SFX': ['Music & SFX', 'संगीत और SFX', '음악 & 효과음'],
    'Tính thu nhập': ['Estimate earnings', 'कमाई का अनुमान', '수익 계산'],
    'Mã lỗi': ['Error codes', 'एरर कोड', '오류 코드'],
    'Nhạc': ['Music', 'संगीत', '음악'],
    'Gợi ý': ['Ideas', 'सुझाव', '추천'],
    'giây': ['sec', 'सेकंड', '초'],
    'phút': ['min', 'मिनट', '분'],

    // ---- app: Nhạc / SFX
    'Thời lượng': ['Duration', 'अवधि', '길이'],
    'Không lời (chỉ nhạc, không giọng hát)': ['Instrumental <small style="color:var(--muted);font-weight:400">(music only, no vocals)</small>', 'बिना बोल <small style="color:var(--muted);font-weight:400">(सिर्फ़ संगीत)</small>', '연주곡 <small style="color:var(--muted);font-weight:400">(보컬 없음)</small>'],
    'Phí:': ['Cost:', 'शुल्क:', '요금:'],
    '✨ Tạo': ['✨ Create', '✨ बनाएँ', '✨ 만들기'],
    'Lần đầu bấm có thể chờ vài phút vì máy đang khởi động. Lỗi thì hệ thống tự hoàn ký tự.': ['The first run may take a few minutes while the server warms up. If anything fails, your characters are refunded automatically.'],
    'Mô tả bản nhạc bạn muốn: thể loại, nhạc cụ, cảm xúc, nhịp. Nên viết bằng tiếng Anh.': ['Describe the track you want: genre, instruments, mood, tempo. English works best.'],
    'Mô tả âm thanh bạn muốn tạo, nên viết bằng tiếng Anh. Ví dụ: Thunder rumbling in the distance': ['Describe the sound you want, ideally in English. Example: Thunder rumbling in the distance'],
    'Nhập mô tả âm thanh.': ['Please enter a description.'],
    'Đang gửi...': ['Sending...'],
    'Đang tạo...': ['Creating...'],
    'Đang tạo': ['Creating'],
    '(máy đang khởi động, lần đầu có thể vài phút)': ['(server is warming up — the first run can take a few minutes)'],
    'Xong! Trừ': ['Done! Used'],
    'Không tạo được, đã hoàn lại': ['Could not create it — refunded'],
    '⏳ Tính năng đang chuẩn bị, sắp mở.': ['⏳ This feature is coming soon.'],
    '⬇️ Tải MP3': ['⬇️ Download MP3'],

    // ---- app: Bảng giá
    'MUA 1 LẦN': ['PAY ONCE'],
    'Ký tự dùng vĩnh viễn': ['Characters that never expire'],
    'Không phí tháng, không hết hạn. Một ví ký tự dùng chung cho giọng đọc, nhân bản giọng, âm nhạc và hiệu ứng âm thanh.': ['No monthly fee, no expiry. One character balance for voiceovers, voice cloning, music and sound effects.'],
    '1.490GIỌNG': ['<b>1,490</b><small>VOICES</small>'],
    '18NGÔN NGỮ': ['<b>18</b><small>LANGUAGES</small>'],
    '0đPHÍ THÁNG': ['<b>0₫</b><small>MONTHLY FEE</small>'],
    'Cơ bản': ['Basic'],
    'Pro · lợi nhất': ['Pro · best value'],
    'Nhân bản giọng · Phụ đề SRT · API': ['Voice cloning · SRT subtitles · API'],
    'Chuyển khoản / Quét mã QR': ['Bank transfer / Scan QR code'],
    'Ký tự tự cộng sau 1–2 phút khi nhận tiền · Cần gói riêng? Nhắn Zalo': ['Characters are added 1–2 minutes after payment · Need a custom pack? <a href="https://zalo.me/g/gqjcnwu1hfmqa1zk6iat" target="_blank" rel="noopener">Message us on Zalo</a>'],
    '⚡ Tín dụng của bạn': ['⚡ Your balance'],
    'Tổng ký tự': ['Total characters'],
    'Mỗi gói đổi được': ['What each pack gets you'],
    'Cơ bản · 99.000 ₫': ['Basic · 99,000 ₫'],
    'Pro · 299.000 ₫': ['Pro · 299,000 ₫'],
    'Ký tự': ['Characters'],
    'Giọng đọc': ['Voiceover'],
    '≈ 18 giờ': ['≈ 18 hours'], '≈ 63 giờ': ['≈ 63 hours'],
    'Hiệu ứng âm thanh (5 giây)': ['Sound effects (5 sec)'],
    '≈ 220 cái': ['≈ 220'], '≈ 760 cái': ['≈ 760'],
    'Bản nhạc (1 phút)': ['Music tracks (1 min)'],
    '≈ 45 bản': ['≈ 45'], '≈ 158 bản': ['≈ 158'],
    'Hạn dùng': ['Expiry'], 'Vĩnh viễn': ['Never'],
    'Cách tính: giọng đọc 1 ký tự chữ = 1 ký tự · hiệu ứng âm thanh 1.000 ký tự/giây · nhạc 400 ký tự/giây. Đăng ký mới được tặng 2.000 ký tự dùng thử.': ['How it’s counted: voiceover 1 text character = 1 character · sound effects 1,000 characters/second · music 400 characters/second. New accounts get 2,000 free characters to try.'],
    'Dùng thử dài': ['Long trial'],
    'Rẻ hơn 12%': ['12% cheaper'],
    '≈ 90 ₫ / 1.000 ký tự': ['≈ 90 ₫ / 1,000 characters'],
    '≈ 79 ₫ / 1.000 ký tự': ['≈ 79 ₫ / 1,000 characters'],
    '≈ 18 giờ giọng đọc': ['≈ 18 hours of voiceover'],
    '≈ 63 giờ giọng đọc': ['≈ 63 hours of voiceover'],
    '≈ 220 hiệu ứng âm thanh 5 giây': ['≈ 220 five-second sound effects'],
    '≈ 760 hiệu ứng âm thanh 5 giây': ['≈ 760 five-second sound effects'],
    '≈ 45 bản nhạc 1 phút': ['≈ 45 one-minute music tracks'],
    '≈ 158 bản nhạc 1 phút': ['≈ 158 one-minute music tracks'],

    // ---- trang chủ: 2 thẻ tính năng mới
    'Âm nhạc AI MỚI': ['AI music <span class="sb-new">NEW</span>'],
    'Gõ vài chữ mô tả, AI soạn nhạc nền 10 giây tới 4 phút, có lời hoặc không lời — hết lo bản quyền nhạc.': ['Describe it in a few words and AI composes background music from 10 seconds to 4 minutes, instrumental or with vocals — no more copyright worries.'],
    'Thử tạo nhạc →': ['Try making music →'],
    'Hiệu ứng âm thanh MỚI': ['Sound effects <span class="sb-new">NEW</span>'],
    'Tiếng cửa kẽo kẹt, sấm, bước chân, whoosh chuyển cảnh… tạo đúng tiếng bạn cần trong vài giây.': ['Creaking doors, thunder, footsteps, whoosh transitions… create exactly the sound you need in seconds.'],
    'Thử tạo SFX →': ['Try making SFX →'],
    'Tạo ảnh AI MỚI': ['AI images <span class="sb-new">NEW</span>'],
    'Gõ mô tả là ra ảnh minh hoạ, ảnh bìa cho video: 2 mức Tốc Độ và Ảnh VIP, 12 tỷ lệ khung, nét tới 4K, thêm ảnh tham chiếu để giữ nhân vật.': ['Describe it and get illustrations and thumbnails for your videos: Speed and VIP quality, 12 aspect ratios, up to 4K, plus reference images to keep your characters consistent.'],
    'Thử tạo ảnh →': ['Try making images →'],

    // ---- API: SFX / nhạc / task
    '4. Tạo hiệu ứng âm thanh — POST /sfx': ['4. Create a sound effect — <code>POST /sfx</code>'],
    'Gõ mô tả tiếng động (nên viết tiếng Anh), máy trả về task_id. Âm thanh tạo xong sau vài giây tới vài phút, lấy kết quả bằng GET /task/{task_id} ở mục 6.': ['Send a description of the sound (English works best) and you get back a <code>task_id</code>. The audio is ready after a few seconds to a few minutes — fetch it with <code>GET /task/{task_id}</code> (section 6).'],
    'Các tham số': ['Parameters'], 'Tên': ['Name'], 'Bắt buộc': ['Required'], 'Ý nghĩa': ['Description'],
    'Có': ['Yes'], 'Không': ['No'],
    'Mô tả âm thanh, tối đa 450 ký tự. VD "thunder rumbling in the distance".': ['Sound description, up to <b>450 characters</b>. E.g. <code>"thunder rumbling in the distance"</code>.'],
    'Độ dài, 1 – 30 giây. Mặc định 5.': ['Length, <b>1 – 30 seconds</b>. Default <code>5</code>.'],
    'Kết quả trả về (202)': ['Response (<code>202</code>)'],
    'cost — số ký tự bị trừ: 1.000 ký tự cho mỗi giây âm thanh (5 giây = 5.000 ký tự).': ['<code>cost</code> — characters deducted: <b>1,000 characters per second</b> of audio (5 seconds = 5,000 characters).'],
    'credits — số ký tự còn lại sau khi trừ. Tạo hỏng thì tự hoàn lại.': ['<code>credits</code> — your remaining characters after the deduction. Refunded automatically if generation fails.'],
    '5. Tạo nhạc — POST /music': ['5. Create music — <code>POST /music</code>'],
    'Mô tả bản nhạc: thể loại, nhạc cụ, cảm xúc, nhịp (nên viết tiếng Anh). Cách lấy kết quả giống hệt SFX.': ['Describe the track: genre, instruments, mood, tempo (English works best). Results are fetched exactly like SFX.'],
    'Mô tả bản nhạc, tối đa 512 ký tự.': ['Track description, up to <b>512 characters</b>.'],
    'Độ dài, 10 – 240 giây (tối đa 4 phút). Mặc định 60.': ['Length, <b>10 – 240 seconds</b> (up to 4 minutes). Default <code>60</code>.'],
    'true (mặc định) = chỉ nhạc, không lời. false = cho phép có giọng hát.': ['<code>true</code> (default) = instrumental only. <code>false</code> = vocals allowed.'],
    'Phí: 400 ký tự cho mỗi giây nhạc (1 phút = 24.000 ký tự). Kết quả trả về cùng dạng với /sfx.': ['Cost: <b>400 characters per second</b> of music (1 minute = 24,000 characters). The response has the same shape as <code>/sfx</code>.'],
    '6. Lấy kết quả SFX / nhạc — GET /task/{task_id}': ['6. Get SFX / music results — <code>GET /task/{task_id}</code>'],
    'Hỏi lại mỗi 3–5 giây tới khi status là done hoặc failed.': ['Poll every 3–5 seconds until <code>status</code> is <code>done</code> or <code>failed</code>.'],
    'Nghĩa': ['Meaning'],
    'Đang tạo. Lần đầu sau một lúc lâu không ai dùng, máy cần vài phút để khởi động.': ['Still generating. After a period of no use, the server needs a few minutes to warm up.'],
    'Xong — tải file ngay bằng lệnh bên dưới.': ['Done — download the file right away with the command below.'],
    'Không tạo được. Ký tự đã được hoàn (số hoàn ở refunded).': ['Generation failed. Your characters were refunded (amount in <code>refunded</code>).'],
    'Tải file MP3': ['Download the MP3'],
    '⚠️ File chỉ được giữ một thời gian ngắn sau khi xong. Thấy done là tải về ngay — để lâu sẽ nhận mã 410 (file không còn) và phải tạo lại.': ['⚠️ Files are only kept for a short time after they finish. Download as soon as you see <code>done</code> — wait too long and you’ll get a <code>410</code> (file gone) and have to create it again.'],
    'Ví dụ Python trọn vòng': ['Full Python example'],
    'Không có task_id này (hoặc của tài khoản khác)': ['No such <code>task_id</code> (or it belongs to another account)'],
    'Kiểm tra lại mã việc': ['Check the task ID'],
    'File SFX / nhạc đã hết hạn giữ': ['The SFX / music file has expired'],
    'Tạo lại, lần sau tải ngay khi done': ['Create it again, and download as soon as it’s <code>done</code>'],
    'not_open — tính năng SFX / nhạc đang tạm đóng': ['<code>not_open</code> — SFX / music is temporarily unavailable'],
    'Thử lại sau, không bị trừ ký tự': ['Try again later — no characters are deducted'],
    'Hiệu ứng âm thanh /sfx: 1.000 ký tự mỗi giây · Nhạc /music: 400 ký tự mỗi giây — giống hệt trên web.': ['<b>Sound effects</b> <code>/sfx</code>: 1,000 characters per second · <b>Music</b> <code>/music</code>: 400 characters per second — same as on the website.']
  };
  var IDX = { en: 0, hi: 1, ko: 2 };
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function lang() { var l = (document.documentElement.lang || 'vi').slice(0, 2); return IDX[l] != null ? l : 'vi'; }
  function pick(k) { var r = M[k]; if (!r) return null; var l = lang(); if (l === 'vi') return null; return r[IDX[l]] || r[0]; }
  window.uiT = function (s) { var v = pick(norm(s)); return v == null ? s : v.replace(/<[^>]+>/g, ''); };
  var SEL = '[data-ui], .sb-it>span, .sb-new, .sb-brand small, .tb-tag:not([data-i18n]), .tb-who:not(#tbWho), .sb-buy>span, a.sb-buy:not([data-i18n]), .sb-cr small, .seg>button';
  function apply() {
    document.querySelectorAll(SEL).forEach(function (e) {
      if (e.children.length && e.matches('a.sb-buy')) return;
      if (e.dataset.uiVi == null) { e.dataset.uiVi = e.innerHTML; e.dataset.uiK = norm(tmpText(e.innerHTML)); }
      var v = pick(e.dataset.uiK);
      var want = v == null ? e.dataset.uiVi : v;
      if (e.innerHTML !== want) e.innerHTML = want;
    });
  }
  var box = document.createElement('div');
  function tmpText(html) { box.innerHTML = html; return box.textContent; }
  window.uiApply = apply;
  new MutationObserver(function () { apply(); if (window.uiOnLang) try { window.uiOnLang(); } catch (e) {} })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
