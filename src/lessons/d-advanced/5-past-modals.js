/* D.V: Suy đoán, tiếc nuối */
defineChapter('advanced', {
  id: 'past-modals',
  title: 'Suy đoán, tiếc nuối',
  blurb: 'Đoán chuyện đang và đã xảy ra, nói điều đáng lẽ nên làm.',
  lessons: [
    {
      id: 'deduction-present',
      title: 'Must be, can’t be, might be',
      english: 'Deduction: present',
      goal: 'Bạn suy đoán về hiện tại với đúng mức chắc chắn.',
      cards: [
        {
          title: 'Đoán với mấy phần chắc chắn?',
          text: `Khi không biết chắc nhưng có <b>dấu hiệu</b> để đoán, tiếng Anh dùng động từ khuyết thiếu.
# Từ | Nghĩa | Mức chắc
# must | chắc hẳn là | gần như chắc chắn
# may, might, could | có lẽ, có thể | không chắc
# can’t | không thể nào là | gần như chắc là không
> She’s yawning. She must be tired. | Cô ấy đang ngáp. Chắc hẳn cô ấy mệt.
> He isn’t here. He might be at work. | Anh ấy không ở đây. Có lẽ anh ấy ở chỗ làm.`,
          check: ask(
            'Anna has five cats and a cat on every T-shirt. She ___ cats!',
            'must love',
            ['can’t love', 'must loves', 'might not love'],
            'Năm con mèo và áo nào cũng có hình mèo là dấu hiệu rất rõ, nên đoán gần như chắc chắn: must love. Can’t và might not đi ngược bằng chứng. Sau must là động từ gốc, không thêm -s.',
          ),
        },
        {
          title: 'Công thức cho hiện tại',
          text: `Với trạng thái, dùng động từ gốc. Với việc đang diễn ra, dùng be + V-ing.
= must / might / can’t + V (thường là be, have, know)
= must / might / can’t + be + V-ing
> They must know each other. | Chắc hẳn họ quen nhau.
> Listen! He must be singing in the shower. | Nghe kìa! Chắc anh ấy đang hát trong phòng tắm.
! She must tired. | Thiếu be. Sửa: She must be tired.
! He must to be at home. | Sau must không có to.`,
          check: ask(
            'The lights are on and I can hear music. They ___ a party right now.',
            'must be having',
            ['must having', 'must to have', 'must be have'],
            'Right now cho biết việc đang diễn ra, nên cần must + be + V-ing: must be having. “Must having” thiếu be, “must to have” thừa to, còn sau be ở đây phải là V-ing chứ không phải have.',
          ),
        },
        {
          title: 'Can’t be: không thể nào',
          text: `Trái nghĩa với must (chắc là có) khi suy đoán là <b>can’t</b> (chắc là không).
> He can’t be hungry. He has just had lunch. | Anh ấy không thể nào đói. Anh ấy vừa ăn trưa.
> That can’t be Lan. She is in Hue. | Đó không thể là Lan được. Cô ấy đang ở Huế.
- Couldn’t be cũng có nghĩa này.
- <b>Mustn’t</b> thường nghĩa là “cấm”: You mustn’t park here.
! He doesn’t must be hungry. | Must không mượn do. Sửa: He can’t be hungry.`,
          check: ask(
            'This bag weighs nothing. It ___ full of books.',
            'can’t be',
            ['must be', 'doesn’t must be', 'can’t being'],
            'Túi nhẹ tênh thì không thể đầy sách, nên suy đoán phủ định chắc chắn: can’t be. Must be ngược với bằng chứng. Must là động từ khuyết thiếu nên không mượn doesn’t, và sau can’t là động từ gốc be.',
          ),
        },
        {
          title: 'May, might, could và might not',
          text: `Khi chỉ là một khả năng, dùng <b>may, might, could</b>. Ba từ này gần như thay được cho nhau.
> The key could be in your coat. | Chìa khóa có thể ở trong áo khoác của bạn.
“Có lẽ không” là <b>may not</b> hoặc <b>might not</b>, khác với can’t.
> He might not be at home. | Có lẽ anh ấy không ở nhà. (chưa rõ)
> He can’t be at home. | Anh ấy không thể ở nhà. (chắc chắn)
! He maybe is ill. / He maybe ill. | Viết He may be ill, hoặc Maybe he is ill.`,
          check: ask(
            'I’m not sure, but Nam ___ the answer. Let’s ask him.',
            'might know',
            ['must know', 'can’t know', 'maybe know'],
            '“I’m not sure” cho thấy đây chỉ là khả năng, nên dùng might know. Must và can’t đều đoán gần như chắc chắn, trái với lời mở đầu. Maybe là trạng từ, không đứng thay động từ khuyết thiếu ở vị trí này.',
          ),
        },
        {
          title: 'Must: bắt buộc hay suy đoán?',
          text: `Cùng một từ must có hai nghĩa, nhìn ngữ cảnh để phân biệt.
> You must be home by ten. | Bạn phải về nhà trước mười giờ. (bắt buộc)
> You must be Lan’s brother. | Chắc bạn là anh của Lan. (suy đoán)
- Suy đoán thường đi với be, have, know và có dấu hiệu kèm theo.
- Biết chắc rồi thì <b>không</b> đoán nữa: dùng câu thường.
> I can see her. She is at the door. | Tôi thấy cô ấy. Cô ấy ở ngoài cửa.`,
          check: ask(
            'Câu nào dùng must để suy đoán?',
            'You have been up since 4 a.m. You must be sleepy.',
            [
              'You must be quiet in the library.',
              'You must finish this by Friday.',
              'You must wear a helmet here.',
            ],
            'Dậy từ bốn giờ sáng là dấu hiệu, từ đó người nói đoán bạn buồn ngủ. Ba câu còn lại nêu quy định hoặc yêu cầu: giữ yên lặng, làm xong trước thứ Sáu, đội mũ bảo hiểm.',
          ),
        },
      ],
      story: {
        title: 'Chiếc túi bị bỏ quên',
        lines: [
          [
            'Tom: There’s a bag under the bench. It <b>must be</b> somebody’s.',
            'Tom: Có cái túi dưới ghế. Chắc hẳn là của ai đó.',
          ],
          [
            'Mai: It <b>can’t be</b> Lan’s. Hers is blue.',
            'Mai: Không thể là của Lan. Túi của Lan màu xanh.',
          ],
          [
            'Tom: It <b>might belong</b> to that man over there.',
            'Tom: Có lẽ nó là của người đàn ông đằng kia.',
          ],
          [
            'Mai: He’s looking under all the tables. He <b>must be looking</b> for something.',
            'Mai: Chú ấy đang nhìn xuống gầm từng cái bàn. Chắc hẳn đang tìm gì đó.',
          ],
          ['Tom: Let’s ask him. He <b>may be</b> worried.', 'Tom: Ra hỏi đi. Có lẽ chú ấy đang lo.'],
        ],
        checks: [
          ask(
            'Vì sao Mai nói “can’t be Lan’s” chứ không nói “might not be Lan’s”?',
            'Vì Mai có bằng chứng rõ: túi của Lan màu khác.',
            [
              'Vì Mai không biết túi của Lan thế nào.',
              'Vì Mai cấm Lan lấy chiếc túi.',
              'Vì Lan không có khả năng mua túi.',
            ],
            'Câu sau “Hers is blue” là bằng chứng, nên Mai gần như chắc chắn và dùng can’t be. Might not be chỉ nói “có lẽ không phải”. Can’t ở đây là suy đoán, không phải thiếu khả năng.',
          ),
          ask(
            'Vì sao câu thứ tư dùng “must be looking” mà không dùng “must look”?',
            'Vì đoán về một việc đang diễn ra.',
            [
              'Vì đoán về một việc đã xong.',
              'Vì sau must luôn là V-ing.',
              'Vì người đàn ông bị bắt phải tìm.',
            ],
            'Người đàn ông đang nhìn khắp nơi ngay lúc đó, nên đoán việc đang diễn ra bằng must + be + V-ing. Sau must là động từ gốc be, chứ không phải V-ing đứng ngay.',
          ),
        ],
      },
      practice: [
        ask(
          'You worked twelve hours today. You ___ tired.',
          'must be',
          ['must', 'must are', 'can’t be'],
          'Làm mười hai tiếng là dấu hiệu rõ nên đoán must be tired. Tired là tính từ, vì vậy phải có be. Must are sai vì sau must là động từ gốc, còn can’t be trái với bằng chứng.',
        ),
        ask(
          'He lives in a tiny room and never has money. He ___ rich.',
          'can’t be',
          ['must be', 'can’t is', 'doesn’t must be'],
          'Phòng bé tí và luôn hết tiền cho thấy chắc chắn anh ấy không giàu: can’t be. Must be đoán ngược lại. Sau can’t là be nguyên dạng, và must không đi với doesn’t.',
        ),
        ask(
          'Lan isn’t answering. I don’t know why. She ___ in a meeting, or maybe her phone is off.',
          'might be',
          ['must be', 'can’t be', 'might is'],
          '“I don’t know why” và “or maybe” cho thấy người nói đang nêu vài khả năng, nên dùng might be. Must be và can’t be quá chắc chắn. Sau might là động từ gốc be, không phải is.',
        ),
        ask(
          'Câu nào đúng ngữ pháp?',
          'He may be at the gym.',
          ['He maybe at the gym.', 'He may at the gym.', 'He may is at the gym.'],
          'May là động từ khuyết thiếu, viết tách khỏi be: may be. Maybe viết liền là trạng từ, thường đứng đầu câu và câu vẫn cần động từ. “May at” thiếu be, “may is” sai dạng.',
        ),
        ask(
          'Phần nào sai trong câu: “She must to be very happy with her new job.”',
          'to',
          ['must', 'very happy', 'with'],
          'Sau động từ khuyết thiếu must là động từ gốc, không có to: She must be very happy. Người học hay thêm to vì nhầm với have to. Happy with something là cách nói đúng.',
        ),
        ask(
          'Listen! The baby ___. I can hear a noise from her room.',
          'must be crying',
          ['must crying', 'must be cry', 'must to cry'],
          'Listen và tiếng động lúc này cho thấy việc đang diễn ra, nên dùng must + be + V-ing. “Must crying” thiếu be, “must be cry” thiếu -ing, còn sau must không có to.',
        ),
        ask(
          '“Tom can’t be at school. It’s Sunday.” Người nói có ý gì?',
          'Chắc chắn Tom không ở trường.',
          ['Tom bị cấm đến trường.', 'Có lẽ Tom đang ở trường.', 'Tom không có khả năng học.'],
          'Hôm nay Chủ nhật là bằng chứng, nên can’t be nghĩa là “không thể nào đang ở”. Đây là suy đoán chắc chắn, không phải lời cấm và cũng không nói về năng lực của Tom.',
        ),
        ask(
          'Dịch: “Đây không thể là nhà của Minh. Nhà cậu ấy có vườn.”',
          'This can’t be Minh’s house. His has a garden.',
          [
            'This must be Minh’s house. His has a garden.',
            'This doesn’t can be Minh’s house. His has a garden.',
            'This can’t Minh’s house. His has a garden.',
          ],
          '“Không thể là” khi có bằng chứng tương ứng với can’t be. Must be là “chắc hẳn là”, trái nghĩa. Can không mượn doesn’t, và trước cụm danh từ Minh’s house phải có be.',
        ),
        ask(
          'Câu nào thể hiện người nói ít chắc chắn nhất?',
          'She might be a teacher.',
          ['She must be a teacher.', 'She is a teacher.', 'She can’t be a teacher.'],
          'Might chỉ nêu một khả năng. Is là biết chắc, must be là gần như chắc chắn có, can’t be là gần như chắc chắn không, nên cả ba đều mạnh hơn might be.',
        ),
        ask(
          'There is only one coat left, and Nam is the only person still here. It ___ his.',
          'must be',
          ['can’t be', 'might not be', 'must have'],
          'Chỉ còn một áo và một người, nên kết luận gần như chắc chắn: must be his. Can’t be và might not be ngược với dấu hiệu. His ở đây là đại từ “của anh ấy”, cần be đứng trước.',
        ),
        ask(
          'Trong câu nào must có nghĩa bắt buộc?',
          'Visitors must buy a ticket at the gate.',
          [
            'You must be thirsty after that run.',
            'That girl must be Anna’s sister. They look the same.',
            'He must know the city well. He was born here.',
          ],
          'Mua vé ở cổng là quy định cho khách, đó là nghĩa bắt buộc. Các câu còn lại đều có dấu hiệu kèm theo như vừa chạy xong, trông giống nhau, sinh ra ở đây, nên must là suy đoán.',
        ),
        ask(
          'Viết lại: “I’m sure they aren’t brothers.”',
          'They can’t be brothers.',
          ['They might not be brothers.', 'They must be brothers.', 'They don’t must be brothers.'],
          '“I’m sure” đi với phủ định nghĩa là chắc chắn không, tương ứng can’t be. Might not be chỉ là có lẽ không. Must be đổi thành chắc chắn có, còn must không dùng với don’t.',
        ),
        ask(
          'I’m not certain, but it ___ tonight. Take an umbrella.',
          'may rain',
          ['must rain', 'may rains', 'maybe rain'],
          '“I’m not certain” báo khả năng, nên dùng may + động từ gốc: may rain. Must quá chắc và nghe như bắt buộc. Rains thừa -s, còn maybe là trạng từ nên không thay được may.',
        ),
        ask(
          'Bạn nhìn thấy Lan đứng ngay trước mặt. Câu nào hợp nhất để báo cho người khác?',
          'Lan is here.',
          ['Lan must be here.', 'Lan might be here.', 'Lan can’t be here.'],
          'Bạn thấy tận mắt nên đây là sự thật, dùng câu thường với is. Must be và might be chỉ dành cho lúc đoán qua dấu hiệu. Can’t be nói Lan chắc chắn không ở đây.',
        ),
      ],
      tip: 'Must be: chắc là có. Can’t be: chắc là không. Might be: có lẽ.',
    },
    {
      id: 'deduction-past',
      title: 'Must have, can’t have',
      english: 'Deduction: past',
      goal: 'Bạn suy đoán được chuyện đã xảy ra bằng modal + have + V3.',
      cards: [
        {
          title: 'Nhìn dấu vết, đoán chuyện cũ',
          text: `Bây giờ có dấu vết, bạn đoán <b>điều đã xảy ra</b>. Thêm have + V3 (phân từ hai) sau động từ khuyết thiếu.
= must / might / can’t + have + V3
> The ground is wet. It must have rained. | Đất ướt. Chắc hẳn trời đã mưa.
# Về hiện tại | Về quá khứ
# must be tired | must have been tired
# might know | might have known
# can’t be true | can’t have been true`,
          check: ask(
            'The window is broken and there’s a ball on the floor. Someone ___ the ball through it.',
            'must have kicked',
            ['must kick', 'must had kicked', 'must have kick'],
            'Cửa kính đã vỡ, nên ta đoán việc đã xảy ra: must + have + V3, tức là must have kicked. “Must kick” nói về hiện tại. Sau must luôn là have, không đổi thành had, và kick phải ở dạng V3.',
          ),
        },
        {
          title: 'Must have và can’t have',
          text: `- <b>must have V3</b>: chắc hẳn đã
- <b>can’t have V3</b> (hoặc couldn’t have V3): không thể nào đã
> She got 100%. She must have studied hard. | Cô ấy được 100%. Chắc hẳn đã học chăm.
> He can’t have finished. He started a minute ago. | Anh ấy không thể đã xong. Anh ấy mới bắt đầu một phút trước.
! She must studied hard. | Thiếu have. Sửa: must have studied.
! She must had studied. | Sau must là have với mọi chủ ngữ.`,
          check: ask(
            'Tom ___ my message. His phone was off all day.',
            'can’t have read',
            ['must have read', 'can’t has read', 'can’t have reading'],
            'Điện thoại tắt cả ngày thì Tom không thể đã đọc tin nhắn: can’t have read. Must have read ngược với bằng chứng. Sau can’t là have nguyên dạng dù chủ ngữ là Tom, rồi đến V3.',
          ),
        },
        {
          title: 'Might have: có lẽ đã',
          text: `Khi chỉ là một khả năng, dùng <b>may / might / could have + V3</b>.
> She’s late. She might have missed the bus. | Cô ấy muộn. Có lẽ đã lỡ xe buýt.
“Có lẽ đã không” là <b>might not have</b>, khác với can’t have.
> He might not have seen you. | Có lẽ anh ấy đã không thấy bạn. (chưa chắc)
> He can’t have seen you. | Anh ấy không thể đã thấy bạn. (chắc chắn)
! She might missed the bus. | Thiếu have.`,
          check: ask(
            'I’m not sure where my keys are. I ___ them at the café.',
            'might have left',
            ['might had left', 'might left', 'might have leave'],
            '“I’m not sure” cho biết đây chỉ là khả năng, nên dùng might have + V3. “Might left” thiếu have, “might had left” đổi sai have thành had. V3 của leave là left, không để ở dạng gốc.',
          ),
        },
        {
          title: 'Việc đang diễn ra lúc đó',
          text: `Đoán một việc <b>đang diễn ra</b> hoặc kéo dài trong quá khứ:
= must / might / can’t + have been + V-ing
> His eyes were red. He must have been crying. | Mắt cậu ấy đỏ. Chắc cậu ấy đã khóc.
> You didn’t hear me. You might have been sleeping. | Bạn không nghe thấy tôi. Có lẽ lúc đó bạn đang ngủ.
! He must have crying. | Thiếu been. Sửa: must have been crying.
- Câu bị động: The bag must have <b>been stolen</b>.`,
          check: ask(
            'Your hands are covered in paint. You ___ all morning.',
            'must have been painting',
            ['must have painting', 'must been painting', 'must have be painting'],
            'All morning cho thấy việc kéo dài, dấu sơn là bằng chứng, nên dùng must have been + V-ing. “Must have painting” thiếu been, “must been” thiếu have, và sau have là been chứ không phải be.',
          ),
        },
        {
          title: 'Must have khác had to',
          text: `Must có hai nghĩa, nên sang quá khứ có hai dạng khác nhau.
# Nghĩa | Hiện tại | Quá khứ
# bắt buộc | must go | had to go
# suy đoán | must be | must have been
> I had to work last night. | Tối qua tôi phải làm việc.
> She must have worked late. | Chắc hẳn cô ấy đã làm việc muộn.
! I must have go home early yesterday. | Muốn nói bắt buộc: I had to go home early.`,
          check: ask(
            'Dịch: “Hôm qua tôi phải đi khám bác sĩ.”',
            'I had to see a doctor yesterday.',
            [
              'I must have seen a doctor yesterday.',
              'I must saw a doctor yesterday.',
              'I must had to see a doctor yesterday.',
            ],
            '“Phải” ở đây là bắt buộc trong quá khứ, nên dùng had to. “Must have seen” nghĩa là “chắc hẳn tôi đã gặp”, là suy đoán. Must không có dạng quá khứ kiểu must saw hay must had to.',
          ),
        },
      ],
      story: {
        title: 'Gian hàng kẹo trống không',
        lines: [
          [
            'Lan: All the candy is gone! Somebody <b>must have taken</b> it.',
            'Lan: Kẹo hết sạch rồi! Chắc hẳn ai đó đã lấy.',
          ],
          [
            'Minh: It <b>can’t have been</b> Nam. He was with me all evening.',
            'Minh: Không thể là Nam. Cả tối cậu ấy ở với mình.',
          ],
          [
            'Lan: Look at these small footprints. A child <b>might have come</b> in.',
            'Lan: Nhìn dấu chân nhỏ này. Có lẽ một đứa trẻ đã vào.',
          ],
          [
            'Minh: Or a monkey! It <b>could have climbed</b> through the window.',
            'Minh: Hoặc một con khỉ! Có thể nó đã trèo qua cửa sổ.',
          ],
          [
            'Lan: There is candy paper on the roof. It <b>must have been eating</b> up there!',
            'Lan: Có giấy kẹo trên mái. Chắc nó đã ngồi ăn trên đó!',
          ],
        ],
        checks: [
          ask(
            'Vì sao Minh dùng “can’t have been Nam”?',
            'Vì Nam ở cùng Minh cả tối nên không thể là Nam.',
            [
              'Vì Nam không được phép vào gian hàng.',
              'Vì Minh không chắc Nam ở đâu.',
              'Vì Nam không biết ăn kẹo.',
            ],
            'Câu “He was with me all evening” là bằng chứng về quá khứ, nên Minh loại Nam bằng can’t have been. Nếu Minh không chắc, câu sẽ dùng might not have been.',
          ),
          ask(
            'Vì sao Lan nói “might have come” chứ không nói “must have come”?',
            'Vì Lan chỉ nêu một khả năng, chưa chắc chắn.',
            [
              'Vì việc đó đang diễn ra trước mắt Lan.',
              'Vì Lan biết rõ đứa trẻ là ai.',
              'Vì must không dùng được với quá khứ.',
            ],
            'Dấu chân nhỏ mới gợi ý, và Minh còn nêu khả năng khác là con khỉ, nên might have là “có lẽ đã”. Must vẫn nói được về quá khứ dưới dạng must have + V3.',
          ),
        ],
      },
      practice: [
        ask(
          'The grass is wet this morning. It ___ last night.',
          'must have rained',
          ['must rain', 'must rained', 'must had rained'],
          'Last night là quá khứ và cỏ ướt là bằng chứng, nên dùng must have + V3. “Must rain” không nói về quá khứ, “must rained” thiếu have, và sau must không dùng had.',
        ),
        ask(
          'Câu nào đúng?',
          'She must have forgotten our meeting.',
          [
            'She must has forgotten our meeting.',
            'She must have forgot to our meeting.',
            'She must forgotten our meeting.',
          ],
          'Công thức là must + have + V3, have giữ nguyên với mọi chủ ngữ nên “must has” sai. “Must forgotten” thiếu have. Forget đi thẳng với tân ngữ our meeting, không có to.',
        ),
        ask(
          'He ___ the cake. Look, it’s still on the table!',
          'can’t have eaten',
          ['must have eaten', 'can’t have ate', 'can’t has eaten'],
          'Cái bánh vẫn còn trên bàn nên anh ấy không thể đã ăn nó: can’t have eaten. Must have eaten đoán ngược với dấu hiệu. V3 của eat là eaten, không phải ate, và have không đổi theo he.',
        ),
        ask(
          'Mai didn’t come. I don’t know the reason. She ___ ill, or she might have had to work.',
          'might have been',
          ['must have been', 'might been', 'can’t have been'],
          'Người nói không biết lý do và đưa hai khả năng nối bằng or, nên dùng might have been. Must have và can’t have đều quá chắc chắn. “Might been” thiếu have.',
        ),
        ask(
          'Phần nào sai trong câu: “They must had left before we arrived.”',
          'had',
          ['must', 'left', 'arrived'],
          'Sau must là động từ gốc have, dù đang nói về quá khứ: They must have left. Dễ nhầm với past perfect “had left”, nhưng khi có must phía trước thì had không dùng được.',
        ),
        ask(
          'Nam’s clothes were dirty and he had a football. He ___ football.',
          'must have been playing',
          ['must have playing', 'must been playing', 'must had been playing'],
          'Quần áo bẩn và quả bóng là dấu vết của việc vừa diễn ra: must have been + V-ing. Thiếu been hoặc thiếu have đều sai khung, còn sau must không dùng had.',
        ),
        ask(
          'Viết lại: “I’m sure she didn’t hear the bell.”',
          'She can’t have heard the bell.',
          [
            'She might not have heard the bell.',
            'She must have heard the bell.',
            'She can’t heard the bell.',
          ],
          '“I’m sure... didn’t” là chắc chắn đã không, tương ứng can’t have + V3. Might not have chỉ là có lẽ không. Must have đổi thành có nghe, còn “can’t heard” thiếu have.',
        ),
        ask(
          'Dịch: “Có lẽ tôi đã để quên ví trên xe buýt.”',
          'I might have left my wallet on the bus.',
          [
            'I must have left my wallet on the bus.',
            'I might left my wallet on the bus.',
            'I had to leave my wallet on the bus.',
          ],
          '“Có lẽ đã” là might have + V3. Must have mạnh hơn: “chắc hẳn đã”. “Might left” thiếu have. Had to leave nghĩa là bị buộc phải để ví lại, khác hẳn ý.',
        ),
        ask(
          'I missed the last bus, so I ___ home. It took an hour.',
          'had to walk',
          ['must have walked', 'must walk', 'must had walked'],
          'Người nói kể việc mình buộc phải làm trong quá khứ, nên dùng had to. Must have walked là suy đoán, mà không ai đoán về việc chính mình vừa kể rõ. Must walk không chỉ quá khứ.',
        ),
        ask(
          '“He might not have got the email.” Người nói có ý gì?',
          'Có lẽ anh ấy đã không nhận được email.',
          [
            'Chắc chắn anh ấy đã không nhận được email.',
            'Anh ấy không được phép nhận email.',
            'Có lẽ anh ấy sẽ không nhận được email.',
          ],
          'Might not have + V3 là đoán về quá khứ với mức “có lẽ đã không”. Muốn nói chắc chắn không thì dùng can’t have got. Câu cũng không nói về tương lai hay sự cho phép.',
        ),
        ask(
          'The door was locked and nothing was broken. The thief ___ a key.',
          'must have had',
          ['must had', 'must have have', 'must has had'],
          'Cửa khóa, không gì bị phá, nên kẻ trộm chắc hẳn đã có chìa. Động từ chính là have, V3 là had, ghép thành must have had. “Must had” thiếu have, và must không đi với has.',
        ),
        ask(
          'My bike isn’t here! It ___.',
          'must have been stolen',
          ['must have stolen', 'must been stolen', 'must have been stealing'],
          'Xe đạp bị lấy trộm chứ không tự đi trộm, nên cần bị động: must have been + V3. “Must have stolen” và “must have been stealing” làm chiếc xe thành kẻ trộm. “Must been” thiếu have.',
        ),
        ask(
          'Câu nào nói về quá khứ?',
          'She must have been a good student.',
          ['She must be a good student.', 'She might be studying.', 'She can’t be a student.'],
          'Have + V3 (have been) sau must cho biết đang đoán về quá khứ. Be và be studying ngay sau động từ khuyết thiếu đều nói về hiện tại, dù là must, might hay can’t.',
        ),
        ask(
          'Anna speaks perfect Vietnamese. She ___ here for a long time when she was young.',
          'must have lived',
          ['can’t have lived', 'must live', 'must have live'],
          'Nói tiếng Việt rất giỏi là dấu hiệu, còn “when she was young” đặt việc sống ở đây vào quá khứ: must have lived. Can’t have trái bằng chứng, must live không chỉ quá khứ, have live thiếu -d.',
        ),
      ],
      tip: 'Đoán chuyện đã qua: modal + have + V3.',
    },
    {
      id: 'should-have',
      title: 'Should have: đáng lẽ nên',
      english: 'Should have, ought to have',
      goal: 'Bạn nói được điều đáng lẽ nên hoặc không nên làm trong quá khứ.',
      cards: [
        {
          title: 'Đáng lẽ nên mà đã không',
          text: `<b>Should have + V3</b> nói điều đúng ra nên làm trong quá khứ, nhưng thực tế <b>đã không</b> làm.
= should have + V3
> I should have listened to you. | Đáng lẽ tôi nên nghe bạn.
- Sự thật: tôi đã không nghe, và giờ tôi tiếc.
# Câu | Lúc nào
# You should rest. | bây giờ, lời khuyên
# You should have rested. | đã qua, tiếc hoặc trách
! I should listened to you. | Thiếu have.`,
          check: ask(
            'I failed the test yesterday. I ___ harder last week.',
            'should have studied',
            ['should study', 'should studied', 'should had studied'],
            'Last week đã qua và kết quả là trượt, nên đây là lời tiếc: should have + V3. Should study là lời khuyên cho hiện tại hoặc tương lai. Sau should luôn là have, không bỏ và không đổi thành had.',
          ),
        },
        {
          title: 'Shouldn’t have: đáng lẽ đừng',
          text: `Dạng phủ định nói điều <b>đã làm</b> mà đáng lẽ không nên.
= shouldn’t have + V3
> I shouldn’t have eaten so much. | Đáng lẽ tôi không nên ăn nhiều thế.
- Sự thật: tôi đã ăn rất nhiều.
> You shouldn’t have told her. | Đáng lẽ bạn không nên kể với cô ấy.
! I shouldn’t have ate so much. | V3 của eat là eaten.
- Khi nhận quà, “You shouldn’t have!” là lời cảm ơn thân mật: bạn chu đáo quá.`,
          check: ask(
            '“You shouldn’t have bought that phone.” Sự thật là gì?',
            'Bạn đã mua chiếc điện thoại đó.',
            [
              'Bạn chưa mua chiếc điện thoại đó.',
              'Bạn sắp mua chiếc điện thoại đó.',
              'Bạn không đủ tiền nên không mua.',
            ],
            'Shouldn’t have + V3 luôn nói về việc đã xảy ra mà đáng lẽ không nên. Vậy chiếc điện thoại đã được mua. Nếu chưa mua, người nói sẽ khuyên “You shouldn’t buy that phone”.',
          ),
        },
        {
          title: 'Câu hỏi và ought to have',
          text: `Câu hỏi đưa should lên trước chủ ngữ, have giữ sau chủ ngữ.
= Should + S + have + V3?
> What should I have said? | Đáng lẽ tôi nên nói gì?
<b>Ought to have + V3</b> cùng nghĩa với should have nhưng ít gặp hơn.
> You ought to have called me. | Đáng lẽ bạn nên gọi cho tôi.
! What should have I said? | Chỉ should đứng trước chủ ngữ.
! You ought have called me. | Ought cần to.`,
          check: ask(
            'Chọn câu hỏi đúng.',
            'What should we have done?',
            ['What should have we done?', 'What we should have done?', 'What should we had done?'],
            'Trong câu hỏi, chỉ should đứng trước chủ ngữ we, còn have done ở phía sau. “Should have we” đưa cả have lên. “What we should” giữ trật tự câu kể, và sau should không dùng had.',
          ),
        },
        {
          title: 'Đáng lẽ phải xảy ra rồi',
          text: `Should have còn nói điều ta <b>chờ đợi là đã xảy ra</b> theo lịch hoặc theo lẽ thường.
> It’s nine. The train should have arrived by now. | Chín giờ rồi. Đáng lẽ tàu đã đến rồi.
> They left at six, so they should have got home. | Họ đi lúc sáu giờ, nên chắc giờ đã về đến nhà.
- Nghĩa này không có ý trách ai.
- Dấu hiệu: by now, already, một mốc giờ.`,
          check: ask(
            '“My order should have arrived by now.” Người nói muốn nói gì?',
            'Theo dự kiến thì giờ này hàng phải đến rồi.',
            [
              'Lời khuyên là nên đặt hàng ngay.',
              'Hàng bị cấm giao vào giờ này.',
              'Hàng chắc chắn không bao giờ đến.',
            ],
            'By now cho thấy người nói so với lịch dự kiến: đáng lẽ hàng đã đến. Should have + V3 ở đây không phải lời khuyên. Câu cũng không khẳng định hàng sẽ không bao giờ tới.',
          ),
        },
        {
          title: 'Should have, must have, had to',
          text: `Ba cấu trúc rất dễ lẫn:
# Cấu trúc | Nghĩa | Sự thật
# should have gone | đáng lẽ nên đi | đã không đi
# must have gone | chắc hẳn đã đi | đoán là đã đi
# had to go | đã phải đi | đã đi
> He should have apologized. | Đáng lẽ anh ấy nên xin lỗi. (đã không xin lỗi)
> He had to apologize. | Anh ấy đã phải xin lỗi. (đã xin lỗi)
- Khi nói nhanh, should have nghe như “should’ve”. Đừng viết “should of”.`,
          check: ask(
            'Nam didn’t call his mother on her birthday. He ___ her.',
            'should have called',
            ['must have called', 'had to call', 'should of called'],
            'Câu trước nói rõ Nam đã không gọi, nên đây là việc đáng lẽ nên làm: should have called. Must have called và had to call đều cho biết đã gọi. “Should of” là lỗi viết theo âm của should’ve.',
          ),
        },
      ],
      story: {
        title: 'Hàng dài trước cổng',
        lines: [
          [
            'Tom: Look at this line! We <b>should have come</b> earlier.',
            'Tom: Nhìn hàng người kìa! Đáng lẽ mình nên đến sớm hơn.',
          ],
          [
            'Anna: And we <b>should have bought</b> the tickets online.',
            'Anna: Và đáng lẽ nên mua vé trên mạng.',
          ],
          [
            'Tom: I <b>shouldn’t have stopped</b> for coffee. I’m sorry.',
            'Tom: Đáng lẽ mình không nên ghé mua cà phê. Mình xin lỗi.',
          ],
          ['Anna: It’s OK. What time does Mai arrive?', 'Anna: Không sao. Mấy giờ Mai đến?'],
          [
            'Tom: She <b>should have been</b> here at seven. It’s seven thirty now.',
            'Tom: Đáng lẽ bảy giờ cô ấy đã ở đây. Giờ là bảy rưỡi.',
          ],
          ['Anna: You <b>should call</b> her now.', 'Anna: Bạn nên gọi cho cô ấy ngay đi.'],
        ],
        checks: [
          ask(
            'Từ câu “I shouldn’t have stopped for coffee”, ta biết điều gì?',
            'Tom đã dừng lại mua cà phê.',
            ['Tom đã không mua cà phê.', 'Tom muốn đi mua cà phê ngay.', 'Tom không thích cà phê.'],
            'Shouldn’t have + V3 nói về việc đã làm và giờ thấy không nên. Lời xin lỗi “I’m sorry” cũng cho thấy Tom đã dừng lại, và vì thế họ đến muộn.',
          ),
          ask(
            'Vì sao câu cuối dùng “should call” chứ không dùng “should have called”?',
            'Vì đó là lời khuyên cho lúc này.',
            [
              'Vì Tom đã gọi cho Mai rồi.',
              'Vì sau you không dùng được have.',
              'Vì Anna đang trách chuyện đã qua.',
            ],
            'Now cho thấy việc gọi vẫn làm được, nên dùng should + động từ gốc để khuyên. Should have called sẽ là trách: đáng lẽ bạn đã nên gọi, mà bạn đã không gọi.',
          ),
        ],
      },
      practice: [
        ask(
          'I’m so cold! I ___ a jacket when I left home.',
          'should have brought',
          ['should bring', 'should brought', 'should have bring'],
          'When I left home là lúc đã qua, giờ bị lạnh nên người nói tiếc: should have + V3. “Should brought” thiếu have, và V3 của bring là brought. Should bring chỉ dành cho lời khuyên hiện tại.',
        ),
        ask(
          'You ___ to her like that yesterday. She cried all evening.',
          'shouldn’t have spoken',
          ['shouldn’t speak', 'shouldn’t have spoke', 'should have spoken'],
          'Yesterday và việc cô ấy khóc cho thấy điều đã làm là không nên: shouldn’t have + V3. V3 của speak là spoken. Should have spoken sẽ nói rằng đáng lẽ nên nói như thế, ngược ý.',
        ),
        ask(
          'Câu nào đúng?',
          'We should have taken a taxi.',
          ['We should had taken a taxi.', 'We should have took a taxi.', 'We should taken a taxi.'],
          'Khung là should + have + V3 và V3 của take là taken. “Should had” đổi sai have, “have took” dùng dạng quá khứ đơn, còn “should taken” bỏ mất have.',
        ),
        ask(
          '“She should have told us.” Sự thật là gì?',
          'Cô ấy đã không nói với chúng tôi.',
          [
            'Cô ấy đã nói với chúng tôi.',
            'Cô ấy bắt buộc phải nói và đã nói.',
            'Chắc hẳn cô ấy đã nói với chúng tôi.',
          ],
          'Should have + V3 ở dạng khẳng định ngược với thực tế: đáng lẽ nên nói mà đã không nói. “Đã phải nói” là had to tell, còn “chắc hẳn đã nói” là must have told.',
        ),
        ask(
          'Dịch: “Đáng lẽ tôi không nên thức khuya tối qua.”',
          'I shouldn’t have stayed up late last night.',
          [
            'I shouldn’t stay up late last night.',
            'I didn’t should stay up late last night.',
            'I shouldn’t had stayed up late last night.',
          ],
          'Tối qua đã qua nên cần shouldn’t have + V3. “Shouldn’t stay” chỉ khuyên cho hiện tại, không đi với last night. Should không mượn didn’t, và sau shouldn’t là have chứ không phải had.',
        ),
        ask(
          'Phần nào sai trong câu: “You should have wore a helmet.”',
          'wore',
          ['should', 'have', 'a helmet'],
          'Sau should have phải là V3, mà V3 của wear là worn. Wore là quá khứ đơn, chỉ đứng một mình sau chủ ngữ. Should và have trong câu đã đúng vị trí.',
        ),
        ask(
          'It’s 8:30 and the stage is still empty. The show ___ at 8:00.',
          'should have started',
          ['should start', 'must have started', 'shouldn’t have started'],
          'Theo lịch tám giờ, giờ đã muộn nửa tiếng mà sân khấu còn trống, nên dùng should have started: đáng lẽ đã bắt đầu. Must have started đoán là đã bắt đầu, trái với tình huống. Should start không nói về mốc đã qua.',
        ),
        ask(
          'Tom is sleeping in class. He ___ to bed so late last night.',
          'shouldn’t have gone',
          ['should have gone', 'shouldn’t go', 'shouldn’t have went'],
          'Tom đã đi ngủ quá muộn và giờ buồn ngủ, nên đó là việc đáng lẽ không nên làm: shouldn’t have + V3. V3 của go là gone. Shouldn’t go không ghép với last night.',
        ),
        ask(
          'Chuyển thành câu hỏi: “I should have asked him.”',
          'Should I have asked him?',
          ['Should have I asked him?', 'Did I should have asked him?', 'Should I had asked him?'],
          'Chỉ should đảo lên trước chủ ngữ, have giữ sau I: Should I have asked. Đưa cả should have lên trước là sai. Should không mượn did và không đi với had.',
        ),
        ask(
          'Lan isn’t at her desk and her coat is gone. She ___ home.',
          'must have gone',
          ['must gone', 'must had gone', 'must have went'],
          'Bàn trống và áo khoác không còn là dấu vết để đoán: chắc hẳn đã về, must have + V3. V3 của go là gone, không phải went. “Must gone” thiếu have, và sau must không dùng had.',
        ),
        ask(
          'Câu nào cùng nghĩa với “You should have waited for me”?',
          'You ought to have waited for me.',
          ['You ought have waited for me.', 'You must have waited for me.', 'You had to wait for me.'],
          'Ought to have + V3 đồng nghĩa với should have + V3, và ought luôn cần to. Must have là suy đoán “chắc hẳn đã chờ”. Had to wait nghĩa là đã buộc phải chờ, và đã chờ thật.',
        ),
        ask(
          'Minh lost all his photos. He ___ copies, but he didn’t.',
          'should have made',
          ['must have made', 'should make', 'should had made'],
          '“But he didn’t” cho biết việc sao lưu đã không xảy ra, nên dùng should have made: đáng lẽ nên làm. Must have made đoán là đã làm, trái với vế sau. Should make không nói về quá khứ, còn sau should là have chứ không phải had.',
        ),
        ask(
          'Bạn thấy bạn mình ho nhiều ngay bây giờ. Câu nào là lời khuyên cho hiện tại?',
          'You should see a doctor.',
          [
            'You should have seen a doctor.',
            'You must have seen a doctor.',
            'You shouldn’t have seen a doctor.',
          ],
          'Khuyên cho hiện tại dùng should + động từ gốc: should see. Should have seen là trách chuyện đã qua, must have seen là đoán đã đi khám, shouldn’t have seen nói đáng lẽ đừng đi khám.',
        ),
        ask(
          'Lan nói: “I shouldn’t have sold my bike.” Lan cảm thấy thế nào?',
          'Tiếc vì đã bán xe',
          ['Vui vì chưa bán xe', 'Tiếc vì đã không bán xe', 'Lo vì sắp phải bán xe'],
          'Shouldn’t have sold cho biết xe đã bán và Lan thấy việc đó không nên, nên Lan tiếc. Tiếc vì không bán sẽ là “I should have sold my bike”, dạng khẳng định.',
        ),
      ],
      tip: 'Should have V3: đã không làm. Shouldn’t have V3: đã lỡ làm.',
    },
    {
      id: 'could-might-have',
      title: 'Could have, might have',
      english: 'Could have, might have',
      goal: 'Bạn nói được cơ hội đã bỏ lỡ, khả năng trong quá khứ và điều không thể xảy ra.',
      cards: [
        {
          title: 'Could have: đã có thể, mà không',
          text: `<b>Could have + V3</b> nói một khả năng hoặc cơ hội <b>có thật</b> trong quá khứ nhưng đã <b>không dùng đến</b>.
= could have + V3
> We could have taken the bus, but we walked. | Chúng tôi đã có thể đi xe buýt, nhưng lại đi bộ.
> You could have hurt yourself! | Suýt nữa bạn bị thương đấy! (may là không)
! We could took the bus. | Thiếu have và sai V3. Sửa: could have taken.`,
          check: ask(
            'She ___ a doctor, but she chose to be a singer.',
            'could have become',
            ['could have became', 'could became', 'could has become'],
            'Khả năng có thật nhưng cô ấy chọn đường khác, nên dùng could have + V3. V3 của become vẫn là become, became là quá khứ đơn. Have giữ nguyên với mọi chủ ngữ, kể cả she.',
          ),
        },
        {
          title: 'Could, was able to, could have',
          text: `Ba cách nói về khả năng trong quá khứ:
# Dạng | Nghĩa
# could swim | biết bơi, khả năng chung
# was able to swim | xoay xở bơi được, đã làm thật
# could have swum | đã có thể bơi, nhưng không bơi
> I could read when I was four. | Tôi biết đọc khi bốn tuổi.
> The door was stuck, but we were able to open it. | Cửa kẹt nhưng chúng tôi đã mở được.
> I could have helped, but nobody asked. | Tôi đã có thể giúp, nhưng không ai nhờ.`,
          check: ask(
            'I ___ you some money yesterday. Why didn’t you ask me?',
            'could have lent',
            ['could have lend', 'could lent', 'can have lent'],
            '“Why didn’t you ask me?” cho thấy việc cho mượn đã không xảy ra, nên dùng could have + V3. V3 của lend là lent. “Could lent” thiếu have, và can không dùng để nói cơ hội đã qua.',
          ),
        },
        {
          title: 'Might have: hai nghĩa',
          text: `<b>Might have + V3</b> có hai nghĩa:
- <b>Đoán</b>: có lẽ đã xảy ra, ta chưa biết. Lúc này could have cũng dùng được.
> He might have gone home. | Có lẽ anh ấy đã về nhà.
- <b>Suýt xảy ra</b>: có thể đã khác đi, nhưng ta biết là không.
> Slow down! We might have had an accident. | Chậm lại! Suýt nữa ta gặp tai nạn rồi.
! He might has gone home. | Sau might luôn là have.
! He may gone home. | Thiếu have.`,
          check: ask(
            '“Don’t throw stones! You might have hit someone.” Chuyện gì đã xảy ra?',
            'Không ai bị trúng, nhưng suýt có người bị.',
            [
              'Chắc chắn đã có người bị trúng.',
              'Người nói cho phép ném tiếp.',
              'Đáng lẽ bạn nên ném trúng ai đó.',
            ],
            'Might have hit ở đây nêu hậu quả đã có thể xảy ra, dùng để nhắc nhở. Nếu có người bị trúng thật, người nói sẽ dùng “You hit someone”. Nghĩa “đáng lẽ nên” là của should have.',
          ),
        },
        {
          title: 'Couldn’t have và might not have',
          text: `- <b>Couldn’t have + V3</b>: không thể nào đã, hoặc dù cố cũng không thể.
> I couldn’t have done it without you. | Không có bạn thì tôi đã không thể làm được.
- <b>Might not have + V3</b>: có lẽ đã không.
> She might not have understood. | Có lẽ cô ấy đã không hiểu.
Mẫu khen đặc biệt:
= couldn’t have been + so sánh hơn
> The day couldn’t have been better. | Ngày hôm đó tuyệt không thể hơn.`,
          check: ask(
            '“The food couldn’t have been better.” Người nói thấy đồ ăn thế nào?',
            'Ngon tuyệt, không chê được',
            ['Dở, đáng lẽ phải ngon hơn', 'Bình thường, lần sau sẽ ngon hơn', 'Chưa ăn nên không biết'],
            'Couldn’t have been better nghĩa là không thể nào tốt hơn được nữa, tức là tuyệt nhất. Nếu muốn chê, người ta nói “The food could have been better”, không có not.',
          ),
        },
        {
          title: 'Could have khác should have',
          text: `# Cấu trúc | Ý chính
# could have V3 | có khả năng, có cơ hội
# should have V3 | đúng ra nên làm
# would have V3 | chắc đã làm, nếu có điều kiện
> You could have called: you had my number. | Bạn đã có thể gọi: bạn có số của tôi mà.
> You should have called: I was worried. | Đáng lẽ bạn nên gọi: tôi đã lo.
> I would have called, but my phone died. | Tôi đã định gọi rồi, nhưng điện thoại hết pin.
- Cả ba đều ngụ ý: đã <b>không</b> gọi.`,
          check: ask(
            'Câu nào nói rằng việc đó là đúng đắn, nên làm mà đã không làm?',
            'You should have locked the door.',
            [
              'You could have locked the door from inside.',
              'You must have locked the door.',
              'You had to lock the door.',
            ],
            'Should have + V3 nêu điều đúng ra nên làm. Could have chỉ nói có khả năng làm. Must have là đoán rằng cửa đã khóa, còn had to nghĩa là đã buộc phải khóa.',
          ),
        },
      ],
      story: {
        title: 'Lan bắn cung',
        lines: [
          [
            'Minh: You were so close! You <b>could have won</b> the big bear.',
            'Minh: Suýt được rồi! Bạn đã có thể thắng con gấu to.',
          ],
          [
            'Lan: I know. I <b>could have tried</b> again, but I had no money left.',
            'Lan: Mình biết. Mình đã có thể thử lại, nhưng hết tiền.',
          ],
          [
            'Minh: Your last arrow nearly hit the lamp. You <b>might have broken</b> it!',
            'Minh: Mũi tên cuối suýt trúng cái đèn. Bạn đã có thể làm vỡ nó đấy!',
          ],
          [
            'Lan: I was nervous. I <b>couldn’t have shot</b> any better.',
            'Lan: Mình run lắm. Mình không thể bắn tốt hơn được nữa.',
          ],
          [
            'Minh: You did well. The evening <b>couldn’t have been</b> more fun.',
            'Minh: Bạn làm tốt mà. Buổi tối vui không thể hơn.',
          ],
        ],
        checks: [
          ask(
            'Từ câu “I could have tried again, but I had no money left”, ta biết điều gì?',
            'Lan đã không thử lại.',
            ['Lan đã thử lại và thua.', 'Lan đang thử lại lần nữa.', 'Chắc hẳn Lan đã thử lại.'],
            'Could have tried nêu một cơ hội không dùng đến, và but cho biết lý do là hết tiền. Nếu đã làm được thật, câu sẽ là “I was able to try again”.',
          ),
          ask(
            '“The evening couldn’t have been more fun” có nghĩa gì?',
            'Buổi tối vui hết mức.',
            ['Buổi tối đáng lẽ phải vui hơn.', 'Buổi tối không vui chút nào.', 'Có lẽ buổi tối đã vui.'],
            'Couldn’t have been + so sánh hơn nghĩa là không thể hơn được nữa, nên đây là lời khen. Bỏ not thành “could have been more fun” thì lại là lời chê nhẹ.',
          ),
        ],
      },
      practice: [
        ask(
          'We ___ the train, but we decided to drive.',
          'could have taken',
          ['could have took', 'could taken', 'can have taken'],
          'Có cơ hội đi tàu nhưng họ chọn lái xe, nên dùng could have + V3. V3 của take là taken. “Could taken” thiếu have, còn can không ghép với have taken để nói cơ hội đã qua.',
        ),
        ask(
          'Be careful! You ___ into the water! Luckily I caught your arm.',
          'could have fallen',
          ['must have fallen', 'should have fallen', 'could have fell'],
          'Luckily và “caught your arm” cho biết bạn đã không ngã, chỉ suýt ngã: could have fallen. Must have đoán là đã ngã, should have nói đáng lẽ nên ngã. V3 của fall là fallen.',
        ),
        ask(
          'Câu nào đúng?',
          'He might have left already.',
          ['He might has left already.', 'He might have leave already.', 'He might left already.'],
          'Might + have + V3, have không đổi theo he, và V3 của leave là left. “Might left” thiếu have, đây là lỗi hay gặp vì left trông đã giống quá khứ rồi.',
        ),
        ask(
          '“I could have gone to the concert.” Người nói có đi không?',
          'Không đi, dù có cơ hội',
          ['Có đi và rất vui', 'Có đi vì bị bắt buộc', 'Chưa đi nhưng sắp đi'],
          'Could have + V3 về chính mình nói một cơ hội đã bỏ qua, nên người nói không đi. Đã đi được thật là “I was able to go”, bị buộc phải đi là “I had to go”.',
        ),
        ask(
          'The exam was hard, but Mai studied a lot and ___ it.',
          'was able to pass',
          ['could have passed', 'could have pass', 'was able pass'],
          'Mai đã đỗ thật nhờ học nhiều, nên cần was able to + động từ gốc. Could have passed ngụ ý đã không đỗ. “Was able pass” thiếu to, “could have pass” thiếu -ed.',
        ),
        ask(
          'I ___ this work without your help. Thank you so much!',
          'couldn’t have finished',
          ['couldn’t have finish', 'could have finished', 'couldn’t had finished'],
          'Người nói cảm ơn, nghĩa là thiếu bạn thì không thể xong: couldn’t have + V3. Could have finished sẽ nói không cần bạn cũng xong. “Have finish” thiếu -ed, và sau couldn’t là have chứ không phải had.',
        ),
        ask(
          'Phần nào sai trong câu: “She could had won the race easily.”',
          'had',
          ['could', 'won', 'easily'],
          'Sau could là động từ gốc have, nên phải viết could have won. Had won là quá khứ hoàn thành, chỉ dùng khi không có động từ khuyết thiếu đứng trước. Won là V3 đúng của win.',
        ),
        ask(
          'Dịch: “Có lẽ họ đã không biết đường.”',
          'They might not have known the way.',
          [
            'They couldn’t have known the way.',
            'They might not known the way.',
            'They shouldn’t have known the way.',
          ],
          '“Có lẽ đã không” là might not have + V3. Couldn’t have known nghĩa là không thể nào biết, chắc chắn hơn nhiều. “Might not known” thiếu have. Shouldn’t have là đáng lẽ không nên.',
        ),
        ask(
          '“The hotel could have been cleaner.” Người nói có ý gì?',
          'Khách sạn chưa đủ sạch.',
          ['Khách sạn sạch không thể hơn.', 'Có lẽ khách sạn đã rất sạch.', 'Khách sạn đang được dọn.'],
          'Could have been cleaner nghĩa là đã có thể sạch hơn, một cách chê lịch sự. Thêm not thành “couldn’t have been cleaner” mới là khen sạch tuyệt đối.',
        ),
        ask(
          'I ___ to your party, but I was in hospital that day.',
          'would have come',
          ['must have come', 'would came', 'would had come'],
          'Vế but nêu lý do ngăn cản, nên would have + V3 diễn tả “đã đến rồi, nếu không phải nằm viện”. Must have come là suy đoán. Sau would là have, không bỏ và không đổi thành had.',
        ),
        ask(
          'When I was five, I ___ swim. My father taught me.',
          'could',
          ['could have', 'can', 'could to'],
          'Đây là khả năng chung trong quá khứ, có thật, nên dùng could + động từ gốc. “Could have” phải đi với V3 và ngụ ý đã không làm. Can là hiện tại, và sau could không có to.',
        ),
        ask(
          'Viết lại: “It was possible for us to win, but we didn’t.”',
          'We could have won.',
          ['We were able to win.', 'We must have won.', 'We had to win.'],
          'Có khả năng thắng nhưng đã không thắng chính là could have won. Were able to win nghĩa là đã thắng được. Must have won đoán là đã thắng, had to win là buộc phải thắng.',
        ),
        ask(
          'I don’t know where Nam is. He ___ to the market.',
          'might have gone',
          ['might gone', 'might have went', 'might has gone'],
          '“I don’t know” cho thấy đang đoán, nên dùng might have + V3. V3 của go là gone, không phải went. “Might gone” thiếu have, và have giữ nguyên dạng dù chủ ngữ là he.',
        ),
        ask(
          'Anna rất giận vì bạn đến muộn hai tiếng mà không báo, dù bạn có điện thoại. Câu nào nói đúng ý “đã có thể gọi”?',
          'You could have called me!',
          ['You were able to call me!', 'You must have called me!', 'You could called me!'],
          'Có điện thoại nghĩa là có khả năng gọi, nhưng đã không gọi: could have called. Were able to nói rằng đã gọi được. Must have là đoán đã gọi. “Could called” thiếu have.',
        ),
      ],
      tip: 'Could have V3: có thể mà đã không. Was able to: đã làm được.',
    },
    {
      id: 'neednt-have',
      title: 'Needn’t have, didn’t need to',
      english: 'Needn’t have, didn’t need to',
      goal: 'Bạn phân biệt việc đã làm mà hóa ra thừa với việc không cần làm, và ôn cả nhóm modal + have + V3.',
      cards: [
        {
          title: 'Needn’t: không cần',
          text: `<b>Needn’t</b> là động từ khuyết thiếu, hay gặp trong tiếng Anh-Anh, nghĩa là “không cần”. Anh-Mỹ quen dùng don’t need to.
= needn’t + động từ gốc
= don’t / doesn’t need to + động từ gốc
> You needn’t wait. | Bạn không cần đợi.
> You don’t need to wait. | Bạn không cần đợi.
! You needn’t to wait. | Sau needn’t không có to.
! You don’t need wait. | Sau don’t need phải có to.`,
          check: ask(
            'You ___ a ticket. Children go in free.',
            'needn’t buy',
            ['needn’t to buy', 'don’t need buy', 'needn’t buying'],
            'Trẻ em vào miễn phí nên không cần mua vé: needn’t + động từ gốc. “Needn’t to” thừa to. Với don’t need thì ngược lại, phải có to: don’t need to buy. V-ing không đứng sau needn’t ở đây.',
          ),
        },
        {
          title: 'Needn’t have: đã làm mà thừa',
          text: `<b>Needn’t have + V3</b> nói việc <b>đã làm rồi</b>, sau đó mới biết là không cần.
= needn’t have + V3
> You needn’t have cooked. We’ve already eaten. | Bạn không cần nấu đâu, chúng tôi ăn rồi. (đã nấu)
> I needn’t have worried. Everything went well. | Hóa ra tôi không cần lo. Mọi việc đều ổn. (đã lo)
! You needn’t have cook. | Sau have là V3: cooked.
! You needn’t cooked. | Thiếu have.`,
          check: ask(
            '“I needn’t have brought my umbrella.” Sự thật là gì?',
            'Tôi đã mang ô, nhưng hóa ra không cần.',
            ['Tôi không mang ô vì biết trời nắng.', 'Tôi quên ô và bị ướt.', 'Tôi bị cấm mang ô.'],
            'Needn’t have + V3 luôn cho biết việc đã làm rồi: ô đã được mang theo, nhưng thừa. Nếu không mang vì biết trước là không cần, dùng “I didn’t need to bring my umbrella”.',
          ),
        },
        {
          title: 'Didn’t need to: không cần làm',
          text: `<b>Didn’t need to + V</b> chỉ nói lúc đó <b>không cần</b>. Thường hiểu là đã không làm, nhưng phải nhìn ngữ cảnh.
= didn’t need to + động từ gốc
> I didn’t need to get up early, so I slept until ten. | Tôi không cần dậy sớm nên ngủ đến mười giờ.
# Cấu trúc | Đã làm chưa?
# needn’t have waited | đã đợi, thừa
# didn’t need to wait | không cần đợi, thường là không đợi
- Didn’t have to cũng có nghĩa như didn’t need to.`,
          check: ask(
            'It was Sunday, so I ___ to work. I stayed in bed.',
            'didn’t need to go',
            ['needn’t have gone', 'didn’t need go', 'needn’t to go'],
            '“I stayed in bed” cho biết đã không đi làm, nên dùng didn’t need to go. Needn’t have gone lại nghĩa là đã đến chỗ làm rồi mới biết là thừa. Sau didn’t need phải có to, còn needn’t thì không đi với to.',
          ),
        },
        {
          title: 'Needn’t have và shouldn’t have',
          text: `Cả hai đều nói về việc <b>đã làm</b>, nhưng thái độ khác nhau.
- <b>needn’t have</b>: thừa, không có hại
- <b>shouldn’t have</b>: sai, không nên
> You needn’t have paid. It was free. | Bạn không cần trả tiền đâu. Nó miễn phí.
> You shouldn’t have lied to me. | Đáng lẽ bạn không nên nói dối tôi.
- Mustn’t (cấm) không có dạng quá khứ kiểu này. Dùng wasn’t allowed to.
> We weren’t allowed to park there. | Chúng tôi không được đỗ xe ở đó.`,
          check: ask(
            'Tom shouted at his little sister and she cried. He ___ at her.',
            'shouldn’t have shouted',
            ['needn’t have shout', 'shouldn’t have shout', 'didn’t need shout'],
            'Quát em đến khóc là việc sai, nên dùng shouldn’t have + V3. Shout phải ở dạng V3 là shouted. “Didn’t need shout” thiếu to, và need chỉ nói về việc thừa chứ không trách điều sai.',
          ),
        },
        {
          title: 'Bảng tổng hợp modal + have + V3',
          text: `Nhìn vào sự thật để chọn đúng cấu trúc:
# Cấu trúc | Nghĩa
# must have | chắc hẳn đã
# can’t have | không thể nào đã
# might have | có lẽ đã
# should have | đáng lẽ nên (đã không)
# could have | đã có thể (đã không)
# needn’t have | đã làm mà thừa
> You must have been hungry. | Chắc hẳn lúc đó bạn đói.`,
          check: ask(
            'Chọn cấu trúc hợp nghĩa “đã làm nhưng hóa ra không cần”.',
            'needn’t have + V3',
            ['should have + V3', 'can’t have + V3', 'could have + V3'],
            'Needn’t have + V3 dành cho việc đã làm mà thừa. Should have và could have đều nói về việc đã không làm. Can’t have là suy đoán rằng việc đó không thể đã xảy ra.',
          ),
        },
      ],
      story: {
        title: 'Quá nhiều đồ ăn',
        lines: [
          [
            'Mai: I made twenty sandwiches for the picnic at the park.',
            'Mai: Mình làm hai mươi cái bánh mì cho buổi dã ngoại ở công viên.',
          ],
          [
            'Nam: Oh no! You <b>needn’t have made</b> them. The park gives us free dinner.',
            'Nam: Ôi! Bạn không cần làm đâu. Công viên mời ăn tối miễn phí.',
          ],
          ['Mai: Really? You <b>should have told</b> me!', 'Mai: Thật à? Đáng lẽ bạn nên nói với mình chứ!'],
          [
            'Nam: Sorry. I <b>didn’t need to bring</b> anything, so I came with empty hands.',
            'Nam: Xin lỗi. Mình không cần mang gì nên đến tay không.',
          ],
          [
            'Mai: I <b>must have spent</b> two hours in the kitchen.',
            'Mai: Chắc mình đã mất hai tiếng trong bếp.',
          ],
          [
            'Nam: Don’t worry. We <b>needn’t throw</b> them away. I’m always hungry!',
            'Nam: Đừng lo. Không cần vứt đi đâu. Mình lúc nào cũng đói!',
          ],
        ],
        checks: [
          ask(
            'Vì sao Nam nói “needn’t have made” với Mai?',
            'Vì Mai đã làm bánh rồi mà hóa ra không cần.',
            [
              'Vì Mai chưa làm bánh và không cần làm.',
              'Vì bánh Mai làm rất dở.',
              'Vì công viên cấm mang bánh.',
            ],
            'Mai nói “I made twenty sandwiches”, việc đã xong. Bữa tối miễn phí khiến chỗ bánh thành thừa, đúng nghĩa needn’t have + V3. Câu này không chê bánh và cũng không nói đến lệnh cấm.',
          ),
          ask(
            'Nam nói “I didn’t need to bring anything”. Nam có mang gì không?',
            'Không, vì Nam đến tay không.',
            ['Có, nhưng hóa ra thừa.', 'Có, vì bị bắt buộc.', 'Không rõ, vì đang suy đoán.'],
            'Vế sau “I came with empty hands” cho biết Nam không mang gì. Didn’t need to chỉ nói không cần. Nếu đã mang rồi mới biết là thừa, Nam sẽ nói “I needn’t have brought anything”.',
          ),
        ],
      },
      practice: [
        ask(
          'You ___ worry. Everything is fine.',
          'needn’t',
          ['needn’t to', 'don’t need', 'not need'],
          'Theo sau chỗ trống là động từ gốc worry, nên chỉ needn’t khớp. “Needn’t to” thừa to. “Don’t need” phải có to: don’t need to worry. “Not need” thiếu trợ động từ.',
        ),
        ask(
          'Câu nào đúng?',
          'She doesn’t need to come tomorrow.',
          [
            'She doesn’t need come tomorrow.',
            'She needn’t to come tomorrow.',
            'She doesn’t needs to come tomorrow.',
          ],
          'Doesn’t đi với need to + động từ gốc. Needn’t thì ngược lại, không có to. Khi đã có doesn’t, need không thêm -s nữa, vì -s đã nằm ở does.',
        ),
        ask(
          '“You needn’t have bought milk. We have three bottles.” Sự thật là gì?',
          'Bạn đã mua sữa.',
          ['Bạn không mua sữa.', 'Bạn định mua sữa vào ngày mai.', 'Bạn quên mua sữa.'],
          'Needn’t have + V3 chỉ dùng cho việc đã làm: sữa đã mua, giờ mới biết nhà còn ba chai. Nếu chưa mua, người nói sẽ bảo “You needn’t buy milk”.',
        ),
        ask(
          'I got to the station very early, but the train was an hour late. I ___.',
          'needn’t have hurried',
          ['needn’t have hurry', 'needn’t hurried', 'can’t have hurried'],
          'Đã vội đến sớm mà tàu lại muộn, nên việc vội hóa ra thừa: needn’t have + V3. “Have hurry” thiếu V3, “needn’t hurried” thiếu have. Can’t have là suy đoán, không hợp khi kể về mình.',
        ),
        ask(
          'The museum was free that day, so we ___ any tickets. We kept our money and walked straight in.',
          'didn’t need to buy',
          ['needn’t have bought', 'didn’t need buy', 'needn’t to buy'],
          '“We kept our money” cho biết họ không mua vé, nên dùng didn’t need to buy. Needn’t have bought nghĩa là đã mua rồi mới biết là thừa. Sau didn’t need bắt buộc có to.',
        ),
        ask(
          'Phần nào sai trong câu: “You needn’t to have waited for us.”',
          'to',
          ['needn’t', 'have', 'waited'],
          'Needn’t là động từ khuyết thiếu, theo sau trực tiếp là have + V3: needn’t have waited. Chữ to chỉ xuất hiện khi dùng don’t hoặc didn’t need to.',
        ),
        ask(
          'Dịch: “Bạn không cần mang quà đâu, nhưng cảm ơn nhé!” (quà đang ở trên tay bạn)',
          'You needn’t have brought a present, but thank you!',
          [
            'You can’t have brought a present, but thank you!',
            'You needn’t have bring a present, but thank you!',
            'You must have brought a present, but thank you!',
          ],
          'Quà đã được mang đến, và người nói bảo là không cần: needn’t have + V3. V3 của bring là brought. Can’t have và must have là suy đoán, vô lý khi quà ở ngay trước mắt.',
        ),
        ask(
          'Minh drove at 120 in the rain and had an accident. He ___ so fast.',
          'shouldn’t have driven',
          ['needn’t have drive', 'shouldn’t have drove', 'should have driven'],
          'Lái nhanh dưới mưa là việc sai và gây tai nạn, nên trách bằng shouldn’t have + V3. V3 của drive là driven, không phải drove. Should have driven lại bảo đáng lẽ nên lái nhanh.',
        ),
        ask(
          'Lan’s eyes are red and she has a wet tissue. She ___.',
          'must have been crying',
          ['must been crying', 'must be cried', 'must have crying'],
          'Mắt đỏ và khăn giấy ướt là dấu vết để đoán: must have been + V-ing. “Must have crying” thiếu been, “must been crying” thiếu have. “Must be cried” là dạng bị động, không hợp với cry.',
        ),
        ask(
          'We cooked for ten people, but only three came. We ___ so much food.',
          'needn’t have cooked',
          ['didn’t need cook', 'should have cooked', 'can’t have cooked'],
          'Đồ ăn đã nấu cho mười người mà chỉ ba người đến, nên nấu nhiều hóa ra thừa: needn’t have cooked. Should have cooked ngụ ý đã không nấu. “Didn’t need cook” thiếu to.',
        ),
        ask(
          'Câu nào cho biết người nói đã KHÔNG đợi?',
          'I didn’t need to wait, so I went straight in.',
          ['I needn’t have waited so long.', 'I had to wait in line.', 'I shouldn’t have waited for him.'],
          '“Went straight in” cho biết người nói vào thẳng. Needn’t have waited và shouldn’t have waited đều nói về việc đã đợi rồi, còn had to wait là đã buộc phải đợi.',
        ),
        ask(
          'That ___ Tom at the door ten minutes ago. He flew to London this morning.',
          'can’t have been',
          ['needn’t have been', 'should have been', 'must have been'],
          'Tom đã bay đi từ sáng nên không thể nào là Tom: can’t have been. Must have been trái với bằng chứng. Needn’t have và should have nói về việc cần hay nên, không dùng để loại trừ một người.',
        ),
        ask(
          'Quá khứ của “You mustn’t smoke here” khi kể lại quy định cũ là gì?',
          'We weren’t allowed to smoke there.',
          [
            'We needn’t have smoked there.',
            'We didn’t need to smoke there.',
            'We mustn’t have smoked there.',
          ],
          'Mustn’t là cấm, nên trong quá khứ dùng weren’t allowed to (không được phép). Needn’t have và didn’t need to chỉ nói không cần thiết. Mustn’t have + V3 không dùng để kể một lệnh cấm.',
        ),
        ask(
          'Nam stood outside in the rain for an hour. The door was open! He ___ outside; he could have gone in.',
          'needn’t have stood',
          ['didn’t need stand', 'must have stood', 'needn’t have stand'],
          'Nam đã đứng ngoài thật, mà cửa mở sẵn nên việc đó là thừa: needn’t have + V3. V3 của stand là stood. Must have là suy đoán, trong khi câu đầu đã kể rõ. “Didn’t need stand” thiếu to.',
        ),
      ],
      tip: 'Needn’t have V3: đã làm mà thừa. Didn’t need to: không cần làm.',
    },
  ],
});
