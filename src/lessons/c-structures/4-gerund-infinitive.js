/* C.IV: V-ing và to V */
defineChapter('structures', {
  id: 'gerund-infinitive',
  title: 'V-ing và to V',
  blurb: 'Khi nào động từ theo sau thêm -ing, thêm to hoặc để nguyên.',
  lessons: [
    {
      id: 'gerund',
      title: 'Danh động từ: V-ing',
      english: 'Gerunds',
      goal: 'Bạn dùng V-ing làm chủ ngữ, sau giới từ và sau những động từ như enjoy, finish, avoid.',
      cards: [
        {
          title: 'Biến động từ thành danh từ',
          text: `<b>Danh động từ</b> (gerund) là động từ thêm -ing và làm việc của danh từ, giống “việc bơi, việc đọc”.
= V-ing + V số ít + ...
> Swimming is good for you. | Bơi lội tốt cho sức khoẻ.
> Learning new words takes time. | Học từ mới cần thời gian.
- V-ing làm chủ ngữ tính là <b>số ít</b>.
! Swim is good for you. | Động từ nguyên mẫu không làm chủ ngữ. Sửa: Swimming is good.`,
          check: ask(
            '___ books helps me relax.',
            'Reading',
            ['Read', 'Reads', 'I read'],
            'Động từ helps đã được chia, vậy trước nó cần một chủ ngữ. Reading books nghĩa là “việc đọc sách”, đóng vai danh từ số ít. Read và reads là động từ, đặt vào sẽ thành hai động từ chia trong một câu.',
          ),
        },
        {
          title: 'Sau một số động từ',
          text: `Một số động từ đòi hỏi động từ theo sau ở dạng V-ing.
= S + enjoy / finish / avoid + V-ing
- Hay gặp: <b>enjoy, finish, avoid, mind, keep, practise, suggest, give up, consider, imagine, miss</b>.
> I enjoy cooking. | Tôi thích nấu ăn.
> He gave up smoking. | Anh ấy đã bỏ thuốc.
> She keeps asking me. | Cô ấy cứ hỏi tôi mãi.
! I enjoy to cook. | Enjoy chỉ đi với V-ing: I enjoy cooking.`,
          check: ask(
            'Have you finished ___ your room?',
            'cleaning',
            ['to clean', 'clean', 'cleaned'],
            'Finish thuộc nhóm động từ chỉ đi với V-ing, nên câu đúng là finished cleaning. To clean là lỗi hay gặp vì ta quen nối hai động từ bằng to. Clean và cleaned không nối được với finished.',
          ),
        },
        {
          title: 'Sau giới từ',
          text: `Sau mọi <b>giới từ</b> (in, at, of, about, for, without, before, after...), động từ phải là V-ing.
= giới từ + V-ing
> She is good at drawing. | Cô ấy vẽ giỏi.
> He left without saying goodbye. | Anh ấy đi mà không chào.
> Thank you for helping me. | Cảm ơn bạn đã giúp tôi.
! I’m interested in learn French. | Sau in cần V-ing: in learning French.`,
          check: ask(
            'Mai is afraid of ___ in the dark.',
            'walking',
            ['walk', 'to walk', 'walks'],
            'Of là giới từ, và động từ đứng ngay sau giới từ luôn thêm -ing: afraid of walking. Walk và walks không theo sau giới từ. To walk chỉ đúng nếu câu không có of: afraid to walk.',
          ),
        },
        {
          title: 'Phủ định và cụm cố định',
          text: `Muốn phủ định danh động từ, đặt <b>not</b> ngay trước V-ing.
= not + V-ing
> I enjoy not working on Sundays. | Tôi thích việc không phải làm Chủ nhật.
Các cụm luôn đi với V-ing:
- go + V-ing: go shopping, go swimming
- can’t help: không nhịn được
- It’s no use, be worth: vô ích, đáng
> I can’t help laughing. | Tôi không nhịn được cười.
> The film is worth seeing. | Phim đáng xem.`,
          check: ask(
            'We often go ___ on Saturdays.',
            'swimming',
            ['swims', 'to swimming', 'swam'],
            'Với hoạt động thể thao, giải trí, tiếng Anh dùng go + V-ing: go swimming. Giữa go và swimming không có to. Swims và swam là dạng đã chia thì nên không thể đứng ngay sau go.',
          ),
        },
        {
          title: 'To là giới từ và lỗi thường gặp',
          text: `Có vài cụm mà <b>to</b> là giới từ, nên theo sau là V-ing, không phải nguyên mẫu.
= look forward to / be used to + V-ing
> I look forward to seeing you. | Tôi mong được gặp bạn.
> We are used to getting up early. | Chúng tôi quen dậy sớm.
- Cách thử: đặt danh từ sau to mà vẫn đúng (look forward to <b>the party</b>) thì to là giới từ.
! I look forward to see you. | Sửa: to seeing you.`,
          check: ask(
            'I’m looking forward to ___ my cousins.',
            'meeting',
            ['meet', 'met', 'be meeting'],
            'To trong look forward to là giới từ, vì ta nói được look forward to the trip. Sau giới từ cần V-ing nên chọn meeting. Meet là lỗi rất phổ biến do nhìn thấy to liền nghĩ đến nguyên mẫu.',
          ),
        },
      ],
      story: {
        title: 'Người thắp đèn',
        lines: [
          ['Mr Ba works at the funfair, and he loves his job.', 'Bác Ba làm việc ở hội chợ và rất yêu nghề.'],
          [
            '<b>Turning on</b> the lights is his favourite moment.',
            'Thắp đèn là khoảnh khắc bác thích nhất.',
          ],
          ['He enjoys <b>watching</b> the children’s faces.', 'Bác thích ngắm gương mặt bọn trẻ.'],
          [
            'He never goes home without <b>checking</b> every ride.',
            'Bác không bao giờ về mà chưa kiểm tra từng trò chơi.',
          ],
          ['He is used to <b>working</b> late.', 'Bác quen làm việc muộn.'],
          [
            'His wife suggests <b>taking</b> a holiday, but he keeps <b>saying</b> “next year”.',
            'Vợ bác gợi ý đi nghỉ, nhưng bác cứ nói “để sang năm”.',
          ],
        ],
        checks: [
          ask(
            'Vì sao sau without là checking?',
            'Vì without là giới từ.',
            [
              'Vì câu ở thì hiện tại tiếp diễn.',
              'Vì checking là chủ ngữ của câu.',
              'Vì never luôn đi với V-ing.',
            ],
            'Động từ theo sau giới từ luôn ở dạng V-ing, nên có without checking. Đây không phải thì tiếp diễn vì không có be đi kèm. Chủ ngữ là he, còn never bổ nghĩa cho goes chứ không quyết định dạng này.',
          ),
          ask(
            'Vì sao câu thứ hai dùng is dù lights là số nhiều?',
            'Vì chủ ngữ là cả cụm Turning on the lights, tính số ít.',
            [
              'Vì lights là danh từ không đếm được.',
              'Vì is hợp với moment ở phía sau.',
              'Vì V-ing luôn cần is để thành thì tiếp diễn.',
            ],
            'Chủ ngữ là việc thắp đèn, một việc, nên động từ chia số ít is. Lights chỉ là tân ngữ của turning on. Động từ cũng hoà hợp với chủ ngữ phía trước, không theo danh từ phía sau.',
          ),
        ],
      },
      practice: [
        ask(
          '___ too much coffee is bad for your sleep.',
          'Drinking',
          ['Drink', 'Drinks', 'Drank'],
          'Câu đã có động từ chính is, nên phần đầu phải là chủ ngữ. Drinking too much coffee là “việc uống quá nhiều cà phê”. Drink, drinks và drank đều là động từ đã chia hoặc nguyên mẫu, không làm chủ ngữ được.',
        ),
        ask(
          'My father enjoys ___ in the garden.',
          'working',
          ['to work', 'work', 'works'],
          'Enjoy luôn đi với V-ing, bất kể chủ ngữ hay thì, nên ta có enjoys working. To work là lỗi thường gặp nhất với enjoy. Work và works không thể đứng ngay sau một động từ đã chia như enjoys.',
        ),
        ask(
          'Learning languages ___ fun.',
          'is',
          ['are', 'be', 'have'],
          'Chủ ngữ là cả cụm Learning languages, nghĩa là một việc, nên động từ ở số ít: is. Languages số nhiều dễ khiến bạn chọn are, nhưng nó chỉ là tân ngữ của learning.',
        ),
        ask(
          'Tom is good at ___ stories.',
          'telling',
          ['tell', 'to tell', 'tells'],
          'Ngay trước chỗ trống là giới từ at, nên động từ phải thêm -ing: good at telling. Nguyên mẫu tell, dạng có to hay dạng chia tells đều không đứng sau giới từ.',
        ),
        ask(
          'Chọn câu đúng.',
          'She left without paying.',
          ['She left without pay.', 'She left without to pay.', 'She left without paid.'],
          'Without là giới từ nên theo sau là V-ing: without paying, “mà không trả tiền”. Tiếng Việt chỉ nói “trả”, vì vậy ta dễ để nguyên pay. To pay và paid cũng không đi sau giới từ.',
        ),
        ask(
          'Phần nào sai trong câu: “Would you mind to close the door before leaving?”',
          'to close',
          ['Would you', 'the door', 'before leaving'],
          'Mind đi với V-ing nên phải viết mind closing. Before leaving đã đúng, vì before ở đây là giới từ và theo sau là V-ing. Would you ở đầu câu là cách nhờ lịch sự.',
        ),
        ask(
          'It was raining, but they kept ___.',
          'playing',
          ['to play', 'play', 'played'],
          'Keep mang nghĩa “cứ tiếp tục” thì đi với V-ing: kept playing. Thì quá khứ đã thể hiện ở kept, nên động từ sau không chia thêm thành played. Keep theo nghĩa này không đi với to.',
        ),
        ask(
          'Đặt not vào đâu cho đúng: “I’m sorry for ___ you earlier.”',
          'not calling',
          ['calling not', 'don’t calling', 'not call'],
          'Phủ định của danh động từ là not đứng ngay trước V-ing: not calling. Don’t chỉ dùng cho động từ chia theo thì. Sau giới từ for vẫn cần đuôi -ing nên not call là sai.',
        ),
        ask(
          'Dịch: “Tôi mong được nghe tin từ bạn.”',
          'I look forward to hearing from you.',
          [
            'I look forward to hear from you.',
            'I look forward hearing from you.',
            'I look forward for hear from you.',
          ],
          'Cụm này là look forward to + V-ing, vì to ở đây là giới từ. “To hear” coi nhầm to là dấu hiệu nguyên mẫu. Bỏ to hoặc đổi thành for đều làm hỏng cụm cố định.',
        ),
        ask(
          'This museum is worth ___.',
          'visiting',
          ['to visit', 'visit', 'visited'],
          'Be worth nghĩa là “đáng”, đi với V-ing: worth visiting. Tiếng Việt nói “đáng để thăm” nên nhiều người thêm to, nhưng worth không theo sau bởi to V hay nguyên mẫu.',
        ),
        ask(
          'Lan suggested ___ a taxi.',
          'taking',
          ['to take', 'take', 'us to take'],
          'Suggest đi với V-ing khi gợi ý một việc: suggested taking a taxi. Khác với want hay ask, suggest không dùng mẫu to V, cũng không dùng mẫu tân ngữ + to V như us to take.',
        ),
        ask(
          'Vì sao câu “I am used to drive at night” sai?',
          'Vì to trong be used to là giới từ, cần driving.',
          [
            'Vì used phải đổi thành use.',
            'Vì drive phải đổi thành drove.',
            'Vì at night phải đổi thành in night.',
          ],
          'Be used to nghĩa là “quen với”, theo sau là danh từ hoặc V-ing: I am used to driving. Mẫu used to + nguyên mẫu nói về thói quen cũ và không có am. At night là cụm đúng.',
        ),
        ask(
          'The story was so funny that I couldn’t help ___.',
          'laughing',
          ['to laugh', 'laughed', 'laughs'],
          'Can’t help + V-ing nghĩa là không nhịn được mà làm gì. Ở đây couldn’t help laughing là “không nhịn được cười”. Cụm này không đi với to V theo nghĩa đó, và laughed, laughs thì đã chia.',
        ),
        ask(
          'Chọn câu đúng về hoạt động cuối tuần.',
          'We went shopping yesterday.',
          ['We went to shopping yesterday.', 'We go shopping yesterday.', 'We went shop yesterday.'],
          'Mẫu go + V-ing không có to, và quá khứ được chia ở go thành went. “Went to shopping” là lỗi do dịch “đi mua sắm” từng chữ. Go không hợp với yesterday, còn shop thiếu -ing.',
        ),
      ],
      tip: 'Sau giới từ và sau enjoy, finish, avoid, mind: luôn là V-ing.',
    },
    {
      id: 'infinitive',
      title: 'Động từ có to: to V',
      english: 'To-infinitives',
      goal: 'Bạn dùng to V sau want, decide, sau tính từ, sau từ để hỏi và trong mẫu nhờ, bảo ai làm gì.',
      cards: [
        {
          title: 'Sau một số động từ',
          text: `Tiếng Việt nối thẳng hai động từ: “muốn đi, quyết định ở”. Tiếng Anh thường cần <b>to</b> ở giữa.
= S + want / decide / hope + to V
- Hay gặp: <b>want, need, hope, plan, decide, agree, refuse, promise, learn, offer, would like, afford</b>.
> I want to go home. | Tôi muốn về nhà.
> They decided to stay. | Họ quyết định ở lại.
! I want go home. | Thiếu to giữa hai động từ.
! He decided to stayed. | Sau to là nguyên mẫu: to stay.`,
          check: ask(
            'We hope ___ you again soon.',
            'to see',
            ['seeing', 'see', 'to seeing'],
            'Hope thuộc nhóm động từ đi với to + nguyên mẫu, vì vậy câu đúng là hope to see. V-ing không theo sau hope. Để see đứng thẳng sau hope là dịch từng chữ từ “hi vọng gặp”.',
          ),
        },
        {
          title: 'Phủ định: not to V',
          text: `Muốn phủ định hành động đứng sau, đặt <b>not</b> ngay trước to.
= S + V + not + to V
> She decided not to buy the car. | Cô ấy quyết định không mua xe.
> I promise not to be late. | Tôi hứa sẽ không đến muộn.
So sánh:
- I didn’t promise to come: tôi đã không hứa.
- I promised not to come: tôi hứa là sẽ không đến.
! He decided don’t go. | He decided not to go.`,
          check: ask(
            'Nam bị đau chân nên quyết định ở nhà. Câu nào đúng?',
            'He decided not to play.',
            ['He decided don’t play.', 'He decided to not playing.', 'He decided no play.'],
            'Phủ định của to V là not to + nguyên mẫu: not to play. Don’t chỉ dùng cho động từ chia theo thì, không đứng sau decided. No đi với danh từ, và sau to không thêm -ing.',
          ),
        },
        {
          title: 'Muốn, nhờ, bảo ai làm gì',
          text: `Khi người làm việc sau là người khác, chèn <b>tân ngữ</b> vào trước to.
= S + want / ask / tell + O + (not) to V
- Cùng nhóm: <b>teach, invite, allow, advise, remind, help, would like</b>.
> I want you to come. | Tôi muốn bạn đến.
> She told us to wait. | Cô ấy bảo chúng tôi đợi.
> Mum asked me not to shout. | Mẹ bảo tôi đừng hét.
! I want that you come. | Want không đi với that: I want you to come.`,
          check: ask(
            'My parents want ___ a doctor.',
            'me to be',
            ['that I am', 'me be', 'I to be'],
            'Bố mẹ muốn, còn người trở thành bác sĩ là tôi, nên dùng want + tân ngữ + to V: want me to be. Want không đi với mệnh đề that. I là dạng chủ ngữ, còn “me be” thì thiếu to.',
          ),
        },
        {
          title: 'Sau tính từ và It is',
          text: `Sau nhiều <b>tính từ</b>, ta dùng to V.
= It + be + adj + (for O) + to V
> It is easy to learn. | Nó dễ học.
> It’s hard for me to get up early. | Tôi khó dậy sớm.
> I’m happy to see you. | Tôi vui được gặp bạn.
Cũng dùng to V sau <b>too</b> và <b>enough</b>:
> He is too young to drive. | Cậu ấy còn quá nhỏ để lái xe.
! Is hard to park here. | Thiếu chủ ngữ it: It is hard to park here.`,
          check: ask(
            'It’s dangerous ___ here at night.',
            'to swim',
            ['swim', 'for swim', 'to swimming'],
            'Câu theo mẫu It is + tính từ + to V, trong đó it chỉ giữ chỗ cho việc “bơi ở đây”. Swim cần to phía trước. For chỉ thêm khi nêu người: for children to swim, và sau to là nguyên mẫu.',
          ),
        },
        {
          title: 'Sau từ để hỏi; begin, like',
          text: `Sau <b>how, what, where, when</b> trong know, show, learn, tell:
= S + V + (O) + how / what / where + to V
> I don’t know what to say. | Tôi không biết nói gì.
> Show me how to dance. | Chỉ tôi cách nhảy đi.
Vài động từ đi được với <b>cả hai</b> dạng, nghĩa gần như nhau: begin, start, like, love, hate, continue.
> It started to rain. = It started raining. | Trời bắt đầu mưa.
- Riêng <b>would like, would love</b> chỉ đi với to V.`,
          check: ask(
            'Can you tell me how ___ to the station?',
            'to get',
            ['get', 'getting', 'I get to'],
            'Sau từ để hỏi how, ta dùng to + nguyên mẫu: how to get, “cách đi đến”. Bỏ to là lỗi dịch từng chữ. Getting không đứng sau how trong mẫu này, còn “I get to” sẽ làm thừa một chữ to.',
          ),
        },
      ],
      story: {
        title: 'Vé cho hai người',
        lines: [
          ['Minh wants <b>to invite</b> Anna to the funfair.', 'Minh muốn mời Anna đi hội chợ.'],
          ['He doesn’t know what <b>to say</b>.', 'Cậu không biết phải nói gì.'],
          ['His sister tells him <b>not to worry</b>.', 'Chị cậu bảo cậu đừng lo.'],
          ['“It’s easy <b>to talk</b> to Anna. Just ask her!”', '“Nói chuyện với Anna dễ mà. Cứ hỏi đi!”'],
          ['So Minh calls Anna and asks her <b>to come</b> with him.', 'Thế là Minh gọi và rủ Anna đi cùng.'],
          ['“I would love <b>to come</b>!” Anna says.', '“Mình rất muốn đi!” Anna nói.'],
        ],
        checks: [
          ask(
            'Trong câu “asks her to come with him”, ai sẽ đến?',
            'Anna, vì her đứng ngay trước to come.',
            [
              'Minh, vì Minh là chủ ngữ của asks.',
              'Chị của Minh, vì chị vừa nói.',
              'Không ai cả, vì đây là câu phủ định.',
            ],
            'Trong mẫu ask + tân ngữ + to V, người đứng ngay trước to là người thực hiện việc đó. Her chỉ Anna nên Anna đến. Minh chỉ làm việc hỏi. Câu này không có not nên không phải phủ định.',
          ),
          ask(
            'Đổi “not to worry” thành “to worry” thì câu có nghĩa gì?',
            'Chị bảo Minh hãy lo lắng.',
            ['Chị không bảo gì Minh cả.', 'Chị hỏi Minh có lo không.', 'Nghĩa vẫn như cũ.'],
            'Not ở đây phủ định việc lo, tức là “đừng lo”. Bỏ not đi thì lời dặn thành “hãy lo”, ngược hẳn. Muốn nói chị không bảo, phải phủ định động từ tell: doesn’t tell him to worry.',
          ),
        ],
      },
      practice: [
        ask(
          'Lan wants ___ a new phone.',
          'to buy',
          ['buy', 'buying', 'buys'],
          'Sau want là to + nguyên mẫu, nên chọn to buy. Tiếng Việt nói “muốn mua” không cần từ nối, vì thế rất dễ quên to. Buying và buys đều không theo sau want ở câu này.',
        ),
        ask(
          'Chọn câu đúng.',
          'They agreed to help us.',
          ['They agreed helping us.', 'They agreed to helped us.', 'They agreed help us.'],
          'Agree đi với to V: agreed to help. Quá khứ đã chia ở agreed nên sau to vẫn là nguyên mẫu help, không phải helped. Agree không nối thẳng với V-ing hay nguyên mẫu không to.',
        ),
        ask(
          'She promised ___ late again.',
          'not to be',
          ['to don’t be', 'don’t be', 'not be to'],
          'Phủ định của to V là not đứng ngay trước to: not to be late. Don’t là trợ động từ chia theo thì nên không ghép với to. Trật tự “not be to” tách rời to khỏi động từ của nó.',
        ),
        ask(
          'The teacher told the students ___.',
          'to sit down',
          ['sit down', 'sitting down', 'that sit down'],
          'Tell theo mẫu tell + tân ngữ + to V khi bảo ai làm gì. Tân ngữ là the students, vậy theo sau là to sit down. Thiếu to hoặc dùng V-ing đều sai mẫu câu này.',
        ),
        ask(
          'Dịch: “Tôi muốn anh ấy gọi cho tôi.”',
          'I want him to call me.',
          ['I want he calls me.', 'I want that he calls me.', 'I want him call me.'],
          'Want đi với tân ngữ + to V: want him to call. Nói “want he calls” là dịch từng chữ từ tiếng Việt. Want không đi với mệnh đề that, và bỏ to trước call cũng sai.',
        ),
        ask(
          'Phần nào sai trong câu: “It is difficult find a cheap hotel here.”',
          'find',
          ['It is', 'a cheap hotel', 'here'],
          'Mẫu câu là It is + tính từ + to V, nên find cần to ở phía trước: difficult to find a cheap hotel. It is mở đầu đúng, và here đứng cuối câu chỉ nơi chốn cũng đúng.',
        ),
        ask(
          'This box is too heavy for me ___.',
          'to lift',
          ['lift', 'lifting', 'that I lift'],
          'Too + tính từ + for ai + to V nghĩa là “quá ... để ai làm được”. Vì thế ta dùng to lift. Lift và lifting không đi với too theo mẫu này, còn mệnh đề that thuộc mẫu so ... that.',
        ),
        ask(
          'I don’t know where ___ my bike.',
          'to park',
          ['park', 'parking', 'to parking'],
          'Sau từ để hỏi where có thể dùng to + nguyên mẫu, nghĩa là “nên đỗ ở đâu”. Park một mình thiếu to. Parking và to parking không đi sau where trong mẫu này.',
        ),
        ask(
          'Would you like ___ my family?',
          'to meet',
          ['meeting', 'meet', 'met'],
          'Would like chỉ đi với to V, khác với like có thể đi với V-ing. Vì vậy câu mời này cần to meet. Meet thiếu to, met là quá khứ nên không theo sau would like.',
        ),
        ask(
          'Câu nào nghĩa giống “It began to snow”?',
          'It began snowing.',
          ['It began snow.', 'It stopped snowing.', 'It began to snowing.'],
          'Begin là một trong số ít động từ đi được với cả to V lẫn V-ing mà nghĩa không đổi. “Began snow” thiếu to, “to snowing” trộn hai dạng. Stopped snowing nghĩa là tuyết ngừng rơi, trái ngược.',
        ),
        ask(
          'Lan asked Tom ___ the door.',
          'not to lock',
          ['to not locks', 'don’t lock', 'didn’t lock'],
          'Bảo ai đừng làm gì dùng ask + tân ngữ + not to V: asked Tom not to lock. Don’t và didn’t không đứng sau tân ngữ trong mẫu này. Sau to là nguyên mẫu, không có locks.',
        ),
        ask(
          '“I didn’t promise to pay.” Câu này có nghĩa gì?',
          'Tôi đã không hứa trả tiền.',
          ['Tôi đã hứa sẽ không trả tiền.', 'Tôi đã trả tiền rồi.', 'Tôi hứa và đã trả tiền.'],
          'Didn’t phủ định promise, vậy lời hứa không hề có. Muốn nói “hứa sẽ không trả”, not phải chuyển xuống trước to: I promised not to pay. Vị trí của not quyết định việc nào bị phủ định.',
        ),
        ask(
          'Vì sao câu “Is important to sleep well” sai?',
          'Vì thiếu chủ ngữ it ở đầu câu.',
          ['Vì to sleep phải là sleep.', 'Vì well phải là good.', 'Vì important cần thêm the.'],
          'Câu tiếng Anh luôn cần chủ ngữ, nên phải viết It is important to sleep well. Tiếng Việt nói “Quan trọng là ngủ ngon” không cần chủ ngữ. To sleep đúng, và well bổ nghĩa đúng cho động từ sleep.',
        ),
        ask(
          'Can you teach me ___ this machine?',
          'how to use',
          ['how use', 'how using', 'to how use'],
          'Teach + tân ngữ + how to V nghĩa là dạy ai cách làm gì. How đứng trước to use. “How use” bỏ mất to, “how using” sai dạng, còn “to how” đảo lộn trật tự.',
        ),
      ],
      tip: 'Want, hope, decide đi với to V; phủ định là not to V.',
    },
    {
      id: 'bare-infinitive',
      title: 'Động từ nguyên mẫu không to',
      english: 'Bare infinitives',
      goal: 'Bạn biết khi nào bỏ to: sau động từ khuyết thiếu, sau make, let, help và sau see, hear.',
      cards: [
        {
          title: 'Khi nào không có to?',
          text: `<b>Nguyên mẫu không to</b> (bare infinitive) là động từ để trơn: go, eat, be. Bạn đã gặp nó sau:
- trợ động từ: do, does, did, will
- động từ khuyết thiếu: can, must, should, had better
- Let’s, Why don’t we
= can / will / had better + V
> You had better stay. | Bạn nên ở lại.
> Let’s eat. | Ăn thôi.
- Ngoại lệ quen thuộc có to: ought to, have to, used to, be able to.`,
          check: ask(
            'Chọn câu đúng.',
            'We should leave now.',
            ['We should to leave now.', 'We have leave now.', 'We ought leave now.'],
            'Should nối thẳng với động từ nguyên mẫu nên câu đúng là should leave. Have to và ought to thì ngược lại, bắt buộc có to, vì vậy hai câu “have leave” và “ought leave” đều thiếu một từ.',
          ),
        },
        {
          title: 'Make: bắt, khiến',
          text: `<b>Make</b> ai làm gì là bắt ai làm, hoặc khiến điều gì xảy ra. Động từ sau tân ngữ không có to.
= S + make + O + V
> My mum makes me clean my room. | Mẹ bắt tôi dọn phòng.
> This song made her cry. | Bài hát làm cô ấy khóc.
- Chỉ make được chia theo thì, động từ sau giữ nguyên.
! He made me to wait. | Bỏ to: He made me wait.
! It made her cried. | It made her cry.`,
          check: ask(
            'The film made us ___.',
            'laugh',
            ['to laugh', 'laughed', 'laughing'],
            'Make + tân ngữ + nguyên mẫu không to: made us laugh. Quá khứ đã nằm ở made nên không viết laughed. To laugh là lỗi hay gặp, vì tell và ask dùng to còn make thì không.',
          ),
        },
        {
          title: 'Let: cho phép',
          text: `<b>Let</b> là để cho, cho phép. Cấu trúc giống make.
= S + let + O + V
> My parents let me stay up late. | Bố mẹ cho tôi thức khuya.
> Let me help you. | Để tôi giúp bạn.
- Ba dạng của let đều là <b>let</b>.
- Cùng nghĩa: <b>allow</b> + O + <b>to</b> V.
> They allowed me to go. | Họ cho phép tôi đi.
! They let me to go. | Let không có to.`,
          check: ask(
            'Dad doesn’t let me ___ his car.',
            'drive',
            ['to drive', 'driving', 'drove'],
            'Let + tân ngữ đi với nguyên mẫu không to: let me drive. To drive chỉ đúng nếu động từ là allow: doesn’t allow me to drive. Driving và drove không dùng sau let me.',
          ),
        },
        {
          title: 'Help và have',
          text: `Sau <b>help</b>, có to hay không đều đúng, không to thường gặp hơn.
= help + O + (to) V
> Nam helped me carry the bags. | Nam giúp tôi xách túi.
> Nam helped me to carry the bags. | Nam giúp tôi xách túi.
<b>Have</b> ai làm gì là nhờ, giao việc cho ai, thường vì đó là phần việc của họ.
= have + O + V
> I’ll have Tom call you. | Tôi sẽ bảo Tom gọi cho bạn.
! She helped me carrying it. | She helped me carry it.`,
          check: ask(
            'Could you help me ___ my glasses?',
            'find',
            ['finding', 'found', 'for find'],
            'Sau help + tân ngữ là nguyên mẫu, có hoặc không có to: help me find hay help me to find. V-ing không theo sau help me. Found là quá khứ, và for không đứng trước động từ để trơn.',
          ),
        },
        {
          title: 'See, hear: V hay V-ing?',
          text: `Sau <b>see, hear, watch, feel, notice</b> + tân ngữ:
= see + O + V (thấy trọn việc)
= see + O + V-ing (thấy lúc đang diễn ra)
> I saw him cross the road. | Tôi thấy anh ấy đi hết qua đường.
> I saw him crossing the road. | Tôi thấy anh ấy đang qua đường.
- Không dùng to, và động từ sau không chia theo thì.
! I heard her to sing. | I heard her sing. / I heard her singing.
! I saw him fell. | I saw him fall.`,
          check: ask(
            'I heard him ___ my name twice.',
            'call',
            ['to call', 'called', 'calls'],
            'Hear + tân ngữ + nguyên mẫu không to dùng khi nghe trọn sự việc, ở đây là gọi hai lần. Hear không đi với to V. Thì quá khứ đã có ở heard nên call không thêm -ed, cũng không thêm -s.',
          ),
        },
      ],
      story: {
        title: 'Ngôi nhà ma',
        lines: [
          [
            'At first, Lan’s mother didn’t let her <b>go</b> into the ghost house.',
            'Lúc đầu mẹ Lan không cho Lan vào nhà ma.',
          ],
          ['“It will make you <b>scream</b>,” she said.', '“Con sẽ hét lên cho xem,” mẹ nói.'],
          ['But Nam helped Lan <b>change</b> her mother’s mind.', 'Nhưng Nam giúp Lan thuyết phục được mẹ.'],
          ['Inside, they heard a door <b>close</b>.', 'Bên trong, hai bạn nghe tiếng cửa đóng lại.'],
          [
            'Then they saw something white <b>moving</b> in the dark.',
            'Rồi hai bạn thấy cái gì trắng trắng đang chuyển động trong bóng tối.',
          ],
          [
            'It was only a cat, but it made Nam <b>jump</b>!',
            'Đó chỉ là con mèo, nhưng nó làm Nam giật nảy mình!',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “saw something white moving” mà không phải “move”?',
            'Vì họ thấy lúc nó đang chuyển động dở dang.',
            [
              'Vì sau something luôn là V-ing.',
              'Vì saw không bao giờ đi với nguyên mẫu.',
              'Vì câu ở thì hiện tại tiếp diễn.',
            ],
            'See + tân ngữ + V-ing tả một cảnh đang diễn ra khi ta nhìn thấy. See vẫn đi được với nguyên mẫu nếu ta thấy trọn việc, như they heard a door close ở câu trước. Câu này kể quá khứ, không phải hiện tại.',
          ),
          ask(
            'Thay let bằng allow trong câu đầu, câu nào đúng?',
            'Her mother didn’t allow her to go.',
            [
              'Her mother didn’t allow her go.',
              'Her mother didn’t allow her going.',
              'Her mother didn’t allowed her to go.',
            ],
            'Allow có nghĩa như let nhưng mẫu câu khác: allow + tân ngữ + to V. “Allow her go” áp mẫu của let vào allow. Sau didn’t phải là nguyên mẫu allow, không phải allowed.',
          ),
        ],
      },
      practice: [
        ask(
          'My boss made me ___ until eight.',
          'stay',
          ['to stay', 'staying', 'stayed'],
          'Make + tân ngữ đi với nguyên mẫu không to, nên câu đúng là made me stay. Dù chuyện đã xảy ra, chỉ made mang dấu hiệu quá khứ. To stay hợp với động từ khác như told me to stay.',
        ),
        ask(
          'Please let me ___.',
          'explain',
          ['to explain', 'explaining', 'explained'],
          'Let + tân ngữ + nguyên mẫu: let me explain, “để tôi giải thích”. Let không bao giờ kèm to sau tân ngữ. Explaining và explained cũng không theo sau let me.',
        ),
        ask(
          'Chọn câu đúng.',
          'She let the children play outside.',
          [
            'She let the children to play outside.',
            'She letted the children play outside.',
            'She let the children played outside.',
          ],
          'Quá khứ của let vẫn là let, không có dạng letted. Sau tân ngữ the children là nguyên mẫu không to: play. To play thuộc mẫu của allow, còn played thì chia thì thừa.',
        ),
        ask(
          'You had better ___ a coat.',
          'take',
          ['to take', 'taking', 'took'],
          'Had better thuộc nhóm đi với nguyên mẫu không to, giống should. Vì vậy ta nói had better take. Chữ had không biến câu thành quá khứ, nên took cũng sai.',
        ),
        ask(
          'Phần nào sai trong câu: “The news made him to feel happy.”',
          'to feel',
          ['The news', 'made', 'happy'],
          'Sau make + tân ngữ không có to, nên phải là made him feel happy. The news là danh từ không đếm được, đúng làm chủ ngữ. Happy là tính từ đứng sau feel, cũng đúng.',
        ),
        ask(
          'The teacher allowed us ___ our phones.',
          'to use',
          ['use', 'using', 'used'],
          'Allow khác let ở chỗ cần to: allowed us to use. Nếu đổi thành let, câu sẽ là let us use. Using và used không đứng sau mẫu allow + tân ngữ.',
        ),
        ask(
          'Tom helped his grandmother ___ the stairs.',
          'climb',
          ['climbing', 'climbed', 'climbs'],
          'Help + tân ngữ + nguyên mẫu: helped his grandmother climb, cũng có thể thêm to. V-ing không dùng sau mẫu này. Climbed và climbs đã chia, trong khi thì của câu đã thể hiện ở helped.',
        ),
        ask(
          'Did you see him ___ from his bike a moment ago?',
          'fall',
          ['fell', 'to fall', 'falls'],
          'See + tân ngữ + nguyên mẫu không to dùng khi thấy trọn sự việc. A moment ago khiến bạn muốn viết fell, nhưng quá khứ đã nằm ở did. See không đi với to V trong mẫu này.',
        ),
        ask(
          'Câu nào nói rằng khi tôi nhìn thì Mai vẫn đang nhảy dở?',
          'I saw Mai dancing.',
          ['I saw Mai dance the whole song.', 'I saw Mai to dance.', 'I saw Mai danced.'],
          'V-ing sau see + tân ngữ tả hành động đang diễn ra khi ta nhìn. “Dance the whole song” là thấy trọn từ đầu đến cuối. To dance và danced đều sai cấu trúc sau saw Mai.',
        ),
        ask(
          'Dịch: “Bố mẹ bắt tôi học tiếng Anh.”',
          'My parents make me study English.',
          [
            'My parents make me to study English.',
            'My parents let me study English.',
            'My parents make me studying English.',
          ],
          '“Bắt” là make + tân ngữ + nguyên mẫu: make me study. Let nghĩa là cho phép, làm đổi hẳn nghĩa câu. To study và studying không theo sau make me.',
        ),
        ask(
          'I’ll have my assistant ___ you the details.',
          'send',
          ['to send', 'sends', 'sent to'],
          'Have + người + nguyên mẫu nghĩa là giao cho ai làm gì: have my assistant send. Mẫu này giống make và let, không có to. Sends và sent đã chia nên không đứng ở đây.',
        ),
        ask(
          'Câu nào cùng nghĩa với “They don’t allow visitors to smoke”?',
          'They don’t let visitors smoke.',
          [
            'They don’t let visitors to smoke.',
            'They don’t make visitors smoke.',
            'They let visitors not smoking.',
          ],
          'Allow + O + to V chuyển thành let + O + V, phải bỏ to. Make có nghĩa là bắt buộc nên “don’t make” là “không bắt khách hút”, khác nghĩa. Smoking không theo sau let visitors.',
        ),
        ask(
          'Từ nào điền được vào câu: “I ___ him to wait.”',
          'told',
          ['made', 'let', 'saw'],
          'Chỉ told đi với tân ngữ + to V: told him to wait. Made và let đòi nguyên mẫu không to: made him wait, let him wait. Saw đi với wait hoặc waiting, cũng không có to.',
        ),
        ask(
          'Vì sao câu “It made her cried” sai?',
          'Vì động từ sau make + tân ngữ không chia thì.',
          ['Vì made phải đổi thành make.', 'Vì her phải đổi thành she.', 'Vì phải thêm to: made her to cry.'],
          'Thì của câu chỉ thể hiện một lần, ở made, nên động từ sau giữ nguyên mẫu: It made her cry. Her đúng vì là tân ngữ của made. Thêm to cũng sai, make không dùng to ở mẫu này.',
        ),
      ],
      tip: 'Make, let + O + V không to; allow, tell, ask + O + to V.',
    },
    {
      id: 'meaning-change',
      title: 'Stop, remember, try',
      english: 'Gerund or infinitive: change in meaning',
      goal: 'Bạn chọn đúng V-ing hay to V khi hai dạng cho hai nghĩa khác nhau.',
      cards: [
        {
          title: 'Hai dạng, hai nghĩa: stop',
          text: `Một số động từ đi được với cả V-ing và to V nhưng <b>nghĩa đổi</b>.
= stop + V-ing (thôi không làm nữa)
= stop + to V (dừng lại để làm)
> He stopped smoking. | Anh ấy đã bỏ hút thuốc.
> He stopped to smoke. | Anh ấy dừng lại để hút thuốc.
- V-ing thường là việc <b>đã có</b>, to V là việc <b>đến sau</b>. Mẹo này đúng với cả remember và forget.
! Stop to talk, please! | Muốn bảo im lặng: Stop talking, please!`,
          check: ask(
            'We were tired, so we stopped ___ a rest.',
            'to have',
            ['having', 'have', 'had'],
            'Vì mệt nên họ dừng lại để nghỉ. Mục đích của việc dừng là to have a rest. “Stopped having a rest” nghĩa là thôi không nghỉ nữa, trái với lý do we were tired.',
          ),
        },
        {
          title: 'Remember',
          text: `Hỏi: nhớ trước hay làm trước?
= remember + to V (nhớ để làm, chưa làm)
= remember + V-ing (nhớ là đã làm)
> Remember to lock the door. | Nhớ khoá cửa nhé.
> I remember locking the door. | Tôi nhớ là đã khoá cửa rồi.
- Lời dặn dò luôn dùng to V.
- Phủ định của lời dặn thường là <b>Don’t forget to</b> + V.
! Remember calling me tomorrow. | Việc chưa làm: Remember to call me tomorrow.`,
          check: ask(
            'Remember ___ your tickets tonight. You can’t get in without them.',
            'to bring',
            ['bringing', 'bring', 'brought'],
            'Đây là lời dặn cho việc chưa xảy ra (tonight), nên dùng remember to bring. Remember bringing có nghĩa là nhớ lại mình đã mang rồi. Bring và brought không nối trực tiếp với remember.',
          ),
        },
        {
          title: 'Forget và regret',
          text: `= forget + to V (quên không làm)
= never forget + V-ing (không quên việc đã qua)
> I forgot to call her. | Tôi quên gọi cho cô ấy.
> I’ll never forget meeting him. | Tôi sẽ không quên lần gặp anh ấy.
= regret + V-ing (tiếc việc đã làm)
= regret + to say / tell (rất tiếc phải báo)
> I regret buying this car. | Tôi hối hận vì đã mua chiếc xe này.
> We regret to say the show is off. | Rất tiếc phải báo buổi diễn bị huỷ.`,
          check: ask(
            'Nam regrets ___ school at sixteen. He wants to study again now.',
            'leaving',
            ['to leave', 'leave', 'left'],
            'Nam tiếc một việc đã làm từ năm mười sáu tuổi, nên dùng regret + V-ing. Regret to thường chỉ đi với say, tell để báo tin buồn. Leave và left không theo sau regrets được.',
          ),
        },
        {
          title: 'Try',
          text: `= try + to V (cố gắng, có khi không được)
= try + V-ing (làm thử xem có tác dụng không)
> I tried to open the box, but I couldn’t. | Tôi đã cố mở cái hộp nhưng không được.
> My phone is slow. Try turning it off. | Điện thoại chậm à? Thử tắt đi xem.
- Cố làm một việc khó: to V.
- Thử một cách giải quyết, việc đó tự nó dễ: V-ing.
- Phủ định: <b>try not to</b> + V.
> Try not to be late. | Cố đừng đến muộn.`,
          check: ask(
            'She tried ___ the heavy box, but she wasn’t strong enough.',
            'to lift',
            ['lift', 'lifted', 'to lifting'],
            'Hộp nặng, cô ấy gắng sức mà không được, nên đây là try + to V, nghĩa là cố gắng. Lift và lifted không nối thẳng với tried. Sau to là nguyên mẫu, không phải lifting.',
          ),
        },
        {
          title: 'Go on, mean, need',
          text: `# Dạng | Nghĩa
# go on + V-ing | tiếp tục việc đang làm
# go on + to V | chuyển sang việc khác
# mean + to V | có ý định
# mean + V-ing | có nghĩa là, kéo theo
# need + V-ing | cần được (làm)
> Sorry, I didn’t mean to hurt you. | Xin lỗi, tôi không cố ý làm bạn đau.
> This job means working at night. | Việc này đồng nghĩa với làm đêm.
> The car needs washing. | Xe cần được rửa.`,
          check: ask(
            'Sorry! I didn’t mean ___ your coffee.',
            'to spill',
            ['spilling', 'spill', 'spilled'],
            'Người nói xin lỗi vì không cố ý, vậy mean mang nghĩa “có ý định” và đi với to V. Mean + V-ing nghĩa là “kéo theo việc gì”, không hợp với lời xin lỗi này.',
          ),
        },
      ],
      story: {
        title: 'Chiếc chìa khoá',
        lines: [
          [
            'Tom and Anna were driving home and stopped <b>to buy</b> some water.',
            'Tom và Anna đang lái xe về nhà thì dừng lại mua nước.',
          ],
          [
            '“Did you remember <b>to lock</b> the house?” Anna asked.',
            '“Anh có nhớ khoá nhà không?” Anna hỏi.',
          ],
          [
            '“Yes, I remember <b>locking</b> it. It was raining.”',
            '“Có, anh nhớ là đã khoá. Lúc đó trời đang mưa.”',
          ],
          [
            'But at home, Tom couldn’t find the key. He had forgotten <b>to take</b> it from the shop.',
            'Nhưng về đến nhà, Tom không tìm thấy chìa khoá. Anh đã quên cầm nó ở cửa hàng.',
          ],
          ['He tried <b>to open</b> a window, but he couldn’t.', 'Anh cố mở cửa sổ nhưng không được.'],
          [
            '“Stop <b>worrying</b>. Try <b>calling</b> the shop,” Anna said.',
            '“Đừng lo nữa. Thử gọi cho cửa hàng xem,” Anna nói.',
          ],
        ],
        checks: [
          ask(
            'Vì sao Anna hỏi “remember to lock” nhưng Tom đáp “remember locking”?',
            'Anna hỏi có nhớ làm việc đó không, Tom kể ký ức về việc đã làm.',
            [
              'Anna dùng hiện tại, Tom dùng quá khứ, nghĩa như nhau.',
              'Câu hỏi luôn dùng to V, câu trả lời luôn dùng V-ing.',
              'Tom chưa khoá cửa, còn Anna đã khoá.',
            ],
            'Remember to V là không quên làm một việc cần làm. Remember V-ing là trong đầu còn hình ảnh việc đã xảy ra, vì thế Tom kể thêm trời đang mưa. Khác biệt nằm ở nghĩa, không phải ở câu hỏi hay câu đáp.',
          ),
          ask(
            'Nếu câu đầu là “stopped buying water” thì nghĩa là gì?',
            'Họ không mua nước nữa.',
            ['Họ dừng xe để mua nước.', 'Họ quên mua nước.', 'Họ định mua nước ngày mai.'],
            'Stop + V-ing nghĩa là chấm dứt chính việc đó, tức là thôi mua nước. Muốn nói dừng xe với mục đích mua, phải là stopped to buy như trong truyện. Cả hai đều không nói gì về việc quên hay ngày mai.',
          ),
        ],
      },
      practice: [
        ask(
          'Please stop ___! The baby is sleeping.',
          'shouting',
          ['to shout', 'shout', 'shouted'],
          'Em bé đang ngủ nên người nói muốn việc la hét chấm dứt: stop + V-ing. Stop to shout lại nghĩa là dừng việc khác để hét, vô lý ở đây. Shout và shouted không theo sau stop.',
        ),
        ask(
          'I was hungry, so I stopped ___ a sandwich.',
          'to buy',
          ['buying', 'buy', 'bought'],
          'I was hungry là lý do dừng lại, và mua bánh là mục đích, nên dùng stopped to buy. Stopped buying có nghĩa là thôi không mua nữa, không hợp với người đang đói.',
        ),
        ask(
          'Don’t forget ___ the lights when you leave.',
          'to turn off',
          ['turning off', 'turn off', 'turned off'],
          'Lời dặn về việc sắp phải làm dùng forget + to V. Turning off sau forget chỉ nói về ký ức đã qua, thường gặp trong never forget. Dạng để trơn turn off thiếu to.',
        ),
        ask(
          'I remember ___ this film when I was a child. I cried a lot.',
          'watching',
          ['to watch', 'watch', 'watched to'],
          'When I was a child và I cried cho thấy việc xem đã xảy ra và nay được nhớ lại, nên dùng remember + V-ing. Remember to watch nói về việc cần nhớ để làm, chưa diễn ra.',
        ),
        ask(
          '“He stopped to talk to me.” Chuyện gì đã xảy ra?',
          'Anh ấy dừng lại rồi nói chuyện với tôi.',
          [
            'Anh ấy không nói chuyện với tôi nữa.',
            'Anh ấy quên nói chuyện với tôi.',
            'Anh ấy cố nói với tôi nhưng không được.',
          ],
          'To talk nêu mục đích của việc dừng, nên cuộc nói chuyện diễn ra sau khi dừng. Nghĩa “không nói nữa” phải là stopped talking. Ý quên cần forgot, còn ý cố mà không được cần tried.',
        ),
        ask(
          'If the door doesn’t open, try ___ it.',
          'pushing',
          ['pushed', 'push', 'to pushing'],
          'Người nói gợi ý một cách làm thử xem cửa có mở không, vậy là try + V-ing. Push và pushed không nối trực tiếp với try ở mẫu này, còn “to pushing” trộn lẫn hai dạng.',
        ),
        ask(
          'Câu nào nghĩa là “Tôi quên khoá cửa”?',
          'I forgot to lock the door.',
          ['I forgot locking the door.', 'I forgot lock the door.', 'I forgot to locked the door.'],
          'Quên làm một việc cần làm là forget + to V. Forgot locking có nghĩa là đã khoá mà không còn nhớ. Lock thiếu to, còn sau to động từ phải ở nguyên mẫu, không thêm -ed.',
        ),
        ask(
          'Phần nào sai trong câu: “I’ll never forget to see the sea for the first time last year.”',
          'to see',
          ['I’ll never forget', 'the sea', 'last year'],
          'Việc ngắm biển đã xảy ra vào last year, nên đây là ký ức và phải dùng never forget seeing. To see chỉ hợp với việc sắp phải làm. I’ll never forget là cách mở đầu bình thường.',
        ),
        ask(
          'We regret ___ you that the ride is closed tonight.',
          'to tell',
          ['telling to', 'tell', 'told'],
          'Khi báo tin không vui một cách trang trọng, ta dùng regret to tell hoặc regret to say. Tell và told không theo sau regret. Telling dùng để hối hận vì đã kể, và cũng không đi với to rồi mới đến you.',
        ),
        ask(
          'Dịch: “Tôi hối hận vì đã nói điều đó.”',
          'I regret saying that.',
          ['I regret to say that.', 'I regret say that.', 'I regret said that.'],
          'Hối hận về việc đã làm là regret + V-ing: regret saying. Regret to say nghĩa là “rất tiếc phải nói”, dùng trước khi báo tin buồn. Say và said không nối thẳng với regret.',
        ),
        ask(
          'Your shoes are dirty. They need ___.',
          'cleaning',
          ['clean', 'cleans', 'be cleaned'],
          'Đôi giày không tự làm mà cần được làm sạch, nên need + V-ing mang nghĩa “cần được”. Clean và cleans không nối thẳng với need, còn “be cleaned” thiếu to ở phía trước.',
        ),
        ask(
          'He worked in a shop for ten years, then went on ___ his own business.',
          'to open',
          ['opening of', 'open', 'opened'],
          'Sau mười năm làm ở cửa hàng, ông chuyển sang một việc mới, vậy là go on + to V. Go on + V-ing nói về tiếp tục việc cũ. Open và opened không đứng thẳng sau went on.',
        ),
        ask(
          'Taking the early train means ___ at five.',
          'getting up',
          ['to get up', 'get up', 'got up'],
          'Mean ở đây nghĩa là “đồng nghĩa với, kéo theo”: đi chuyến sớm thì phải dậy lúc năm giờ. Nghĩa này đi với V-ing. Mean to V nói về ý định của người, mà chủ ngữ ở đây là một việc.',
        ),
        ask(
          'Vì sao trong “Try not to cry”, not đứng trước to?',
          'Vì not phủ định việc khóc, theo mẫu not to V.',
          ['Vì try là động từ khuyết thiếu.', 'Vì câu này ở thì quá khứ.', 'Vì cry là danh từ.'],
          'Phủ định của to V luôn là not to + nguyên mẫu, nên câu có nghĩa “cố đừng khóc”. Try là động từ thường, không phải khuyết thiếu. Câu mệnh lệnh này nói về hiện tại, cry vẫn là động từ.',
        ),
      ],
      tip: 'Với stop, remember, forget: V-ing nhìn về việc đã có, to V nhìn về việc đến sau.',
    },
    {
      id: 'purpose',
      title: 'Nói mục đích: để làm gì',
      english: 'Expressing purpose',
      goal: 'Bạn trả lời được câu hỏi “để làm gì” bằng to V, in order to và for.',
      cards: [
        {
          title: 'To V nghĩa là “để”',
          text: `Muốn nói <b>để làm gì</b>, tiếng Anh chỉ cần to + nguyên mẫu.
= S + V + O + to V (mục đích)
> I went out to buy bread. | Tôi ra ngoài để mua bánh mì.
> She called to say thank you. | Cô ấy gọi để cảm ơn.
- To V có thể đứng đầu câu, khi đó thêm dấu phẩy: To stay healthy, eat well.
! I went out for buy bread. | For không đứng trước động từ. Dùng to buy.
! I came here for to study. | Bỏ for: to study.`,
          check: ask(
            'He went to the station ___ his friend.',
            'to meet',
            ['for meet', 'for to meet', 'meet'],
            'Gặp bạn là mục đích của việc ra ga, nên dùng to + nguyên mẫu: to meet. For meet và for to meet là lỗi do dịch chữ “để” thành for. Bỏ cả hai thì hai động từ đứng trơ cạnh nhau.',
          ),
        },
        {
          title: 'For + danh từ',
          text: `Mục đích là một <b>danh từ</b> thì dùng <b>for</b>, là <b>động từ</b> thì dùng <b>to</b>.
= for + danh từ
= to + V
# Danh từ | Động từ
# for a walk | to walk
# for lunch | to have lunch
# for some milk | to buy some milk
> We stopped for a coffee. | Chúng tôi dừng lại uống cà phê.
> We stopped to drink coffee. | Chúng tôi dừng lại để uống cà phê.`,
          check: ask(
            'Let’s go to the café ___ a drink.',
            'for',
            ['to', 'in order to', 'for to'],
            'Có mạo từ a đứng trước nên drink ở đây là danh từ, và mục đích là danh từ thì dùng for. To hoặc in order to phải đi với động từ: to have a drink. For to không tồn tại.',
          ),
        },
        {
          title: 'In order to, so as to',
          text: `<b>In order to</b> và <b>so as to</b> cũng nghĩa là “để”, trang trọng và rõ hơn to.
= in order (not) to + V
= so as (not) to + V
> We left early in order to avoid traffic. | Chúng tôi đi sớm để tránh kẹt xe.
> He spoke quietly so as not to wake the baby. | Anh ấy nói khẽ để khỏi làm em bé thức.
- Mục đích <b>phủ định</b>: dùng in order not to, so as not to.
! I ran not to be late. | Nói rõ hơn: I ran so as not to be late.`,
          check: ask(
            'She wrote the number down ___ forget it.',
            'in order not to',
            ['to not in order', 'in order to don’t', 'for not'],
            'Mục đích phủ định “để không quên” viết là in order not to + nguyên mẫu, với not đứng ngay trước to. Don’t không ghép vào cụm này. For không đi với động từ nguyên mẫu forget.',
          ),
        },
        {
          title: 'For + V-ing: công dụng',
          text: `Để nói <b>một đồ vật dùng làm gì</b>, ta dùng for + V-ing.
= S (đồ vật) + be + for + V-ing
> This knife is for cutting bread. | Con dao này dùng để cắt bánh mì.
> What’s this button for? | Nút này để làm gì?
- Mục đích của <b>một người</b> trong một lần làm: dùng to V.
> I used a knife to cut the bread. | Tôi dùng dao để cắt bánh.
! I went there for learning English. | Mục đích của người: to learn English.`,
          check: ask(
            'This machine is for ___ popcorn.',
            'making',
            ['make', 'to make', 'made'],
            'For là giới từ, và câu nói về công dụng của máy, nên động từ thêm -ing: for making. Nguyên mẫu make hay to make không đứng sau for. Made là dạng quá khứ, cũng không hợp sau giới từ.',
          ),
        },
        {
          title: 'Hỏi mục đích, danh từ + to V',
          text: `Hỏi mục đích bằng <b>Why</b> hoặc <b>What ... for?</b> Có thể đáp gọn bằng To V.
> Why did you go out? To get some air. | Sao bạn ra ngoài? Để hít thở chút.
> What do you need it for? | Bạn cần nó để làm gì?
To V còn đứng sau danh từ, nói danh từ đó <b>để làm gì</b>:
= danh từ / something + to V
> I need something to eat. | Tôi cần gì đó để ăn.
> We have a lot of work to do. | Chúng tôi có nhiều việc phải làm.`,
          check: ask(
            'I’m thirsty. Can I have something ___?',
            'to drink',
            ['drink', 'for drink', 'drinking'],
            'Sau something ta dùng to V để nói nó dùng làm gì: something to drink, “gì đó để uống”. Drink thiếu to. For drink là lỗi ghép for với động từ, còn drinking không mang nghĩa mục đích.',
          ),
        },
      ],
      story: {
        title: 'Chuẩn bị cho đêm hội',
        lines: [
          ['Mai got up early <b>to help</b> her uncle at the funfair.', 'Mai dậy sớm để giúp chú ở hội chợ.'],
          [
            'They went to the market <b>for sugar</b> and paper bags.',
            'Hai chú cháu ra chợ mua đường và túi giấy.',
          ],
          [
            '“This machine is <b>for making</b> candy floss,” her uncle said.',
            '“Máy này dùng để làm kẹo bông,” chú nói.',
          ],
          ['“Wear gloves <b>so as not to burn</b> your hands.”', '“Đeo găng vào để khỏi bỏng tay.”'],
          [
            'At six, people stood in line <b>to buy</b> candy floss.',
            'Sáu giờ, mọi người xếp hàng mua kẹo bông.',
          ],
          ['Mai was so busy that she had no time <b>to eat</b>!', 'Mai bận đến mức không có thời gian ăn!'],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng for mà không dùng to?',
            'Vì theo sau là danh từ sugar, không phải động từ.',
            [
              'Vì câu ở thì quá khứ.',
              'Vì sugar là danh từ không đếm được nên không đi với to.',
              'Vì mục đích này là phủ định.',
            ],
            'Mục đích là danh từ thì đi với for, là động từ thì đi với to: có thể nói went to the market to buy sugar. Đếm được hay không, hoặc câu ở thì nào, đều không ảnh hưởng.',
          ),
          ask(
            'Nếu viết “so as to burn your hands” thì sao?',
            'Thành “để làm bỏng tay”, ngược với ý chú.',
            ['Nghĩa không đổi.', 'Câu thành câu hỏi.', 'Thành lời kể về quá khứ.'],
            'Not trong so as not to phủ định mục đích, nghĩa là “để khỏi”. Bỏ not, câu lại nói rằng đeo găng nhằm làm bỏng tay. Vì vậy vị trí và sự có mặt của not rất quan trọng.',
          ),
        ],
      },
      practice: [
        ask(
          'I turned on the light ___ my book.',
          'to read',
          ['for read', 'read', 'for to read'],
          'Bật đèn nhằm mục đích đọc sách, nên dùng to + nguyên mẫu: to read. For không đứng trước động từ nguyên mẫu hay to V. Để read một mình thì mất ý “để” và sai ngữ pháp.',
        ),
        ask(
          'We went to the park ___ a picnic.',
          'for',
          ['to', 'so as to', 'in order to'],
          'A picnic là danh từ, vì có mạo từ a đứng trước, nên mục đích dùng for. To, so as to và in order to đều đòi động từ theo sau, ví dụ to have a picnic.',
        ),
        ask(
          'Chọn câu đúng.',
          'She is saving money to buy a house.',
          [
            'She is saving money for buy a house.',
            'She is saving money for to buy a house.',
            'She is saving money buy a house.',
          ],
          'Mục đích là hành động mua nhà nên viết to buy a house. For chỉ đi với danh từ, như for a house. For to là lỗi ghép thừa, còn bỏ hẳn từ nối thì hai động từ không gắn với nhau được.',
        ),
        ask(
          'Phần nào sai trong câu: “Nam came to Ha Noi for study at university.”',
          'for study',
          ['came', 'to Ha Noi', 'at university'],
          'Study ở đây là động từ, mục đích của Nam, nên cần to study. To Ha Noi là giới từ chỉ nơi đến, vẫn đúng dù ngay sau đó lại có to V. At university là cụm nơi chốn đúng.',
        ),
        ask(
          'Take a map so as ___ get lost.',
          'not to',
          ['to not', 'don’t', 'not'],
          'Mục đích phủ định dùng so as not to + nguyên mẫu, nghĩa là “để khỏi lạc”. Not đứng ngay trước to trong cụm này. Don’t không ghép với so as, và chỉ có not thì thiếu to.',
        ),
        ask(
          'These scissors are for ___ paper.',
          'cutting',
          ['cut', 'to cut', 'cuts'],
          'Câu nói công dụng của cây kéo, dùng mẫu be for + V-ing: for cutting. Vì for là giới từ nên cut, to cut hay cuts đều không thể theo sau nó.',
        ),
        ask(
          'Why did Tom go to the shop? ___ some eggs.',
          'To get',
          ['For get', 'Get', 'Got'],
          'Trả lời Why về mục đích có thể đáp gọn bằng to V: To get some eggs. For đi thẳng với danh từ (For some eggs), không đi với get. Get và got không nêu được ý “để”.',
        ),
        ask(
          'I have three emails ___ before lunch.',
          'to write',
          ['write', 'for write', 'written to'],
          'To V đứng sau danh từ để nói việc cần làm với nó: three emails to write, ba email phải viết. Write thiếu to. For không đi với động từ nguyên mẫu nên for write cũng sai.',
        ),
        ask(
          'Đầu câu nào đúng: “___ good marks, you need to study every day.”',
          'To get',
          ['Get', 'For get', 'Got'],
          'Mục đích đặt lên đầu câu vẫn là to V, sau đó có dấu phẩy: To get good marks. Get ở đầu câu biến thành mệnh lệnh và không nối được với vế sau. For không đi với động từ nguyên mẫu.',
        ),
        ask(
          'Dịch: “Cái này dùng để làm gì?”',
          'What is this for?',
          ['What is this to?', 'For what this is?', 'What this is for?'],
          'Hỏi công dụng dùng What ... for? với for ở cuối câu và is đảo lên trước this. “What this is for?” giữ trật tự câu kể nên sai trong câu hỏi trực tiếp. To không thay được for ở đây.',
        ),
        ask(
          'Câu nào cùng nghĩa với “He ran to catch the bus”?',
          'He ran in order to catch the bus.',
          [
            'He ran in order catch the bus.',
            'He ran for catch the bus.',
            'He ran so as not to catch the bus.',
          ],
          'In order to là cách nói đầy đủ của to chỉ mục đích, và phải có to trước catch. For không đi với động từ nguyên mẫu. So as not to lại mang nghĩa ngược: chạy để khỏi bắt được xe.',
        ),
        ask(
          'Lan went to Da Nang ___ her grandparents.',
          'to visit',
          ['for visiting', 'for visit', 'visit'],
          'Mục đích của một người trong một chuyến đi dùng to V: to visit. For + V-ing dành cho công dụng của đồ vật, không nói về ý định của Lan. For visit và visit đều sai dạng.',
        ),
        ask(
          'Is there anything interesting ___ on TV tonight?',
          'to watch',
          ['watch', 'for watch', 'to watching'],
          'Sau anything + tính từ, ta thêm to V để nói nó dùng làm gì: anything interesting to watch. Watch thiếu to, for watch ghép sai giới từ với động từ, và sau to này không dùng đuôi -ing.',
        ),
        ask(
          'Vì sao câu “We use this room for meetings” dùng for?',
          'Vì meetings là danh từ.',
          [
            'Vì use luôn đi với for.',
            'Vì meetings là động từ thêm -ing.',
            'Vì câu nói về mục đích phủ định.',
          ],
          'Meetings có -s số nhiều nên là danh từ “các cuộc họp”, vì vậy mục đích dùng for. Nếu là động từ, ta nói use this room to meet clients, tức là use cũng đi được với to V.',
        ),
      ],
      tip: 'Để + động từ là to V, để + danh từ là for.',
    },
  ],
});
