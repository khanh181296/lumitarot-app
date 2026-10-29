import type { Rank } from '../deck'
import type { CardText } from './types'

export const VI_WANDS: Record<Rank, CardText> = {
  ace: {
    name: 'Ách Gậy',
    up: ['cảm hứng', 'năng lượng mới', 'tia lửa', 'tiềm năng'],
    rev: ['trì hoãn', 'thiếu động lực', 'khởi đầu hụt', 'bế tắc sáng tạo'],
    upright:
      'Một tia cảm hứng xuất hiện. Ách Gậy là ngọn lửa sáng tạo nguyên sơ: một ý tưởng, một đam mê hay cơ hội đang chờ được thắp lên.',
    reversed:
      'Tia lửa có đó nhưng chưa bén. Chờ đúng lúc, hoặc dọn đi thứ đang cản động lực của bạn.',
    love: 'Sức hút bùng lên hoặc đam mê trở lại.',
    work: 'Một dự án hay ý tưởng đáng bắt tay ngay.',
    advice: 'Hành động khi ý tưởng còn nóng.',
  },
  '2': {
    name: 'Hai Gậy',
    up: ['lập kế hoạch', 'quyết định', 'tầm nhìn', 'rời vùng an toàn'],
    rev: ['sợ thay đổi', 'an phận', 'tính toán kém', 'do dự'],
    upright:
      'Bạn cầm cả thế giới trong tay và nhìn về chân trời. Hãy lên kế hoạch bước tiếp; điều lớn hơn đang trong tầm với.',
    reversed:
      'Sự quen thuộc giữ bạn lại. Một bước nhỏ ra khỏi vùng an toàn sẽ biến kế hoạch thành thật.',
    love: 'Quyết định mối quan hệ sẽ đi về đâu; dự tính tương lai.',
    work: 'Kế hoạch dài hạn, mở rộng, chọn giữa các hướng đi.',
    advice: 'Hãy nhìn xa hơn chỗ mình đang đứng.',
  },
  '3': {
    name: 'Ba Gậy',
    up: ['mở rộng', 'tầm nhìn xa', 'tiến triển', 'cơ hội phương xa'],
    rev: ['trắc trở', 'chậm trễ', 'tầm nhìn hẹp', 'thất vọng'],
    upright:
      'Thuyền của bạn đang về. Nỗ lực ban đầu bắt đầu có kết quả và chân trời rộng hơn mở ra.',
    reversed: 'Kế hoạch chạy chậm hơn mong đợi. Điều chỉnh lộ trình thay vì bỏ cuộc hành trình.',
    love: 'Tình cảm phát triển; yêu xa có thể thành công.',
    work: 'Tăng trưởng, công tác xa, làm ăn vượt ra ngoài phạm vi quen thuộc.',
    advice: 'Tiếp tục dõi về chân trời; điều tốt đang tới.',
  },
  '4': {
    name: 'Bốn Gậy',
    up: ['ăn mừng', 'mái ấm', 'hoà thuận', 'cột mốc'],
    rev: ['căng thẳng trong nhà', 'kế hoạch huỷ', 'chuyển tiếp', 'thiếu ủng hộ'],
    upright: 'Một cột mốc vui. Bốn Gậy mừng ngày đoàn tụ, đám cưới và nền tảng vững bạn đã xây.',
    reversed: 'Niềm vui bị hoãn hoặc nhà cửa chưa yên. Hãy quan tâm những người xung quanh.',
    love: 'Đính hôn, về chung nhà, tổ ấm hạnh phúc.',
    work: 'Mừng một giai đoạn hoàn thành; đội ngũ hỗ trợ nhau.',
    advice: 'Ăn mừng chặng đường đã đi.',
  },
  '5': {
    name: 'Năm Gậy',
    up: ['cạnh tranh', 'xung đột', 'bất đồng', 'căng thẳng'],
    rev: ['né xung đột', 'hoà giải', 'giằng xé nội tâm', 'tìm điểm chung'],
    upright:
      'Ai cũng nói mà chẳng ai nghe. Va chạm có thể mài sắc ý tưởng, miễn đừng biến thành cuộc chiến.',
    reversed:
      'Cãi vã đang lắng xuống, hoặc bạn đang né một cuộc nói chuyện cần thiết. Hãy tìm điểm chung.',
    love: 'Cãi nhau vặt; chọn trận nào đáng để tranh.',
    work: 'Cạnh tranh hoặc nhóm mỗi người kéo một hướng.',
    advice: 'Biến cuộc đấu thành trò chơi, đừng thành chiến tranh.',
  },
  '6': {
    name: 'Sáu Gậy',
    up: ['chiến thắng', 'được công nhận', 'tự tin', 'thành công công khai'],
    rev: ['cái tôi', 'không được ghi nhận', 'thất thế', 'nghi ngờ bản thân'],
    upright: 'Bạn trở về trong tiếng vỗ tay. Thành công và sự công nhận đến cho việc đã làm tốt.',
    reversed:
      'Lời khen đến muộn, hoặc kiêu hãnh cản đường. Giá trị của bạn không phụ thuộc vào tiếng vỗ tay.',
    love: 'Tự hào về nhau; mối quan hệ được công khai.',
    work: 'Thăng chức, lời khen, chiến thắng ai cũng thấy.',
    advice: 'Đón nhận chiến thắng một cách khiêm nhường.',
  },
  '7': {
    name: 'Bảy Gậy',
    up: ['giữ vững lập trường', 'phòng thủ', 'kiên trì', 'thử thách'],
    rev: ['bỏ cuộc', 'quá tải', 'phòng thủ quá mức', 'nhượng bộ'],
    upright:
      'Bạn đang giữ vị trí cao. Người khác thách thức, nhưng bạn có lý do chính đáng để đứng vững.',
    reversed: 'Bạn mệt vì phải chiến đấu. Quyết định xem chỗ nào thực sự đáng giữ.',
    love: 'Bảo vệ mối quan hệ hoặc ranh giới của mình.',
    work: 'Cạnh tranh tăng; giữ vị trí với sự tự tin.',
    advice: 'Đứng vững vì điều quan trọng.',
  },
  '8': {
    name: 'Tám Gậy',
    up: ['tốc độ', 'chuyển động', 'tin tức', 'hành động'],
    rev: ['chậm trễ', 'sốt ruột', 'chờ đợi', 'quyết vội'],
    upright: 'Mọi thứ chuyển động nhanh. Tin nhắn, chuyến đi và tiến triển đến cùng lúc.',
    reversed: 'Đà tiến khựng lại hoặc kế hoạch chạy quá nhanh. Chậm lại để nhắm cho trúng.',
    love: 'Tiến triển nhanh, tin nhắn tán tỉnh, tình cảm đến vội.',
    work: 'Tiến độ nhanh, email dồn dập, đi công tác.',
    advice: 'Thuận theo đà đang có.',
  },
  '9': {
    name: 'Chín Gậy',
    up: ['kiên cường', 'bền bỉ', 'chặng cuối', 'ranh giới'],
    rev: ['kiệt sức', 'đa nghi', 'buông xuôi', 'quá tải'],
    upright: 'Bầm dập nhưng vẫn đứng. Bạn sắp tới đích; thêm một cú gắng nữa là xong.',
    reversed: 'Bạn đang chạy bằng bình rỗng. Nghỉ ngơi không phải là bỏ cuộc.',
    love: 'Dè chừng sau tổn thương cũ; để niềm tin được xây từng bước.',
    work: 'Gần xong; tiếp tục nhưng giữ sức.',
    advice: 'Cố thêm chút nữa; đích đã gần.',
  },
  '10': {
    name: 'Mười Gậy',
    up: ['gánh nặng', 'trách nhiệm', 'làm việc vất vả', 'quá tải'],
    rev: ['buông bớt', 'giao việc', 'giải toả', 'cháy sức'],
    upright: 'Bạn đang ôm quá nhiều. Đích đã thấy, nhưng gánh nặng hơn mức cần thiết.',
    reversed: 'Bạn đang học cách đặt bớt xuống. Chia sẻ gánh hoặc bỏ thứ không phải của mình.',
    love: 'Một người gánh cả mối quan hệ; hãy chia sẻ công sức.',
    work: 'Quá nhiều việc; giao bớt trước khi kiệt sức.',
    advice: 'Đặt xuống thứ không phải phần bạn mang.',
  },
  page: {
    name: 'Tiểu Đồng Gậy',
    up: ['tò mò', 'nhiệt huyết', 'khám phá', 'tự do'],
    rev: ['thiếu định hướng', 'trì hoãn', 'ý tưởng bộp chộp', 'chán nản'],
    upright:
      'Người đưa tin hăng hái với nhiều ý lớn. Tiểu Đồng mang đến hứng khởi, khám phá và tin vui.',
    reversed: 'Nhiều tia lửa, ít đến nơi đến chốn. Chọn một ý tưởng và nuôi nó lớn.',
    love: 'Tán tỉnh vui vẻ và một rung động mới đầy hứng khởi.',
    work: 'Ý tưởng mới hoặc học một kỹ năng mới.',
    advice: 'Khám phá bằng sự tò mò.',
  },
  knight: {
    name: 'Hiệp Sĩ Gậy',
    up: ['đam mê', 'phiêu lưu', 'năng lượng', 'táo bạo'],
    rev: ['bốc đồng', 'vội vàng', 'năng lượng phân tán', 'bực bội'],
    upright:
      'Táo bạo, cuốn hút và đầy lửa. Hiệp Sĩ lao lên phía trước bằng đam mê và tinh thần phiêu lưu.',
    reversed: 'Lao đi mà không có kế hoạch thì nhanh cháy. Hãy dẫn ngọn lửa đi đúng hướng.',
    love: 'Lãng mạn nồng nhiệt, hơi khó đoán.',
    work: 'Bước đi táo bạo, di chuyển, dự án khởi động đầy năng lượng.',
    advice: 'Cứ tiến lên, nhưng mở mắt mà đi.',
  },
  queen: {
    name: 'Hoàng Hậu Gậy',
    up: ['tự tin', 'ấm áp', 'quyết đoán', 'cuốn hút'],
    rev: ['nghi ngờ bản thân', 'ghen tị', 'đòi hỏi', 'bất an'],
    upright:
      'Ấm áp, mạnh mẽ và thu hút. Hoàng Hậu Gậy biết rõ mình là ai và làm sáng bừng mọi nơi.',
    reversed:
      'Ngọn lửa bị nghi ngờ làm mờ hoặc biến thành ghen tị. Hãy nhớ ánh sáng của chính mình.',
    love: 'Tình yêu tự tin, hấp dẫn và chung thuỷ.',
    work: 'Lãnh đạo bằng sức hút; bạn truyền cảm hứng cho người khác.',
    advice: 'Toả sáng mà không cần xin lỗi.',
  },
  king: {
    name: 'Vua Gậy',
    up: ['tầm nhìn', 'lãnh đạo', 'khởi nghiệp', 'danh dự'],
    rev: ['bốc đồng', 'kiêu ngạo', 'kỳ vọng quá cao', 'tàn nhẫn'],
    upright:
      'Người lãnh đạo bẩm sinh với tầm nhìn lớn. Vua Gậy truyền cảm hứng và biến ý tưởng táo bạo thành hiện thực.',
    reversed:
      'Tầm nhìn biến thành nóng vội hay cái tôi. Hãy dẫn dắt cùng mọi người, không phải đứng trên họ.',
    love: 'Người bạn đời nồng nhiệt, che chở và biết mình muốn gì.',
    work: 'Khởi nghiệp, dẫn dắt đội ngũ theo một tầm nhìn.',
    advice: 'Dẫn dắt bằng tấm gương và trái tim rộng lớn.',
  },
}
