/* B.VI: Quá khứ tiếp diễn */
defineChapter('tenses', {
  id: 'past-continuous-tense',
  title: 'Quá khứ tiếp diễn',
  blurb: 'Việc đang dở tại một lúc đã qua.',
  lessons: [
    {
      id: 'past-continuous',
      title: 'Đang diễn ra lúc đó',
      english: 'Past continuous',
      goal: 'Bạn tả được một việc đang diễn ra tại một thời điểm trong quá khứ bằng was, were và V-ing.',
      cards: [
        {
          title: 'Việc đang dở dang lúc đó',
          text: `Quá khứ tiếp diễn nói về việc <b>đang diễn ra</b> tại một lúc trong quá khứ, giống “lúc đó đang” trong tiếng Việt. Việc bắt đầu trước lúc đó và chưa xong ở lúc đó.
> At eight last night, I was cooking. | Tám giờ tối qua tôi đang nấu ăn.
> They were sleeping at that time. | Lúc đó họ đang ngủ.
So với hiện tại tiếp diễn, chỉ có be thay đổi: am, is thành was, are thành were.
! At eight last night, I am cooking. | Mốc đã qua nên dùng was cooking.`,
          check: ask(
            'At ten last night, I ___.',
            'was sleeping',
            ['am sleeping', 'was sleep', 'were sleeping'],
            'Ten last night là một điểm đã qua và việc ngủ đang diễn ra lúc đó, nên dùng was sleeping. “Was sleep” thiếu -ing, còn were không đi với I.',
          ),
        },
        {
          title: 'Cách tạo câu',
          text: `Luôn cần đủ hai phần: be ở quá khứ và V-ing (động từ thêm -ing).
= S + was / were + V-ing
# Chủ ngữ | Ví dụ
# I, he, she, it | was working
# you, we, they | were working
Cách viết V-ing giống hiện tại tiếp diễn: make, making; run, running; lie, lying.
! She cooking at six. | Thiếu was.
! She was cook at six. | Thiếu -ing.`,
          check: ask(
            'The children ___ in the garden at five yesterday.',
            'were playing',
            ['was playing', 'playing', 'were play'],
            'The children là số nhiều nên be là were, sau đó là playing. Chỉ có playing thì thiếu be, chỉ có were play thì thiếu -ing.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Be làm phủ định và câu hỏi, V-ing giữ nguyên.
= S + wasn’t / weren’t + V-ing
= Was / Were + S + V-ing?
> He wasn’t listening. | Lúc đó anh ấy không lắng nghe.
> Were you working? No, I wasn’t. | Lúc đó bạn đang làm việc à? Không.
> What were you doing at nine? | Lúc chín giờ bạn đang làm gì?
! Did you working? | Có V-ing thì hỏi bằng was, were.`,
          check: ask(
            'What ___ at nine last night?',
            'were you doing',
            ['did you doing', 'you were doing', 'was you doing'],
            'Câu hỏi đưa were lên trước you và giữ doing. Did không đi với V-ing. “You were doing” là trật tự câu kể, còn you không đi với was.',
          ),
        },
        {
          title: 'Khi nào dùng',
          text: `Ba cách dùng chính:
- Tại một điểm: at 8 p.m. yesterday, at that time, this time last week.
- Tả khung cảnh đầu câu chuyện.
- Hai việc cùng diễn ra song song, thường nối bằng <b>while</b> (trong khi).
> It was raining and people were running. | Trời đang mưa và mọi người đang chạy.
> While I was cooking, Tom was cleaning. | Trong khi tôi nấu ăn thì Tom dọn dẹp.`,
          check: ask(
            'This time last week, we ___ on the beach.',
            'were lying',
            ['was lying', 'are lying', 'were lie'],
            'This time last week nghĩa là đúng giờ này tuần trước, một điểm mà việc đang dở dang, nên dùng were lying. We không đi với was, còn “were lie” thiếu -ing.',
          ),
        },
        {
          title: 'Trường hợp không dùng',
          text: `Động từ chỉ trạng thái (know, like, want, need, believe) thường không có dạng tiếp diễn, ở quá khứ cũng vậy.
> I knew the answer. | Lúc đó tôi biết câu trả lời.
! I was knowing the answer. | Know là trạng thái, dùng knew.
Việc đã xong trọn vẹn hoặc lặp lại nhiều lần thì dùng quá khứ đơn.
> I called her three times yesterday. | Hôm qua tôi gọi cô ấy ba lần.
! I was calling her three times yesterday. | Đếm số lần thì dùng called.`,
          check: ask(
            'Last night I ___ a drink, so I went to the kitchen.',
            'wanted',
            ['was wanting', 'was want', 'want'],
            'Want là trạng thái, không phải hành động, nên dùng quá khứ đơn wanted. “Was wanting” áp dụng tiếp diễn cho sai loại động từ. Last night cũng loại want.',
          ),
        },
      ],
      story: {
        title: 'Lúc chín giờ tối',
        lines: [
          [
            'At nine last night, the funfair <b>was shining</b> in the dark.',
            'Chín giờ tối qua, hội chợ sáng rực trong đêm.',
          ],
          ['Children <b>were running</b> between the games.', 'Trẻ con đang chạy giữa các trò chơi.'],
          ['An old man <b>was selling</b> balloons near the gate.', 'Một ông cụ đang bán bóng bay gần cổng.'],
          [
            'My parents <b>weren’t talking</b>. They <b>were listening</b> to the music.',
            'Bố mẹ tôi không nói chuyện. Họ đang nghe nhạc.',
          ],
          ['And what <b>was</b> I <b>doing</b>?', 'Còn tôi thì đang làm gì?'],
          ['I <b>was looking</b> for my shoe!', 'Tôi đang đi tìm chiếc giày của mình!'],
        ],
        checks: [
          ask(
            'Vì sao đoạn này dùng nhiều was, were và V-ing?',
            'Để tả những việc đang diễn ra lúc chín giờ tối qua',
            [
              'Để kể các việc xảy ra lần lượt',
              'Để nói về thói quen hằng ngày',
              'Để nói các việc đã xong trước chín giờ',
            ],
            'Mốc “At nine last night” giống một bức ảnh, mọi việc trong đó đều đang dở dang. Nếu kể việc này xong đến việc kia, người viết sẽ dùng quá khứ đơn.',
          ),
          ask(
            'Nếu đổi children thành a child, câu thứ hai bắt đầu thế nào?',
            'A child was running',
            ['A child were running', 'A child was run', 'A child running'],
            'A child là một người nên were đổi thành was, còn running giữ nguyên. Bỏ be thì câu thiếu động từ, bỏ -ing thì mất nghĩa đang diễn ra.',
          ),
        ],
      },
      practice: [
        ask(
          'At seven yesterday evening, we ___ dinner.',
          'were having',
          ['was having', 'are having', 'having'],
          'Seven yesterday evening là một điểm trong quá khứ, và we đi với were. Are having nói về hiện tại. Nếu chỉ viết having thì câu thiếu be.',
        ),
        ask(
          'It ___ at six this morning, so the streets were wet.',
          'was raining',
          ['were raining', 'was rain', 'is raining'],
          'Lúc sáu giờ sáng trời đang mưa, chủ ngữ it đi với was. “Was rain” thiếu -ing. Vế sau dùng were cho biết cả câu nói về quá khứ.',
        ),
        ask(
          'Câu phủ định của “She was studying.” là gì?',
          'She wasn’t studying.',
          ['She didn’t studying.', 'She wasn’t study.', 'She not was studying.'],
          'Câu tiếp diễn phủ định bằng cách thêm not vào was, còn studying giữ nguyên. Didn’t không đi với V-ing. Not phải đứng sau was, không đứng trước.',
        ),
        ask(
          '___ Tom and Anna dancing at midnight?',
          'Were',
          ['Was', 'Did', 'Are they'],
          'Tom and Anna là hai người và có V-ing là dancing, nên câu hỏi mở đầu bằng Were. Did đòi động từ nguyên mẫu. Was chỉ dùng khi hỏi về một người.',
        ),
        ask(
          'Phần nào sai trong câu: “My father was read the news at that time.”?',
          'read',
          ['My father', 'the news', 'at that time'],
          'At that time cho thấy việc đang diễn ra, và sau was phải là reading. Was đứng cạnh động từ nguyên mẫu là lỗi thiếu -ing rất hay gặp.',
        ),
        ask(
          'Chọn câu dịch đúng: “Lúc đó Mai đang đợi xe buýt.”',
          'Mai was waiting for the bus at that time.',
          [
            'Mai waiting for the bus at that time.',
            'Mai is waiting for the bus at that time.',
            'Mai was wait for the bus at that time.',
          ],
          'Lúc đó đang tương ứng với was và V-ing. Câu “Mai waiting” dịch thẳng chữ “đang” mà quên was. Is nói về bây giờ, không phải lúc đó.',
        ),
        ask(
          'While Nam ___ the dishes, his sister was making tea.',
          'was washing',
          ['is washing', 'washing', 'was wash'],
          'While nối hai việc song song trong quá khứ, vế sau là was making nên vế đầu cũng là was washing. Trong câu này không thể bỏ was khi có chủ ngữ Nam.',
        ),
        ask(
          'I ___ her name at that time.',
          'didn’t know',
          ['wasn’t knowing', 'didn’t knowing', 'wasn’t know'],
          'Know là động từ trạng thái nên không dùng tiếp diễn, dù có at that time. Phủ định quá khứ là didn’t và know nguyên mẫu.',
        ),
        ask(
          'Câu hỏi đúng cho phần gạch: “They were going <u>to the lake</u>.”',
          'Where were they going?',
          ['Where did they going?', 'Where they were going?', 'Where were they go?'],
          'Hỏi nơi chốn bằng where, rồi đảo were lên trước they, giữ going. Did không đi với going. “Where they were going” chưa đảo nên không phải câu hỏi trực tiếp đúng.',
        ),
        ask(
          'Minh ___ to the shop four times yesterday.',
          'went',
          ['was going', 'was go', 'goes'],
          'Four times đếm số lần việc đã xong, nên dùng quá khứ đơn went. Was going chỉ tả việc đang dở ở một lúc. Yesterday loại goes.',
        ),
        ask(
          'Tìm câu SAI.',
          'You was sitting next to me.',
          ['You were sitting next to me.', 'He was sitting next to me.', 'They weren’t sitting next to me.'],
          'You luôn đi với were, kể cả khi chỉ một người. He đi với was, they đi với were hoặc weren’t, và cả ba câu đúng đều có sitting.',
        ),
        ask(
          'Vì sao dùng was cooking trong câu “I was cooking at six o’clock”?',
          'Vì lúc sáu giờ việc nấu đang dở dang',
          [
            'Vì việc nấu diễn ra mỗi ngày',
            'Vì việc nấu kết thúc trước sáu giờ',
            'Vì cook không có dạng thêm -ed',
          ],
          'Was cooking đặt bạn vào giữa hành động: trước sáu giờ đã bắt đầu, lúc sáu giờ vẫn chưa xong. Cook vẫn có dạng cooked, dùng khi việc nấu đã trọn vẹn.',
        ),
        ask(
          '“Were you sleeping at eleven?” Chọn câu trả lời ngắn đúng.',
          'Yes, I was.',
          ['Yes, I were.', 'Yes, I did.', 'Yes, I sleeping.'],
          'Câu hỏi dùng were nên trả lời bằng be, và I đi với was. Did chỉ trả lời câu hỏi bắt đầu bằng did. Câu trả lời ngắn không lặp lại sleeping.',
        ),
        ask(
          'It was a cold night. The wind ___ and nobody ___ outside.',
          'was blowing / was walking',
          ['were blowing / were walking', 'was blow / was walk', 'is blowing / is walking'],
          'Đoạn văn tả khung cảnh của một đêm đã qua nên dùng tiếp diễn quá khứ. The wind và nobody đều đi với was. Is không khớp với “It was a cold night”.',
        ),
      ],
      tip: 'Lúc đó đang làm gì: was hoặc were, rồi V-ing.',
    },
    {
      id: 'past-simple-or-continuous',
      title: 'When và while',
      english: 'Past simple or continuous',
      goal: 'Bạn chọn đúng giữa V2 và was, were V-ing, và nối hai việc quá khứ bằng when, while.',
      cards: [
        {
          title: 'Trọn vẹn hay dở dang',
          text: `Hai thì cùng nói về quá khứ nhưng nhìn sự việc khác nhau.
- Quá khứ đơn: việc trọn vẹn, có đầu có cuối.
- Quá khứ tiếp diễn: việc đang dở ở một lúc, chưa biết có xong không.
> I read a book last night. | Tối qua tôi đọc hết một cuốn sách.
> I was reading a book at nine. | Lúc chín giờ tôi đang đọc sách.
> She crossed the road. | Cô ấy đã qua đường, sang đến bên kia.
> She was crossing the road. | Cô ấy đang ở giữa đường.`,
          check: ask(
            'Câu nào cho biết Tom đã viết xong lá thư?',
            'Tom wrote a letter.',
            ['Tom was writing a letter.', 'Tom was writing a letter at six.', 'Was Tom writing a letter?'],
            'Wrote là quá khứ đơn, kể một việc trọn vẹn nên lá thư đã xong. Was writing chỉ cho biết lúc đó việc viết đang dở, không nói có hoàn thành hay không.',
          ),
        },
        {
          title: 'Việc ngắn cắt ngang việc dài',
          text: `Khi một việc ngắn xảy ra giữa lúc việc khác đang diễn ra, việc dài dùng tiếp diễn, việc ngắn dùng quá khứ đơn.
= S + was / were + V-ing + when + S + V2
> I was sleeping when you called. | Tôi đang ngủ thì bạn gọi.
> We were eating when the lights went out. | Chúng tôi đang ăn thì đèn tắt.
! I slept when you were calling. | Đảo ngược vai trò. Ngủ là việc dài, gọi là việc ngắn.`,
          check: ask(
            'She ___ a shower when the phone rang.',
            'was taking',
            ['is taking', 'taking', 'was take'],
            'Chuông điện thoại reo (rang) là việc ngắn, cắt ngang việc tắm đang diễn ra, nên việc tắm dùng was taking. Is taking là hiện tại, không khớp với rang, còn “was take” thiếu -ing.',
          ),
        },
        {
          title: 'When và while',
          text: `<b>While</b> (trong khi) thường đứng trước việc dài. <b>When</b> (khi) thường đứng trước việc ngắn.
= While + S + was / were + V-ing, S + V2
= When + S + V2, S + was / were + V-ing
> While I was walking home, I met Lan. | Trong lúc đi bộ về nhà, tôi gặp Lan.
> When I met Lan, I was walking home. | Khi gặp Lan, tôi đang đi bộ về nhà.
Mệnh đề when, while đứng đầu câu thì có dấu phẩy, đứng sau thì không cần.`,
          check: ask(
            'While we ___ for the bus, it started to rain.',
            'were waiting',
            ['waiting', 'was waiting', 'are waiting'],
            'While đi với việc dài đang diễn ra, chủ ngữ we cần were waiting. Có chủ ngữ mà chỉ viết waiting thì thiếu be. Started báo quá khứ nên loại are.',
          ),
        },
        {
          title: 'Hai việc nối tiếp nhau',
          text: `Sau when không phải lúc nào cũng có tiếp diễn. Nếu việc này xảy ra <b>rồi mới</b> đến việc kia, cả hai dùng quá khứ đơn.
= When + S + V2, S + V2
> When the show ended, we went home. | Khi buổi diễn kết thúc, chúng tôi về nhà.
> When the show ended, we were sitting near the door. | Khi buổi diễn kết thúc, chúng tôi đang ngồi gần cửa.
Hỏi mình: lúc việc kia xảy ra, việc này đang diễn ra sẵn hay bắt đầu sau đó?`,
          check: ask(
            'When the baby fell, his mother ___ to him and picked him up.',
            'ran',
            ['was running', 'runs', 'was run'],
            'Em bé ngã trước, sau đó mẹ mới chạy đến, là hai việc nối tiếp nên dùng ran. Was running sẽ có nghĩa mẹ đã chạy sẵn từ trước, không khớp với picked him up.',
          ),
        },
        {
          title: 'Các lỗi cần tránh',
          text: `Động từ trạng thái (know, want, like, be) không dùng tiếp diễn, kể cả khi là việc nền.
> When I was a child, I liked milk. | Khi còn nhỏ, tôi thích sữa.
! While I was knowing him, he was poor. | Know là trạng thái: When I knew him, he was poor.
Tiếng Việt “đang... thì...” không cần từ thì trong tiếng Anh.
! While I was cooking, then he came. | Bỏ then.
! I was cook when he come. | Cần was cooking và came. Cả hai vế đều phải đổi sang quá khứ.`,
          check: ask(
            'Chọn câu đúng.',
            'I was cooking when he came.',
            ['I was cook when he came.', 'I was cooking when he come.', 'I cooking when he came.'],
            'Việc nấu đang diễn ra cần đủ was và cooking, còn việc đến là việc ngắn nên dùng V2 came. Come để nguyên thì vế sau chưa ở quá khứ.',
          ),
        },
      ],
      story: {
        title: 'Khi đèn tắt',
        lines: [
          [
            'Last Friday Lan and I <b>were riding</b> the big wheel.',
            'Thứ Sáu tuần trước Lan và tôi đang đi vòng quay lớn.',
          ],
          [
            'We <b>were looking</b> at the city when all the lights <b>went</b> out.',
            'Chúng tôi đang ngắm thành phố thì toàn bộ đèn tắt.',
          ],
          [
            'The wheel <b>stopped</b>, and somebody <b>screamed</b>.',
            'Vòng quay dừng lại, và có người hét lên.',
          ],
          [
            'While we <b>were waiting</b>, Lan <b>told</b> me funny stories.',
            'Trong lúc chờ, Lan kể cho tôi nghe chuyện cười.',
          ],
          [
            'When the lights <b>came</b> back, everybody <b>laughed</b>.',
            'Khi đèn sáng trở lại, mọi người đều cười.',
          ],
          [
            'I <b>wasn’t</b> afraid because I <b>was holding</b> her hand.',
            'Tôi không sợ vì tôi đang nắm tay bạn ấy.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng were looking nhưng lại dùng went?',
            'Việc ngắm đang kéo dài, việc đèn tắt cắt ngang',
            [
              'Việc ngắm xảy ra sau khi đèn tắt',
              'Hai việc đều là thói quen',
              'Vì we là số nhiều còn lights là số ít',
            ],
            'Họ đang ngắm thành phố sẵn, rồi đèn đột ngột tắt. Việc nền dùng tiếp diễn, việc cắt ngang dùng V2 went. Cả we lẫn lights đều là số nhiều nên lý do không nằm ở đó.',
          ),
          ask(
            'Vì sao câu “When the lights came back, everybody laughed.” dùng hai động từ quá khứ đơn?',
            'Vì đèn sáng trước, rồi mọi người mới cười',
            [
              'Vì mọi người đang cười sẵn từ trước',
              'Vì sau when không bao giờ có tiếp diễn',
              'Vì laugh là động từ trạng thái',
            ],
            'Hai việc nối tiếp nhau nên dùng came và laughed. Nếu mọi người đang cười sẵn, câu sẽ là everybody was laughing. Sau when vẫn có thể gặp tiếp diễn ở vế kia.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ TV when my friend arrived.',
          'was watching',
          ['watch', 'was watch', 'am watching'],
          'Bạn đến (arrived) là việc ngắn xảy ra giữa lúc xem TV, nên việc xem dùng was watching. Hai dạng watch và am watching là hiện tại, không khớp với arrived.',
        ),
        ask(
          'While Mai was cooking, she ___ her finger.',
          'cut',
          ['cutted', 'was cut', 'cuts'],
          'Đứt tay là việc ngắn xảy ra trong lúc nấu ăn, dùng quá khứ đơn. V2 của cut vẫn là cut, không thêm -ed. Cuts là hiện tại, không khớp với was cooking.',
        ),
        ask(
          'We ___ home when we saw the accident.',
          'were driving',
          ['was driving', 'are driving', 'were drive'],
          'Việc lái xe đang diễn ra thì họ thấy tai nạn, và we đi với were. Saw là quá khứ nên không dùng are. “Were drive” thiếu -ing.',
        ),
        ask(
          'Chọn từ đúng: “___ I was walking to school, I found a wallet.”',
          'While',
          ['During', 'Then', 'Before that'],
          'Sau chỗ trống là một mệnh đề có chủ ngữ và was walking, nên cần từ nối while. During chỉ đi với danh từ, ví dụ during the lesson. Then không nối hai mệnh đề kiểu này.',
        ),
        ask(
          'Phần nào sai trong câu: “They were playing football when it start to rain.”?',
          'start',
          ['were playing', 'when', 'to rain'],
          'Cả câu nằm trong quá khứ nên vế sau when phải là started. Người học hay đổi động từ đầu tiên rồi quên động từ thứ hai. Were playing đúng vì là việc nền.',
        ),
        ask(
          'What did you do when you heard the noise?',
          'I called the police.',
          ['I was calling the police for an hour before.', 'I call the police.', 'I calling the police.'],
          'Câu hỏi “What did you do” hỏi việc làm sau khi nghe tiếng động, nên trả lời bằng quá khứ đơn called. Call là hiện tại, còn calling đứng một mình thì thiếu be.',
        ),
        ask(
          'What were you doing when the teacher came in?',
          'I was talking to Nam.',
          ['I talk to Nam.', 'I was talk to Nam.', 'I talking to Nam.'],
          'Câu hỏi dùng were doing, hỏi việc đang dở lúc cô giáo vào, nên trả lời bằng was talking. Ba câu kia thiếu was, thiếu -ing hoặc dùng hiện tại.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi đang ngủ thì có người gõ cửa.”',
          'I was sleeping when somebody knocked on the door.',
          [
            'I slept when somebody was knocking on the door.',
            'I was sleeping then somebody knock on the door.',
            'I am sleeping when somebody knocked on the door.',
          ],
          'Ngủ là việc nền nên dùng was sleeping, gõ cửa là việc cắt ngang nên dùng knocked. Từ “thì” không dịch thành then. Slept và was knocking đảo ngược vai trò.',
        ),
        ask(
          'When the film ended, we ___ up and left.',
          'stood',
          ['were standing', 'stand', 'were stood'],
          'Phim hết rồi họ mới đứng dậy và ra về, các việc nối tiếp nhau nên dùng stood, giống left. Were standing up nghĩa là đang đứng dậy sẵn khi phim hết, không hợp chuỗi việc.',
        ),
        ask(
          'Câu nào KHÔNG cho biết chắc Anna đã sang đến bờ bên kia?',
          'Anna was swimming across the river when I saw her.',
          [
            'Anna swam across the river.',
            'Anna swam across the river in ten minutes.',
            'When Anna swam across the river, she was very tired at the end.',
          ],
          'Was swimming across chỉ tả lúc cô ấy đang ở giữa đường bơi, kết quả chưa rõ. Swam across kể việc trọn vẹn, tức là cô ấy đã sang đến bờ bên kia.',
        ),
        ask(
          'My brother ___ his leg while he ___ football.',
          'broke / was playing',
          ['was breaking / played', 'broke / is playing', 'breaked / was playing'],
          'Gãy chân là việc xảy ra trong chốc lát nên dùng broke, chơi bóng là việc nền sau while nên dùng was playing. “Breaked” sai vì V2 của break là broke.',
        ),
        ask(
          'When I ___ a child, I ___ in a small village.',
          'was / lived',
          ['was being / lived', 'were / lived', 'am / live'],
          'Be chỉ trạng thái nên không dùng was being ở đây, và I đi với was. Cả thời thơ ấu là một giai đoạn đã xong, vì vậy dùng lived.',
        ),
        ask(
          '“When Lan arrived, we were having dinner.” nghĩa là gì?',
          'Bữa tối đã bắt đầu trước khi Lan đến',
          ['Lan đến rồi bữa tối mới bắt đầu', 'Bữa tối xong rồi Lan mới đến', 'Lan không ăn tối'],
          'Were having tả bữa tối đang diễn ra lúc Lan đến, nên nó phải bắt đầu trước đó. Muốn nói Lan đến rồi mới ăn, ta dùng we had dinner.',
        ),
        ask(
          'Nam ___ along the street when he ___ and ___.',
          'was running / slipped / fell',
          [
            'ran / was slipping / fell',
            'was running / slipped / fall',
            'was running / was slipping / was falling',
          ],
          'Chạy là việc nền đang diễn ra, còn trượt và ngã là hai việc ngắn nối tiếp, nên dùng slipped và fell. Để nguyên fall là quên đổi động từ cuối.',
        ),
      ],
      tip: 'Việc dài đang diễn ra: was V-ing. Việc ngắn cắt ngang: V2.',
    },
  ],
});
