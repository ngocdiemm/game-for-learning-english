/* C.V: Câu điều kiện */
defineChapter('structures', {
  id: 'conditionals',
  title: 'Câu điều kiện',
  blurb: 'Nếu thế này thì thế kia: điều luôn đúng, có thể xảy ra và không có thật.',
  lessons: [
    {
      id: 'zero-conditional',
      title: 'Điều kiện loại 0',
      english: 'Zero conditional',
      goal: 'Bạn nói được những điều luôn đúng, thói quen và lời dặn bằng câu có if.',
      cards: [
        {
          title: 'Hễ thế này là thế kia',
          text: `<b>Câu điều kiện</b> gồm hai vế: <b>vế if</b> nêu điều kiện, <b>vế chính</b> nêu kết quả. Loại 0 nói điều <b>luôn đúng</b>: sự thật tự nhiên hoặc thói quen.
= If + hiện tại đơn, hiện tại đơn
> If you heat ice, it melts. | Nếu bạn làm nóng nước đá, nó tan ra.
> If I drink coffee at night, I can’t sleep. | Hễ uống cà phê buổi tối là tôi mất ngủ.
- Mẹo: thay “nếu” bằng “hễ, cứ” mà vẫn hợp thì là loại 0.`,
          check: ask(
            'If you mix blue and yellow, you ___ green.',
            'get',
            ['got', 'getting', 'gets'],
            'Trộn xanh dương với vàng lúc nào cũng ra xanh lá, một sự thật luôn đúng, nên cả hai vế dùng hiện tại đơn. Chủ ngữ you đi với get, không phải gets. Got là quá khứ, getting thiếu be.',
          ),
        },
        {
          title: 'Chia động từ và dấu phẩy',
          text: `Cả hai vế là hiện tại đơn, nên nhớ <b>-s</b> với he, she, it.
= If + S + V(s), S + V(s)
= S + V(s) + if + S + V(s)
> If Tom eats nuts, he gets ill. | Hễ ăn hạt là Tom bị ốm.
> Tom gets ill if he eats nuts. | Tom bị ốm nếu ăn hạt.
- Vế if đứng trước: có dấu phẩy. Vế if đứng sau: không cần.
- Mỗi vế phải có chủ ngữ riêng.
! If eats nuts, he gets ill. | Vế if thiếu chủ ngữ he.`,
          check: ask(
            'If my cat ___ hungry, she sits by the fridge.',
            'is',
            ['are', 'be', 'does'],
            'My cat là số ít và hungry là tính từ, nên vế if cần is. Be nguyên dạng không đứng sau chủ ngữ trong câu kể. Does không đi với tính từ, còn are dành cho số nhiều.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Vế nào phủ định thì vế đó mượn don’t, doesn’t. Câu hỏi chỉ đảo ở <b>vế chính</b>.
= If + S + don’t/doesn’t + V, S + V
= Wh + do/does + S + V + if ...?
> If plants don’t get water, they die. | Nếu cây không có nước, chúng chết.
> What do you do if you can’t sleep? | Bạn làm gì nếu không ngủ được?
! What do you do if do you feel sad? | Vế if không đảo: if you feel sad.`,
          check: ask(
            'What does Mai do if she ___ a word?',
            'doesn’t know',
            ['don’t know', 'doesn’t knows', 'not know'],
            'Vế if giữ trật tự câu kể, chủ ngữ she cần doesn’t + nguyên mẫu: doesn’t know. Don’t không hợp với she. Knows thừa -s vì doesn’t đã mang dấu ngôi, còn not không thể đứng một mình.',
          ),
        },
        {
          title: 'If kèm lời dặn',
          text: `Vế chính có thể là <b>câu mệnh lệnh</b> hoặc có can, must, should. Đây là cách viết lời dặn, hướng dẫn.
= If + hiện tại đơn, (don’t) + V nguyên mẫu
> If you feel ill, stay at home. | Nếu thấy mệt thì ở nhà.
> If the light is red, don’t cross. | Nếu đèn đỏ thì đừng qua đường.
- Với sự thật và thói quen, if và <b>when</b> gần như thay nhau được:
> When you heat ice, it melts. | Khi bạn làm nóng nước đá, nó tan ra.`,
          check: ask(
            'If you see smoke, ___ the lift.',
            'don’t use',
            ['not use', 'doesn’t use', 'you not use'],
            'Vế chính là lời dặn nên dùng mệnh lệnh phủ định: don’t + nguyên mẫu. Not use là dịch từng chữ từ “không dùng”. Doesn’t cần chủ ngữ số ít, còn “you not use” thiếu trợ động từ.',
          ),
        },
        {
          title: 'Những lỗi hay gặp',
          text: `Tiếng Việt nói “nếu ... <b>thì</b> ...”. Tiếng Anh chỉ cần dấu phẩy, không bắt buộc có từ cho “thì”.
! If you heat ice, so it melts. | Bỏ so: đã có if thì không thêm so.
! If it is hot, ice melt. | Ice là số ít: ice melts.
! If I tired, I go to bed. | Tired là tính từ, cần be: If I am tired.
= If + S + am/is/are + adj, S + V(s)
- Loại 0 nói chung cho mọi lần. Một lần cụ thể ở tương lai sẽ dùng loại 1 với will, học ở bài sau.`,
          check: ask(
            'Chọn câu đúng.',
            'If I am late, my boss gets angry.',
            [
              'If I late, my boss gets angry.',
              'If I am late, so my boss gets angry.',
              'If I am late, my boss get angry.',
            ],
            'Late là tính từ nên cần am trước nó. If đã nối hai vế, vì vậy không chen thêm so theo kiểu “nếu ... thì”. My boss là số ít nên động từ phải có -s: gets.',
          ),
        },
      ],
      story: {
        title: 'Nội quy vòng xoay ngựa gỗ',
        lines: [
          [
            'Nam looks after the carousel, and he knows it well.',
            'Nam trông vòng xoay ngựa gỗ và hiểu nó rất rõ.',
          ],
          [
            'If he <b>presses</b> the green button, the horses <b>start</b> to move.',
            'Hễ cậu bấm nút xanh là đàn ngựa bắt đầu chạy.',
          ],
          ['If it <b>rains</b>, the seats <b>get</b> wet.', 'Hễ trời mưa là ghế bị ướt.'],
          ['Children always <b>laugh</b> if the music <b>is</b> fast.', 'Bọn trẻ luôn cười nếu nhạc nhanh.'],
          [
            'There is a sign on the gate: “If you <b>feel</b> sick, <b>tell</b> the staff.”',
            'Trên cổng có tấm biển: “Nếu thấy khó chịu, hãy báo nhân viên.”',
          ],
          [
            'If a child <b>doesn’t want</b> to ride alone, Nam <b>rides</b> with them.',
            'Nếu bé nào không muốn ngồi một mình, Nam ngồi cùng.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu về nút xanh dùng hiện tại đơn ở cả hai vế?',
            'Vì lần nào bấm cũng cho cùng một kết quả.',
            [
              'Vì Nam đang bấm nút đúng lúc này.',
              'Vì việc đó đã xảy ra hôm qua.',
              'Vì đó là điều không có thật.',
            ],
            'Bấm nút xanh thì ngựa chạy, một quan hệ luôn đúng, vì vậy đây là loại 0 với hai vế hiện tại đơn. Nếu đang bấm lúc này sẽ cần thì tiếp diễn, còn việc hôm qua cần quá khứ.',
          ),
          ask(
            'Trong tấm biển, tell là dạng gì?',
            'Câu mệnh lệnh ở vế chính.',
            [
              'Hiện tại đơn với chủ ngữ the staff.',
              'Quá khứ của động từ tell.',
              'Danh từ làm tân ngữ của feel.',
            ],
            'Vế chính không có chủ ngữ và bắt đầu bằng động từ nguyên mẫu, đó là mệnh lệnh: hãy báo cho nhân viên. The staff là tân ngữ, người được báo. Quá khứ của tell là told.',
          ),
        ],
      },
      practice: [
        ask(
          'If you ___ water to 100 degrees, it boils.',
          'heat',
          ['heats', 'heated', 'heating'],
          'Nước sôi ở 100 độ là sự thật nên vế if dùng hiện tại đơn. Chủ ngữ you đi với heat, không thêm -s. Vế sau có boils ở hiện tại, vì vậy heated lệch thì, còn heating thiếu be.',
        ),
        ask(
          'If my brother eats fish, he ___ ill.',
          'gets',
          ['get', 'getting', 'is get'],
          'Đây là chuyện lần nào cũng xảy ra, nên vế chính dùng hiện tại đơn. Chủ ngữ he cần động từ thêm -s: gets. “Is get” ghép be với động từ thường, một lỗi hay gặp của người Việt.',
        ),
        ask(
          'Chọn câu có dấu phẩy đúng chuẩn.',
          'If it is hot, we open the windows.',
          [
            'If it is hot we, open the windows.',
            'If it, is hot we open the windows.',
            'If, it is hot we open the windows.',
          ],
          'Khi vế if đứng trước, dấu phẩy nằm giữa hai vế, tức là sau hot. Các câu còn lại chen dấu phẩy vào giữa chủ ngữ và động từ hoặc ngay sau if, làm vỡ câu.',
        ),
        ask(
          'Phần nào sai trong câu: “If the baby cry, her father sings to her.”',
          'cry',
          ['If', 'sings', 'to her'],
          'The baby là số ít nên động từ vế if phải là cries: tận cùng phụ âm + y đổi thành -ies. Sings đã chia đúng với her father, và sing to somebody là cụm đúng.',
        ),
        ask(
          'If people ___ enough, they get tired.',
          'don’t sleep',
          ['doesn’t sleep', 'not sleep', 'aren’t sleep'],
          'People là danh từ số nhiều nên phủ định dùng don’t + sleep. Doesn’t dành cho số ít. Not không tự làm phủ định cho động từ thường, và aren’t không đi với nguyên mẫu sleep.',
        ),
        ask(
          'Chọn câu hỏi đúng.',
          'What do you do if you miss the bus?',
          [
            'What do you do if do you miss the bus?',
            'What you do if you miss the bus?',
            'What do you do if you misses the bus?',
          ],
          'Chỉ vế chính có trợ động từ do đứng trước chủ ngữ. Vế if giữ trật tự câu kể nên không có do. Bỏ do ở vế chính cũng sai, còn misses không hợp với chủ ngữ you.',
        ),
        ask(
          'If you have a fever, ___ a lot of water.',
          'drink',
          ['drinks', 'drinking', 'to drink'],
          'Vế chính là lời khuyên ở dạng mệnh lệnh nên bắt đầu bằng nguyên mẫu drink. Drinks cần chủ ngữ số ít. Drinking và to drink không tạo thành câu mệnh lệnh được.',
        ),
        ask(
          'Trong câu nào có thể thay if bằng when mà nghĩa gần như không đổi?',
          'If you touch ice, it feels cold.',
          [
            'If I win the lottery, I’ll buy a boat.',
            'If she calls tonight, tell her I’m out.',
            'If it rains on Sunday, we’ll cancel the trip.',
          ],
          'Đá lúc nào cũng lạnh, nên “nếu chạm” và “khi chạm” như nhau. Ba câu còn lại nói về một việc chưa chắc xảy ra. Dùng when sẽ thành chắc chắn trúng số, chắc chắn gọi, chắc chắn mưa.',
        ),
        ask(
          'Dịch: “Hễ trời lạnh là bà tôi đau lưng.”',
          'If it is cold, my grandmother’s back hurts.',
          [
            'If cold, so my grandmother’s back hurts.',
            'If it is cold, my grandmother’s back hurt.',
            'If it cold, my grandmother’s back hurts.',
          ],
          'Nói về thời tiết cần chủ ngữ it và động từ be: it is cold. Back là số ít nên hurts có -s. So không đứng cùng if, và bỏ is trước tính từ cold là lỗi thiếu be.',
        ),
        ask(
          'Vì sao câu “If you are tired, so take a break” sai?',
          'Vì đã có if thì không dùng so để nối vế chính.',
          [
            'Vì take phải đổi thành takes.',
            'Vì are phải đổi thành were.',
            'Vì vế if không được đứng đầu câu.',
          ],
          'Hai vế đã được nối bằng if, thêm so là nối hai lần. Lỗi này đến từ cách nói “nếu ... thì” trong tiếng Việt. Take ở dạng mệnh lệnh là đúng, và vế if đứng trước hay sau đều được.',
        ),
        ask(
          'Lan always ___ a taxi if she finishes work after midnight.',
          'takes',
          ['take', 'taking', 'is take'],
          'Always và cả câu nói về thói quen, nên vế chính dùng hiện tại đơn. Lan là ngôi thứ ba số ít, động từ thêm -s thành takes. Taking thiếu be, “is take” ghép sai hai động từ.',
        ),
        ask(
          'Viết lại với if ở đầu câu: “Plants die if they don’t get light.”',
          'If plants don’t get light, they die.',
          [
            'If plants die, they don’t get light.',
            'If plants don’t get light they, die.',
            'If don’t get light, plants die.',
          ],
          'Chuyển nguyên vế điều kiện lên đầu, thêm dấu phẩy, và gọi tên plants ở lần nhắc đầu tiên. “If plants die” đảo nguyên nhân với kết quả. Vế if cũng không được thiếu chủ ngữ.',
        ),
        ask(
          'Câu nào nói về một thói quen, không phải một lần cụ thể?',
          'If I have time, I walk to work.',
          [
            'If I have time tomorrow, I’ll walk to work.',
            'If I have time tonight, I’ll call you.',
            'If I finish early today, I’ll cook.',
          ],
          'Hai vế cùng hiện tại đơn và không có mốc cụ thể cho biết đây là việc lặp lại. Ba câu kia có tomorrow, tonight, today cùng will, nên nói về đúng một lần sắp tới.',
        ),
        ask(
          'If the machine ___ working, the red light comes on.',
          'stops',
          ['stop', 'is stop', 'stopping'],
          'The machine là số ít và câu nói cách máy luôn hoạt động, nên dùng hiện tại đơn stops. Sau đó là working vì stop + V-ing nghĩa là ngừng làm. “Is stop” và stopping đều sai dạng.',
        ),
      ],
      tip: 'Điều luôn đúng: cả hai vế đều hiện tại đơn.',
    },
    {
      id: 'first-conditional',
      title: 'Điều kiện loại 1',
      english: 'First conditional',
      goal: 'Bạn nói được điều có thể xảy ra trong tương lai và kết quả của nó.',
      cards: [
        {
          title: 'Có thể xảy ra thật',
          text: `Loại 1 nói về một việc <b>có thể xảy ra</b> ở hiện tại hoặc tương lai, kèm kết quả của nó.
= If + hiện tại đơn, S + will + V
> If it rains tomorrow, we will stay home. | Nếu mai trời mưa, chúng tôi sẽ ở nhà.
> If you run, you’ll catch the bus. | Nếu chạy, bạn sẽ kịp xe buýt.
- Dùng cho dự đoán, lời hứa, cảnh báo, thương lượng.
- Loại 0 là mọi lần, loại 1 là <b>một lần cụ thể</b>.`,
          check: ask(
            'If we leave now, we ___ there before six.',
            'will be',
            ['were', 'are being', 'will being'],
            'Vế if ở hiện tại đơn nêu điều kiện có thật, còn việc đến nơi là kết quả sắp tới, nên dùng will + nguyên mẫu be. Were là quá khứ. Sau will không bao giờ là V-ing.',
          ),
        },
        {
          title: 'Không đặt will sau if',
          text: `Vế if nói về tương lai nhưng vẫn dùng <b>hiện tại đơn</b>, giống mệnh đề có when, before. Will chỉ nằm ở vế chính.
= If + S + V(s), S + will + V
= S + will + V + if + S + V(s)
> If she calls, I’ll tell you. | Nếu cô ấy gọi, tôi sẽ báo bạn.
> I’ll tell you if she calls. | Tôi sẽ báo bạn nếu cô ấy gọi.
! If she will call, I’ll tell you. | Bỏ will ở vế if: If she calls.
! If she call, ... | Nhớ -s: she calls.`,
          check: ask(
            'If Minh ___ the exam, his parents will be proud.',
            'passes',
            ['will pass', 'pass', 'passed to'],
            'Sau if ta dùng hiện tại đơn dù kỳ thi ở tương lai, và Minh là số ít nên thêm -es: passes. Will pass là lỗi phổ biến nhất ở loại 1. Pass thiếu đuôi chia theo chủ ngữ.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `= If + S + don’t/doesn’t + V, S + won’t + V
= (Wh) + will + S + V + if ...?
> If you don’t hurry, we’ll be late. | Nếu bạn không nhanh lên, ta sẽ muộn.
> If he is busy, he won’t come. | Nếu bận, anh ấy sẽ không đến.
> What will you do if it rains? | Bạn sẽ làm gì nếu trời mưa?
- Vế if không đảo và không có will.
! If you won’t hurry, we’ll be late. | Điều kiện thông thường: If you don’t hurry.`,
          check: ask(
            'We’ll miss the show if we ___ now.',
            'don’t leave',
            ['won’t leave', 'not leave', 'doesn’t leave'],
            'Vế if phủ định mượn don’t với chủ ngữ we: don’t leave. Won’t đưa will vào vế if nên sai. Not cần trợ động từ đi kèm, còn doesn’t chỉ hợp với he, she, it.',
          ),
        },
        {
          title: 'Không chỉ có will',
          text: `Vế chính có thể đổi will thành động từ khuyết thiếu khác hoặc câu mệnh lệnh.
= If + hiện tại, S + can / may / might / should + V
= If + hiện tại, V nguyên mẫu!
> If you finish early, you can go home. | Nếu xong sớm, bạn có thể về.
> If we’re lucky, we might see a fox. | Nếu may mắn, có thể ta sẽ thấy cáo.
> If Nam calls, tell him to wait. | Nếu Nam gọi, bảo anh ấy đợi.
- Might, may cho thấy kết quả chưa chắc.`,
          check: ask(
            'If you are free tonight, ___ me.',
            'call',
            ['calls', 'will call', 'calling'],
            'Vế chính là lời nhắn dành cho người nghe nên dùng mệnh lệnh, bắt đầu bằng nguyên mẫu call. Will call cần có chủ ngữ phía trước. Calls và calling không tạo thành câu mệnh lệnh.',
          ),
        },
        {
          title: 'If khác when',
          text: `Nói về tương lai, hai từ này khác nghĩa:
# Từ | Ý người nói
# if | chưa chắc xảy ra
# when | chắc chắn xảy ra, chỉ đợi lúc
> If I see Lan, I’ll ask her. | Nếu gặp Lan, tôi sẽ hỏi. (có thể không gặp)
> When I see Lan, I’ll ask her. | Khi gặp Lan, tôi sẽ hỏi. (chắc chắn gặp)
Cả hai đều theo mẫu:
= if / when + hiện tại đơn, will + V
! When I will get home, I’ll eat. | When I get home.`,
          check: ask(
            'I’m going home at six. ___ I get home, I’ll cook dinner.',
            'When',
            ['If', 'While', 'Will'],
            'Người nói chắc chắn về nhà lúc sáu giờ, nên việc về đến nhà chỉ là vấn đề thời điểm: when. If sẽ hàm ý có thể không về được. While dành cho việc kéo dài, không hợp với get home.',
          ),
        },
      ],
      story: {
        title: 'Kế hoạch cho tối thứ Bảy',
        lines: [
          [
            '“<b>If the weather is</b> good on Saturday, <b>we’ll go</b> to the funfair,” Dad says.',
            '“Nếu thứ Bảy trời đẹp, nhà mình sẽ đi hội chợ,” bố nói.',
          ],
          [
            '“What <b>will we do if it rains</b>?” Mai asks.',
            '“Nếu trời mưa thì nhà mình làm gì ạ?” Mai hỏi.',
          ],
          ['“<b>If it rains, we’ll watch</b> a film at home.”', '“Nếu mưa thì xem phim ở nhà.”'],
          [
            '“<b>If I finish</b> my homework tonight, <b>can I bring</b> a friend?”',
            '“Nếu tối nay con làm xong bài, con rủ bạn đi được không?”',
          ],
          [
            '“Of course. But <b>if you don’t finish</b> it, <b>you won’t go</b>!”',
            '“Được chứ. Nhưng nếu không xong thì con sẽ không được đi đâu!”',
          ],
          [
            '“<b>When</b> I finish, I’ll show you,” Mai says with a smile.',
            '“Khi nào xong con sẽ cho bố xem,” Mai cười nói.',
          ],
        ],
        checks: [
          ask(
            'Ở câu cuối, vì sao Mai nói When mà không nói If?',
            'Vì Mai tin chắc mình sẽ làm xong.',
            ['Vì Mai đã làm xong hôm qua.', 'Vì sau If không dùng được I.', 'Vì When lịch sự hơn If.'],
            'When cho biết việc chắc chắn xảy ra, chỉ còn đợi lúc nào. Dùng If sẽ để ngỏ khả năng không xong. Bài chưa làm xong, vì Mai còn nói I’ll show you, một việc ở tương lai.',
          ),
          ask(
            'Vì sao câu đầu viết “If the weather is good” dù nói về thứ Bảy tới?',
            'Vì vế if dùng hiện tại đơn cho tương lai.',
            [
              'Vì trời đang đẹp ngay lúc nói.',
              'Vì weather không đi được với will.',
              'Vì thứ Bảy nào trời cũng đẹp.',
            ],
            'Trong loại 1, will chỉ đứng ở vế chính, vế if mang hình thức hiện tại đơn dù nghĩa là tương lai. The weather will be good vẫn là câu đúng khi đứng một mình, chỉ không đặt sau if được.',
          ),
        ],
      },
      practice: [
        ask(
          'If you don’t wear a coat, you ___ cold.',
          'will be',
          ['are being', 'was', 'will'],
          'Đây là lời cảnh báo về kết quả sắp tới, nên vế chính dùng will be. Cold là tính từ, vì vậy chỉ có will là chưa đủ, phải thêm be. Was là quá khứ và không đi với you.',
        ),
        ask(
          'If Anna ___ late, we’ll start without her.',
          'is',
          ['will be', 'be', 'are'],
          'Vế if của loại 1 dùng hiện tại đơn, Anna là số ít nên chọn is. Will be nghe hợp với tương lai nhưng will không đứng sau if. Be để nguyên thì chưa chia theo chủ ngữ.',
        ),
        ask(
          'Chọn câu đúng.',
          'I’ll help you if I have time.',
          [
            'I’ll help you if I will have time.',
            'I help you if I’ll have time.',
            'I’ll help you if I had time.',
          ],
          'Will chỉ nằm ở vế chính, vế if dùng hiện tại đơn have. Đổi thứ tự hai vế không làm thay đổi quy tắc này. Had là quá khứ, không kết hợp với will trong câu loại 1.',
        ),
        ask(
          'Phần nào sai trong câu: “If he will study hard, he will pass the test.”',
          'will study',
          ['If he', 'will pass', 'the test'],
          'Sau if phải là hiện tại đơn: If he studies hard. Study tận cùng phụ âm + y nên đổi thành studies. Will pass ở vế chính là đúng, vì đó là kết quả trong tương lai.',
        ),
        ask(
          'If Lan doesn’t find her key, she ___ get into the house.',
          'won’t be able to',
          ['won’t can', 'doesn’t able to', 'not will'],
          'Kết quả ở tương lai cần won’t, và sau will ta thay can bằng be able to. “Won’t can” đặt hai động từ khuyết thiếu cạnh nhau. Able là tính từ nên không đi với doesn’t.',
        ),
        ask(
          'What ___ if they cancel the flight?',
          'will you do',
          ['you will do', 'will do you', 'do you will'],
          'Câu hỏi có will: what + will + chủ ngữ + nguyên mẫu. “You will do” là trật tự câu kể. “Will do you” đặt sai chỗ chủ ngữ, còn do và will không cùng làm trợ động từ.',
        ),
        ask(
          'Bạn chưa biết Tom có đến hay không. Câu nào đúng?',
          'If Tom comes, I’ll give him the ticket.',
          [
            'When Tom comes, I’ll give him the ticket.',
            'If Tom will come, I’ll give him the ticket.',
            'If Tom come, I’ll give him the ticket.',
          ],
          'Chưa biết chắc thì dùng if, còn when hàm ý Tom chắc chắn đến. Trong vế if, động từ ở hiện tại đơn và có -s theo Tom: comes. Will không đặt ở vế này.',
        ),
        ask(
          'If you want to get there early, you ___ take the train.',
          'should',
          ['should to', 'will to', 'are'],
          'Vế chính là lời khuyên nên dùng should + nguyên mẫu take. Động từ khuyết thiếu nào thay will cũng không kèm to. Are không đi thẳng với nguyên mẫu take.',
        ),
        ask(
          'Dịch: “Nếu trời không mưa, chúng tôi sẽ đi bộ.”',
          'If it doesn’t rain, we’ll walk.',
          [
            'If it won’t rain, we’ll walk.',
            'If it isn’t rain, we’ll walk.',
            'If it doesn’t rains, we’ll walk.',
          ],
          'Vế if ở hiện tại đơn phủ định: it doesn’t rain. Won’t đưa will vào vế if. Rain là động từ thường nên không dùng isn’t, và sau doesn’t phải là nguyên mẫu, không thêm -s.',
        ),
        ask(
          'Kết quả nào là “có thể, chưa chắc”: “If we arrive early, we ___ good seats.”',
          'might get',
          ['will get', 'will certainly get', 'must to get'],
          'Might thay will khi kết quả chỉ có khả năng xảy ra. Will get và will certainly get nói chắc chắn hơn, trái với yêu cầu. Must không đi với to và cũng mang nghĩa bắt buộc.',
        ),
        ask(
          '“If you press this button, the door opens.” khác “If you press it now, the door will open.” ở điểm nào?',
          'Câu đầu nói điều luôn đúng, câu sau nói một lần cụ thể.',
          [
            'Câu đầu nói quá khứ, câu sau nói hiện tại.',
            'Câu đầu là điều không có thật.',
            'Câu sau sai ngữ pháp.',
          ],
          'Hai vế hiện tại đơn là loại 0: lần nào bấm cũng mở. Có now và will là loại 1: nói về lần bấm sắp tới. Cả hai đều đúng ngữ pháp và đều có thật.',
        ),
        ask(
          'Your parents ___ worried if you don’t call them tonight.',
          'will be',
          ['will', 'be', 'were'],
          'Tonight chỉ một lần sắp tới, nên vế chính cần will + be vì worried là tính từ. Chỉ có will thì thiếu động từ chính. Be chưa được chia, còn were là quá khứ.',
        ),
        ask(
          'Viết lại với if: “Hurry up, or you’ll miss the train.”',
          'If you don’t hurry up, you’ll miss the train.',
          [
            'If you hurry up, you’ll miss the train.',
            'If you won’t hurry up, you miss the train.',
            'If you don’t hurry up, you don’t miss the train.',
          ],
          'Or ở đây nghĩa là “nếu không”, vì vậy vế if phải phủ định: don’t hurry up. Kết quả lỡ tàu giữ nguyên với will. “If you hurry up, you’ll miss” có ý ngược hẳn.',
        ),
        ask(
          'Vì sao trong “If it rains tomorrow”, rains không đổi thành will rain?',
          'Vì sau if ta dùng hiện tại đơn để nói về tương lai.',
          [
            'Vì mưa là sự thật luôn đúng.',
            'Vì tomorrow không đi được với will.',
            'Vì it không đi được với will.',
          ],
          'Quy tắc này giống với when, before, after: vế phụ mang dạng hiện tại, vế chính mới có will. Câu đơn It will rain tomorrow vẫn đúng, cho thấy it và tomorrow đều hợp với will.',
        ),
      ],
      tip: 'If đi với hiện tại đơn, will để dành cho vế chính.',
    },
    {
      id: 'second-conditional',
      title: 'Điều kiện loại 2',
      english: 'Second conditional',
      goal: 'Bạn tưởng tượng được điều không có thật ở hiện tại và đưa ra lời khuyên với If I were you.',
      cards: [
        {
          title: 'Tưởng tượng điều không thật',
          text: `Loại 2 nói điều <b>trái với hiện tại</b> hoặc rất khó xảy ra. Tiếng Việt chỉ thêm “giá mà”, còn tiếng Anh <b>lùi thì</b> để báo là tưởng tượng.
= If + quá khứ đơn (V2), S + would + V
> If I had a car, I would drive to work. | Nếu có ô tô thì tôi sẽ lái xe đi làm.
- Sự thật: tôi <b>không có</b> ô tô.
- Had ở đây có dạng quá khứ nhưng nghĩa là <b>bây giờ</b>.`,
          check: ask(
            'I don’t have wings. If I had wings, I ___ to school.',
            'would fly',
            ['will fly', 'flew', 'would flew'],
            'Tôi không có cánh nên đây là điều tưởng tượng: vế if dùng had, vế chính dùng would + nguyên mẫu fly. Will dành cho việc có thể xảy ra thật. Sau would không dùng dạng quá khứ flew.',
          ),
        },
        {
          title: 'Không đặt would sau if',
          text: `Cũng như will, <b>would</b> chỉ nằm ở vế chính. Vế if là quá khứ đơn.
= If + S + V2 / didn’t + V, S + would(n’t) + V
> If she lived nearby, we would meet more often. | Nếu cô ấy sống gần đây, chúng tôi sẽ gặp nhau nhiều hơn.
> If I didn’t work, I would travel. | Nếu không phải làm việc, tôi sẽ đi du lịch.
- Viết tắt: I would = <b>I’d</b>.
! If I would have money, I would buy it. | If I had money, I would buy it.`,
          check: ask(
            'If Tom ___ Vietnamese, he would talk to my grandmother.',
            'spoke',
            ['would speak', 'speaks', 'spoken'],
            'Vế chính có would talk nên đây là loại 2, và vế if cần quá khứ đơn: spoke. Would không đặt sau if. Speaks chỉ đi với will, còn spoken là V3, không đứng một mình.',
          ),
        },
        {
          title: 'If I were you',
          text: `Với động từ be ở loại 2, dùng <b>were cho mọi chủ ngữ</b>. Khi nói thân mật, nhiều người cũng dùng was với I, he, she, it.
= If + S + were, S + would + V
> If he were here, he would help us. | Nếu anh ấy ở đây, anh ấy sẽ giúp ta.
<b>If I were you</b> là cách khuyên rất quen thuộc:
> If I were you, I’d take the job. | Nếu là bạn, tôi sẽ nhận việc đó.
! If I am you, I will go. | Tôi không thể là bạn: If I were you, I would go.`,
          check: ask(
            'If I ___ you, I wouldn’t buy that phone.',
            'were',
            ['am', 'will be', 'would be'],
            'Tôi không thể là bạn, nên đây là điều không có thật và be lùi về were. Am chỉ sự thật. Will be và would be đều sai vì vế if không chứa will hay would.',
          ),
        },
        {
          title: 'Câu hỏi, could và might',
          text: `Câu hỏi đảo would ở vế chính. Vế if giữ nguyên.
= (Wh) + would + S + V + if + S + V2?
> What would you do if you lost your job? | Bạn sẽ làm gì nếu mất việc?
Đổi would thành <b>could</b> (có thể làm) hoặc <b>might</b> (có lẽ):
> If I had more time, I could learn to cook. | Nếu có nhiều thời gian hơn, tôi có thể học nấu ăn.
> If you asked her, she might agree. | Nếu bạn hỏi, có lẽ cô ấy sẽ đồng ý.`,
          check: ask(
            'What ___ if you won a million dollars?',
            'would you buy',
            ['you would buy', 'would you bought', 'do you would buy'],
            'Câu hỏi đưa would lên trước chủ ngữ you, theo sau là nguyên mẫu buy. “You would buy” giữ trật tự câu kể. Bought là quá khứ, không đứng sau would, và do không đi cùng would.',
          ),
        },
        {
          title: 'Loại 1 hay loại 2?',
          text: `Khác nhau ở chỗ người nói thấy việc đó <b>có khả năng</b> hay không.
# Loại 1 | Loại 2
# If + hiện tại, will | If + quá khứ, would
# có thể xảy ra | tưởng tượng, khó xảy ra
> If I find your key, I’ll call you. | Nếu tìm thấy chìa khoá, tôi sẽ gọi bạn.
> If I found a bag of gold, I’d give it back. | Nếu nhặt được túi vàng, tôi sẽ trả lại.
! If I had time, I will come. | Trộn hai loại. Sửa: If I have time, I’ll come.`,
          check: ask(
            'Mai không biết bơi. Mai sẽ nói câu nào?',
            'If I could swim, I would jump in.',
            [
              'If I can swim, I will jump in.',
              'If I could swim, I will jump in.',
              'If I would swim, I jump in.',
            ],
            'Sự thật là không biết bơi nên phải dùng loại 2: can lùi thành could, vế chính có would. “If I can swim” để ngỏ khả năng biết bơi. Trộn could với will là lẫn hai loại câu.',
          ),
        },
      ],
      story: {
        title: 'Nếu tôi có một công viên',
        lines: [
          ['Tom and Lan are looking at the lights from the hill.', 'Tom và Lan đang ngắm đèn từ trên đồi.'],
          [
            '“What <b>would</b> you <b>do</b> if you <b>had</b> your own funfair?” Tom asks.',
            '“Bạn sẽ làm gì nếu có hội chợ của riêng mình?” Tom hỏi.',
          ],
          [
            '“If I <b>had</b> a funfair, children <b>wouldn’t pay</b>.”',
            '“Nếu mình có hội chợ, trẻ em sẽ không phải trả tiền.”',
          ],
          [
            '“But if nobody <b>paid</b>, you <b>couldn’t buy</b> new rides,” Tom says.',
            '“Nhưng nếu không ai trả tiền, bạn không thể mua trò chơi mới,” Tom nói.',
          ],
          [
            '“True. If I <b>were</b> rich, that <b>wouldn’t be</b> a problem!”',
            '“Đúng thật. Nếu mình giàu thì chuyện đó chẳng thành vấn đề!”',
          ],
          [
            '“If I <b>were</b> you, I’<b>d sell</b> popcorn,” Tom laughs.',
            '“Nếu là bạn, mình sẽ bán bắp rang,” Tom cười.',
          ],
        ],
        checks: [
          ask(
            'Từ câu “If I were rich”, ta biết gì về Lan?',
            'Lan không giàu.',
            ['Lan từng rất giàu.', 'Lan đang giàu.', 'Lan chắc chắn sắp giàu.'],
            'Were ở đây không kể về quá khứ mà báo rằng điều được nói trái với hiện tại. Vì vậy sự thật là Lan không giàu. Muốn nói từng giàu, phải dùng câu kể I was rich hoặc I used to be rich.',
          ),
          ask(
            'Vì sao Tom hỏi “if you had” chứ không phải “if you have”?',
            'Vì Lan không có hội chợ, đây chỉ là tưởng tượng.',
            ['Vì Lan có hội chợ hồi năm ngoái.', 'Vì you không đi với have.', 'Vì sau if luôn là quá khứ.'],
            'Lùi từ have về had là dấu hiệu của điều không có thật ở hiện tại. Nếu dùng have, Tom coi việc Lan có hội chợ là khả năng thật. Sau if vẫn có thể là hiện tại, như loại 0 và loại 1.',
          ),
        ],
      },
      practice: [
        ask(
          'If I ___ more money, I would travel around the world.',
          'had',
          ['have', 'would have', 'has'],
          'Vế chính có would travel nên câu thuộc loại 2, vế if phải lùi về quá khứ đơn: had. Have đi với will trong loại 1. Would không được đặt ở vế if, has không hợp với I.',
        ),
        ask(
          'If she knew the answer, she ___ us.',
          'would tell',
          ['will tell', 'would told', 'tells'],
          'Knew là quá khứ đơn, báo rằng thật ra cô ấy không biết. Kết quả tưởng tượng dùng would + nguyên mẫu tell. Will và tells chỉ hợp với vế if ở hiện tại, còn told không đứng sau would.',
        ),
        ask(
          'Chọn câu đúng.',
          'If I were taller, I would play basketball.',
          [
            'If I were taller, I will play basketball.',
            'If I would be taller, I would play basketball.',
            'If I were taller, I would played basketball.',
          ],
          'Loại 2 cần were ở vế if và would + nguyên mẫu ở vế chính. Ghép were với will là trộn hai loại. Would không đứng sau if, và played không theo sau would.',
        ),
        ask(
          'Phần nào sai trong câu: “If we would live by the sea, we would swim every day.”',
          'would live',
          ['by the sea', 'would swim', 'every day'],
          'Vế if không chứa would, phải dùng quá khứ đơn: If we lived by the sea. Would swim ở vế chính là đúng. Cụm by the sea nghĩa là “bên bờ biển” và every day đều dùng chuẩn.',
        ),
        ask(
          '“If Nam had a bike, he would lend it to you.” Sự thật là gì?',
          'Nam không có xe đạp.',
          ['Nam có xe đạp.', 'Nam đã cho bạn mượn xe.', 'Nam từng có xe đạp.'],
          'If + quá khứ đơn cùng với would cho biết điều này trái với hiện tại: Nam không có xe nên không cho mượn được. Had ở đây không kể chuyện ngày trước, nên không suy ra Nam từng có xe.',
        ),
        ask(
          'If it ___ so cold today, we would eat outside.',
          'weren’t',
          ['isn’t', 'won’t be', 'wouldn’t be'],
          'Trời hôm nay lạnh thật, người nói tưởng tượng điều ngược lại nên dùng weren’t cho mọi chủ ngữ. Isn’t không đi với would eat. Will và would đều không được đứng trong vế if.',
        ),
        ask(
          'Khuyên bạn đi khám bệnh, câu nào đúng?',
          'If I were you, I’d see a doctor.',
          [
            'If I am you, I’ll see a doctor.',
            'If I were you, I’ll see a doctor.',
            'If I were you, I’d saw a doctor.',
          ],
          'If I were you đi với would, viết tắt ’d, rồi nguyên mẫu see. Am sai vì tôi không thể là bạn. I’ll thuộc loại 1 nên không ghép với were, và saw không đứng sau would.',
        ),
        ask(
          'What would you do if you ___ a ghost?',
          'saw',
          ['see', 'would see', 'seen'],
          'Would you do cho thấy đây là tình huống tưởng tượng, nên động từ sau if ở quá khứ đơn: saw. Seen là V3, cần have hoặc had đi trước. Would see đặt would nhầm sang vế if.',
        ),
        ask(
          'Đổi thành câu có if: “I don’t have a map, so I can’t find the hotel.”',
          'If I had a map, I could find the hotel.',
          [
            'If I have a map, I could found the hotel.',
            'If I didn’t have a map, I could find the hotel.',
            'If I had a map, I couldn’t find the hotel.',
          ],
          'Sự thật có hai ý phủ định, câu tưởng tượng lật ngược cả hai: had a map và could find. Lật một vế thì ý mâu thuẫn. Sau could luôn là nguyên mẫu find, không phải found.',
        ),
        ask(
          'Dịch: “Nếu anh ấy không bận, anh ấy sẽ chơi với chúng ta.” (thật ra anh ấy đang bận)',
          'If he weren’t busy, he would play with us.',
          [
            'If he isn’t busy, he will play with us.',
            'If he wouldn’t be busy, he would play with us.',
            'If he weren’t busy, he will play with us.',
          ],
          'Anh ấy đang bận nên “không bận” là điều không thật, cần loại 2: weren’t và would play. Loại 1 “isn’t, will” để ngỏ khả năng rảnh. Would không đứng sau if, và weren’t không ghép với will.',
        ),
        ask(
          'Bạn đang đợi xe buýt, xe rất có thể đến sớm. Câu nào hợp?',
          'If the bus comes soon, we’ll be on time.',
          [
            'If the bus came soon, we’ll be on time.',
            'If the bus will come soon, we’ll be on time.',
            'If the bus come soon, we’d be on time.',
          ],
          'Việc xe đến hoàn toàn có thể xảy ra nên dùng loại 1: comes và will. Came chỉ đi với would. Sau if không có will, và the bus là số ít nên come thiếu -s.',
        ),
        ask(
          'If I didn’t have to work tomorrow, I ___ late tonight.',
          'could stay up',
          ['can stay up', 'could stayed up', 'could to stay up'],
          'Thật ra mai phải đi làm, nên đây là loại 2, và could mang nghĩa “sẽ có thể”. Can không đi với vế if lùi thì. Sau could là nguyên mẫu, không có -ed hay to.',
        ),
        ask(
          'Vì sao câu “If I had a garden, I would grow roses” dùng had?',
          'Vì hiện tại người nói không có vườn.',
          [
            'Vì năm ngoái người nói có vườn.',
            'Vì chủ ngữ I luôn đi với had.',
            'Vì người nói chắc chắn sắp có vườn.',
          ],
          'Ở loại 2, quá khứ đơn không chỉ thời gian đã qua mà đánh dấu điều tưởng tượng. Would grow ở vế chính xác nhận điều đó. Nếu chắc sắp có vườn, người nói dùng When I have a garden.',
        ),
        ask(
          'Nếu trúng số là chuyện khó tin với Tom, Tom sẽ nói câu nào?',
          'If I won the lottery, I’d stop working.',
          [
            'If I win the lottery, I’d stop to working.',
            'If I would win the lottery, I’d stop working.',
            'If I won the lottery, I’ll stop working.',
          ],
          'Việc khó xảy ra dùng loại 2: won ở vế if, ’d (would) ở vế chính, và stop working nghĩa là thôi làm. Would không đứng sau if. Won ghép với I’ll là trộn loại 1 và loại 2.',
        ),
      ],
      tip: 'Động từ lùi về quá khứ là để báo tưởng tượng: If I were you, I would...',
    },
    {
      id: 'third-conditional',
      title: 'Điều kiện loại 3',
      english: 'Third conditional',
      goal: 'Bạn tưởng tượng được một quá khứ khác và kết quả khác của nó.',
      cards: [
        {
          title: 'Tưởng tượng quá khứ khác',
          text: `Quá khứ không đổi được, nhưng ta có thể <b>tưởng tượng</b> nó khác đi. Đó là câu điều kiện loại 3.
= If + had + V3, S + would have + V3
> If I had set an alarm, I would have woken up on time. | Nếu tôi đặt báo thức thì tôi đã dậy đúng giờ.
- Sự thật: tôi <b>không</b> đặt báo thức và tôi <b>đã</b> dậy muộn.
- V3 là phân từ hai: go, went, <b>gone</b>.`,
          check: ask(
            'If we had left earlier, we ___ the flight last night.',
            'wouldn’t have missed',
            ['wouldn’t have miss', 'won’t have missed', 'didn’t have missed'],
            'Chuyến bay tối qua đã lỡ, đây là quá khứ tưởng tượng nên vế kết quả là wouldn’t have + V3. “Have miss” thiếu -ed. Won’t nói về tương lai, không ghép với had left.',
          ),
        },
        {
          title: 'Không đặt would sau if',
          text: `<b>Would have</b> chỉ nằm ở vế kết quả. Vế có <b>if</b> dùng <b>had + V3</b>, giống thì quá khứ hoàn thành.
= S + would have + V3 + if + S + had + V3
> If I had known, I would have helped. | Nếu tôi biết thì tôi đã giúp.
> I would have helped if I had known. | Tôi đã giúp nếu tôi biết.
! If I would have known, I would have helped. | Tiếng Anh chuẩn không đặt would sau if: If I had known.
! I would had helped. | Sau would là have.`,
          check: ask(
            'If you ___ me, I would have come at once.',
            'had called',
            ['would call', 'have called', 'had call'],
            'Vế kết quả would have come cho biết đây là loại 3, vậy vế if cần had + V3: had called. Would call đặt would sau if. Have called sai mốc, còn “had call” thiếu -ed.',
          ),
        },
        {
          title: 'Phủ định và sự thật phía sau',
          text: `= If + hadn’t + V3, S + wouldn’t have + V3
Câu loại 3 luôn <b>ngược với điều đã xảy ra</b>: khẳng định nghĩa là “đã không”, phủ định nghĩa là “đã có”.
> If Tom hadn’t helped us, we would have lost. | Nếu Tom không giúp thì chúng tôi đã thua.
- Sự thật: Tom <b>đã giúp</b>, chúng tôi <b>không thua</b>.
> If she had studied, she would have passed. | Nếu cô ấy học thì đã đỗ.
- Sự thật: cô ấy không học và không đỗ.`,
          check: ask(
            '“If Nam hadn’t warned me, I would have fallen.” Điều gì đã thật sự xảy ra?',
            'Nam đã cảnh báo và tôi không ngã.',
            [
              'Nam không cảnh báo và tôi bị ngã.',
              'Nam đã cảnh báo nhưng tôi vẫn ngã.',
              'Nam không cảnh báo nhưng tôi không ngã.',
            ],
            'Câu loại 3 nói ngược sự thật ở cả hai vế. Hadn’t warned nghĩa là thật ra đã cảnh báo, would have fallen nghĩa là thật ra đã không ngã. Vậy lời cảnh báo có tác dụng.',
          ),
        },
        {
          title: 'Could have và might have',
          text: `Đổi would để thay đổi mức chắc chắn của kết quả.
= would / could / might + have + V3
# Dạng | Ý
# would have | chắc đã
# could have | đã có thể
# might have | có lẽ đã
> If you had asked, I could have lent you some money. | Nếu bạn hỏi thì tôi đã có thể cho bạn mượn tiền.
> If he had tried again, he might have won. | Nếu anh ấy thử lại thì có lẽ đã thắng.`,
          check: ask(
            'Bạn không chắc, chỉ đoán là có lẽ đội đã thắng. Câu nào đúng?',
            'If Minh had played, we might have won.',
            [
              'If Minh had played, we might had won.',
              'If Minh had played, we would certainly have won.',
              'If Minh had played, we might have win.',
            ],
            'Might have + V3 diễn tả “có lẽ đã”, hợp với sự không chắc. “Would certainly have won” lại khẳng định chắc chắn. “Might had” và “have win” đều sai dạng động từ.',
          ),
        },
        {
          title: 'Câu hỏi, viết tắt, so với loại 2',
          text: `= Wh + would + S + have + V3 + if ...?
> What would you have done if you had lost your ticket? | Nếu mất vé thì bạn đã làm gì?
Had và would đều rút thành <b>’d</b>: ’d + V3 là had, ’d + have là would.
> If I’d known, I’d have told you. | Nếu tôi biết thì tôi đã nói với bạn.
- Loại 2: trái với <b>hiện tại</b> (If I knew, I would tell you).
- Loại 3: trái với <b>quá khứ</b> (yesterday, last year).`,
          check: ask(
            'Trong câu “If I’d seen her, I’d have said hello”, hai chữ ’d lần lượt là gì?',
            'had, rồi would',
            ['would, rồi had', 'had, rồi had', 'would, rồi would'],
            'Chữ ’d đầu đứng trước V3 seen trong vế if nên là had. Chữ ’d sau đứng trước have said ở vế kết quả nên là would. Sau if không dùng would trong câu loại 3.',
          ),
        },
      ],
      story: {
        title: 'Lỡ buổi biểu diễn',
        lines: [
          [
            '“Where were you last night? The show was amazing!” Mai says.',
            '“Tối qua bạn ở đâu? Buổi diễn tuyệt lắm!” Mai nói.',
          ],
          [
            '“I fell asleep. If I <b>had set</b> an alarm, I <b>would have been</b> there,” Tom answers.',
            '“Mình ngủ quên. Nếu đặt báo thức thì mình đã có mặt rồi,” Tom đáp.',
          ],
          [
            '“If you <b>had told</b> me, I <b>would have called</b> you.”',
            '“Nếu bạn nói với mình thì mình đã gọi bạn.”',
          ],
          ['“Did you take any videos?”', '“Bạn có quay video không?”'],
          [
            '“No, my phone died. If I <b>had brought</b> a charger, I <b>could have filmed</b> everything.”',
            '“Không, điện thoại mình hết pin. Nếu mang sạc thì mình đã quay được hết.”',
          ],
          ['“Never mind. There’s another show on Friday.”', '“Không sao. Thứ Sáu có buổi diễn nữa mà.”'],
        ],
        checks: [
          ask(
            'Tom nói “If I had set an alarm”. Điều gì đã thật sự xảy ra?',
            'Tom không đặt báo thức và lỡ buổi diễn.',
            [
              'Tom đặt báo thức nhưng vẫn lỡ buổi diễn.',
              'Tom không đặt báo thức nhưng vẫn đến kịp.',
              'Tom đặt báo thức và đến kịp.',
            ],
            'Had + V3 sau if cho biết điều trái với quá khứ, nên thật ra Tom không đặt báo thức. Would have been there cũng là điều không xảy ra. Tom kể mình ngủ quên, khớp với cách hiểu này.',
          ),
          ask(
            'Vì sao Mai dùng could have filmed thay vì would have filmed?',
            'Để nói “đã có thể quay được”.',
            [
              'Để nói rằng mình đã quay hết.',
              'Vì sau charger không dùng would.',
              'Để hứa sẽ quay vào thứ Sáu.',
            ],
            'Could have + V3 nhấn vào khả năng: có sạc thì có thể quay. Would have cũng đúng ngữ pháp nhưng chỉ nêu kết quả. Mai không quay được gì, vì đây là điều ngược với sự thật.',
          ),
        ],
      },
      practice: [
        ask(
          'If she had studied harder last month, she ___ the test.',
          'would have passed',
          ['would have pass', 'would had passed', 'will have passed'],
          'Vế if có had studied và mốc last month nên kết quả là would have + V3: would have passed. Sau would luôn là have chứ không phải had. Will have thuộc về tương lai.',
        ),
        ask(
          'If I ___ about the party, I would have gone.',
          'had known',
          ['have known', 'had knew', 'would known'],
          'Kết quả would have gone đi với vế if dạng had + V3. V3 của know là known, còn knew là quá khứ đơn nên “had knew” sai. Have known không diễn tả quá khứ tưởng tượng.',
        ),
        ask(
          'Câu nào đúng?',
          'They would have come if you had invited them.',
          [
            'They would have came if you had invited them.',
            'They would have come if you have invited them.',
            'They would come yesterday if you had invite them.',
          ],
          'Công thức là would have + V3 và if + had + V3. V3 của come vẫn là come, không phải came. Have invited sai vì vế if loại 3 cần had, “had invite” thiếu đuôi -ed.',
        ),
        ask(
          '“If it hadn’t rained, we would have gone to the beach.” Điều gì đã thật sự xảy ra?',
          'Trời mưa và họ không đi biển.',
          [
            'Trời không mưa và họ đi biển.',
            'Trời mưa nhưng họ vẫn đi biển.',
            'Trời không mưa nhưng họ ở nhà.',
          ],
          'Lật ngược cả hai vế để có sự thật. Hadn’t rained cho biết trời đã mưa, would have gone cho biết họ đã không đi. Chỉ lật một vế sẽ hiểu sai câu chuyện.',
        ),
        ask(
          'Phần nào sai trong câu: “If he had drove slowly, he wouldn’t have had an accident.”',
          'had drove',
          ['slowly', 'wouldn’t have had', 'an accident'],
          'Sau had phải là V3, mà V3 của drive là driven, còn drove là quá khứ đơn. Wouldn’t have had thì đúng: have đi với would, had là V3 của have trong cụm have an accident.',
        ),
        ask(
          'Tối qua Lan không mang ô và bị ướt. Câu nào nói đúng về chuyện này?',
          'If Lan had brought an umbrella, she wouldn’t have got wet.',
          [
            'If Lan hadn’t brought an umbrella, she wouldn’t have got wet.',
            'If Lan had brought an umbrella, she would have got wet.',
            'If Lan brings an umbrella, she won’t get wet last night.',
          ],
          'Sự thật là không mang ô và bị ướt, nên câu tưởng tượng lật ngược: had brought và wouldn’t have got wet. Chỉ lật một vế thì ý sai logic. Brings không nói về tối qua.',
        ),
        ask(
          'Dịch: “Nếu hôm qua bạn gọi thì tôi đã đợi bạn.”',
          'If you had called yesterday, I would have waited for you.',
          [
            'If you called yesterday, I will have waited for you.',
            'If you had called yesterday, I would had waited for you.',
            'If you have called yesterday, I would have wait for you.',
          ],
          'Hôm qua là quá khứ và việc gọi không xảy ra, nên dùng had called và would have waited. “Would had” sai vì sau would là have. “Have wait” thiếu -ed ở động từ.',
        ),
        ask(
          'What ___ if you had missed the last bus?',
          'would you have done',
          ['you would have done', 'would have you done', 'would you had done'],
          'Đây là câu hỏi nên would đứng trước you, còn have done ở phía sau. “You would have done” giữ trật tự câu kể. “Would have you done” đưa cả have lên trước là sai.',
        ),
        ask(
          '“I could have lent you my car if you had asked.” Câu này cho biết gì?',
          'Bạn đã không hỏi mượn xe.',
          ['Bạn đã mượn xe của tôi.', 'Tôi không có xe.', 'Tôi đã từ chối cho mượn xe.'],
          'Had asked là điều không xảy ra, tức là bạn đã không hỏi. Could have lent cho biết người nói có xe và sẵn khả năng cho mượn. Vì không ai hỏi nên cũng không có chuyện từ chối.',
        ),
        ask(
          'Tom kể: “I didn’t see your message, so I didn’t reply.” Câu điều kiện nào cùng nghĩa?',
          'If I had seen your message, I would have replied.',
          [
            'If I hadn’t seen your message, I would have replied.',
            'If I had seen your message, I wouldn’t have replied.',
            'If I see your message, I will reply.',
          ],
          'Sự thật có hai cái “không”: không thấy, không trả lời. Lật ngược cả hai thành had seen và would have replied. Câu dùng see, will reply nói về tương lai, không phải chuyện đã qua.',
        ),
        ask(
          'If the driver ___ so fast, he wouldn’t have hit the tree.',
          'hadn’t been driving',
          ['didn’t driving', 'hasn’t been driving', 'wouldn’t drive'],
          'Vế chính có wouldn’t have hit nên vế if cần dạng hoàn thành quá khứ. Hadn’t been driving là dạng tiếp diễn của nó, tả việc đang lái lúc đó. Hasn’t thuộc hiện tại, còn would không đứng sau if.',
        ),
        ask(
          'Chọn câu trái với quá khứ, không phải trái với hiện tại.',
          'If I had seen him, I would have said hello.',
          [
            'If I saw him now, I would say hello.',
            'If I were at home, I would sleep.',
            'If I had a car, I would drive.',
          ],
          'Had seen và would have said là loại 3, nói về chuyện đã qua. Ba câu còn lại dùng quá khứ đơn + would, tức là loại 2. Had trong “had a car” là động từ chính, không phải trợ động từ của V3.',
        ),
        ask(
          '“If we hadn’t taken a taxi, we ___ late.” Thật ra họ đi taxi và đến đúng giờ.',
          'would have been',
          ['wouldn’t have been', 'would had been', 'will have been'],
          'Đi taxi nên đúng giờ, vậy không đi taxi thì đã muộn: would have been late. Phủ định wouldn’t làm ngược ý. Sau would dùng have chứ không dùng had, còn will have thuộc tương lai.',
        ),
        ask(
          'Vì sao câu “If I would have seen the sign, I would have stopped” bị coi là sai?',
          'Vì vế if phải là had seen.',
          ['Vì stopped phải là stop.', 'Vì seen phải là saw.', 'Vì vế if phải đứng cuối câu.'],
          'Would have thuộc vế kết quả, còn vế if của loại 3 dùng had + V3: If I had seen the sign. Seen và stopped đều là V3 đúng. Vế if đứng trước hay sau đều được.',
        ),
      ],
      tip: 'If + had + V3, would have + V3: mọi thứ ngược với sự thật.',
    },
    {
      id: 'mixed-conditionals',
      title: 'Điều kiện hỗn hợp',
      english: 'Mixed conditionals',
      goal: 'Bạn nối được nguyên nhân và kết quả nằm ở hai thời điểm khác nhau.',
      cards: [
        {
          title: 'Quá khứ khác, hiện tại khác',
          text: `Loại 2 nằm trọn ở hiện tại, loại 3 nằm trọn ở quá khứ. <b>Loại hỗn hợp</b> nối hai mốc. Hay gặp nhất: việc <b>quá khứ</b> khác đi, kết quả thấy ở <b>hiện tại</b>.
= If + had + V3, S + would + V (now)
> If I had taken the job, I would live in Hanoi now. | Nếu hồi đó tôi nhận việc thì giờ tôi đang sống ở Hà Nội.
- Vế if giống loại 3, vế chính giống loại 2.
- Dấu hiệu: <b>now, today</b> ở vế chính.`,
          check: ask(
            'If I had slept last night, I ___ so tired now.',
            'wouldn’t be',
            ['won’t be', 'wouldn’t been', 'hadn’t been'],
            'Vế if nói về tối qua (had slept), còn kết quả là bây giờ (now), nên dùng wouldn’t + nguyên mẫu be. “Wouldn’t been” sai vì been chỉ đi sau have. Won’t không dùng cho điều tưởng tượng.',
          ),
        },
        {
          title: 'Hiện tại khác, quá khứ khác',
          text: `Chiều ngược lại: một điều <b>luôn đúng</b> về ai đó (tính cách, khả năng) đã ảnh hưởng đến việc <b>quá khứ</b>.
= If + V2 / were, S + would have + V3
> If I spoke French, I would have understood him yesterday. | Nếu tôi biết tiếng Pháp thì hôm qua tôi đã hiểu anh ấy.
- Sự thật: tôi không biết tiếng Pháp (cả bây giờ), nên hôm qua tôi không hiểu.
> If he weren’t so shy, he would have danced last night. | Nếu không nhút nhát, tối qua anh ấy đã nhảy.`,
          check: ask(
            'Nam is afraid of heights. If he ___ afraid of heights, he would have gone on the big wheel last night.',
            'weren’t',
            ['isn’t', 'wouldn’t be', 'won’t be'],
            'Sợ độ cao là đặc điểm hiện tại của Nam, nên vế if theo loại 2: weren’t. Kết quả tối qua mới theo loại 3. Isn’t là sự thật chứ không tưởng tượng, còn will và would không đứng sau if.',
          ),
        },
        {
          title: 'Mỗi vế ở lúc nào?',
          text: `Đừng học thuộc cả câu. Hãy hỏi riêng <b>từng vế</b>: chuyện này trái với lúc nào?
# Trái với | Vế if | Vế chính
# hiện tại | V2, were | would + V
# quá khứ | had + V3 | would have + V3
> If you had saved money, you could buy it today. | Nếu trước đây bạn để dành tiền thì hôm nay đã mua được.
- “Đã để dành”: quá khứ, dùng had saved.
- “Hôm nay mua được”: hiện tại, dùng could buy.`,
          check: ask(
            'Tom không học lái xe hồi hè năm ngoái, nên bây giờ không lái được. Câu nào đúng?',
            'If Tom had learned to drive, he could drive now.',
            [
              'If Tom learned to drive, he could have drive now.',
              'If Tom had learned to drive, he can drive now.',
              'If Tom has learned to drive, he could drive now.',
            ],
            'Việc học lái ở hè năm ngoái là quá khứ: had learned. Việc lái bây giờ là hiện tại tưởng tượng: could drive. Can là sự thật nên không hợp. Has learned không diễn tả quá khứ trái sự thật.',
          ),
        },
        {
          title: 'Phủ định, câu hỏi, tiếp diễn',
          text: `= If + hadn’t + V3, S + wouldn’t + V
= Where + would + S + V + if + S + had + V3?
> If we hadn’t met, I wouldn’t be so happy. | Nếu ta không gặp nhau, giờ tôi đã không hạnh phúc thế này.
> Where would you be if you hadn’t moved here? | Nếu không chuyển đến đây thì giờ bạn đang ở đâu?
Kết quả <b>đang diễn ra</b> lúc này: would be + V-ing.
> If I had caught the train, I’d be sitting at home now. | Nếu kịp tàu thì giờ tôi đang ngồi ở nhà.`,
          check: ask(
            'If it hadn’t rained, we ___ on the beach right now.',
            'would be lying',
            ['would lying', 'would have lying', 'will be lying'],
            'Right now cho biết kết quả tưởng tượng đang diễn ra ở hiện tại: would be + V-ing. “Would lying” thiếu be, “would have lying” thiếu been. Will nói điều có thật nên không hợp với hadn’t rained.',
          ),
        },
        {
          title: 'Phân biệt với loại 3',
          text: `Vế if giống hệt nhau, chỉ khác lúc của <b>kết quả</b>.
= loại 3: ... would have + V3 (then, last night)
= hỗn hợp: ... would + V (now, today)
> If I had eaten breakfast, I would have felt better this morning. | Nếu ăn sáng thì sáng nay tôi đã thấy khoẻ hơn.
> If I had eaten breakfast, I wouldn’t be hungry now. | Nếu ăn sáng thì giờ tôi đã không đói.
! If I had eaten, I wouldn’t have been hungry now. | Có now: wouldn’t be hungry.`,
          check: ask(
            'Câu nào là điều kiện hỗn hợp?',
            'If she had saved money, she would be rich today.',
            [
              'If she had saved money, she would have bought a car last year.',
              'If she saved money, she would be rich.',
              'If she saves money, she will be rich.',
            ],
            'Had saved thuộc quá khứ, would be ... today thuộc hiện tại, hai mốc khác nhau nên là hỗn hợp. Câu có would have bought last year là loại 3 trọn vẹn, hai câu còn lại là loại 2 và loại 1.',
          ),
        },
      ],
      story: {
        title: 'Con đường không chọn',
        lines: [
          [
            'Ten years ago, Minh’s uncle left his office job and bought an old carousel.',
            'Mười năm trước, chú của Minh bỏ việc văn phòng và mua một vòng xoay ngựa gỗ cũ.',
          ],
          [
            '“If I <b>had stayed</b> in the office, I <b>would be</b> rich now,” he says.',
            '“Nếu chú ở lại văn phòng thì giờ chú giàu rồi,” chú nói.',
          ],
          [
            '“But you <b>wouldn’t be</b> happy if you <b>had stayed</b>,” Minh answers.',
            '“Nhưng chú sẽ không vui nếu hồi đó chú ở lại,” Minh đáp.',
          ],
          [
            '“True. If I <b>hadn’t bought</b> this carousel, I <b>wouldn’t know</b> all these children.”',
            '“Đúng thế. Nếu không mua vòng xoay này, chú đã chẳng quen bao nhiêu đứa trẻ.”',
          ],
          [
            '“And if you <b>weren’t</b> so brave, you <b>would have said</b> no ten years ago.”',
            '“Và nếu chú không gan dạ thế thì mười năm trước chú đã từ chối rồi.”',
          ],
          ['His uncle smiles and turns on the lights.', 'Chú mỉm cười và bật đèn lên.'],
        ],
        checks: [
          ask(
            'Trong câu của chú “I would be rich now”, vì sao không dùng would have been?',
            'Vì kết quả nói về bây giờ.',
            ['Vì rich là tính từ.', 'Vì chú đang giàu thật.', 'Vì vế if ở hiện tại.'],
            'Chữ now đặt kết quả ở hiện tại nên dùng would + be. Would have been chỉ hợp nếu nói về một lúc đã qua. Vế if had stayed thuộc quá khứ, và thật ra chú không giàu.',
          ),
          ask(
            'Trong “if you weren’t so brave”, vì sao dùng weren’t chứ không phải hadn’t been?',
            'Vì gan dạ là tính cách của chú, đến nay vẫn vậy.',
            [
              'Vì chú chỉ gan dạ mười năm trước.',
              'Vì brave không đi với been.',
              'Vì vế if không bao giờ có had.',
            ],
            'Tính cách lâu dài được coi là chuyện hiện tại, nên vế if theo loại 2 với weren’t. Kết quả “đã từ chối” nằm ở mười năm trước nên là would have said. Vế if vẫn có thể chứa had, như had stayed.',
          ),
        ],
      },
      practice: [
        ask(
          'If I had brought my coat, I ___ cold now.',
          'wouldn’t be',
          ['won’t be', 'wouldn’t being', 'am not'],
          'Việc mang áo thuộc quá khứ, còn cảm giác lạnh là bây giờ (now), nên vế chính là wouldn’t be. Won’t và am not nói sự thật, không hợp với had brought. Sau would là nguyên mẫu, không phải being.',
        ),
        ask(
          'If she ___ medicine at university, she would be a doctor today.',
          'had studied',
          ['has studied', 'would have studied', 'had study'],
          'Việc học đại học đã qua và không đúng sự thật, nên vế if cần had + V3: had studied. Would have không đứng sau if. Has studied chỉ kinh nghiệm có thật, “had study” thiếu đuôi của V3.',
        ),
        ask(
          'Chọn câu đúng.',
          'If we had bought a map, we wouldn’t be lost now.',
          [
            'If we had bought a map, we won’t be lost now.',
            'If we would have bought a map, we wouldn’t be lost now.',
            'If we had buy a map, we wouldn’t be lost now.',
          ],
          'Vế if là quá khứ tưởng tượng: had + V3 bought. Kết quả ở now: wouldn’t be. Won’t không đi với điều không thật. Would have không đặt sau if, và buy phải ở dạng V3.',
        ),
        ask(
          '“If Lan had caught the bus, she would be here now.” Sự thật là gì?',
          'Lan lỡ xe buýt và bây giờ chưa có mặt.',
          [
            'Lan bắt được xe và đang ở đây.',
            'Lan lỡ xe nhưng vẫn đang ở đây.',
            'Lan bắt được xe nhưng chưa đến.',
          ],
          'Had caught ngược với quá khứ: Lan không bắt được xe. Would be here now ngược với hiện tại: Lan không có ở đây. Mỗi vế trái với sự thật ở mốc thời gian của riêng nó.',
        ),
        ask(
          'Phần nào sai trong câu: “If I had won the prize last week, I will be rich today.”',
          'will be',
          ['had won', 'last week', 'today'],
          'Vế if là điều không xảy ra nên kết quả cũng tưởng tượng: would be rich today. Will chỉ dùng cho kết quả có thể thành thật. Had won hợp với last week, và today đúng với mốc hiện tại.',
        ),
        ask(
          'Tom isn’t careful. If he ___ careful, he wouldn’t have lost his passport yesterday.',
          'were',
          ['is', 'would be', 'will be'],
          'Tính cẩn thận là đặc điểm hiện tại của Tom, trái sự thật nên be lùi về were. Is chỉ sự thật. Would be và will be không được đặt trong vế if, dù vế chính nói chuyện hôm qua.',
        ),
        ask(
          'If I spoke Japanese, I ___ the guide on our trip last year.',
          'would have understood',
          ['will understand', 'would have understand', 'had understood'],
          'Chuyến đi last year là quá khứ nên kết quả dùng would have + V3: understood. Will chỉ tương lai. “Have understand” không ở dạng V3, còn had understood không làm vế chính của câu điều kiện.',
        ),
        ask(
          'Dịch: “Nếu tối qua bạn ngủ sớm thì giờ bạn đã không mệt.”',
          'If you had gone to bed early last night, you wouldn’t be tired now.',
          [
            'If you went to bed early last night, you won’t be tired now.',
            'If you had gone to bed early last night, you weren’t tired now.',
            'If you had went to bed early last night, you wouldn’t be tired now.',
          ],
          'Tối qua là quá khứ: had gone, với V3 là gone chứ không phải went. Giờ là hiện tại: wouldn’t be. Vế chính của câu tưởng tượng phải có would, vì vậy weren’t và won’t đều sai.',
        ),
        ask(
          'Đổi thành câu có if: “I didn’t save the file, so I have to write it again now.”',
          'If I had saved the file, I wouldn’t have to write it again now.',
          [
            'If I hadn’t saved the file, I wouldn’t have to write it again now.',
            'If I had saved the file, I would have to write it again now.',
            'If I saved the file, I won’t have to write it again now.',
          ],
          'Không lưu là quá khứ, đổi thành had saved. Phải viết lại là hiện tại, đổi thành wouldn’t have to. Cả hai vế cùng phải lật ngược, chỉ lật một vế thì thành vô lý.',
        ),
        ask(
          'Where ___ now if you had missed the plane?',
          'would you be',
          ['you would be', 'would you have', 'will you be'],
          'Câu hỏi đảo would lên trước you, và now cho thấy kết quả ở hiện tại nên theo sau là be. Will không hợp với điều kiện tưởng tượng. “Would you have” thiếu động từ chính cho câu hỏi ở đâu.',
        ),
        ask(
          'If I hadn’t broken my leg, I ___ football with you right now.',
          'would be playing',
          ['would playing', 'would have playing', 'am playing'],
          'Right now báo kết quả đang diễn ra trong tưởng tượng: would be + V-ing. Thiếu be hay thay be bằng have đều sai. Am playing nói sự thật, trong khi người nói đang đau chân.',
        ),
        ask(
          'Vì sao “If I had eaten lunch, I wouldn’t be hungry now” không phải loại 3?',
          'Vì kết quả ở hiện tại, không ở quá khứ.',
          ['Vì vế if ở hiện tại.', 'Vì câu nói điều có thật.', 'Vì had eaten là quá khứ đơn.'],
          'Loại 3 có cả hai vế ở quá khứ, với would have + V3. Ở đây now và wouldn’t be đưa kết quả về hiện tại, nên đây là loại hỗn hợp. Had eaten vẫn là quá khứ hoàn thành.',
        ),
        ask(
          'If Nam had listened to me yesterday, he ___ that mistake at the meeting last night.',
          'wouldn’t have made',
          ['wouldn’t make', 'won’t have made', 'wouldn’t have make'],
          'Last night đặt kết quả ở quá khứ, vì thế đây là loại 3: wouldn’t have + V3. Wouldn’t make chỉ hợp khi kết quả ở hiện tại. Won’t không đi với had listened, còn make chưa ở dạng V3.',
        ),
        ask(
          'Mai lives far away (thật). Tối qua Mai không đến. Câu nào đúng?',
          'If Mai lived near here, she would have come last night.',
          [
            'If Mai lives near here, she would have come last night.',
            'If Mai lived near here, she will come last night.',
            'If Mai would live near here, she would have come last night.',
          ],
          'Nơi ở là chuyện hiện tại nên vế if dùng lived. Việc không đến là tối qua nên vế chính dùng would have come. Lives không báo điều tưởng tượng, will không đi với last night, would không đứng sau if.',
        ),
      ],
      tip: 'Hỏi riêng từng vế: trái với hiện tại hay trái với quá khứ?',
    },
  ],
});
