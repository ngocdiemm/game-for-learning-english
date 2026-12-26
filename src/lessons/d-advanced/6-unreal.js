/* D.VI: Câu giả định */
defineChapter('advanced', {
  id: 'unreal',
  title: 'Câu giả định',
  blurb: 'Ước, tiếc, đề nghị trang trọng và các từ thay cho if.',
  lessons: [
    {
      id: 'wish-present',
      title: 'Wish: ước hiện tại khác đi',
      english: 'Wish + past simple, would',
      goal: 'Bạn nói được điều ước trái với hiện tại và mong người khác thay đổi.',
      cards: [
        {
          title: 'Lùi thì để nói điều không thật',
          text: `Tiếng Việt chỉ cần chữ “ước gì”. Tiếng Anh dùng wish và <b>lùi động từ về quá khứ đơn</b> để báo điều đó không có thật ở hiện tại.
= S + wish + S + V2 (quá khứ đơn)
> I wish I had more time. | Ước gì tôi có nhiều thời gian hơn.
- Sự thật: bây giờ tôi có ít thời gian.
- V2 ở đây <b>không</b> nói về quá khứ.
! I wish I have more time. | Chưa lùi thì. Sửa: I wish I had more time.`,
          check: ask(
            'I don’t speak French. I wish I ___ it.',
            'spoke',
            ['speak', 'will speak', 'spoken'],
            'Sự thật ở hiện tại là không nói được, nên sau wish động từ lùi về quá khứ đơn: spoke. Speak giữ nguyên hiện tại nên chưa thể hiện điều không thật. Will không đi sau wish, còn spoken là V3, cần trợ động từ.',
          ),
        },
        {
          title: 'Be thành were',
          text: `Sau wish, <b>be</b> đổi thành <b>were</b> cho mọi chủ ngữ. Trong lời nói thân mật, was cũng gặp với I, he, she, it.
= S + wish + S + were
> I wish I were taller. | Ước gì tôi cao hơn.
> She wishes her brother were here. | Cô ấy ước anh trai ở đây.
Việc đang diễn ra: were + V-ing.
> I wish it weren’t raining. | Ước gì trời đang không mưa.
! She wish she were rich. | Wish vẫn chia theo chủ ngữ: she wishes.`,
          check: ask(
            'Tom ___ he were on holiday now.',
            'wishes',
            ['wish', 'is wish', 'wishing'],
            'Bản thân động từ wish ở hiện tại đơn, chủ ngữ Tom số ít nên thêm -es: wishes. Chỉ động từ ở vế sau mới lùi thì (were). “Is wish” trộn be với động từ gốc, “wishing” thiếu be.',
          ),
        },
        {
          title: 'Phủ định và could',
          text: `Đảo ngược sự thật: đang có thì ước <b>không</b>, đang không thì ước <b>có</b>.
# Sự thật | Điều ước
# I live far away. | I wish I didn’t live far away.
# I can’t swim. | I wish I could swim.
# I’m not rich. | I wish I were rich.
> I wish I didn’t have to work today. | Ước gì hôm nay tôi không phải đi làm.
! I wish I can swim. | Can lùi thành could.
! I wish I don’t live far away. | Don’t lùi thành didn’t.`,
          check: ask(
            '“I wish I didn’t have a dog.” Sự thật là gì?',
            'Tôi đang nuôi một con chó.',
            ['Tôi không có chó.', 'Tôi từng có chó, giờ thì không.', 'Tôi sắp mua một con chó.'],
            'Câu ước luôn ngược sự thật: ước không có nghĩa là đang có. Didn’t have ở đây mang hình thức quá khứ nhưng nói về bây giờ, nên không phải chuyện từng có chó ngày trước.',
          ),
        },
        {
          title: 'Wish + would: mong thay đổi',
          text: `Khi khó chịu và muốn <b>người khác hoặc sự việc</b> thay đổi, dùng would.
= S + wish + người / vật khác + would + V
> I wish you would listen to me. | Ước gì bạn chịu nghe tôi.
> I wish it would stop raining. | Ước gì trời tạnh mưa.
! I wish I would be taller. | Không dùng would cho chính mình. Sửa: I wish I were taller.
! I wish he would know my name. | Would không hợp với động từ trạng thái. Sửa: I wish he knew.`,
          check: ask(
            'The neighbours are singing loudly again. I wish they ___.',
            'would stop',
            ['will stop', 'would stopped', 'stops'],
            'Bạn khó chịu và muốn hàng xóm thay đổi hành động, nên dùng wish + they + would + động từ gốc. Will không đi sau wish. Sau would không thêm -ed, còn stops vừa không lùi thì vừa sai số.',
          ),
        },
        {
          title: 'If only, wish và hope',
          text: `<b>If only</b> nghĩa là “giá mà”, mạnh hơn wish, thì động từ giống wish.
> If only I knew the answer! | Giá mà tôi biết câu trả lời!
<b>Hope</b> nói điều <b>có thể xảy ra</b>, không lùi thì.
> I hope you pass the exam. | Mong bạn thi đỗ.
> I wish I were good at exams. | Ước gì tôi giỏi thi cử. (thật ra không giỏi)
! I wish you pass the exam. | Điều có thể xảy ra: I hope you pass.
- Lời chúc: wish + người + danh từ. I wish you good luck.`,
          check: ask(
            'Mai có buổi phỏng vấn ngày mai và bạn thấy Mai có cơ hội tốt. Bạn nói gì?',
            'I hope you get the job.',
            ['I wish you get the job.', 'If only you get the job.', 'I hope you got the job tomorrow.'],
            'Việc có được nhận hay không còn ở phía trước và có thể xảy ra, nên dùng hope + hiện tại đơn. Wish và if only cần lùi thì và nói điều không thật. Got không đi với tomorrow sau hope.',
          ),
        },
      ],
      story: {
        title: 'Trên vòng quay lớn',
        lines: [
          [
            'The city looks beautiful from here. I <b>wish</b> I <b>had</b> a better camera.',
            'Từ đây thành phố đẹp quá. Ước gì mình có máy ảnh tốt hơn.',
          ],
          [
            'Tom is scared. He <b>wishes</b> he <b>were</b> on the ground.',
            'Tom đang sợ. Cậu ấy ước mình ở dưới đất.',
          ],
          [
            '“I <b>wish</b> it <b>would stop</b> moving!” he says.',
            '“Ước gì nó thôi chuyển động!” cậu ấy nói.',
          ],
          [
            'Anna laughs. “<b>If only</b> we <b>could</b> stay up here all night!”',
            'Anna cười. “Giá mà mình được ở trên này cả đêm!”',
          ],
          ['I <b>hope</b> we <b>come</b> back next week.', 'Mình mong tuần sau lại đến.'],
        ],
        checks: [
          ask(
            'Trong câu “I wish I had a better camera”, vì sao dùng had?',
            'Vì điều này trái với hiện tại nên động từ lùi thì.',
            [
              'Vì người kể từng có máy ảnh tốt.',
              'Vì chuyến đi đã kết thúc từ lâu.',
              'Vì had là trợ động từ của V3.',
            ],
            'Bây giờ người kể không có máy ảnh tốt, nên have lùi thành had để báo điều không thật. Had ở đây là động từ chính “có”, theo sau là danh từ chứ không phải V3.',
          ),
          ask(
            'Vì sao câu cuối dùng hope chứ không dùng wish?',
            'Vì quay lại tuần sau là việc có thể xảy ra.',
            [
              'Vì tuần sau chắc chắn họ không đến.',
              'Vì hope mạnh hơn if only.',
              'Vì sau we không dùng được wish.',
            ],
            'Hope dành cho điều còn có thể thành thật, động từ sau nó không lùi thì: we come back. Wish dành cho điều trái sự thật, ví dụ “I wish we lived near here”.',
          ),
        ],
      },
      practice: [
        ask(
          'My flat is very small. I wish it ___ bigger.',
          'were',
          ['is', 'be', 'will be'],
          'Căn hộ hiện nhỏ, ước nó lớn hơn là trái sự thật, nên be đổi thành were sau wish. Is và will be không lùi thì. Be nguyên dạng cũng không đứng ở vị trí này.',
        ),
        ask(
          'I wish I ___ play the guitar, but I never learned.',
          'could',
          ['can', 'will', 'am able to'],
          'Sự thật là không biết chơi, nên can lùi một bước thành could. Can và am able to giữ nguyên hiện tại. Will không dùng sau wish.',
        ),
        ask(
          'Câu nào đúng?',
          'She wishes she had a sister.',
          [
            'She wish she had a sister.',
            'She wishes she has a sister.',
            'She wishes she will have a sister.',
          ],
          'Có hai chỗ phải để ý: wishes chia theo she, và have lùi thành had vì điều này không có thật. “She wish” thiếu -es, “has” và “will have” không lùi thì.',
        ),
        ask(
          '“I wish I lived near the sea.” Người nói đang sống ở đâu?',
          'Xa biển',
          ['Gần biển', 'Trước đây gần biển, giờ vẫn thế', 'Sắp chuyển đến gần biển'],
          'Lived sau wish mang hình thức quá khứ nhưng nói về hiện tại, và ngược với sự thật. Ước sống gần biển nghĩa là bây giờ đang sống xa biển.',
        ),
        ask(
          'Phần nào sai trong câu: “I wish I don’t have to get up early every day.”',
          'don’t',
          ['wish', 'to get up', 'every day'],
          'Every day cho thấy chuyện hiện tại, và điều ước trái sự thật nên don’t phải lùi thành didn’t: I wish I didn’t have to get up early. Các phần còn lại đúng.',
        ),
        ask(
          'Your music is too loud. I wish you ___ it down.',
          'would turn',
          ['will turn', 'would turned', 'turning'],
          'Muốn người khác thay đổi hành động đang gây khó chịu thì dùng wish + you + would + động từ gốc. Will không đi sau wish, turned thừa -ed sau would, turning thiếu động từ đã chia.',
        ),
        ask(
          'Dịch: “Ước gì tôi biết số điện thoại của anh ấy.”',
          'I wish I knew his phone number.',
          [
            'I wish I know his phone number.',
            'I wish I would know his phone number.',
            'I wish I known his phone number.',
          ],
          'Hiện tại không biết nên know lùi thành knew. Would không dùng cho chính mình và cũng không hợp với động từ trạng thái know. Known là V3, không đứng một mình làm động từ chính.',
        ),
        ask(
          'Chọn từ đúng: “I ___ you have a great trip next week!”',
          'hope',
          ['wish', 'want', 'if only'],
          'Chuyến đi tuần sau hoàn toàn có thể vui, và have không lùi thì, nên dùng hope. Wish sẽ đi với danh từ: I wish you a great trip. Want cần to: I want you to have.',
        ),
        ask(
          'Viết lại bằng wish: “I’m sorry I can’t help you.”',
          'I wish I could help you.',
          ['I wish I can help you.', 'I wish I couldn’t help you.', 'I wish I can’t help you.'],
          'Sự thật là không giúp được, nên lật ngược thành khẳng định và lùi can thành could. Couldn’t help lại có nghĩa là thật ra đang giúp được. Can và can’t đều chưa lùi thì.',
        ),
        ask(
          'If only I ___ so shy! I never talk to new people.',
          'weren’t',
          ['am not', 'were', 'don’t'],
          'Câu sau cho biết người nói nhút nhát, nên ước ngược lại: weren’t. Were (khẳng định) là ước mình nhút nhát hơn, sai ý. “Am not” không lùi thì, còn don’t không đi với tính từ shy.',
        ),
        ask(
          'It’s raining and we want to go out. I wish it ___ now.',
          'weren’t raining',
          ['isn’t raining', 'were raining', 'don’t rain'],
          'Trời đang mưa, ước ngược lại về việc đang diễn ra: weren’t + V-ing. “Isn’t raining” không lùi thì. “Were raining” là ước có mưa, trái với việc muốn đi chơi. Don’t không đi với it.',
        ),
        ask(
          'Câu nào sai?',
          'I wish I would be younger.',
          ['I wish I were younger.', 'I wish he would call me.', 'I wish we had a garden.'],
          'Would sau wish dành cho người khác hoặc sự việc, không dùng cho chính mình. Ước về bản thân ở hiện tại dùng were: I wish I were younger. Ba câu còn lại đúng khung.',
        ),
        ask(
          'Lan’s job is boring. She wishes she ___ a different one.',
          'had',
          ['has', 'have', 'having'],
          'Lan chưa có công việc khác, nên điều ước trái hiện tại cần had. Has đúng với she trong câu thường, nhưng sau wishes phải lùi thì. Have và having đều không phải dạng quá khứ.',
        ),
        ask(
          'Vì sao nói “I wish you were here” dù đang nói về bây giờ?',
          'Vì quá khứ sau wish báo điều không có thật ở hiện tại.',
          [
            'Vì người đó đã từng ở đây hôm qua.',
            'Vì were là dạng tương lai của be.',
            'Vì you luôn đi với were, kể cả ở hiện tại.',
          ],
          'Dạng quá khứ sau wish là dấu hiệu của điều trái sự thật: bạn đang không ở đây. Nó không chỉ thời gian đã qua. Trong câu thường ở hiện tại, you đi với are.',
        ),
      ],
      tip: 'Ước cho bây giờ: wish + quá khứ đơn. Điều có thể xảy ra: hope.',
    },
    {
      id: 'wish-past',
      title: 'Wish: tiếc chuyện đã qua',
      english: 'Wish + past perfect',
      goal: 'Bạn nói được sự tiếc nuối về quá khứ bằng wish và if only.',
      cards: [
        {
          title: 'Tiếc việc đã rồi',
          text: `Khi tiếc một việc <b>đã xảy ra</b>, hoặc đã không xảy ra, động từ sau wish lùi thêm một bước: had + V3.
= S + wish + S + had + V3
> I wish I had listened to you. | Giá mà tôi đã nghe bạn.
- Sự thật: tôi đã không nghe.
> I wish I hadn’t eaten so much. | Giá mà tôi đừng ăn nhiều thế.
- Sự thật: tôi đã ăn rất nhiều.
! I wish I have listened. | Have phải lùi thành had.`,
          check: ask(
            'Bạn đã tiêu hết tiền hôm qua và thấy tiếc. Câu nào đúng?',
            'I wish I hadn’t spent all my money.',
            [
              'I wish I haven’t spent all my money.',
              'I wish I hadn’t spend all my money.',
              'I wish I had spent all my money.',
            ],
            'Việc tiêu tiền đã xảy ra, nên điều ước lật ngược thành hadn’t + V3: hadn’t spent. “Had spent” lại ước mình đã tiêu hết. “Hadn’t spend” chưa đổi sang V3, còn haven’t không lùi thì.',
          ),
        },
        {
          title: 'Chọn mốc: bây giờ hay đã qua?',
          text: `Động từ sau wish <b>lùi một bước</b> so với thời điểm thật.
# Sự thật | Điều ước
# I don’t know. (bây giờ) | I wish I knew.
# I didn’t know. (đã qua) | I wish I had known.
# He won’t stop. (từ giờ) | I wish he would stop.
> I wish I had asked her name last night. | Giá mà tối qua tôi hỏi tên cô ấy.
! I wish I knew about it yesterday. | Chuyện hôm qua: I wish I had known.`,
          check: ask(
            'I wish I ___ the camera to the party last night.',
            'had brought',
            ['brought', 'have brought', 'would bring'],
            'Last night cho biết điều tiếc nuối đã qua, nên sau wish cần had + V3. Brought ở quá khứ đơn chỉ dùng khi ước về hiện tại. Have không lùi thì, còn would bring hướng về phía trước.',
          ),
        },
        {
          title: 'Wish cũng có thì của nó',
          text: `Bản thân <b>wish</b> chia theo lúc cảm thấy tiếc, vế sau vẫn là had + V3 nếu việc đã xảy ra trước đó.
> She wishes she hadn’t quit. | Cô ấy (bây giờ) tiếc vì đã nghỉ việc.
> She wished she hadn’t quit. | Lúc đó cô ấy tiếc vì đã nghỉ việc.
- Trong câu hỏi: Do you wish you had stayed?
- Phần had không đổi theo chủ ngữ.
! She wishes she has stayed. | Sửa: She wishes she had stayed.`,
          check: ask(
            '“Tom wishes he hadn’t sold his guitar.” Sự thật là gì?',
            'Tom đã bán đàn và thấy tiếc.',
            [
              'Tom chưa bán đàn nhưng muốn bán.',
              'Tom đã bán đàn và thấy vui.',
              'Tom không bán đàn và thấy tiếc.',
            ],
            '“Hadn’t sold” sau wishes ngược với điều đã xảy ra, nên thật ra Tom đã bán đàn. Wish về quá khứ luôn mang ý tiếc, vì vậy “thấy vui” không hợp.',
          ),
        },
        {
          title: 'If only và only if',
          text: `<b>If only + had + V3</b> tiếc mạnh hơn wish, thường đứng một mình với dấu chấm than.
= If only + S + had + V3!
> If only I had checked the date! | Giá mà tôi đã kiểm tra ngày!
> If only we hadn’t argued! | Giá mà chúng ta đừng cãi nhau!
Đừng lẫn với <b>only if</b>: “chỉ khi”.
> I’ll go only if you go. | Tôi chỉ đi khi bạn đi.`,
          check: ask(
            'Bạn đến ga trễ một phút và tàu vừa đi. Bạn kêu lên thế nào?',
            'If only I had run faster!',
            ['If only I have run faster!', 'If only I had ran faster!', 'Only if I had run faster!'],
            'Việc chạy đã qua nên dùng If only + had + V3, và V3 của run là run. “Had ran” dùng nhầm dạng quá khứ đơn. “Only if” nghĩa là “chỉ khi”, không phải lời tiếc nuối.',
          ),
        },
        {
          title: 'Ba cách nói lời tiếc',
          text: `Cùng một chuyện, bạn có thể nói:
- I wish I <b>had set</b> an alarm.
- I <b>should have set</b> an alarm.
- If I <b>had set</b> an alarm, I <b>would have woken</b> up.
Tiếc vì đã không <b>có thể</b> làm: could have + V3.
> I wish I could have come. | Giá mà tôi đã có thể đến.
! I wish I would have set an alarm. | Văn viết chuẩn không dùng would have sau wish. Sửa: I wish I had set.`,
          check: ask(
            'Câu nào cùng ý với “I should have taken a map”?',
            'I wish I had taken a map.',
            ['I wish I hadn’t taken a map.', 'I wish I took a map every day.', 'I hope I had taken a map.'],
            'Should have taken cho biết đã không mang bản đồ và thấy tiếc, bằng với I wish I had taken. Hadn’t taken nghĩa là thật ra đã mang. “Every day” nói về thói quen, còn hope không dùng để tiếc chuyện cũ.',
          ),
        },
      ],
      story: {
        title: 'Sau trận cãi nhau',
        lines: [
          ['Nam: You look sad. What happened?', 'Nam: Trông bạn buồn. Có chuyện gì thế?'],
          [
            'Anna: I argued with my sister. I <b>wish</b> I <b>hadn’t shouted</b> at her.',
            'Anna: Mình cãi nhau với chị. Giá mà mình đừng quát chị ấy.',
          ],
          ['Nam: Did you call her?', 'Nam: Bạn gọi cho chị ấy chưa?'],
          [
            'Anna: Yes, but she didn’t answer. <b>If only</b> I <b>had stayed</b> calm!',
            'Anna: Rồi, nhưng chị không nghe. Giá mà mình giữ bình tĩnh!',
          ],
          [
            'Nam: Write her a message. I’m sure she <b>wishes</b> you <b>were</b> there.',
            'Nam: Nhắn tin cho chị ấy đi. Mình chắc chị ấy ước bạn đang ở đó.',
          ],
          [
            'Anna: Good idea. I <b>wish</b> I <b>had talked</b> to you first.',
            'Anna: Ý hay đấy. Giá mà mình nói chuyện với bạn trước.',
          ],
        ],
        checks: [
          ask(
            'Anna tiếc điều gì?',
            'Anna đã quát chị.',
            ['Anna đã gọi cho chị.', 'Anna đã không quát chị.', 'Anna đã giữ bình tĩnh.'],
            'Anna nói “I wish I hadn’t shouted at her”. Sau wish là điều ngược sự thật, vậy Anna đã quát chị. Câu “If only I had stayed calm” cũng cho biết Anna đã không giữ bình tĩnh.',
          ),
          ask(
            'Vì sao Nam nói “wishes you were there” mà không nói “had been there”?',
            'Vì Nam nói về lúc này.',
            [
              'Vì chuyện cãi nhau đã qua.',
              'Vì you không đi với had been.',
              'Vì chị của Anna đang ở cùng Anna.',
            ],
            'Nam đoán chị của Anna đang ước Anna có mặt ngay bây giờ, nên be lùi một bước thành were. Had been chỉ dùng khi ước cho một lúc đã qua, như “tối qua”.',
          ),
        ],
      },
      practice: [
        ask(
          'I wish I ___ your advice last year.',
          'had taken',
          ['have taken', 'had took', 'would take'],
          'Last year là quá khứ nên sau wish dùng had + V3. V3 của take là taken, còn took là quá khứ đơn nên “had took” sai. “Have taken” không lùi thì, would take không nói về năm ngoái.',
        ),
        ask(
          'If only I ___ my umbrella this morning! I got so wet.',
          'hadn’t forgotten',
          ['haven’t forgotten', 'hadn’t forget', 'had forgotten'],
          'Bạn đã quên ô và bị ướt, nên điều tiếc là “giá mà đừng quên”: hadn’t forgotten. “Had forgotten” lại ước mình quên. “Hadn’t forget” chưa đổi forget sang V3.',
        ),
        ask(
          'Câu nào đúng?',
          'She wishes she had studied harder.',
          [
            'She wish she had studied harder.',
            'She wishes she has studied harder.',
            'She wishes she had study harder.',
          ],
          'She là số ít nên động từ là wishes, sau đó là had + V3: had studied. “She wish” thiếu -es, “has studied” không lùi thì, còn “had study” quên đổi động từ.',
        ),
        ask(
          '“I didn’t bring a jacket, and now I’m cold.” Câu nào diễn tả sự tiếc nuối về chiếc áo?',
          'I wish I had brought a jacket.',
          [
            'I wish I hadn’t brought a jacket.',
            'I wish I have brought a jacket.',
            'I wish I had bring a jacket.',
          ],
          'Sự thật là không mang áo (didn’t bring), nên ước ngược lại: had brought. “Hadn’t brought” nói rằng thật ra bạn đã mang. V3 của bring là brought, không phải bring.',
        ),
        ask(
          'Phần nào sai trong câu: “I wish I have met her when I was younger.”',
          'have',
          ['wish', 'met', 'was'],
          'When I was younger là mốc quá khứ, vì vậy sau wish phải là had met. Have làm thành hiện tại hoàn thành, không bao giờ đứng ở vị trí này. Met đúng vì là V3 của meet.',
        ),
        ask(
          'Dịch: “Giá mà chúng ta đã đặt phòng sớm hơn.”',
          'If only we had booked the room earlier.',
          [
            'If only we have booked the room earlier.',
            'Only if we booked the room earlier.',
            'If only we had book the room earlier.',
          ],
          '“Giá mà... đã” là tiếc chuyện đã qua: If only + had + V3. “Only if” nghĩa là “chỉ khi” nên sai ý. “Have booked” không lùi thì, “had book” thiếu đuôi -ed.',
        ),
        ask(
          'Chọn cặp đúng: “I don’t have a car now. I wish I ___ one. I sold mine last year. I wish I ___ it.”',
          'had / hadn’t sold',
          ['had had / didn’t sell', 'have / hadn’t sold', 'had / haven’t sold'],
          'Câu đầu có now, ước về hiện tại nên dùng had. Câu sau có last year, tiếc chuyện đã qua nên dùng hadn’t + V3. Have và haven’t đều không lùi thì, còn didn’t sell không đủ một bước lùi.',
        ),
        ask(
          '“If only we had left ten minutes earlier!” Sự thật là gì?',
          'Họ đã đi quá muộn.',
          ['Họ đã đi sớm mười phút.', 'Họ chưa đi.', 'Họ sẽ đi sau mười phút.'],
          'Had left ngược với chuyện đã xảy ra: thật ra họ không đi sớm hơn, nên bị muộn. Nếu chưa đi, người nói sẽ dùng câu bình thường như “Let’s leave now”.',
        ),
        ask(
          'Nam feels ill because he ate five ice creams. What does he wish?',
          'He wishes he hadn’t eaten so many.',
          [
            'He wishes he had eaten so many.',
            'He wishes he hasn’t eaten so many.',
            'He wishes he hadn’t ate so many.',
          ],
          'Nam đã ăn năm cây kem và thấy khó chịu, nên ước ngược lại: hadn’t eaten. “Had eaten” giữ nguyên chiều sự thật. V3 của eat là eaten, còn hasn’t không lùi thì.',
        ),
        ask(
          'Viết lại bằng wish: “I regret that I sold my house.” (Tôi tiếc vì đã bán nhà.)',
          'I wish I hadn’t sold my house.',
          [
            'I wish I didn’t sell my house.',
            'I wish I had sold my house.',
            'I wish I haven’t sold my house.',
          ],
          'Sold là việc đã xong nên cần lùi thành hadn’t sold. Didn’t sell chỉ lùi một bước, nói về thói quen hiện tại. Had sold nghĩa là thật ra chưa bán, còn haven’t không đi sau wish kiểu này.',
        ),
        ask(
          'Thank you for the invitation. I wish I ___ to the party, but I was working.',
          'could have come',
          ['can have come', 'could have came', 'have come'],
          'Người nói tiếc vì đã không thể đến, nên dùng wish + could have + V3. V3 của come là come, không phải came. Can và have đều chưa lùi về dạng quá khứ.',
        ),
        ask(
          'Câu nào nói về hiện tại?',
          'I wish I knew her.',
          ['I wish I had known her.', 'I wish I had met her.', 'I wish I hadn’t called her.'],
          'Sau wish là quá khứ đơn knew, nên câu nói về bây giờ: tôi không quen cô ấy. Ba câu kia đều có had + V3, là lời tiếc về chuyện đã qua.',
        ),
        ask(
          'The film was terrible. I wish we ___ to see something else.',
          'had chosen',
          ['had chose', 'have chosen', 'would choose'],
          'Was cho biết phim đã xem xong, nên tiếc bằng had + V3. V3 của choose là chosen, còn chose là quá khứ đơn. Have không lùi thì, would choose không sửa được chuyện đã qua.',
        ),
        ask(
          'Vì sao “I wish I knew about the test yesterday” là sai?',
          'Vì chuyện hôm qua cần had known.',
          [
            'Vì wish không dùng với know.',
            'Vì phải nói wished khi có yesterday.',
            'Vì know phải thành would know.',
          ],
          'Knew sau wish chỉ nói về hiện tại, trong khi yesterday là mốc đã qua. Phải lùi thêm một bước: I wish I had known. Wish giữ ở hiện tại vì bây giờ mới thấy tiếc.',
        ),
      ],
      tip: 'Tiếc chuyện đã qua: I wish + S + had + V3.',
    },
    {
      id: 'would-rather',
      title: 'Would rather, it’s time',
      english: 'Would rather, it’s time',
      goal: 'Bạn nói được điều mình thích hơn, muốn người khác làm, và việc đã đến lúc phải làm.',
      cards: [
        {
          title: 'Would rather: mình thích hơn',
          text: `Nói điều <b>chính mình</b> thích làm hơn: sau would rather là động từ gốc.
= S + would rather + V (+ than + V)
= S + would rather not + V
> I’d rather stay home tonight. | Tối nay tôi thích ở nhà hơn.
> I’d rather walk than take a taxi. | Tôi thà đi bộ còn hơn đi taxi.
> I’d rather not talk about it. | Tôi không muốn nói chuyện đó.
! I’d rather to stay home. | Không có to.
! I don’t rather go. | Sửa: I’d rather not go.`,
          check: ask(
            'I’m tired. I’d rather ___ at home tonight.',
            'stay',
            ['to stay', 'staying', 'stays'],
            'Chủ ngữ tự làm việc đó nên sau would rather là động từ gốc, không to, không -ing, không -s: stay. “To stay” là lỗi do nhầm với would like to stay hoặc would prefer to stay.',
          ),
        },
        {
          title: 'Muốn người khác làm',
          text: `Khi muốn <b>người khác</b> làm hoặc đừng làm, động từ lùi về <b>quá khứ đơn</b>, dù nghĩa là hiện tại hay tương lai.
= S + would rather + người khác + V2
> I’d rather you came tomorrow. | Tôi muốn bạn đến ngày mai thì hơn.
> I’d rather you didn’t smoke here. | Tôi mong bạn đừng hút thuốc ở đây.
! I’d rather you to come tomorrow. | Không dùng to V như sau want. Sửa: I’d rather you came.`,
          check: ask(
            'This is a secret. I’d rather you ___ anyone.',
            'didn’t tell',
            ['not telling', 'won’t tell', 'didn’t told'],
            'Có người khác (you) sau would rather, nên động từ lùi về quá khứ đơn: didn’t tell. Won’t không dùng ở vị trí này. “Didn’t told” sai vì sau didn’t là động từ gốc.',
          ),
        },
        {
          title: 'Would rather về quá khứ',
          text: `Tiếc một lựa chọn đã qua thì lùi thêm một bước, giống wish.
= S + would rather + have + V3 (chính mình)
= S + would rather + người khác + had + V3
> I’d rather have stayed home last night. | Tối qua đáng lẽ tôi thích ở nhà hơn.
> I’d rather you hadn’t told him. | Giá mà bạn đừng nói với anh ấy.
- Sự thật: tôi đã đi ra ngoài, và bạn đã nói với anh ấy.`,
          check: ask(
            'Mai đã đăng ảnh của bạn hôm qua và bạn không vui. Bạn nói gì?',
            'I’d rather you hadn’t posted my photo.',
            [
              'I’d rather you haven’t posted my photo.',
              'I’d rather you hadn’t post my photo.',
              'I’d rather you had posted my photo.',
            ],
            'Việc đã xảy ra hôm qua và người làm là you, nên dùng would rather + you + hadn’t + V3. Haven’t không lùi thì, “hadn’t post” thiếu -ed. Had posted lại là mong Mai đã đăng.',
          ),
        },
        {
          title: 'It’s time: đến lúc rồi',
          text: `Hai cách nói “đã đến lúc”:
= It’s time (for O) + to V
= It’s (high) time + S + V2
> It’s time to go home. | Đến giờ về nhà rồi.
> It’s time for the children to go to bed. | Đến giờ bọn trẻ đi ngủ rồi.
> It’s time we went home. | Đáng lẽ ta nên về rồi. (hơi muộn)
- V2 ở đây <b>không</b> chỉ quá khứ. High time nhấn mạnh việc đã quá trễ.
! It’s time we to go. | Sửa: It’s time for us to go.`,
          check: ask(
            'It’s eleven o’clock! It’s high time the kids ___ in bed.',
            'were',
            ['will be', 'to be', 'being'],
            'Sau it’s high time + chủ ngữ, động từ lùi về quá khứ đơn: the kids were. Nghĩa vẫn là bây giờ. To be chỉ đi với for: it’s time for the kids to be in bed. Will be không dùng ở đây, being thiếu động từ đã chia.',
          ),
        },
        {
          title: 'Prefer, had better và as if',
          text: `- <b>Prefer</b> đi với <b>to</b>, không đi với than: I prefer tea to coffee.
- <b>Would prefer</b> + to V: I’d prefer to sit here.
- <b>Had better</b> + động từ gốc: nên làm, kẻo có chuyện.
> You’d better hurry. | Bạn nên nhanh lên.
<b>As if / as though</b> + V2: cứ như thể, nhưng không thật.
= S + V + as if + S + V2 (be thành were)
> He talks as if he were my boss. | Anh ta nói cứ như là sếp tôi vậy.`,
          check: ask(
            'Minh prefers swimming ___ running.',
            'to',
            ['than', 'from', 'more'],
            'Cấu trúc là prefer A to B: thích A hơn B. Than là lỗi rất phổ biến do dịch chữ “hơn”, nhưng than đi với would rather hoặc so sánh hơn, không đi với prefer A... B.',
          ),
        },
      ],
      story: {
        title: 'Chọn trò chơi',
        lines: [
          [
            'Mai: <b>Would you rather try</b> the roller coaster or the ghost house?',
            'Mai: Bạn thích thử tàu lượn hay nhà ma hơn?',
          ],
          [
            'Nam: <b>I’d rather go</b> to the ghost house. I’ve just eaten two hot dogs!',
            'Nam: Mình thích vào nhà ma hơn. Mình vừa ăn hai cái xúc xích!',
          ],
          [
            'Mai: OK, but <b>I’d rather you went</b> in first.',
            'Mai: Được, nhưng mình muốn bạn vào trước cơ.',
          ],
          [
            'Nam: Me? You talk <b>as if</b> I <b>were</b> brave!',
            'Nam: Mình á? Bạn nói cứ như mình can đảm lắm!',
          ],
          [
            'Mai: Come on! It’s nearly ten. <b>It’s time we chose</b> something.',
            'Mai: Đi nào! Gần mười giờ rồi. Phải chọn thôi.',
          ],
        ],
        checks: [
          ask(
            'Trong câu “I’d rather you went in first”, việc vào nhà ma đã xảy ra chưa?',
            'Chưa, went chỉ là dạng lùi thì.',
            ['Rồi, vì went là quá khứ.', 'Rồi, Mai đã vào trước.', 'Chưa, vì went là tương lai của go.'],
            'Sau would rather + người khác, động từ lùi về quá khứ đơn để nói điều mong muốn, không để kể chuyện cũ. Hai bạn vẫn đang đứng ngoài và bàn xem ai vào trước.',
          ),
          ask(
            'Vì sao câu thứ hai dùng “go” còn câu thứ ba dùng “went”?',
            'Câu hai nói về chính mình, câu ba nói về người khác.',
            [
              'Câu hai là hiện tại, câu ba là quá khứ.',
              'Câu hai là câu hỏi, câu ba là câu kể.',
              'Câu hai thân mật, câu ba trang trọng.',
            ],
            'Nam nói mình thích đi đâu nên dùng động từ gốc: I’d rather go. Mai muốn người khác (you) làm nên động từ lùi thì: I’d rather you went. Cả hai đều nói về việc sắp làm.',
          ),
        ],
      },
      practice: [
        ask(
          'I’d rather ___ tea than coffee.',
          'drink',
          ['to drink', 'drinking', 'drinks'],
          'Chủ ngữ tự làm nên sau would rather là động từ gốc: drink. Không thêm to, -ing hay -s. To drink chỉ đúng sau would like hoặc would prefer.',
        ),
        ask(
          'I’d rather walk ___ wait for the bus. It’s a nice day.',
          'than',
          ['to', 'then', 'from'],
          'Would rather so sánh hai lựa chọn bằng than. To đi với prefer: I prefer walking to waiting. Then nghĩa là “sau đó”, dễ viết nhầm vì phát âm gần giống than.',
        ),
        ask(
          'Câu nào đúng?',
          'I’d rather not go out tonight.',
          [
            'I’d not rather go out tonight.',
            'I’d rather don’t go out tonight.',
            'I’d rather not to go out tonight.',
          ],
          'Phủ định của would rather đặt not ngay sau rather, rồi đến động từ gốc. Don’t không dùng ở đây vì đã có would. “Not to go” thừa to.',
        ),
        ask(
          'Điền dạng chuẩn: “I’m busy today. I’d rather you ___ here tomorrow.”',
          'came',
          ['to come', 'coming', 'will come'],
          'Sau would rather có người khác là you, nên động từ lùi về quá khứ đơn: came, dù nghĩa là ngày mai. “Will come” dịch theo chữ tomorrow nhưng cấu trúc này không dùng will.',
        ),
        ask(
          'Your hair is so long! It’s time you ___ it cut.',
          'got',
          ['getting', 'to get', 'gotten'],
          'It’s time + you (chủ ngữ) + quá khứ đơn: got, với nghĩa nên làm ngay bây giờ. To get cần for you ở trước. Getting và gotten không phải động từ đã chia.',
        ),
        ask(
          'It’s time ___ dinner. Everyone is hungry.',
          'to make',
          ['make', 'made', 'we making'],
          'Không có chủ ngữ sau it’s time nên dùng to V: to make. Made chỉ đúng khi có chủ ngữ: it’s time we made dinner. “We making” thiếu động từ đã chia.',
        ),
        ask(
          'Dịch: “Tôi mong bạn đừng mở cửa sổ.”',
          'I’d rather you didn’t open the window.',
          [
            'I’d rather you not to open the window.',
            'I’d rather didn’t open the window.',
            'I’d better you didn’t open the window.',
          ],
          'Muốn người khác đừng làm gì thì dùng I’d rather + you + didn’t + động từ gốc. “You not to” sai cấu trúc, câu thứ ba thiếu you. Had better không nhận thêm một người khác phía sau.',
        ),
        ask(
          'Phần nào sai trong câu: “She would rather to read than watch TV.”',
          'to',
          ['would', 'than', 'watch'],
          'Sau would rather là động từ gốc nên phải bỏ to: would rather read than watch. Sau than cũng là động từ gốc, song song với read, vì vậy watch đúng.',
        ),
        ask(
          'He isn’t rich, but he spends money as if he ___ a millionaire.',
          'were',
          ['be', 'being', 'will be'],
          '“He isn’t rich” cho biết điều sau as if không có thật, nên be lùi về were. Be và being không phải dạng đã chia, will be không diễn tả điều trái hiện tại.',
        ),
        ask(
          '“I’d rather you hadn’t called my parents.” Sự thật là gì?',
          'Bạn đã gọi cho bố mẹ tôi.',
          ['Bạn chưa gọi cho bố mẹ tôi.', 'Bạn định gọi cho bố mẹ tôi.', 'Tôi muốn bạn gọi cho bố mẹ tôi.'],
          'Hadn’t called sau would rather + you ngược với chuyện đã qua, giống wish: thật ra bạn đã gọi và tôi không vui. Nếu chưa gọi, câu sẽ là “I’d rather you didn’t call”.',
        ),
        ask(
          'Có chuông báo cháy. Bạn muốn khuyên gấp. Câu nào đúng?',
          'We’d better leave now.',
          ['We’d better left now.', 'We’d better leaving now.', 'We’d better to leave now.'],
          'Had better luôn đi với động từ gốc: leave. Chữ ’d là viết tắt của had nhưng theo sau không phải left. V-ing và to V đều không đi với cấu trúc này.',
        ),
        ask(
          'Viết lại: “The children should be asleep already. It’s late.”',
          'It’s time the children were asleep.',
          [
            'It’s time the children to be asleep.',
            'It’s time for the children were asleep.',
            'It’s time the children being asleep.',
          ],
          'Có hai khung: it’s time + chủ ngữ + V2, hoặc it’s time for + người + to V. “The children to be” thiếu for, còn “for the children were” trộn hai khung với nhau.',
        ),
        ask(
          'Câu nào đúng?',
          'I prefer cooking to eating out.',
          [
            'I prefer cooking than eating out.',
            'I prefer to cooking than eat out.',
            'I prefer cook to eat out.',
          ],
          'So sánh hai sở thích bằng prefer thì dùng V-ing + to + V-ing. “Prefer... than” là lỗi dịch chữ “hơn”. “Prefer cook” sai vì sau prefer phải là V-ing hoặc to V.',
        ),
        ask(
          'Vì sao nói “It’s time we left” khi mọi người vẫn chưa đi?',
          'Vì sau it’s time, quá khứ đơn chỉ việc nên làm ngay.',
          [
            'Vì họ đã đi từ hôm qua.',
            'Vì left ở đây nghĩa là “bên trái”.',
            'Vì câu này kể một thói quen cũ.',
          ],
          'Giống sau wish và would rather, dạng quá khứ ở đây không chỉ thời gian đã qua mà báo rằng việc đó chưa xảy ra, đáng lẽ nên làm rồi. Left là quá khứ của leave.',
        ),
      ],
      tip: 'Mình làm: I’d rather go. Người khác làm: I’d rather you went.',
    },
    {
      id: 'subjunctive',
      title: 'Thể giả định',
      english: 'The subjunctive',
      goal: 'Bạn dùng được động từ nguyên dạng sau suggest that, it is important that...',
      cards: [
        {
          title: 'Thể giả định là gì?',
          text: `Sau các từ <b>đề nghị, yêu cầu, khuyên</b>, tiếng Anh trang trọng dùng <b>thể giả định</b>: động từ gốc cho <b>mọi</b> chủ ngữ, không -s, không chia thì.
= S + suggest / insist / demand... + that + S + V gốc
> The doctor suggests that he rest. | Bác sĩ đề nghị anh ấy nghỉ ngơi.
> We insisted that she stay. | Chúng tôi nài cô ấy ở lại.
- Ý nghĩa: việc này được <b>mong muốn</b>, chưa chắc là sự thật.`,
          check: ask(
            'Chọn dạng giả định (subjunctive): “The manager demanded that Tom ___ at once.”',
            'leave',
            ['leaves', 'leaving', 'to leave'],
            'Sau demanded that, thể giả định dùng động từ gốc cho mọi chủ ngữ, kể cả Tom: leave. Leaves là dạng chia thường, không phải giả định. V-ing và to V không làm động từ chính của mệnh đề that.',
          ),
        },
        {
          title: 'Những động từ đi kèm',
          text: `Thể giả định hay theo sau:
- đề nghị: <b>suggest, recommend, propose</b>
- yêu cầu: <b>demand, insist, request, ask</b>
> I recommend that she see a doctor. | Tôi khuyên cô ấy nên đi khám.
Động từ chính ở quá khứ thì vế sau <b>vẫn</b> là động từ gốc.
> He asked that the meeting start early. | Ông ấy yêu cầu buổi họp bắt đầu sớm.
! She suggested me to go. | Suggest không đi với người + to V. Sửa: She suggested that I go.`,
          check: ask(
            'Dịch: “Anna đề nghị tôi đi tàu.”',
            'Anna suggested that I take the train.',
            [
              'Anna suggested me to take the train.',
              'Anna suggested me take the train.',
              'Anna suggested that I to take the train.',
            ],
            'Suggest không nhận “người + to V” như tell hay advise, mà cần mệnh đề that + chủ ngữ + động từ gốc. Trong mệnh đề đó, chủ ngữ là I chứ không phải me, và không có to.',
          ),
        },
        {
          title: 'It is important that...',
          text: `Thể giả định cũng theo sau một số tính từ nói về sự cần thiết.
= It is + important / essential / necessary / vital + that + S + V gốc
> It is important that every child learn to swim. | Điều quan trọng là mọi trẻ em đều học bơi.
> It is essential that he be on time. | Anh ấy nhất thiết phải đúng giờ.
Nói đơn giản hơn: It is important for him to be on time.
! It is important that he is be on time. | Chỉ dùng một dạng: he be.`,
          check: ask(
            'Chọn dạng giả định: “It is essential that everyone ___ a ticket.”',
            'have',
            ['has', 'having', 'to have'],
            'Sau it is essential that, thể giả định giữ động từ gốc với mọi chủ ngữ, nên everyone đi với have. Has là cách chia thường. Having và to have không đứng làm động từ chính sau chủ ngữ.',
          ),
        },
        {
          title: 'Be, phủ định và bị động',
          text: `- <b>Be</b> giữ nguyên là be, không thành am, is, are.
- Phủ định: đặt <b>not</b> trước động từ gốc, <b>không</b> dùng don’t, doesn’t.
- Bị động: <b>be + V3</b>.
= that + S + not + V gốc
= that + S + be + V3
> We ask that you not smoke. | Xin quý khách không hút thuốc.
> They insisted that the work be done today. | Họ yêu cầu việc phải xong hôm nay.
! I suggest that he doesn’t go. | Dạng giả định: that he not go.`,
          check: ask(
            'Chọn dạng giả định: “The rules require that phones ___ off.”',
            'be turned',
            ['are turned', 'turned', 'be turn'],
            'Điện thoại được tắt nên cần bị động, mà bị động giả định là be + V3: be turned off. “Are turned” là chia thường. Turned một mình thiếu be, “be turn” chưa đổi sang V3.',
          ),
        },
        {
          title: 'Cách khác và cụm cố định',
          text: `Tiếng Anh-Anh hay dùng <b>should + V</b> thay cho giả định. Cả hai đều đúng.
> I suggest that he should rest. | Tôi đề nghị anh ấy nên nghỉ.
Khi <b>suggest, insist</b> nghĩa là “cho thấy, khẳng định” một sự thật thì chia bình thường.
> He insists that he saw a ghost. | Anh ta khẳng định đã thấy ma.
Cụm cố định: <b>God bless you</b> (cầu Chúa phù hộ bạn); <b>if need be</b> (nếu cần); <b>if I were you</b>.`,
          check: ask(
            'Câu nào KHÔNG dùng giả định vì đang nói về một sự thật?',
            'Tom insists that he saw a monkey last night.',
            [
              'Tom insists that she stay for dinner.',
              'Tom suggests that Lan see a doctor.',
              'Tom asks that the door be closed.',
            ],
            'Insists ở câu này nghĩa là khẳng định chuyện đã xảy ra, có last night, nên saw chia thường. Ba câu còn lại nêu yêu cầu hoặc đề nghị và dùng động từ gốc: stay, see, be.',
          ),
        },
      ],
      story: {
        title: 'Bảng nội quy của công viên',
        lines: [
          [
            'We ask that every visitor <b>keep</b> the park clean.',
            'Xin mỗi quý khách giữ công viên sạch sẽ.',
          ],
          [
            'It is important that each child <b>stay</b> with an adult.',
            'Điều quan trọng là mỗi trẻ em phải ở cùng người lớn.',
          ],
          [
            'We request that food <b>not be taken</b> on the rides.',
            'Xin không mang đồ ăn lên các trò chơi.',
          ],
          [
            'It is essential that everyone <b>be</b> seated before the wheel starts.',
            'Mọi người nhất thiết phải ngồi yên trước khi vòng quay chạy.',
          ],
          [
            'We recommend that you <b>arrive</b> before seven.',
            'Chúng tôi khuyên quý khách đến trước bảy giờ.',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “every visitor keep” mà không thêm -s?',
            'Vì sau ask that là thể giả định, dùng động từ gốc.',
            [
              'Vì every visitor là số nhiều.',
              'Vì đây là chuyện trong quá khứ.',
              'Vì keep không bao giờ thêm -s.',
            ],
            'We ask that nêu một yêu cầu, nên động từ sau đó giữ nguyên dạng với mọi chủ ngữ. Every visitor vẫn là số ít: trong câu thường ta nói “Every visitor keeps”.',
          ),
          ask(
            'Đổi “food not be taken” sang cách nói không dùng giả định, câu nào đúng?',
            'Please do not take food on the rides.',
            [
              'Please not take food on the rides.',
              'Please do not be taken food on the rides.',
              'Please food not take on the rides.',
            ],
            'Câu mệnh lệnh phủ định cần do not + động từ gốc. Not đứng ngay trước động từ chỉ dùng trong mệnh đề giả định sau that. Câu “be taken food” trộn bị động với tân ngữ.',
          ),
        ],
      },
      practice: [
        ask(
          'Chọn dạng giả định: “I suggest that Lan ___ earlier tomorrow.”',
          'come',
          ['comes', 'coming', 'to come'],
          'Sau suggest that, thể giả định dùng động từ gốc với mọi chủ ngữ: Lan come. Comes là chia thường, coming và to come không làm động từ chính trong mệnh đề that.',
        ),
        ask(
          'Chọn dạng giả định: “It is important that he ___ on time.”',
          'be',
          ['is', 'being', 'to be'],
          'Be trong thể giả định giữ nguyên là be, không đổi theo he. Is là dạng chia thường. To be chỉ đúng trong khung khác: it is important for him to be on time.',
        ),
        ask(
          'Câu nào đúng?',
          'She suggested that we wait.',
          ['She suggested us to wait.', 'She suggested to us wait.', 'She suggested we waiting.'],
          'Suggest đi với mệnh đề: that + chủ ngữ + động từ gốc. Khung “người + to V” là của ask, tell, advise. Waiting không phải động từ đã chia nên không đứng sau we.',
        ),
        ask(
          'Chọn phủ định của thể giả định: “The doctor recommended that she ___ coffee.”',
          'not drink',
          ['doesn’t drink', 'not drinks', 'not to drink'],
          'Phủ định của giả định đặt not ngay trước động từ gốc: not drink. Doesn’t là phủ định thường. Drinks thừa -s, và sau chủ ngữ she trong mệnh đề that không dùng to V.',
        ),
        ask(
          'Phần nào sai trong câu: “He suggested me to buy a new phone.”',
          'me to buy',
          ['He', 'suggested', 'a new phone'],
          'Suggest không đi với tân ngữ chỉ người + to V. Phải viết “He suggested that I buy a new phone”. Lỗi này đến từ việc coi suggest giống advise: He advised me to buy.',
        ),
        ask(
          'Chọn dạng giả định: “They demanded that the money ___ back.”',
          'be paid',
          ['is paid', 'be pay', 'paid'],
          'Tiền được trả lại nên cần bị động, và bị động giả định là be + V3: be paid. Is paid là chia thường, “be pay” chưa đổi V3, còn paid một mình làm tiền thành người trả.',
        ),
        ask(
          'Câu nào cùng nghĩa với “It is necessary that she sign the form”?',
          'It is necessary for her to sign the form.',
          [
            'It is necessary for she signs the form.',
            'It is necessary her sign the form.',
            'She is necessary to sign the form.',
          ],
          'Khung thay thế là it is necessary for + tân ngữ + to V: for her to sign. Sau for không dùng she. “She is necessary” có nghĩa cô ấy là người cần thiết, sai ý.',
        ),
        ask(
          'Chọn dạng giả định: “Last week the teacher asked that Minh ___ his parents.”',
          'bring',
          ['brings', 'bringing', 'has brought'],
          'Dù asked ở quá khứ với last week, động từ sau that vẫn là động từ gốc: bring. Thể giả định không chia theo thì và không theo chủ ngữ, nên brings và has brought đều không phải.',
        ),
        ask(
          'Dịch bằng thể giả định: “Tôi khuyên anh ấy gặp luật sư.”',
          'I recommend that he see a lawyer.',
          [
            'I recommend him that see a lawyer.',
            'I recommend that he seeing a lawyer.',
            'I recommend that him see a lawyer.',
          ],
          'Khung là recommend that + chủ ngữ + động từ gốc: he see. Him là tân ngữ, không làm chủ ngữ của mệnh đề. Seeing thiếu động từ chính, còn đặt him trước that làm vỡ cấu trúc.',
        ),
        ask(
          'Vì sao trong “He insists that he locked the door”, động từ locked được chia quá khứ?',
          'Vì insist ở đây nghĩa là khẳng định một sự thật.',
          [
            'Vì sau insist luôn dùng quá khứ.',
            'Vì lock là động từ bất quy tắc.',
            'Vì đây là yêu cầu người khác khóa cửa.',
          ],
          'Anh ấy khẳng định chuyện đã làm, không yêu cầu ai làm gì, nên động từ chia thì bình thường. Khi insist là yêu cầu, ta dùng giả định: He insists that we lock the door.',
        ),
        ask(
          'Chọn dạng giả định: “It is vital that nobody ___ about this.”',
          'know',
          ['knows', 'knowing', 'to know'],
          'Vital that kéo theo thể giả định, nên động từ giữ nguyên dạng dù nobody là số ít: know. Knows là chia thường. Nobody đã mang nghĩa phủ định nên không cần thêm not.',
        ),
        ask(
          'If I ___ you, I would accept the job.',
          'were',
          ['am', 'be', 'will be'],
          'If I were you là cụm cố định để khuyên, nói điều không thể có thật nên dùng were. Am và will be không lùi thì. Be là giả định sau suggest that, không dùng trong khung này.',
        ),
        ask(
          'Câu nào chứa thể giả định?',
          'We insist that he pay now.',
          [
            'We know that he pays on time.',
            'We think that he paid yesterday.',
            'We hope that he will pay soon.',
          ],
          'He pay không có -s dù chủ ngữ số ít, vì insist that nêu yêu cầu. Know, think và hope không phải động từ yêu cầu hay đề nghị nên động từ sau chúng chia bình thường.',
        ),
        ask(
          'Câu nào đúng, theo cách hay dùng trong tiếng Anh-Anh?',
          'I suggest that she should call him.',
          [
            'I suggest that she should calls him.',
            'I suggest her should call him.',
            'I suggest that she should to call him.',
          ],
          'Should + động từ gốc có thể thay cho giả định sau suggest that. Sau should không thêm -s và không có to. Chủ ngữ của mệnh đề là she, không phải her.',
        ),
      ],
      tip: 'Suggest, demand, important + that + S + động từ gốc.',
    },
    {
      id: 'if-alternatives',
      title: 'Unless, as long as, in case',
      english: 'Alternatives to if',
      goal: 'Bạn nêu điều kiện chính xác bằng unless, provided that, as long as, in case, even if, otherwise.',
      cards: [
        {
          title: 'Unless: trừ khi',
          text: `<b>Unless</b> nghĩa là “trừ khi”, gần bằng <b>if... not</b>.
= Unless + hiện tại đơn, will + V
> Unless you hurry, you’ll miss the train. | Trừ khi bạn nhanh lên, bạn sẽ lỡ tàu.
> If you don’t hurry, you’ll miss the train. | Nếu không nhanh lên, bạn sẽ lỡ tàu.
Unless đã mang nghĩa phủ định, nên động từ theo sau ở dạng khẳng định.
! Unless you don’t hurry, you’ll miss the train. | Phủ định hai lần. Bỏ don’t.`,
          check: ask(
            'I won’t go to the party ___ you come with me. I don’t want to go alone.',
            'unless',
            ['if', 'in case', 'otherwise'],
            'Người nói chỉ đi khi có bạn đi cùng: không đi, trừ khi bạn đến. If sẽ thành “bạn đến thì tôi không đi”, trái với câu sau. In case là phòng khi, còn otherwise không nối hai vế như vậy.',
          ),
        },
        {
          title: 'As long as, provided that',
          text: `Khi nêu <b>điều kiện bắt buộc</b> để được phép hoặc để việc xảy ra:
- <b>as long as</b>: miễn là (hằng ngày)
- <b>provided that, providing</b>: với điều kiện là (trang trọng hơn)
= kết quả + as long as / provided that + hiện tại đơn
> You can borrow my bike as long as you bring it back. | Bạn mượn xe được, miễn là trả lại.
! as long as you will bring it back | Sau các từ này không dùng will để nói tương lai.`,
          check: ask(
            'You can go out tonight ___ you’re home by ten.',
            'as long as',
            ['unless', 'otherwise', 'so that'],
            'Về nhà trước mười giờ là điều kiện để được đi chơi, nên cần as long as (miễn là). Unless sẽ thành “trừ khi về trước mười giờ”, ngược lẽ. Otherwise không nối vế, còn so that chỉ mục đích.',
          ),
        },
        {
          title: 'In case: phòng khi',
          text: `<b>In case</b> nói việc làm <b>trước</b> để sẵn sàng cho điều có thể xảy ra. <b>If</b> thì đợi xảy ra rồi mới làm.
= việc chuẩn bị + in case + hiện tại đơn
> Take an umbrella in case it rains. | Mang ô phòng khi trời mưa. (mang ngay)
> Open your umbrella if it rains. | Mở ô nếu trời mưa. (mưa rồi mới mở)
! in case it will rain | Không dùng will. Sửa: in case it rains.
- In case of + danh từ: In case of fire, use the stairs.`,
          check: ask(
            'I’ll write down my number for you now, ___ you lose your phone.',
            'in case',
            ['as long as', 'unless', 'provided that'],
            'Ghi số ngay bây giờ để chuẩn bị cho khả năng mất điện thoại, đó là in case. As long as và provided that biến việc mất máy thành điều kiện bắt buộc. Unless nghĩa là trừ khi, cũng vô lý.',
          ),
        },
        {
          title: 'Even if và only if',
          text: `- <b>Even if</b>: cho dù, điều kiện <b>không</b> làm kết quả thay đổi.
- <b>Only if</b>: chỉ khi, <b>phải</b> có điều kiện đó.
> I’ll go even if it rains. | Tôi vẫn đi cho dù trời mưa.
> I’ll go only if it’s sunny. | Tôi chỉ đi khi trời nắng.
Even if khác even though:
> Even though it’s raining, I’m going. | Mặc dù trời đang mưa, tôi vẫn đi. (mưa là thật)
! Even it rains, I’ll go. | Thiếu if. Sửa: Even if it rains.`,
          check: ask(
            'Nothing can stop me. I’ll finish this race ___ I have to walk.',
            'even if',
            ['unless', 'only if', 'provided that'],
            '“Nothing can stop me” cho thấy việc phải đi bộ không làm đổi kết quả, nên dùng even if. Only if và provided that nói chỉ về đích khi phải đi bộ. Unless là “trừ khi phải đi bộ”.',
          ),
        },
        {
          title: 'Otherwise, suppose, what if',
          text: `- <b>Otherwise</b> đứng ở <b>câu sau</b>, nói hậu quả nếu không làm.
> We should leave now. Otherwise, we’ll be late. | Ta nên đi ngay. Nếu không sẽ muộn.
- <b>Suppose / supposing</b> mở một tình huống giả sử. Khó xảy ra thì lùi thì.
> Suppose you lost your passport. What would you do? | Giả sử bạn mất hộ chiếu. Bạn sẽ làm gì?
- <b>What if</b>: lỡ như... thì sao?
! Otherwise we leave now, we’ll be late. | Otherwise không thay if. Dùng unless.`,
          check: ask(
            'Keep your receipt. ___, you can’t get your money back.',
            'Otherwise',
            ['Unless', 'As long as', 'In case'],
            'Câu sau là hậu quả của việc không giữ hóa đơn, nên dùng otherwise, đứng riêng và có dấu phẩy. Unless, as long as và in case phải nối ngay với một mệnh đề, không đứng một mình trước dấu phẩy.',
          ),
        },
      ],
      story: {
        title: 'Thuê xe đạp đôi',
        lines: [
          [
            'Clerk: You can rent this bike <b>as long as</b> you wear a helmet.',
            'Nhân viên: Bạn thuê được xe này miễn là đội mũ bảo hiểm.',
          ],
          ['Tom: OK. <b>What if</b> we’re late?', 'Tom: Vâng. Lỡ bọn em về muộn thì sao?'],
          [
            'Clerk: You pay extra <b>unless</b> you call us first.',
            'Nhân viên: Bạn phải trả thêm, trừ khi gọi báo trước.',
          ],
          [
            'Tom: I’ll save your number <b>in case</b> we need it.',
            'Tom: Em sẽ lưu số của anh phòng khi cần.',
          ],
          [
            'Clerk: Good. And please come back before ten <b>even if</b> you’re having fun!',
            'Nhân viên: Tốt. Và nhớ về trước mười giờ, cho dù đang vui!',
          ],
          [
            'Tom: Sure. <b>Otherwise</b>, we’ll have to sleep in the park!',
            'Tom: Chắc chắn rồi. Không thì bọn em phải ngủ ở công viên mất!',
          ],
        ],
        checks: [
          ask(
            '“You pay extra unless you call us first.” Khi nào khách không phải trả thêm?',
            'Khi gọi báo trước',
            ['Khi không gọi báo', 'Khi đội mũ bảo hiểm', 'Trong mọi trường hợp'],
            'Unless nghĩa là trừ khi: phải trả thêm, trừ trường hợp có gọi trước. Viết bằng if là “You pay extra if you don’t call us first”. Mũ bảo hiểm là điều kiện để thuê xe, chuyện khác.',
          ),
          ask(
            'Vì sao Tom dùng “in case we need it” chứ không dùng “if we need it”?',
            'Vì Tom lưu số ngay để chuẩn bị trước.',
            [
              'Vì Tom chỉ lưu số sau khi cần đến.',
              'Vì Tom chắc chắn sẽ không cần.',
              'Vì sau if không dùng được need.',
            ],
            'In case cho biết hành động làm trước, dù chưa biết có cần không. Dùng if sẽ thành đợi đến lúc cần mới lưu số, khi đó thì đã muộn.',
          ),
        ],
      },
      practice: [
        ask(
          '___ it stops raining soon, we can’t have the picnic. We need dry weather.',
          'Unless',
          ['As long as', 'If', 'In case'],
          'Trời đang mưa, và chỉ khi mưa tạnh mới đi được, nên “không đi được, trừ khi tạnh”: unless. If và as long as sẽ thành “mưa tạnh thì không đi được”, trái lẽ thường.',
        ),
        ask(
          'Take some cash ___ the shop doesn’t accept cards.',
          'in case',
          ['as long as', 'unless', 'provided that'],
          'Mang tiền mặt là chuẩn bị trước cho khả năng cửa hàng không nhận thẻ: in case. As long as và provided that nêu điều kiện bắt buộc. Unless cộng với doesn’t thành phủ định hai lần, sai ý.',
        ),
        ask(
          'Câu nào đúng?',
          'I’ll lend you the book as long as you return it.',
          [
            'I’ll lend you the book as long as you will return it.',
            'I’ll lend you the book as long you return it.',
            'I’ll lend you the book as long as you returning it.',
          ],
          'Sau as long as nói về tương lai, động từ ở hiện tại đơn: you return it. Thêm will là lỗi hay gặp. Cụm này cũng cần đủ hai chữ as.',
        ),
        ask(
          'Viết lại bằng unless: “If you don’t water the plants, they will die.”',
          'Unless you water the plants, they will die.',
          [
            'Unless you don’t water the plants, they will die.',
            'Unless you water the plants, they won’t die.',
            'Unless you will water the plants, they will die.',
          ],
          'Unless đã bao gồm not của if... not, nên bỏ don’t và giữ nguyên vế chính. Đổi thành won’t die là lật ngược nghĩa. Sau unless dùng hiện tại đơn, không dùng will.',
        ),
        ask(
          'Put on sunscreen. ___, you’ll get burned.',
          'Otherwise',
          ['In case', 'Even if', 'Unless'],
          'Bị cháy nắng là hậu quả nếu không bôi kem, nên câu sau bắt đầu bằng otherwise và dấu phẩy. In case, even if và unless đều phải có mệnh đề theo ngay sau.',
        ),
        ask(
          'Phần nào sai trong câu: “Bring a jacket in case it will be cold tonight.”',
          'will be',
          ['Bring', 'in case', 'tonight'],
          'Sau in case nói về tương lai ta dùng hiện tại đơn: in case it is cold tonight. Will be là lỗi dịch chữ “sẽ”. Tonight vẫn đúng vì hiện tại đơn ở đây chỉ tương lai.',
        ),
        ask(
          'Lan loves Tom and nothing can change her mind. “I’ll marry him ___ my parents say no.”',
          'even if',
          ['only if', 'as long as', 'unless'],
          'Ý kiến bố mẹ không làm quyết định thay đổi, nên dùng even if (cho dù). Only if và as long as thành “chỉ cưới khi bố mẹ phản đối”. Unless lại nói bố mẹ phản đối thì không cưới.',
        ),
        ask(
          '“You can come provided that you buy a ticket.” Câu nào cùng nghĩa?',
          'You can come, but only if you buy a ticket.',
          [
            'You can come even if you don’t buy a ticket.',
            'You can come unless you buy a ticket.',
            'You can come because you bought a ticket.',
          ],
          'Provided that nghĩa là “với điều kiện là”, giống only if. Câu có even if nói không mua vé vẫn vào được. Unless nói mua vé thì lại không được vào. Because kể việc đã mua rồi.',
        ),
        ask(
          'Dịch: “Tôi sẽ gọi cho bạn phòng khi bạn quên.”',
          'I’ll call you in case you forget.',
          [
            'I’ll call you even if you forget.',
            'I’ll call you in case you will forget.',
            'I’ll call you unless you forget.',
          ],
          '“Phòng khi” là in case, theo sau là hiện tại đơn: you forget. “You will forget” thừa will. Even if là “cho dù”, unless là “trừ khi”, nên hai câu đó đổi hẳn nghĩa.',
        ),
        ask(
          '___ you found a bag full of money. What would you do?',
          'Suppose',
          ['Even if', 'Otherwise', 'Unless'],
          'Câu đầu mở một tình huống tưởng tượng, kết thúc bằng dấu chấm rồi mới hỏi. Chỉ suppose (giả sử) đứng được như vậy. Even if và unless phải nối với một vế chính trong cùng câu.',
        ),
        ask(
          '___ fire, leave the building at once.',
          'In case of',
          ['In case', 'Unless', 'As long as'],
          'Fire là danh từ, không phải mệnh đề, nên cần in case of + danh từ: khi có hỏa hoạn. In case, unless và as long as phải đi với chủ ngữ và động từ.',
        ),
        ask(
          'Hai câu “Take an umbrella in case it rains” và “Take an umbrella if it rains” khác nhau thế nào?',
          'In case: mang sẵn. If: mưa thì mới mang.',
          [
            'In case: mưa thì mới mang. If: mang sẵn.',
            'In case: trời đang mưa. If: trời đã tạnh.',
            'Hai câu cùng nghĩa hoàn toàn.',
          ],
          'In case nói việc chuẩn bị trước khi biết có mưa hay không. If đặt điều kiện: có mưa thì mới mang theo. Cả hai đều chưa khẳng định trời đang mưa.',
        ),
        ask(
          'Câu nào đúng?',
          'He won’t pass unless he studies.',
          [
            'He won’t pass unless he doesn’t study.',
            'He won’t pass unless he will study.',
            'He won’t pass unless he study.',
          ],
          'Unless đi với hiện tại đơn dạng khẳng định: he studies, có -s vì chủ ngữ he. Thêm doesn’t thành “trừ khi không học”, ngược lẽ. Will không dùng ngay sau unless để nói tương lai.',
        ),
        ask(
          'Dad is strict. I can use his car ___ I pay for the petrol and drive slowly.',
          'provided that',
          ['even if', 'unless', 'in case'],
          'Dad is strict cho thấy phải có điều kiện mới được dùng xe: trả tiền xăng và lái chậm, nên dùng provided that. Unless nghĩa là làm vậy thì không được dùng. In case là phòng khi, không nêu điều kiện.',
        ),
      ],
      tip: 'Unless = if not. In case = phòng khi, làm trước.',
    },
  ],
});
