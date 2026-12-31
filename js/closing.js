/* ==========================================================================
   CLOSING.JS — Tương tác: AI AVA Typing, Carousel 30 ngày & Bộ lọc Quy trình
   ========================================================================== */
(function () {
  /* ---------- 1. TRANG 14: AI MISA AVA (BEFORE vs. AFTER + TYPING EFFECT) ---------- */
  const AI_CASES = [
    {
      q: '“Cho anh biết tuần này các gói thầu kiểm định & TVGS có việc nào đang quá hạn và phiếu tạm ứng nào đang chờ anh duyệt?”',
      before: '❌ Không đọc được dữ liệu vì tiến độ nằm rải rác trong hàng chục nhóm Zalo hiện trường & file Excel rời rạc.<br><br>→ Giám đốc vẫn phải gọi điện hỏi từng Trưởng phòng/Chỉ huy trưởng và chờ tổng hợp đến chiều mới có số liệu.',
      after: [
        '<strong>02 đầu việc quá hạn cần ưu tiên tháo gỡ:</strong>',
        '1. <em>Nộp báo cáo kiểm định an toàn chịu lực (Gói Nhà máy A)</em> — TT Kiểm định — Trễ 2 ngày.',
        '2. <em>Đối chiếu kết quả nén mẫu bê tông đợt 3 (Gói Cầu vượt)</em> — Phòng LAS-XD — Trễ 1 ngày.',
        '<strong>03 phiếu đang chờ Giám đốc duyệt (tổng 158.500.000 VNĐ):</strong>',
        '• Hiệu chuẩn thiết bị siêu âm &amp; vật tư LAS-XD (<strong>85.000.000 VNĐ</strong>) — Tài chính đã thẩm định ✓',
        '• Tạm ứng công tác phí đoàn khảo sát (<strong>48.500.000 VNĐ</strong>) · Bảo dưỡng xe chuyên dụng (<strong>25.000.000 VNĐ</strong>)',
        '<em>→ Bấm trực tiếp từng phiếu để duyệt &amp; ký số WeSign ngay trên điện thoại.</em>'
      ]
    },
    {
      q: '“Tóm tắt nhanh công văn số 112/SXD-QLCL và các điểm cần lưu ý trước khi anh bút phê.”',
      before: '❌ Phòng Hành chính phải chụp nhiều trang giấy mờ gửi qua Zalo; Giám đốc đang đi hiện trường phải zoom từng ảnh đọc thủ công.<br><br>→ Dễ sót hạn phúc đáp và không lưu được lịch sử chỉ đạo.',
      after: [
        '<strong>Tóm tắt 3 ý cốt lõi từ Công văn 112/SXD-QLCL:</strong>',
        '• <strong>Nội dung:</strong> Sở Xây dựng đề nghị bổ sung hồ sơ năng lực &amp; kết quả thí nghiệm đối chứng hạng mục kết cấu thép.',
        '• <strong>03 hồ sơ bắt buộc:</strong> Nhật ký thí nghiệm LAS-XD · Chứng chỉ hiệu chuẩn thiết bị · Biên bản kiểm định hiện trường.',
        '• <strong>Hạn phúc đáp:</strong> Trước <strong>16:00 sau 3 ngày làm việc</strong>.',
        '<em>→ Gợi ý bút phê: Giao TT Kiểm định chủ trì + Phòng LAS-XD &amp; QA/QC phối hợp rà soát số liệu.</em>'
      ]
    },
    {
      q: '“Tạo nhanh kế hoạch đầu việc chuẩn cho một gói thầu Kiểm định chất lượng công trình mới.”',
      before: '❌ Mỗi gói thầu mới Trưởng phòng phải tự kẻ lại bảng Excel từ đầu, dễ bỏ sót bước phối hợp giữa Khảo sát, Phòng LAS-XD và QA/QC.',
      after: [
        '<strong>Cây công việc chuẩn đề xuất (chỉ cần duyệt để giao ngay):</strong>',
        '1. <strong>Khảo sát sơ bộ &amp; lập đề cương kiểm định</strong> (TT Kiểm định · 3 ngày)',
        '2. <strong>Lấy mẫu, thử nghiệm vật liệu tại hiện trường &amp; LAS-XD</strong> (Phòng LAS-XD · 5 ngày)',
        '3. <strong>Tính toán kiểm tra khả năng chịu lực &amp; lập báo cáo</strong> (Tổ Thiết kế – Kết cấu · 4 ngày)',
        '4. <strong>Soát xét QA/QC, phát hành chứng thư &amp; nghiệm thu</strong> (Phòng QA/QC + Kinh doanh · 2 ngày)',
        '<em>→ Bấm “Tạo dự án” để giao việc hàng loạt — tiết kiệm 70% thời gian lập kế hoạch.</em>'
      ]
    },
    {
      q: '“Tổng hợp nhanh hiệu suất hoàn thành công việc tuần này theo 8 bộ phận để họp giao ban thứ Hai.”',
      before: '❌ Sáng thứ Hai nhân sự 8 phòng mất 1–2 giờ chép tay báo cáo lên Excel, số liệu chủ quan và không đo được điểm nghẽn phê duyệt.',
      after: [
        '<strong>Báo cáo giao ban tuần tự động (từ dữ liệu thật 60 nhân sự):</strong>',
        '• <strong>Tổng việc phát sinh:</strong> 86 việc — Hoàn thành đúng hạn 76 việc (đạt <strong>88,4%</strong>).',
        '• <strong>Nhóm dẫn đầu:</strong> Phòng Tài chính (96%) · Phòng LAS-XD (94%) · Phòng Hành chính (92%).',
        '• <strong>Điểm nghẽn cần gỡ:</strong> Duyệt mua vật tư thí nghiệm/hiệu chuẩn ngoài định mức trung bình mất 2,8 ngày — đề xuất bật rẽ nhánh tự động trên AMIS Quy trình.',
        '<em>→ Sẵn sàng trình chiếu ngay trong cuộc họp giao ban đầu tuần.</em>'
      ]
    }
  ];

  const aiTabs = Array.from(document.querySelectorAll('#aiTabs .ai-tab'));
  const aiQ = document.getElementById('aiQuestion');
  const aiBefore = document.getElementById('aiBefore');
  const aiAfter = document.getElementById('aiAfter');
  let aiTimer = null;

  function renderAI(idx) {
    const item = AI_CASES[idx] || AI_CASES[0];
    aiTabs.forEach((b, i) => b.classList.toggle('on', i === idx));
    if (aiQ) aiQ.textContent = item.q;
    if (aiBefore) aiBefore.innerHTML = item.before;
    if (!aiAfter) return;

    clearInterval(aiTimer);
    const lines = item.after;
    let lineIdx = 0;
    aiAfter.innerHTML = '<span class="ai-cursor"></span>';

    aiTimer = setInterval(() => {
      if (lineIdx < lines.length) {
        const htmlSoFar = lines.slice(0, lineIdx + 1).join('<br>');
        const isLast = lineIdx === lines.length - 1;
        aiAfter.innerHTML = htmlSoFar + (isLast ? '' : '<span class="ai-cursor"></span>');
        lineIdx++;
      } else {
        clearInterval(aiTimer);
      }
    }, 260);
  }

  aiTabs.forEach((btn, i) => btn.addEventListener('click', () => renderAI(i)));
  if (aiTabs.length) renderAI(0);

  /* ---------- 2. TRANG 16: CAROUSEL 05 BƯỚC TRIỂN KHAI 30 NGÀY ---------- */
  const rmPills = Array.from(document.querySelectorAll('.rm-pill'));
  const rmCards = Array.from(document.querySelectorAll('.rm-card'));
  const rmFill = document.getElementById('rmProgFill');
  let rmIdx = 0;

  function setRoadmap(i) {
    rmIdx = (i + rmCards.length) % rmCards.length;
    rmPills.forEach((p, k) => p.classList.toggle('on', k === rmIdx));
    rmCards.forEach((c, k) => c.classList.toggle('on', k === rmIdx));
    if (rmFill) rmFill.style.width = `${((rmIdx + 1) / rmCards.length) * 100}%`;
    if (window.innerWidth <= 980 && rmCards[rmIdx]) {
      rmCards[rmIdx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  rmPills.forEach((p, i) => p.addEventListener('click', () => setRoadmap(i)));
  rmCards.forEach((c, i) => c.addEventListener('click', () => setRoadmap(i)));
  document.getElementById('rmPrev')?.addEventListener('click', () => setRoadmap(rmIdx - 1));
  document.getElementById('rmNext')?.addEventListener('click', () => setRoadmap(rmIdx + 1));
  if (rmCards.length) setRoadmap(0);

  /* ---------- 3. TRANG 18: BỘ LỌC QUY TRÌNH NGÀNH TƯ VẤN KIỂM ĐỊNH & XD ---------- */
  const fBtns = Array.from(document.querySelectorAll('[data-proc-filter]'));
  const pRows = Array.from(document.querySelectorAll('#procTable tbody tr'));
  const fCount = document.getElementById('procCount');

  fBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.procFilter;
      fBtns.forEach(b => b.classList.toggle('on', b === btn));
      let visible = 0;
      pRows.forEach(tr => {
        const show = mode === 'all' || tr.dataset.gd === mode;
        tr.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (fCount) {
        const label = mode === 'all' ? '8/8 nhóm bộ phận · Chuẩn ngành' : (mode === 'gd1' ? '5 nhóm GĐ 1 · Triển khai ngay' : '3 nhóm GĐ 2 · Mở rộng liền mạch');
        fCount.textContent = label;
      }
    });
  });
})();
