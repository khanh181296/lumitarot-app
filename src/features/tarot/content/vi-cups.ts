import type { Rank } from '../deck'
import type { CardText } from './types'

export const VI_CUPS: Record<Rank, CardText> = {
  ace: {
    name: 'Ách Cốc',
    up: ['tình yêu mới', 'trắc ẩn', 'cảm xúc hồi sinh', 'trực giác'],
    rev: ['cảm xúc bị chặn', 'trống rỗng', 'cần yêu bản thân', 'kìm nén'],
    upright:
      'Chiếc cốc tràn đầy. Một cảm xúc mới, một tình yêu mới hay sự bình yên sâu sắc đang tràn vào cuộc sống bạn.',
    reversed:
      'Trái tim thấy khép lại hoặc trống trải. Hãy bắt đầu bằng việc rót đầy chiếc cốc của chính mình.',
    love: 'Tình yêu mới hoặc một khởi đầu mở lòng.',
    work: 'Công việc có ý nghĩa; sự tử tế nơi làm việc.',
    advice: 'Mở lòng và để cảm xúc chảy.',
  },
  '2': {
    name: 'Hai Cốc',
    up: ['đồng hành', 'thu hút lẫn nhau', 'kết nối', 'hoà hợp'],
    rev: ['mất cân bằng', 'giao tiếp đứt gãy', 'căng thẳng', 'chia xa'],
    upright:
      'Hai trái tim gặp nhau ngang hàng. Một kết nối sâu sắc, một lời hứa, một tình cảm có qua có lại.',
    reversed: 'Có điều lệch giữa hai người. Nói chuyện thật lòng để lấy lại kết nối.',
    love: 'Tri kỷ, một mối hợp ý nghĩa, làm lành.',
    work: 'Một sự hợp tác tốt hoặc cộng sự đáng tin.',
    advice: 'Hãy gặp nhau ở giữa đường.',
  },
  '3': {
    name: 'Ba Cốc',
    up: ['tình bạn', 'ăn mừng', 'cộng đồng', 'niềm vui'],
    rev: ['buôn chuyện', 'xa cách', 'quá đà', 'người thứ ba'],
    upright:
      'Nâng ly cùng bạn bè. Ba Cốc mừng cộng đồng, những cuộc hội ngộ và niềm vui được chia sẻ.',
    reversed:
      'Vui chơi quá đà hoặc một tình bạn đã sứt mẻ. Cẩn thận lời đồn hoặc ai đó chen vào giữa.',
    love: 'Mừng tình yêu cùng bạn bè; những ngày vui quây quần.',
    work: 'Thành công của cả nhóm và đồng nghiệp vui vẻ.',
    advice: 'Chia sẻ khoảnh khắc đẹp với người bạn thương.',
  },
  '4': {
    name: 'Bốn Cốc',
    up: ['thờ ơ', 'trầm ngâm', 'bỏ lỡ cơ hội', 'bất mãn'],
    rev: ['hứng thú trở lại', 'chấp nhận', 'nhận ra điều mới', 'bước tiếp'],
    upright:
      'Một lời mời đang ở ngay bên cạnh nhưng bạn nhìn sang hướng khác. Sự chán chường có thể đang che mất cơ hội.',
    reversed: 'Bạn đang tỉnh dậy sau giai đoạn ủ rũ và sẵn sàng nói có lần nữa.',
    love: 'Thấy nhàm hoặc lưỡng lự; để ý điều đang được trao cho bạn.',
    work: 'Thiếu động lực; nhìn lại những cơ hội đang bị bỏ qua.',
    advice: 'Ngẩng lên khỏi dòng suy nghĩ.',
  },
  '5': {
    name: 'Năm Cốc',
    up: ['mất mát', 'đau buồn', 'hối tiếc', 'thất vọng'],
    rev: ['chấp nhận', 'bước tiếp', 'tha thứ', 'tìm lại bình yên'],
    upright:
      'Ba chiếc cốc đã đổ, nhưng hai chiếc vẫn đứng sau lưng bạn. Hãy khóc cho điều đã mất, rồi quay người lại.',
    reversed: 'Bạn bắt đầu lành lại và nhìn thấy những gì còn lại. Tha thứ mở đường đi tiếp.',
    love: 'Đau lòng hoặc tiếc nuối; vết thương vẫn có thể lành.',
    work: 'Một thất bại để học; đừng buông hết mọi thứ.',
    advice: 'Buồn đi, rồi nhìn thấy điều vẫn còn.',
  },
  '6': {
    name: 'Sáu Cốc',
    up: ['hoài niệm', 'tuổi thơ', 'trong sáng', 'tử tế'],
    rev: ['sống trong quá khứ', 'bước tới', 'kỷ niệm tô hồng', 'tự lập'],
    upright:
      'Một ký ức ngọt ngào hoặc người xưa quay lại. Niềm vui giản dị và sự tử tế sưởi ấm trái tim.',
    reversed: 'Quá khứ đang kéo quá mạnh. Trân trọng nó, rồi sống cho hôm nay.',
    love: 'Người yêu cũ, hoặc tình cảm hồn nhiên, dịu dàng.',
    work: 'Quay lại một dự án cũ hay một nơi quen thuộc.',
    advice: 'Nhớ lại bằng lòng biết ơn, rồi bước tiếp.',
  },
  '7': {
    name: 'Bảy Cốc',
    up: ['nhiều lựa chọn', 'mơ mộng', 'ảo tưởng', 'viển vông'],
    rev: ['sáng tỏ', 'quyết đoán', 'đối diện thực tế', 'tập trung'],
    upright:
      'Nhiều chiếc cốc, nhiều giấc mơ. Không phải lựa chọn nào cũng thật; hãy chọn cẩn thận.',
    reversed: 'Sương tan và một con đường hiện rõ. Đã đến lúc cam kết.',
    love: 'Mơ mộng về một người; hãy nhìn họ như họ thật sự là.',
    work: 'Nhiều phương án; chọn cái thực tế nhất.',
    advice: 'Tách giấc mơ khỏi kế hoạch.',
  },
  '8': {
    name: 'Tám Cốc',
    up: ['rời đi', 'tìm điều sâu hơn', 'vỡ mộng', 'buông bỏ'],
    rev: ['sợ rời đi', 'trôi dạt', 'ở lại quá lâu', 'thử lại lần nữa'],
    upright:
      'Điều này không còn làm bạn đầy đủ, nên bạn rời đi tìm thứ làm được. Ra đi cũng là can đảm.',
    reversed: 'Bạn biết đã đến lúc nhưng chưa rời được, hoặc đi quá vội. Hãy thành thật về lý do.',
    love: 'Rời khỏi điều không làm bạn hạnh phúc.',
    work: 'Rời một công việc đã mất ý nghĩa.',
    advice: 'Đi về nơi trái tim được nuôi dưỡng.',
  },
  '9': {
    name: 'Chín Cốc',
    up: ['mãn nguyện', 'ước mơ thành thật', 'hài lòng', 'biết ơn'],
    rev: ['hạnh phúc bên trong', 'vật chất', 'không thoả mãn', 'tự mãn'],
    upright: 'Lá bài điều ước. Điều bạn mong đang tới và bạn có thể tận hưởng trọn vẹn.',
    reversed:
      'Có được điều mình muốn nhưng không vui như tưởng. Hãy tìm niềm vui bền lâu ở bên trong.',
    love: 'Mối quan hệ hạnh phúc, mãn nguyện; ước mơ thành thật.',
    work: 'Đạt mục tiêu và tự hào về bản thân.',
    advice: 'Hãy ước, và biết ơn.',
  },
  '10': {
    name: 'Mười Cốc',
    up: ['gia đình hạnh phúc', 'hoà thuận', 'viên mãn', 'niềm vui lâu dài'],
    rev: ['bất hoà gia đình', 'tổ ấm rạn nứt', 'lệch giá trị', 'xa cách'],
    upright:
      'Cầu vồng trên mái nhà hạnh phúc. Viên mãn về cảm xúc, gia đình hoà thuận và tình yêu bền lâu.',
    reversed: 'Gia đình hay tổ ấm đang lệch nhịp. Hãy kết nối lại bằng những gì cùng có.',
    love: 'Hạnh phúc lâu dài, cam kết, xây dựng gia đình.',
    work: 'Cân bằng công việc và cuộc sống; đồng nghiệp như người nhà.',
    advice: 'Trân trọng những người khiến bạn thấy như ở nhà.',
  },
  page: {
    name: 'Tiểu Đồng Cốc',
    up: ['ý tưởng sáng tạo', 'nhạy cảm', 'tò mò', 'lời nhắn ngọt ngào'],
    rev: ['non nớt cảm xúc', 'bế tắc sáng tạo', 'bất an', 'trốn tránh'],
    upright:
      'Một chú cá nhảy ra khỏi cốc: bất ngờ vui, ý tưởng sáng tạo hay một lời nhắn ngọt ngào.',
    reversed: 'Dễ tổn thương hoặc sáng tạo đang tắc. Hãy nhẹ nhàng với đứa trẻ bên trong.',
    love: 'Một lời tỏ tình dễ thương hoặc rung động mới.',
    work: 'Ý tưởng sáng tạo hay cơ hội nghệ thuật.',
    advice: 'Hãy để ngỏ lòng cho điều bất ngờ.',
  },
  knight: {
    name: 'Hiệp Sĩ Cốc',
    up: ['lãng mạn', 'quyến rũ', 'theo con tim', 'lời mời'],
    rev: ['thất thường', 'phi thực tế', 'ghen tuông', 'thất vọng'],
    upright:
      'Chàng lãng mạn trên lưng ngựa trắng. Một lời mời, lời cầu hôn hay một đề nghị lý tưởng đang đến.',
    reversed: 'Lời ngọt mà thiếu thực chất, hoặc cảm xúc đổi như thời tiết. Hãy nhìn qua lời nói.',
    love: 'Cử chỉ lãng mạn, cầu hôn, bị cuốn đi vì yêu.',
    work: 'Lời mời hợp với trái tim; nhớ kiểm tra chi tiết.',
    advice: 'Theo con tim, nhưng giữ chân chạm đất.',
  },
  queen: {
    name: 'Hoàng Hậu Cốc',
    up: ['trắc ẩn', 'trực giác', 'cảm xúc vững vàng', 'chăm sóc'],
    rev: ['phụ thuộc cảm xúc', 'quá tải cảm xúc', 'bất an', 'bỏ bê bản thân'],
    upright:
      'Rất biết quan tâm và trực giác sâu. Hoàng Hậu Cốc lắng nghe, thấu hiểu và là chỗ dựa cho người khác.',
    reversed: 'Bạn đang hấp thụ cảm xúc của mọi người. Hãy chăm cả trái tim mình nữa.',
    love: 'Tình yêu dịu dàng, tận tuỵ, sâu sắc.',
    work: 'Vai trò chăm sóc; tin vào cảm nhận của bạn về con người.',
    advice: 'Cảm nhận sâu, nhưng che chở trái tim mình.',
  },
  king: {
    name: 'Vua Cốc',
    up: ['cân bằng cảm xúc', 'khéo léo', 'điềm tĩnh', 'minh triết'],
    rev: ['thất thường', 'thao túng', 'lạnh lùng', 'cảm xúc bất ổn'],
    upright:
      'Bình tĩnh giữa cơn bão. Vua Cốc cân bằng trái tim và lý trí bằng sự tử tế và khôn ngoan vững vàng.',
    reversed:
      'Cảm xúc bị giấu đi hoặc dùng để kiểm soát. Sự cân bằng đã trượt; hít thở và trở lại bình tĩnh.',
    love: 'Người bạn đời trưởng thành, biết nâng đỡ.',
    work: 'Lãnh đạo điềm tĩnh; một cố vấn khôn ngoan.',
    advice: 'Giữ sự tử tế và vững vàng.',
  },
}
