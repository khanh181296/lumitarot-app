import type { MajorId } from '../deck'
import type { CardText } from './types'

export const VI_MAJOR: Record<MajorId, CardText> = {
  fool: {
    name: 'Chàng Khờ',
    up: ['khởi đầu mới', 'tin tưởng', 'tự do', 'bước nhảy niềm tin'],
    rev: ['liều lĩnh', 'do dự', 'ngây thơ', 'bỏ lỡ khởi đầu'],
    upright:
      'Một chương mới mở ra và bạn không cần biết hết mọi câu trả lời mới bắt đầu được. Chàng Khờ bước đi với trái tim rộng mở, tin rằng con đường sẽ dạy điều cần học.',
    reversed:
      'Có thể bạn lao vào mà không nhìn đường, hoặc chùn bước vì sợ. Hãy tìm điểm giữa: giữ lòng can đảm, thêm một chút cẩn trọng.',
    love: 'Một khởi đầu nhẹ nhàng, vui vẻ, hoặc cơ hội yêu theo một cách rất mới.',
    work: 'Công việc, dự án hay hướng đi chưa từng thử; vừa làm vừa học.',
    advice: 'Hãy nhận lời phiêu lưu, nhưng nhớ mang theo điều cần thiết.',
  },
  magician: {
    name: 'Nhà Ảo Thuật',
    up: ['ý chí', 'kỹ năng', 'hiện thực hoá', 'tập trung'],
    rev: ['phân tán', 'thao túng', 'tài năng bị bỏ phí', 'lừa lọc'],
    upright:
      'Mọi thứ bạn cần đã ở trên bàn. Nhà Ảo Thuật biến ý định thành hành động: gọi tên điều mình muốn và đem kỹ năng ra dùng.',
    reversed:
      'Tài năng đang bị bỏ phí, hoặc ai đó hứa nhiều hơn khả năng. Hãy xem lại động cơ, kể cả của chính mình.',
    love: 'Sức hút rõ ràng, tự tin; nói thẳng điều bạn muốn thay vì bóng gió.',
    work: 'Thời điểm tốt để chào hàng, ra mắt hay thể hiện năng lực.',
    advice: 'Chọn một mục tiêu và dồn mọi công cụ vào đó.',
  },
  highPriestess: {
    name: 'Nữ Tư Tế',
    up: ['trực giác', 'bí ẩn', 'hiểu biết bên trong', 'tĩnh lặng'],
    rev: ['bí mật', 'phớt lờ trực giác', 'mơ hồ', 'nghĩ hời hợt'],
    upright:
      'Câu trả lời đến lặng lẽ hơn bạn nghĩ. Nữ Tư Tế bảo bạn lắng nghe bên trong, để ý giấc mơ và dấu hiệu, chờ đợi trước khi hành động.',
    reversed:
      'Có thể bạn đang lờ đi linh cảm, hoặc có điều đang bị giấu. Hãy dành chỗ cho sự im lặng, sự thật sẽ tự lộ ra.',
    love: 'Tình cảm chưa nói thành lời; mối quan hệ lớn lên nhờ kiên nhẫn chứ không nhờ ép buộc.',
    work: 'Giữ kín kế hoạch lúc này và tin vào cảm nhận của bạn về người khác.',
    advice: 'Tĩnh lại đủ lâu để nghe chính mình.',
  },
  empress: {
    name: 'Hoàng Hậu',
    up: ['sung túc', 'nuôi dưỡng', 'sáng tạo', 'cái đẹp'],
    rev: ['bế tắc sáng tạo', 'phụ thuộc', 'bỏ bê bản thân', 'bao bọc quá mức'],
    upright:
      'Cuộc sống đang chín và sinh sôi. Hoàng Hậu mang lại sự dễ chịu, niềm vui và ý tưởng màu mỡ; chăm điều bạn yêu, nó sẽ nở hoa.',
    reversed:
      'Có thể bạn cho đi nhiều đến cạn kiệt, hoặc sự sáng tạo đang tắc. Hãy chăm khu vườn của mình trước.',
    love: 'Ấm áp, trìu mến, gắn bó sâu hơn; đôi khi là tin vui về gia đình.',
    work: 'Dự án sáng tạo phát triển tốt; để ý tưởng tự lớn thay vì ép nó.',
    advice: 'Hãy nuôi dưỡng mình như cách bạn nuôi dưỡng người khác.',
  },
  emperor: {
    name: 'Hoàng Đế',
    up: ['kỷ cương', 'quyền lực', 'ổn định', 'lãnh đạo'],
    rev: ['kiểm soát', 'cứng nhắc', 'áp đặt', 'thiếu kỷ luật'],
    upright:
      'Trật tự mang lại an toàn. Hoàng Đế xây nền móng vững bằng nguyên tắc, kế hoạch và sự lãnh đạo vững vàng; hãy làm chủ phần việc của bạn.',
    reversed:
      'Khuôn khổ đã thành cái lồng, hoặc chẳng có khuôn khổ nào. Xem chỗ nào đang siết quá chặt hay buông quá lỏng.',
    love: 'Cam kết và che chở; cẩn thận để quan tâm không biến thành kiểm soát.',
    work: 'Dẫn dắt bằng kế hoạch rõ ràng; sếp hoặc người đỡ đầu đóng vai trò quan trọng.',
    advice: 'Đặt ranh giới và giữ nó một cách tử tế.',
  },
  hierophant: {
    name: 'Giáo Hoàng',
    up: ['truyền thống', 'chỉ dẫn', 'học hỏi', 'giá trị chung'],
    rev: ['nổi loạn', 'giáo điều', 'lối đi khác biệt', 'đặt câu hỏi với luật lệ'],
    upright:
      'Điều đã được thử thách có giá trị riêng. Giáo Hoàng chỉ về thầy cô, nghi thức và cộng đồng giúp bạn trưởng thành.',
    reversed:
      'Luật cũ có thể không còn hợp với bạn. Đặt câu hỏi với truyền thống và tự đi đường mình cũng được, miễn bạn hiểu vì sao.',
    love: 'Gắn bó nghiêm túc, truyền thống; đôi khi là kết hôn hoặc ra mắt gia đình.',
    work: 'Học tập, chứng chỉ hay người hướng dẫn; làm theo cách đã được chứng minh.',
    advice: 'Hiểu thật kỹ luật lệ trước khi phá nó.',
  },
  lovers: {
    name: 'Tình Nhân',
    up: ['tình yêu', 'hoà hợp', 'lựa chọn', 'đồng điệu'],
    rev: ['bất hoà', 'mất cân bằng', 'lựa chọn khó', 'lệch giá trị'],
    upright:
      'Một kết nối ý nghĩa hoặc một lựa chọn của trái tim. Tình Nhân bảo bạn chọn điều thực sự hợp với giá trị của mình, không chỉ điều dễ dàng.',
    reversed:
      'Có gì đó lệch giữa bạn và người kia, hoặc giữa lý trí và trái tim. Nói chuyện thật lòng sẽ lấy lại hài hoà.',
    love: 'Sức hút sâu sắc và đồng hành; một mối quan hệ thấy thật hợp nhau.',
    work: 'Sự hợp tác hoặc quyết định cần đúng với giá trị của bạn.',
    advice: 'Hãy chọn bằng cả con người mình.',
  },
  chariot: {
    name: 'Cỗ Xe',
    up: ['quyết tâm', 'chiến thắng', 'ý chí', 'đà tiến'],
    rev: ['mất phương hướng', 'hung hăng', 'trở ngại', 'mất kiểm soát'],
    upright:
      'Bạn thắng nhờ nắm chặt dây cương. Cỗ Xe mang lại động lực và kỷ luật để kéo những lực trái ngược về cùng một hướng.',
    reversed:
      'Có thể bạn bị kéo về hai phía hoặc đang đẩy quá mạnh. Dừng lại, chọn hướng rồi lái tiếp.',
    love: 'Cùng nhau tiến lên; chủ động với điều bạn muốn.',
    work: 'Vượt qua thử thách; thành công đến từ tập trung và bền bỉ.',
    advice: 'Giữ mắt nhìn về đích.',
  },
  strength: {
    name: 'Sức Mạnh',
    up: ['can đảm', 'kiên nhẫn', 'trắc ẩn', 'nội lực'],
    rev: ['nghi ngờ bản thân', 'kiệt sức', 'cảm xúc bùng nổ', 'bất an'],
    upright:
      'Sức mạnh thật sự thì dịu dàng. Như người phụ nữ vuốt ve con sư tử, bạn đối diện nỗi sợ và cơn giận bằng kiên nhẫn, thắng mà không cần dùng sức.',
    reversed:
      'Nghi ngờ hay bực bội đang lấn át. Hãy tử tế với chính mình; sự tự tin quay lại từ những bước nhỏ.',
    love: 'Kiên nhẫn và dịu dàng xoa dịu căng thẳng; tình yêu vừa dũng cảm vừa mềm mại.',
    work: 'Bình tĩnh trước áp lực; sự vững vàng khiến người khác nể trọng.',
    advice: 'Dẫn dắt bằng trái tim bình thản, không phải giọng nói lớn.',
  },
  hermit: {
    name: 'Ẩn Sĩ',
    up: ['một mình', 'chiêm nghiệm', 'dẫn lối bên trong', 'minh triết'],
    rev: ['cô lập', 'cô đơn', 'thu mình', 'lạc lối'],
    upright:
      'Lùi khỏi ồn ào. Ẩn Sĩ tự cầm đèn soi đường: thời gian một mình mang lại sự sáng suốt mà ngày bận rộn che khuất.',
    reversed:
      'Ở một mình đã thành cô lập, hoặc bạn đang né việc nhìn vào bên trong. Hãy tìm đến ai đó, hoặc dành thời gian thật sự để suy ngẫm.',
    love: 'Lúc để hiểu chính mình trước hoặc ngay trong một mối quan hệ.',
    work: 'Công việc sâu, tập trung; tìm người thầy thay vì đám đông.',
    advice: 'Lặng xuống và đi theo ánh sáng của riêng bạn.',
  },
  wheel: {
    name: 'Vòng Quay Số Phận',
    up: ['thay đổi', 'chu kỳ', 'may mắn', 'bước ngoặt'],
    rev: ['xui rủi', 'chống lại thay đổi', 'vòng lặp cũ', 'trắc trở'],
    upright:
      'Bánh xe quay và vận may đổi chiều có lợi cho bạn. Hãy thuận theo thay đổi: điều đã đi sẽ quay về.',
    reversed:
      'Một giai đoạn đi xuống hoặc một khuôn mẫu cứ lặp lại. Bạn không ngăn được bánh xe, nhưng có thể đổi cách phản ứng.',
    love: 'Những cuộc gặp như định mệnh hoặc giai đoạn mới trong tình cảm.',
    work: 'Cơ hội bất ngờ; thời điểm đang đứng về phía bạn.',
    advice: 'Thuận theo dòng chảy thay vì chống lại nó.',
  },
  justice: {
    name: 'Công Lý',
    up: ['công bằng', 'sự thật', 'nhân quả', 'trách nhiệm'],
    rev: ['bất công', 'thiếu trung thực', 'trốn tránh trách nhiệm', 'thiên vị'],
    upright:
      'Điều đúng và công bằng sẽ được nhìn thấy. Công Lý cân mọi lựa chọn; sống chính trực thì kết quả sẽ xứng đáng.',
    reversed:
      'Có điều gì đó không công bằng, hoặc ai đó né trách nhiệm. Thành thật với bản thân về phần của mình.',
    love: 'Cân bằng và trung thực giữa hai người; thoả thuận công bằng.',
    work: 'Hợp đồng, việc pháp lý và quyết định suôn sẻ khi bạn trung thực.',
    advice: 'Làm điều đúng, kể cả khi không ai nhìn.',
  },
  hangedMan: {
    name: 'Người Treo Ngược',
    up: ['tạm dừng', 'buông bỏ', 'góc nhìn mới', 'chấp nhận'],
    rev: ['trì hoãn', 'kháng cự', 'hy sinh vô ích', 'do dự'],
    upright:
      'Tiến bộ đến từ việc dừng lại. Người Treo Ngược nhìn thế giới lộn ngược và tìm ra câu trả lời chỉ kiên nhẫn mới thấy.',
    reversed:
      'Có thể bạn đang mắc kẹt chờ một điều không đến, hoặc chống lại một khoảng nghỉ cần thiết. Hãy quyết hoặc buông.',
    love: 'Cho mối quan hệ khoảng thở; nhìn từ phía người kia mọi thứ sẽ khác.',
    work: 'Một sự chậm trễ mang lại góc nhìn tốt hơn; đừng ép kết quả.',
    advice: 'Lật ngược vấn đề mà nhìn.',
  },
  death: {
    name: 'Cái Chết',
    up: ['kết thúc', 'chuyển hoá', 'chuyển giao', 'dọn chỗ'],
    rev: ['sợ thay đổi', 'trì trệ', 'sợ kết thúc', 'níu giữ'],
    upright:
      'Hiếm khi mang nghĩa đen, lá Cái Chết báo một sự kết thúc để nhường chỗ cho điều mới. Hãy để chương cũ khép lại để chương sau bắt đầu.',
    reversed: 'Có thể bạn đang níu điều đã qua. Giữ lại tốn sức hơn là buông tay.',
    love: 'Mối quan hệ chuyển hoá, hoặc một chương khép lại để có điều lành mạnh hơn.',
    work: 'Một vai trò hay dự án kết thúc; hướng đi mới đang thành hình.',
    advice: 'Buông điều đã hết mùa của nó.',
  },
  temperance: {
    name: 'Tiết Độ',
    up: ['cân bằng', 'điều độ', 'kiên nhẫn', 'chữa lành'],
    rev: ['thái quá', 'mất cân bằng', 'nóng vội', 'xung khắc'],
    upright:
      'Pha đúng thứ, đúng liều. Tiết Độ chậm rãi hoà các mặt đối lập và kết quả là chữa lành, hài hoà.',
    reversed:
      'Có thứ đang quá đà: công việc, ăn uống, cảm xúc hay chi tiêu. Hãy tìm lại con đường ở giữa.',
    love: 'Mối quan hệ êm, cân bằng nhờ biết nhường nhịn.',
    work: 'Tiến bộ đều và làm việc nhóm tốt hơn là vội vàng.',
    advice: 'Đi chậm và tìm công thức phù hợp.',
  },
  devil: {
    name: 'Ác Quỷ',
    up: ['ràng buộc', 'cám dỗ', 'mặt tối', 'giam hãm'],
    rev: ['giải thoát', 'phá xiềng', 'tỉnh thức', 'lấy lại quyền làm chủ'],
    upright:
      'Có thứ đang trói buộc bạn mà bạn hoàn toàn có thể rời đi: một thói quen, một ham muốn, một nỗi sợ. Sợi xích trong lá bài vốn lỏng.',
    reversed: 'Bạn bắt đầu nhìn thấy sợi xích và tháo nó ra. Sự tự do khỏi khuôn mẫu cũ đã gần.',
    love: 'Sức hút mãnh liệt hoặc một ràng buộc không lành mạnh; hãy phân biệt rõ.',
    work: 'Thấy bị trói vì tiền hay vị trí; xem điều gì thực sự giữ chân bạn.',
    advice: 'Gọi tên thứ đang điều khiển bạn, rồi nới nó ra.',
  },
  tower: {
    name: 'Toà Tháp',
    up: ['biến động', 'thay đổi đột ngột', 'vỡ lẽ', 'thức tỉnh'],
    rev: ['né tránh đổ vỡ', 'sợ thay đổi', 'sụp đổ bị trì hoãn', 'chuyển biến bên trong'],
    upright:
      'Thứ xây trên nền lung lay sụp xuống rất nhanh. Đó là cú sốc, nhưng nó dọn đường cho điều chân thật hơn.',
    reversed:
      'Thay đổi vẫn sẽ đến; chống lại chỉ làm sự sụp đổ đến chậm hơn. Có khi sự chuyển biến đang diễn ra bên trong bạn.',
    love: 'Một sự thật bất ngờ lộ ra; điều còn lại sau đó là thật lòng.',
    work: 'Thay đổi bất ngờ ở chỗ làm; xây lại trên nền vững hơn.',
    advice: 'Để nó đổ, rồi xây tốt hơn.',
  },
  star: {
    name: 'Ngôi Sao',
    up: ['hy vọng', 'chữa lành', 'niềm tin', 'hồi sinh'],
    rev: ['nản lòng', 'mất niềm tin', 'mất kết nối', 'thiếu cảm hứng'],
    upright:
      'Sau bão là một đêm yên và nhiều hy vọng. Ngôi Sao mang đến chữa lành, cảm hứng và niềm tin lặng lẽ rằng mọi thứ sẽ ổn.',
    reversed:
      'Hy vọng lúc này có vẻ xa. Những hành động nhỏ chăm sóc bản thân sẽ thắp lại đường về.',
    love: 'Chữa lành và tình yêu chân thành; một kết nối dịu dàng, đầy hy vọng.',
    work: 'Cảm hứng quay lại; theo đuổi mục tiêu bạn thấy có ý nghĩa.',
    advice: 'Hãy tiếp tục tin; ánh sáng là thật.',
  },
  moon: {
    name: 'Mặt Trăng',
    up: ['ảo ảnh', 'trực giác', 'giấc mơ', 'điều chưa biết'],
    rev: ['sáng tỏ dần', 'buông nỗi sợ', 'sự thật lộ ra', 'hết mơ hồ'],
    upright:
      'Không phải mọi thứ đều như vẻ ngoài. Mặt Trăng chỉ soi đường lờ mờ; hãy tin trực giác và đi thận trọng qua sự bất định.',
    reversed: 'Sương mù bắt đầu tan và nỗi sợ mất dần sức mạnh. Điều bị giấu sẽ ra ánh sáng.',
    love: 'Cảm xúc chưa rõ hoặc nghi ngờ; đừng đoán, hãy hỏi.',
    work: 'Thiếu thông tin; đọc kỹ chi tiết trước khi quyết định.',
    advice: 'Đi theo cảm nhận, nhưng kiểm tra sự thật.',
  },
  sun: {
    name: 'Mặt Trời',
    up: ['niềm vui', 'thành công', 'sức sống', 'lạc quan'],
    rev: ['u ám tạm thời', 'thành công chậm', 'quá tự tin', 'tổn thương đứa trẻ bên trong'],
    upright:
      'Một trong những lá sáng nhất bộ bài. Mặt Trời mang đến niềm vui, sự ấm áp, thành công và tự do được là chính mình.',
    reversed:
      'Ánh sáng chỉ đang nấp sau mây. Niềm vui vẫn ở đây; có khi bạn cần tìm nó hoặc bớt kỳ vọng.',
    love: 'Tình yêu vui vẻ, cởi mở; mối quan hệ bạn có thể tự hào cho cả thế giới biết.',
    work: 'Được công nhận và thành công; công việc của bạn toả sáng.',
    advice: 'Tận hưởng trọn vẹn; bạn xứng đáng.',
  },
  judgement: {
    name: 'Phán Xét',
    up: ['thức tỉnh', 'tổng kết', 'tái sinh', 'tiếng gọi'],
    rev: ['nghi ngờ bản thân', 'lờ tiếng gọi', 'tự trách khắt khe', 'hối tiếc'],
    upright:
      'Một hồi chuông thức tỉnh. Phán Xét bảo bạn nhìn lại thật lòng, tha thứ, rồi đứng dậy trở thành con người mình được sinh ra để làm.',
    reversed:
      'Có thể bạn đang tự trách quá nặng hoặc phớt lờ tiếng gọi. Học từ quá khứ mà đừng sống trong nó.',
    love: 'Cơ hội thứ hai hoặc bước ngoặt làm tình cảm sống lại.',
    work: 'Tiếng gọi nghề nghiệp rõ dần; một quyết định lớn về con đường của bạn.',
    advice: 'Đáp lại tiếng gọi; tha thứ và bắt đầu lại.',
  },
  world: {
    name: 'Thế Giới',
    up: ['hoàn thành', 'trọn vẹn', 'thành tựu', 'du hành'],
    rev: ['việc dang dở', 'chậm trễ', 'chưa khép lại', 'đi tắt'],
    upright:
      'Một chu kỳ khép lại thật đẹp. Thế Giới mang đến sự viên mãn, thành tựu và cảm giác mọi thứ đã về đúng chỗ.',
    reversed:
      'Việc gì đó gần xong nhưng chưa hẳn. Hãy buộc lại các mối còn lỏng trước khi bước vào hành trình mới.',
    love: 'Một mối quan hệ trọn vẹn, mãn nguyện; đôi khi là tình yêu từ phương xa.',
    work: 'Đạt mục tiêu; được công nhận hoặc công việc vươn ra nước ngoài.',
    advice: 'Kết thúc cho trọn, rồi ăn mừng.',
  },
}
