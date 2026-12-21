/**
 * Tạo form RSVP song ngữ cho thiệp cưới Hà Châu & Arnav.
 * Cách chạy: https://script.google.com → Dự án mới → dán toàn bộ file này → bấm Chạy (▶) hàm taoFormRSVP
 * → cấp quyền cho tài khoản Google của bạn → mở "Nhật ký thực thi" để lấy các đường link.
 */
function taoFormRSVP() {
  var form = FormApp.create('RSVP · Đám cưới Hà Châu & Arnav · 25.02.2027');
  form.setDescription(
    'Xin quý khách vui lòng xác nhận trước ngày 10/02/2027.\n' +
    'Please let us know by February 10, 2027.\n\n' +
    'Khách sạn Daewoo Hà Nội · Hanoi Daewoo Hotel — 360 P. Kim Mã, Giảng Võ, Hà Nội — 17:30, 25/02/2027');
  form.setConfirmationMessage('Cảm ơn quý khách đã phản hồi! · Thank you for your reply!');
  form.setCollectEmail(false);          // khách không cần đăng nhập Google
  form.setAllowResponseEdits(true);     // khách được sửa câu trả lời qua link sau khi gửi

  form.addTextItem()
    .setTitle('Họ và tên · Full name')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Quý khách có tham dự không? · Will you attend?')
    .setChoiceValues([
      'Có, tôi sẽ tham dự · Yes, I will attend',
      'Rất tiếc, tôi không thể tham dự · Sorry, I can’t make it'
    ])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Số người tham dự (tính cả quý khách) · Number of guests (including you)')
    .setHelpText('Bỏ trống nếu không tham dự · Leave blank if not attending')
    .setValidation(FormApp.createTextValidation()
      .setHelpText('Nhập một số từ 1 đến 10 · Enter a number from 1 to 10')
      .requireNumberBetween(1, 10)
      .build());

  form.addMultipleChoiceItem()
    .setTitle('Quý khách là khách của · You are a guest of')
    .setChoiceValues(['Nhà gái · Bride’s family', 'Nhà trai · Groom’s family', 'Bạn của cô dâu chú rể · Friend of the couple']);

  form.addTextItem()
    .setTitle('Số điện thoại · Phone number');

  form.addParagraphTextItem()
    .setTitle('Lời chúc, ghi chú (ăn chay, dị ứng…) · Wishes and notes (dietary needs…)');

  // Mọi câu trả lời tự đổ vào một Google Sheet
  var ss = SpreadsheetApp.create('RSVP · Hà Châu & Arnav (câu trả lời)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // Form mới có thể cần "Xuất bản" mới nhận câu trả lời
  try { form.setPublished(true); } catch (e) { Logger.log('Nhớ bấm "Xuất bản" trong trình sửa form.'); }

  var link = form.getPublishedUrl();
  try { link = form.shortenFormUrl(link); } catch (e) { /* giữ link dài */ }
  Logger.log('1) Link gửi khách — dán vào js/config.js (rsvp.url): ' + link);
  Logger.log('2) Link sửa form: ' + form.getEditUrl());
  Logger.log('3) Bảng tính câu trả lời: ' + ss.getUrl());
}
