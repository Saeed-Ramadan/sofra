/**
 * منطق صفحة ملخص الطلب وتصدير PDF وإرسال واتساب (summary.html)
 */

(function () {
  const order = getLastOrder();
  const noOrderState = document.getElementById('noOrderState');
  const summaryWrap = document.getElementById('summaryWrap');

  if (!order) {
    noOrderState.classList.remove('hidden');
    return;
  }

  summaryWrap.classList.remove('hidden');

  document.getElementById('receiptRestaurantName').textContent =
    RESTAURANT_CONFIG.name;
  document.getElementById('receiptOrderId').textContent = order.orderId;
  document.getElementById('receiptCustomerName').textContent =
    order.customerName;
  document.getElementById('receiptCustomerPhone').textContent =
    order.customerPhone;
  document.getElementById('receiptTable').textContent = `رقم ${order.tableNumber}`;
  document.getElementById('receiptDate').textContent = order.createdAt;

  const paymentText =
    order.paymentMethod === 'wallet'
      ? `محفظة إلكترونية (محوّل من: ${order.walletSenderPhone})`
      : 'كاش عند الاستلام';
  document.getElementById('receiptPayment').textContent = paymentText;

  const tbody = document.getElementById('receiptItemsBody');
  tbody.innerHTML = '';

  order.items.forEach((item) => {
    const tr = document.createElement('tr');
    const sizeHtml = item.sizeLabel
      ? `<div style="font-size:0.78rem; color: var(--text-secondary)">الحجم: ${item.sizeLabel}</div>`
      : '';
    const addonsHtml =
      item.addons && item.addons.length > 0
        ? `<div style="font-size:0.78rem; color: var(--text-secondary)">+ ${item.addons
            .map((a) => a.name)
            .join('، ')}</div>`
        : '';
    const notesHtml = item.notes
      ? `<div style="font-size:0.78rem; color: var(--text-secondary)">ملاحظة: ${item.notes}</div>`
      : '';

    tr.innerHTML = `
      <td>
        <div style="font-weight:700">${item.name}</div>
        ${sizeHtml}
        ${addonsHtml}
        ${notesHtml}
      </td>
      <td>× ${item.quantity}</td>
      <td style="font-weight:700; white-space:nowrap">${formatPrice(
        item.unitPrice * item.quantity
      )}</td>
    `;
    tbody.appendChild(tr);
  });

  const discountRow = document.getElementById('receiptDiscountRow');
  if (order.discount && order.discount > 0) {
    discountRow.classList.remove('hidden');
    document.getElementById('receiptDiscountLabel').textContent = order.promoCode
      ? `خصم (${order.promoCode})`
      : 'الخصم';
    document.getElementById(
      'receiptDiscountAmount'
    ).textContent = `- ${formatPrice(order.discount)}`;
  }

  document.getElementById('receiptTotal').textContent = formatPrice(
    order.total
  );

  function buildWhatsAppText() {
    const lines = [
      `*طلب جديد - ${RESTAURANT_CONFIG.name}*`,
      `رقم الطلب: ${order.orderId}`,
      `رقم الترابيزة: ${order.tableNumber}`,
      `الاسم: ${order.customerName}`,
      `الموبايل: ${order.customerPhone}`,
      `طريقة الدفع: ${paymentText}`,
      `----------------------------`,
      `*الأصناف:*`,
    ];

    order.items.forEach((item, idx) => {
      const sizeStr = item.sizeLabel ? ` - ${item.sizeLabel}` : '';
      lines.push(
        `${idx + 1}. ${item.name}${sizeStr} (×${item.quantity}) - ${formatPrice(
          item.unitPrice * item.quantity
        )}`
      );
      if (item.addons && item.addons.length > 0) {
        lines.push(`   إضافات: ${item.addons.map((a) => a.name).join('، ')}`);
      }
      if (item.notes) {
        lines.push(`   ملاحظة: ${item.notes}`);
      }
    });

    lines.push(`----------------------------`);
    if (order.discount && order.discount > 0) {
      lines.push(`الخصم (${order.promoCode}): - ${formatPrice(order.discount)}`);
    }
    lines.push(`*الإجمالي النهائي: ${formatPrice(order.total)}*`);
    return lines.join('\n');
  }

  async function generatePdfBlob() {
    const element = document.getElementById('receiptCard');
    if (typeof html2pdf === 'undefined') {
      return null;
    }
    const opt = {
      margin: 10,
      filename: `Order-${order.orderId}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    };
    return html2pdf().set(opt).from(element).outputPdf('blob');
  }

  document
    .getElementById('downloadPdfBtn')
    .addEventListener('click', async () => {
      if (typeof html2pdf === 'undefined') {
        window.print();
        return;
      }
      showToast('جاري تجهيز ملف الـ PDF...');
      const element = document.getElementById('receiptCard');
      await html2pdf()
        .set({
          margin: 10,
          filename: `Order-${order.orderId}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        })
        .from(element)
        .save();
    });

  document
    .getElementById('sendWhatsappBtn')
    .addEventListener('click', async () => {
      const text = buildWhatsAppText();
      try {
        const blob = await generatePdfBlob();
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `Order-${order.orderId}.pdf`;
          a.click();
          URL.revokeObjectURL(url);
        }
      } catch {
        // المتابعة لفتح واتساب حتى لو تعذر تحميل الملف
      }

      const waUrl = `https://wa.me/${
        RESTAURANT_CONFIG.whatsappNumber
      }?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener');
    });
})();
