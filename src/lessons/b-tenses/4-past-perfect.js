/* B.IV: Quá khứ hoàn thành */
defineChapter('tenses', {
  id: 'past-perfect',
  title: 'Quá khứ hoàn thành',
  blurb: 'Kể chuyện có trước, có sau và nói về thói quen cũ.',
  lessons: [
    {
      id: 'past-perfect',
      title: 'Việc xảy ra trước',
      english: 'Past perfect',
      goal: 'Bạn dùng had V3 để cho biết việc nào xảy ra trước một việc khác trong quá khứ.',
      cards: [
        {
          title: 'Quá khứ của quá khứ',
          text: `Khi kể chuyện đã qua, đôi khi bạn cần lùi về một việc <b>xảy ra trước đó nữa</b>. Tiếng Việt dùng “đã... rồi” và dựa vào ngữ cảnh. Tiếng Anh có thì riêng: quá khứ hoàn thành.
> When I arrived, the train had left. | Khi tôi đến, tàu đã đi rồi.
Thứ tự: tàu đi trước (had left), tôi đến sau (arrived).
> When I arrived, the train left. | Khi tôi đến thì tàu rời đi. (hai việc nối tiếp)`,
          check: ask(
            '“When Mai came home, Tom had cooked dinner.” Việc nào xảy ra trước?',
            'Tom nấu bữa tối',
            ['Mai về nhà', 'Hai việc bắt đầu cùng lúc', 'Câu không cho biết'],
            'Had cooked là quá khứ hoàn thành, đánh dấu việc xảy ra trước. Came là quá khứ đơn, là mốc xảy ra sau. Vì vậy khi Mai về, bữa tối đã sẵn.',
          ),
        },
        {
          title: 'Cách tạo câu',
          text: `Dùng had cho mọi chủ ngữ, sau đó là V3 (phân từ hai).
= S + had + V3
= S + hadn’t + V3
= Had + S + V3?
> She’d forgotten her bag. | Cô ấy đã quên túi.
> They hadn’t eaten. | Lúc đó họ chưa ăn.
> Had you met before? | Trước đó các bạn đã gặp nhau chưa?
! He had went home. | Sau had là V3: had gone.
! He didn’t had eaten. | Had tự phủ định: hadn’t eaten.`,
          check: ask(
            'I couldn’t get in because I ___ my key.',
            'had lost',
            ['had lose', 'have lost', 'was lost'],
            'Việc mất chìa khóa xảy ra trước lúc không vào được nhà, nên dùng had và V3 lost. Have lost tính đến hiện tại, không khớp với couldn’t. Lose chưa phải V3.',
          ),
        },
        {
          title: 'Before, after, by the time',
          text: `Các từ nối giúp xác định thứ tự. Việc trước dùng had V3, việc sau dùng V2.
= After + S + had + V3, S + V2
= By the time + S + V2, S + had + V3
> After he had paid, he left. | Sau khi trả tiền, anh ấy ra về.
> By the time we got there, the show had ended. | Lúc chúng tôi đến nơi, buổi diễn đã hết.
Với before và after, thứ tự đã rõ nên cũng có thể dùng quá khứ đơn ở cả hai vế: After he paid, he left.`,
          check: ask(
            'By the time the police came, the thief ___.',
            'had run away',
            ['has run away', 'had ran away', 'runs away'],
            'By the time nghĩa là “vào lúc... thì đã”, nên việc bỏ chạy xảy ra trước came và cần had cùng V3 run. Ran là V2. Has tính đến hiện tại nên không khớp với came.',
          ),
        },
        {
          title: 'Already, just, yet, never',
          text: `Các từ đi với hiện tại hoàn thành cũng dùng ở đây, chỉ khác là mọi thứ tính đến một mốc <b>trong quá khứ</b>.
> The film had already started when we sat down. | Khi chúng tôi ngồi xuống, phim đã bắt đầu rồi.
> I had just gone to bed when the phone rang. | Tôi vừa đi ngủ thì điện thoại reo.
> He had never flown before 2015. | Trước 2015 anh ấy chưa bao giờ đi máy bay.
> It was the first time I had seen snow. | Đó là lần đầu tôi thấy tuyết.`,
          check: ask(
            'It was the first time she ___ a horse.',
            'had ridden',
            ['has ridden', 'had rode', 'rides'],
            'Sau “It was the first time” dùng had V3, và V3 của ride là ridden. Nếu câu mở đầu bằng “It is” thì mới dùng has ridden. Rode là V2.',
          ),
        },
        {
          title: 'Khi nào không cần had',
          text: `Quá khứ hoàn thành luôn cần một <b>mốc quá khứ khác</b> để so sánh. Không có mốc, dùng quá khứ đơn.
! I had bought this bag yesterday. | Chỉ có một việc: I bought this bag yesterday.
Kể các việc theo đúng thứ tự thì cũng dùng quá khứ đơn.
> He got up, washed and went out. | Anh ấy dậy, rửa mặt rồi đi ra ngoài.
# has V3 | had V3
# tính đến bây giờ | tính đến lúc đó
# I am full. I have eaten. | I was full. I had eaten.`,
          check: ask(
            'Yesterday I ___ up at six, ___ breakfast and went to work.',
            'got / had',
            ['had got / have had', 'have got / had', 'get / had'],
            'Ba việc được kể theo đúng thứ tự xảy ra, không lùi về trước, nên chỉ cần quá khứ đơn. Yesterday không đi với have got, và get là hiện tại.',
          ),
        },
      ],
      story: {
        title: 'Đến muộn',
        lines: [
          [
            'Lan and I got to the funfair at eleven last night.',
            'Tối qua Lan và tôi đến hội chợ lúc mười một giờ.',
          ],
          [
            'The big wheel <b>had stopped</b>, and most people <b>had gone</b> home.',
            'Vòng quay lớn đã dừng, và hầu hết mọi người đã về nhà.',
          ],
          [
            'We were sad because we <b>had saved</b> money for a month.',
            'Chúng tôi buồn vì đã để dành tiền suốt một tháng.',
          ],
          [
            'An old man saw us. He <b>hadn’t closed</b> his noodle shop yet.',
            'Một ông cụ thấy chúng tôi. Ông vẫn chưa đóng quán mì.',
          ],
          [
            'We ate two big bowls and told him our story.',
            'Chúng tôi ăn hai tô lớn và kể chuyện cho ông nghe.',
          ],
          [
            'By the time we left, it <b>had become</b> a lovely evening.',
            'Lúc chúng tôi ra về, đó đã thành một buổi tối tuyệt vời.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng had stopped và had gone?',
            'Vì hai việc đó xảy ra trước khi họ đến',
            [
              'Vì hai việc đó xảy ra sau khi họ đến',
              'Vì hai việc đó đang diễn ra lúc họ đến',
              'Vì hai việc đó lặp lại mỗi tối',
            ],
            'Mốc của câu chuyện là lúc đến, mười một giờ. Vòng quay dừng và mọi người ra về trước mốc đó, nên cần had V3. Nếu đang diễn ra thì phải dùng was hoặc were V-ing.',
          ),
          ask(
            'Vì sao câu thứ năm dùng ate và told, không dùng had?',
            'Vì câu chuyện lại tiến lên theo thứ tự',
            ['Vì eat và tell không có V3', 'Vì hai việc này xảy ra trước khi họ đến', 'Vì chủ ngữ là we'],
            'Ăn mì và kể chuyện xảy ra sau khi gặp ông cụ, đúng thứ tự thời gian, nên quá khứ đơn là đủ. Eat và tell vẫn có V3 là eaten và told.',
          ),
        ],
      },
      practice: [
        ask(
          'When we got to the station, the bus ___ already ___.',
          'had / left',
          ['has / left', 'had / leave', 'was / left'],
          'Xe rời đi trước lúc chúng tôi đến (got), nên dùng had và V3 left. Has tính đến hiện tại nên không đi với mốc got. Leave là nguyên mẫu, không đứng sau had.',
        ),
        ask(
          'She was hungry because she ___ breakfast.',
          'hadn’t had',
          ['hasn’t had', 'hadn’t have', 'didn’t had'],
          'Việc chưa ăn sáng có trước lúc thấy đói (was hungry), nên dùng hadn’t và V3 của have là had. Hasn’t thuộc về hiện tại. Didn’t phải đi với have nguyên mẫu.',
        ),
        ask(
          'Câu phủ định của “They had finished.” là gì?',
          'They hadn’t finished.',
          ['They didn’t had finished.', 'They hadn’t finish.', 'They haven’t had finished.'],
          'Had ở đây giúp tạo thì nên tự thêm not, còn V3 finished giữ nguyên. Didn’t không dùng khi đã có had. Finish thiếu -ed nên không phải V3.',
        ),
        ask(
          '___ the film started when you arrived?',
          'Had',
          ['Has', 'Did', 'Have'],
          'Hỏi phim đã bắt đầu trước lúc bạn đến chưa, và started là V3, nên dùng Had. Did phải đi với start nguyên mẫu. Has không khớp với arrived.',
        ),
        ask(
          'Phần nào sai trong câu: “Nam was sad because his team had lose the game.”?',
          'lose',
          ['was', 'because', 'the game'],
          'Sau had cần V3 lost, không dùng động từ nguyên mẫu. Had lost cho biết trận thua xảy ra trước khi Nam buồn, nên phần was vẫn đúng.',
        ),
        ask(
          'Chọn câu dịch đúng: “Khi tôi gọi, cô ấy đã ngủ rồi.” (cô ấy ngủ trước khi tôi gọi)',
          'When I called, she had already gone to bed.',
          [
            'When I called, she has already gone to bed.',
            'When I had called, she went to bed.',
            'When I call, she had already gone to bed.',
          ],
          'Việc đi ngủ xảy ra trước nên nhận had gone, việc gọi là mốc sau nên dùng called. Nếu đặt had vào vế gọi điện thì thứ tự bị đảo ngược.',
        ),
        ask(
          '“When the teacher came in, the students stood up.” nghĩa là gì?',
          'Giáo viên vào, rồi học sinh mới đứng dậy',
          [
            'Học sinh đã đứng dậy từ trước',
            'Học sinh đứng dậy rồi giáo viên mới vào',
            'Học sinh không đứng dậy',
          ],
          'Hai động từ đều ở quá khứ đơn nên việc xảy ra nối tiếp theo thứ tự. Nếu học sinh đứng dậy từ trước, câu phải là the students had stood up.',
        ),
        ask(
          'I recognized her at once because I ___ her before.',
          'had met',
          ['have met', 'had meet', 'meet'],
          'Before nghĩa là trước lúc nhận ra (recognized), nên dùng had met. Have met tính đến bây giờ, không khớp với mốc quá khứ. Meet chưa phải V3.',
        ),
        ask(
          'Tìm câu SAI.',
          'I had seen Lan yesterday morning, and that is all.',
          [
            'I saw Lan yesterday morning.',
            'I had seen Lan before the lesson started.',
            'I have seen Lan three times this week.',
          ],
          'Câu này chỉ có một việc với mốc yesterday, không so với việc nào khác, nên phải dùng saw. Had seen chỉ hợp khi có một mốc sau đó, như the lesson started.',
        ),
        ask(
          'He ___ never ___ the sea before he moved to Da Nang.',
          'had / seen',
          ['has / seen', 'had / saw', 'did / see'],
          'Tính từ trước đến lúc chuyển đi (moved) thì anh ấy chưa thấy biển, nên dùng had never seen. Saw là V2. Has tính đến bây giờ, khi anh ấy đã thấy biển rồi.',
        ),
        ask(
          'It was the first time Minh ___ away from home.',
          'had been',
          ['has been', 'is', 'had was'],
          'Câu mở đầu bằng “It was the first time” nên vế sau dùng had been. Has been chỉ đi với “It is the first time”. Was là V2, không đứng sau had.',
        ),
        ask(
          'Vì sao nói “I was full because I had eaten a big lunch”?',
          'Ăn trưa xảy ra trước và làm cho lúc đó no',
          [
            'No xảy ra trước rồi mới ăn trưa',
            'Bữa trưa vẫn đang diễn ra',
            'Người nói ăn trưa nhiều mỗi ngày',
          ],
          'Had eaten đưa bữa trưa về trước lúc thấy no, và because cho biết đó là nguyên nhân. Nếu bữa trưa đang diễn ra thì phải dùng was eating.',
        ),
        ask(
          'I ___ my passport at home, so they ___ me get on the plane. That was a terrible day!',
          'had left / didn’t let',
          ['have left / didn’t let', 'had leave / didn’t let', 'had left / don’t let'],
          'Để quên hộ chiếu xảy ra trước, ở sân bay mới bị từ chối, nên dùng had left rồi didn’t let. “That was” cho biết chuyện đã qua, vì vậy không dùng have hay don’t.',
        ),
        ask(
          'By the time I ___ home, my family ___ dinner. There was no food left.',
          'got / had finished',
          ['had got / finished', 'got / has finished', 'get / had finished'],
          'Mốc là lúc về nhà nên dùng got. Bữa tối xong trước đó, vì vậy không còn đồ ăn, nên dùng had finished. Đặt had ở vế về nhà sẽ làm sai thứ tự.',
        ),
      ],
      tip: 'Hai việc đã qua: việc trước had V3, việc sau V2.',
    },
    {
      id: 'past-perfect-continuous',
      title: 'Had been V-ing',
      english: 'Past perfect continuous',
      goal: 'Bạn nói được một việc đã kéo dài bao lâu trước một mốc trong quá khứ.',
      cards: [
        {
          title: 'Kéo dài đến một lúc đã qua',
          text: `Quá khứ hoàn thành tiếp diễn nói về hoạt động <b>kéo dài liên tục đến một mốc trong quá khứ</b>. Nó giống have been V-ing, nhưng lùi mốc “bây giờ” về “lúc đó”.
> I have been waiting for an hour. | Tôi đợi một tiếng rồi. (tính đến bây giờ)
> I had been waiting for an hour when he came. | Khi anh ấy đến, tôi đã đợi được một tiếng. (tính đến lúc đó)
! I was waiting for an hour when he came. | Đo thời gian đến một mốc thì dùng had been waiting.`,
          check: ask(
            'We ___ for two hours when we finally saw the sea.',
            'had been driving',
            ['have been driving', 'had driving', 'are driving'],
            'Hai tiếng lái xe tính đến lúc thấy biển (saw), một mốc đã qua, nên dùng had been driving. Have been driving tính đến bây giờ. “Had driving” thiếu been.',
          ),
        },
        {
          title: 'Cách tạo câu',
          text: `Had dùng cho mọi chủ ngữ, been không đổi.
= S + had + been + V-ing
= S + hadn’t + been + V-ing
= Had + S + been + V-ing?
> She hadn’t been feeling well. | Trước đó cô ấy đã không khỏe.
> How long had they been living there? | Lúc đó họ đã sống ở đấy bao lâu rồi?
! They had being living there. | Been, không phải being.
! They had been live there. | Sau been là V-ing.`,
          check: ask(
            'How long ___ before the bus came?',
            'had you been waiting',
            ['you had been waiting', 'had you been wait', 'did you been waiting'],
            'Câu hỏi đưa had lên trước you, rồi been waiting. “You had” là trật tự câu kể. Sau been cần V-ing, và did không đi với been.',
          ),
        },
        {
          title: 'Nguyên nhân còn dấu vết',
          text: `Thì này giải thích <b>vì sao lúc đó</b> có một dấu vết hay cảm giác. Hoạt động thường vừa dừng trước đó.
> His clothes were dirty because he had been fixing the car. | Quần áo anh ấy bẩn vì trước đó sửa xe.
> She was tired. She had been studying all day. | Cô ấy mệt. Cô ấy đã học cả ngày.
Dấu hiệu: for, since, all day, how long, và một mốc quá khứ như when he came, before, by the time.`,
          check: ask(
            'The streets were wet because it ___.',
            'had been raining',
            ['has been raining', 'had been rain', 'is raining'],
            'Đường ướt lúc đó (were wet) là dấu vết của cơn mưa trước đó, nên dùng had been raining. Has been raining phải đi với are wet. Sau been cần V-ing.',
          ),
        },
        {
          title: 'So với was V-ing',
          text: `Hai thì này dễ lẫn vì đều có V-ing.
# was V-ing | had been V-ing
# đang diễn ra lúc đó | kéo dài đến lúc đó
# không nói bao lâu | thường nói bao lâu
> When I saw him, he was running. | Khi tôi thấy, anh ấy đang chạy.
> When I saw him, he was red because he had been running. | Khi tôi thấy, mặt anh ấy đỏ vì trước đó đã chạy. (lúc đó đã dừng)`,
          check: ask(
            '“When I met Tom, he had been swimming.” Lúc gặp, Tom thế nào?',
            'Vừa bơi trước đó',
            ['Sắp đi bơi', 'Đi bơi sau khi gặp', 'Chưa từng bơi'],
            'Had been swimming đặt việc bơi vào trước lúc gặp, có thể tóc còn ướt. Nếu muốn nói đang ở giữa lúc bơi, ta dùng he was swimming.',
          ),
        },
        {
          title: 'So với had V3',
          text: `Nhấn quá trình thì dùng been V-ing, nhấn kết quả hoặc số lượng thì dùng V3.
> He had been writing for hours. | Anh ấy đã viết hàng tiếng.
> He had written ten pages. | Anh ấy đã viết xong mười trang.
Động từ trạng thái (know, have nghĩa là “có”, like, be) chỉ dùng had V3.
> I had known her for a year before that. | Trước đó tôi đã quen cô ấy một năm.
! I had been knowing her for a year. | Know là trạng thái, dùng had known.`,
          check: ask(
            'By six o’clock that day, Mai ___ thirty cakes.',
            'had made',
            ['had been making', 'has made', 'had maked'],
            'Thirty cakes là số lượng đã xong tính đến sáu giờ hôm đó, nên dùng had made. Had been making nhấn quá trình, không đi với số lượng. V3 của make là made.',
          ),
        },
      ],
      story: {
        title: 'Cơn mưa bất ngờ',
        lines: [
          [
            'When I arrived, my friends looked cold and unhappy.',
            'Khi tôi đến, các bạn tôi trông lạnh và không vui.',
          ],
          ['They <b>had been standing</b> in the rain for half an hour.', 'Họ đã đứng dưới mưa nửa tiếng.'],
          [
            'Minh’s phone was dead because he <b>had been playing</b> games on it.',
            'Điện thoại của Minh hết pin vì cậu ấy đã chơi trò chơi trên đó.',
          ],
          ['Anna <b>had called</b> me five times.', 'Anna đã gọi cho tôi năm lần.'],
          [
            'I <b>had been sleeping</b> on the bus, so I didn’t hear the phone.',
            'Tôi ngủ trên xe buýt nên không nghe điện thoại.',
          ],
          ['I bought hot tea for everybody and said sorry.', 'Tôi mua trà nóng cho mọi người và xin lỗi.'],
        ],
        checks: [
          ask(
            'Vì sao câu thứ tư dùng had called, không dùng had been calling?',
            'Vì câu đếm số lần gọi: five times',
            ['Vì call là động từ trạng thái', 'Vì Anna là một người', 'Vì việc gọi xảy ra sau khi tôi đến'],
            'Five times là con số hoàn thành, nên dùng dạng nhấn kết quả had called. Call là hành động, vẫn dùng được had been calling nếu nói về quá trình, không đếm số lần.',
          ),
          ask(
            'Nếu kể ở hiện tại “My friends look cold”, câu thứ hai đổi thế nào?',
            'They have been standing in the rain for half an hour.',
            [
              'They had been standing in the rain for half an hour.',
              'They are standing in the rain for half an hour.',
              'They have standing in the rain for half an hour.',
            ],
            'Khi mốc chuyển từ lúc đó sang bây giờ, had đổi thành have. Are standing không đo được nửa tiếng đã qua, còn have standing thiếu been.',
          ),
        ],
      },
      practice: [
        ask(
          'She ___ for three hours when the lights went out.',
          'had been studying',
          ['has been studying', 'had been study', 'had studying'],
          'Ba tiếng học tính đến lúc đèn tắt (went out), một mốc quá khứ, nên cần had been studying. Has thuộc về hiện tại. Hai dạng còn lại thiếu -ing hoặc thiếu been.',
        ),
        ask(
          'Tom’s eyes were red because he ___.',
          'had been crying',
          ['has been crying', 'had been cried', 'is crying'],
          'Mắt đỏ lúc đó là dấu vết của việc khóc trước đó. Were là quá khứ nên phần nguyên nhân dùng had been crying. Sau been cần V-ing, không dùng cried.',
        ),
        ask(
          'Phần nào sai trong câu: “We had being walking all day, so we were tired.”?',
          'being',
          ['had', 'walking', 'were tired'],
          'Sau had phải là V3 been, tạo thành had been walking. Being là V-ing của be và không đứng ở vị trí này. Were tired là kết quả lúc đó nên đúng.',
        ),
        ask(
          'Câu phủ định của “He had been sleeping.” là gì?',
          'He hadn’t been sleeping.',
          ['He didn’t been sleeping.', 'He had been not sleep.', 'He didn’t had been sleeping.'],
          'Had tự thêm not thành hadn’t, còn been sleeping giữ nguyên. Didn’t không dùng khi had đã giúp tạo thì, đây là lỗi rất dễ mắc.',
        ),
        ask(
          '___ they been working there long before the shop closed?',
          'Had',
          ['Have', 'Did', 'Were'],
          'Phía sau có been working và mốc closed ở quá khứ, nên câu hỏi mở đầu bằng Had. Have tính đến hiện tại. Did và were không đứng trước been.',
        ),
        ask(
          'Before she came to Hanoi, Lan ___ in Hue for ten years.',
          'had been living',
          ['has been living', 'is living', 'had been live'],
          'Mười năm sống ở Huế tính đến lúc đến Hà Nội (came), nên dùng had been living. Has been living sẽ có nghĩa bây giờ vẫn ở Huế, trái với câu.',
        ),
        ask(
          'I ___ him for five years before we became good friends.',
          'had known',
          ['had been knowing', 'have known', 'was knowing'],
          'Know chỉ trạng thái nên không dùng V-ing, chỉ có had known. Have known tính đến bây giờ, không khớp với mốc became trong quá khứ.',
        ),
        ask(
          'Chọn câu dịch đúng: “Khi xe buýt đến, chúng tôi đã đợi được một tiếng.”',
          'When the bus came, we had been waiting for an hour.',
          [
            'When the bus came, we have been waiting for an hour.',
            'When the bus came, we had been waiting since an hour.',
            'When the bus had come, we waited an hour ago.',
          ],
          'Việc đợi kéo dài đến lúc xe đến nên dùng had been waiting, và một tiếng là khoảng thời gian nên đi với for. Have không khớp với came.',
        ),
        ask(
          'When I opened the door, the children ___ TV. They did not even look at me.',
          'were watching',
          ['have been watching', 'had watched', 'are watching'],
          'Bọn trẻ đang xem dở lúc tôi mở cửa nên không nhìn lên, vì vậy dùng were watching. Had watched nghĩa là đã xem xong trước đó. Have và are thuộc hiện tại.',
        ),
        ask(
          'He was very happy. He ___ all his exams.',
          'had passed',
          ['had been passing', 'has passed', 'had pass'],
          'Đỗ tất cả các kỳ thi là một kết quả hoàn thành, xảy ra trước lúc vui, nên dùng had passed. Had been passing nhấn quá trình nên không hợp. Has không khớp với was.',
        ),
        ask(
          'Tìm câu SAI.',
          'My leg hurt because I have been running.',
          [
            'My leg hurt because I had been running.',
            'My legs hurt now because I have been running.',
            'I had been running before my leg hurt.',
          ],
          'My leg là số ít mà hurt không có -s, nên đây là quá khứ, và nguyên nhân phải lùi thêm thành had been running. Câu có now mới đi với have been running.',
        ),
        ask(
          'Minh ___ for a job for months before he ___ one.',
          'had been looking / found',
          ['has been looking / found', 'had been looking / finds', 'was look / had found'],
          'Việc tìm kéo dài nhiều tháng tính đến lúc tìm thấy, nên dùng had been looking, còn mốc là V2 found. Finds là hiện tại, không khớp với had been.',
        ),
        ask(
          'Câu nào nhấn vào thời gian kéo dài?',
          'Nam had been painting for five hours.',
          [
            'Nam had painted five rooms.',
            'Nam painted a room on Monday.',
            'Nam had already painted the door.',
          ],
          'Been painting và for five hours cho thấy quá trình kéo dài. Had painted đi với five rooms hay already nhấn vào kết quả đã xong, còn painted chỉ kể một việc.',
        ),
        ask(
          'Vì sao câu “The baby was tired because she had been playing all day.” dùng had been playing?',
          'Việc chơi kéo dài trước lúc mệt và là nguyên nhân',
          [
            'Em bé bắt đầu chơi sau khi mệt',
            'Em bé chơi mỗi ngày trong tuần',
            'Việc chơi kéo dài đến bây giờ',
          ],
          'Was tired là mốc quá khứ, việc chơi có trước, kéo dài cả ngày và gây ra kết quả đó. Muốn tính đến bây giờ thì câu phải là is tired và has been playing.',
        ),
      ],
      tip: 'Bao lâu tính đến lúc đó: had been V-ing.',
    },
    {
      id: 'used-to',
      title: 'Used to: ngày trước',
      english: 'Used to and would',
      goal: 'Bạn nói được thói quen và tình trạng ngày trước mà bây giờ không còn nữa.',
      cards: [
        {
          title: 'Trước có, nay không',
          text: `<b>Used to</b> nói về thói quen hoặc tình trạng <b>ngày trước</b> mà bây giờ đã khác. Tiếng Việt hay nói “trước đây”, “hồi trước hay”.
= S + used to + V nguyên mẫu
> I used to play here every day. | Hồi trước ngày nào tôi cũng chơi ở đây.
> My hair used to be long. | Tóc tôi trước đây dài.
! I used to played here. | Sau used to là động từ nguyên mẫu.
! I use to play here. | Trong câu khẳng định phải có d: used to.`,
          check: ask(
            'My father ___ smoke, but he stopped five years ago.',
            'used to',
            ['use to', 'is used to', 'uses to'],
            'Thói quen này có trong quá khứ và bây giờ không còn, nên dùng used to. Uses to không tồn tại để nói thói quen. Is used to có nghĩa khác và không đi với smoke nguyên mẫu.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Dùng did như quá khứ đơn. Did đã mang quá khứ nên used bỏ d.
= S + didn’t use to + V
= Did + S + use to + V?
> She didn’t use to like fish. | Trước đây cô ấy không thích cá.
> Did you use to live in Hue? | Trước đây bạn sống ở Huế à?
> There used to be a lake here. | Trước đây ở đây có một cái hồ.
Đôi khi bạn sẽ thấy didn’t used to, nhưng cách viết được khuyên dùng là didn’t use to.`,
          check: ask(
            'Trước đây bạn có đi học bằng xe đạp không? Câu nào đúng?',
            'Did you use to cycle to school?',
            [
              'Do you used to cycle to school?',
              'Were you use to cycle to school?',
              'Did you use to cycling to school?',
            ],
            'Câu hỏi về thói quen cũ dùng Did, rồi use to và động từ nguyên mẫu cycle. Do là hiện tại. Were không đi với use to theo nghĩa này, và cycling sai dạng.',
          ),
        },
        {
          title: 'Would cho thói quen cũ',
          text: `Khi kể lại kỷ niệm, <b>would</b> cũng tả hành động lặp lại ngày trước, giống “hồi đó hay...”. Thường phải có bối cảnh thời gian trước.
= S + would + V nguyên mẫu
> When we were small, Grandma would tell us stories. | Hồi chúng tôi nhỏ, bà hay kể chuyện.
Would <b>không</b> dùng cho tình trạng (be, have, live, know, like).
! I would live in a village. | Tình trạng cũ thì dùng used to: I used to live in a village.`,
          check: ask(
            'This building ___ a cinema when I was a child. Now it is a bank.',
            'used to be',
            ['would be', 'used to being', 'use to be'],
            'Là rạp chiếu phim là một tình trạng, không phải hành động lặp lại, nên không dùng would. Sau used to là be nguyên mẫu, và câu khẳng định cần đủ chữ d.',
          ),
        },
        {
          title: 'Used to hay quá khứ đơn',
          text: `Used to chỉ dùng cho thói quen và tình trạng đã thay đổi. Việc xảy ra một lần, có số lần hoặc có khoảng thời gian rõ thì dùng quá khứ đơn.
> I went to Hue last year. | Năm ngoái tôi đi Huế.
> I lived there for two years. | Tôi sống ở đó hai năm.
! I used to go to Hue last year. | Một lần, có mốc: went.
! I used to live there for two years. | Có for two years: lived.
! I used to visit Hue three times. | Có số lần: visited.`,
          check: ask(
            'She ___ her arm when she was seven.',
            'broke',
            ['used to break', 'would break', 'used to broke'],
            'Gãy tay là việc xảy ra một lần, không phải thói quen, nên dùng quá khứ đơn. Used to và would sẽ khiến câu nghe như hồi bảy tuổi ngày nào cũng gãy tay.',
          ),
        },
        {
          title: 'Bây giờ thì sao',
          text: `Used to chỉ có ở quá khứ. Thói quen hiện tại dùng hiện tại đơn với usually.
> I usually get up at six. | Tôi thường dậy lúc sáu giờ.
! I use to get up at six. | Nói về hiện tại thì dùng usually get up.
Hai từ này giúp so sánh trước và nay:
> I used to eat meat, but I don’t any more. | Trước đây tôi ăn thịt, nhưng giờ không ăn nữa.
> She used to be shy, but now she isn’t. | Trước đây cô ấy nhút nhát, giờ thì không.`,
          check: ask(
            'Chọn câu đúng để nói “Bây giờ tôi thường đi làm bằng xe buýt”.',
            'I usually go to work by bus.',
            ['I use to go to work by bus.', 'I used to go to work by bus.', 'I am use to go to work by bus.'],
            'Thói quen hiện tại dùng hiện tại đơn với usually. Used to go nghĩa là trước đây có, giờ không còn. “Use to” không có nghĩa “thường” ở hiện tại.',
          ),
        },
      ],
      story: {
        title: 'Công viên ngày xưa',
        lines: [
          [
            'My grandfather <b>used to work</b> at this funfair.',
            'Ông tôi trước đây làm việc ở hội chợ này.',
          ],
          [
            'It <b>didn’t use to be</b> so big. There <b>used to be</b> only three rides.',
            'Trước đây nó không lớn thế này. Chỉ có ba trò chơi.',
          ],
          [
            'Every Saturday he <b>would take</b> my mother with him.',
            'Thứ Bảy nào ông cũng đưa mẹ tôi đi cùng.',
          ],
          ['She <b>would eat</b> ice cream and watch the lights.', 'Mẹ hay ăn kem và ngắm đèn.'],
          [
            'One night she <b>met</b> my father near the big wheel.',
            'Một đêm nọ mẹ gặp bố tôi gần vòng quay lớn.',
          ],
          ['Now they come here with me.', 'Bây giờ bố mẹ đến đây cùng tôi.'],
        ],
        checks: [
          ask(
            'Vì sao câu thứ năm dùng met, không dùng used to meet?',
            'Vì việc gặp chỉ xảy ra một lần',
            ['Vì meet là động từ trạng thái', 'Vì việc gặp vẫn còn lặp lại', 'Vì bố mẹ là hai người'],
            'One night chỉ một đêm cụ thể, nên đây là việc một lần và cần quá khứ đơn. Used to meet sẽ có nghĩa hồi đó họ hay gặp nhau ở chỗ ấy.',
          ),
          ask(
            'Có thể đổi used to thành would ở câu “There used to be only three rides” không?',
            'Không, vì đó là tình trạng, không phải hành động lặp lại',
            [
              'Có, vì would luôn thay được used to',
              'Có, nhưng phải thêm -ed vào be',
              'Không, vì would chỉ dùng cho tương lai',
            ],
            'Có ba trò chơi là một tình trạng ngày trước, nên chỉ dùng used to. Would dùng được cho hành động lặp lại, như he would take my mother ở câu sau.',
          ),
        ],
      },
      practice: [
        ask(
          'We ___ in a small flat, but now we have a house.',
          'used to live',
          ['use to live', 'used to living', 'are used to live'],
          'Now we have a house cho thấy tình trạng đã thay đổi, nên dùng used to và live nguyên mẫu. Câu khẳng định không bỏ chữ d, và sau used to ở nghĩa này không có -ing.',
        ),
        ask(
          'He ___ like vegetables, but now he loves them.',
          'didn’t use to',
          ['doesn’t use to', 'wasn’t use to', 'not used to'],
          'Trước đây không thích, giờ rất thích, nên phủ định thói quen cũ bằng didn’t use to. Doesn’t là hiện tại. Not không đứng một mình trước động từ.',
        ),
        ask(
          '___ your mother use to work here?',
          'Did',
          ['Does', 'Was', 'Has'],
          'Câu hỏi với use to luôn mở đầu bằng Did vì đây là chuyện đã qua. Does là hiện tại. Was và has không đi với use to theo sau là động từ.',
        ),
        ask(
          'Bạn muốn giữ used to. Phần nào phải sửa trong câu: “I used to walked to school with Nam.”?',
          'walked',
          ['used to', 'to school', 'with Nam'],
          'Sau used to phải là động từ nguyên mẫu walk. Used đã báo quá khứ nên động từ chính không thêm -ed nữa, giống như khi có did.',
        ),
        ask(
          'Chọn câu dịch đúng: “Trước đây ở đây có một cái cây to.”',
          'There used to be a big tree here.',
          [
            'There used to have a big tree here.',
            'There would be a big tree here before.',
            'Here used to has a big tree.',
          ],
          '“Có” chỉ sự tồn tại là there be, nên dùng there used to be. Have là lỗi dịch từng chữ. Would không dùng cho tình trạng ngày trước.',
        ),
        ask(
          'When I was at primary school, my grandmother ___ me a story every night.',
          'would tell',
          ['would told', 'use to tell', 'used to telling'],
          'Kể chuyện mỗi đêm là hành động lặp lại ngày trước, đã có bối cảnh when I was, nên dùng would tell. Sau would và used to đều là động từ nguyên mẫu.',
        ),
        ask(
          'I ___ a dog when I was ten. Its name was Bim.',
          'used to have',
          ['would have', 'used to had', 'use to have'],
          'Have ở đây nghĩa là sở hữu, một tình trạng, nên không dùng would. Used to phải đủ chữ d trong câu khẳng định và theo sau là have nguyên mẫu.',
        ),
        ask(
          'Lan ___ to Singapore twice in 2018.',
          'went',
          ['used to go', 'would go', 'use to go'],
          'Twice in 2018 cho biết số lần và thời điểm rõ ràng, nên dùng quá khứ đơn. Used to và would chỉ dành cho thói quen, không đi với số lần cụ thể.',
        ),
        ask(
          'Tìm câu SAI.',
          'Tom would be very shy when he was a boy.',
          [
            'Tom used to be very shy.',
            'Tom was very shy when he was a boy.',
            'Tom didn’t use to be very shy.',
          ],
          'Nhút nhát là tình trạng, nên không dùng would để tả ngày trước. Used to be và was đều đúng. Would chỉ hợp với hành động lặp lại như would sit alone.',
        ),
        ask(
          '“Anna used to play tennis.” cho biết điều gì?',
          'Bây giờ Anna không còn chơi thường xuyên',
          ['Bây giờ Anna vẫn chơi mỗi tuần', 'Anna chỉ chơi đúng một lần', 'Anna sắp bắt đầu chơi'],
          'Used to nói về thói quen của ngày trước và ngầm cho biết hiện tại đã khác. Thói quen đang còn thì dùng Anna plays, việc một lần thì dùng Anna played.',
        ),
        ask(
          '“Did you use to have long hair?” Chọn câu trả lời ngắn đúng.',
          'Yes, I did.',
          ['Yes, I used.', 'Yes, I had.', 'Yes, I do.'],
          'Câu hỏi mở đầu bằng did nên trả lời lặp lại did. “I used” không đứng một mình được. Do thuộc về hiện tại, trong khi câu hỏi nói về ngày trước.',
        ),
        ask(
          'Câu nào nói về thói quen HIỆN TẠI?',
          'I usually drink tea in the morning.',
          [
            'I used to drink tea in the morning.',
            'I would drink tea every morning when I was a student.',
            'I drank tea this morning.',
          ],
          'Hiện tại đơn drink với usually nói về thói quen đang còn. Used to và would đều đặt thói quen vào ngày trước. Drank kể một việc đã xong.',
        ),
        ask(
          'They ___ in that village for six years, then they moved.',
          'lived',
          ['used to live', 'would live', 'use to live'],
          'Có for six years là khoảng thời gian rõ ràng đã khép lại, nên dùng quá khứ đơn lived. Used to không đi với khoảng thời gian cụ thể như vậy.',
        ),
        ask(
          'Viết lại câu “Minh was fat, but he isn’t now.” Câu nào cùng nghĩa?',
          'Minh used to be fat.',
          ['Minh used to was fat.', 'Minh usually is fat.', 'Minh didn’t use to be fat.'],
          'Tình trạng trước có, nay không còn, nên dùng used to be. Sau used to là nguyên mẫu, không dùng was. Câu phủ định sẽ có nghĩa ngược lại, tức là trước đây không béo.',
        ),
      ],
      tip: 'Used to: trước có, nay không. Có did thì use bỏ d.',
    },
    {
      id: 'be-get-used-to',
      title: 'Quen với điều gì',
      english: 'Be used to, get used to',
      goal: 'Bạn phân biệt được used to với be used to, get used to và dùng đúng dạng đi sau.',
      cards: [
        {
          title: 'Quen rồi, không thấy lạ',
          text: `<b>Be used to</b> nghĩa là đã quen với điều gì, không còn thấy lạ hay khó. Ở đây used là tính từ, còn to là giới từ, nên theo sau là danh từ hoặc V-ing.
= S + be + used to + danh từ / V-ing
> I am used to the noise. | Tôi quen với tiếng ồn rồi.
> She is used to getting up early. | Cô ấy quen dậy sớm rồi.
! She is used to get up early. | Sau to này phải là getting up.
! I used to the noise. | Thiếu be: I am used to the noise.`,
          check: ask(
            'Nam lives near the airport. He ___ the noise.',
            'is used to',
            ['used to', 'uses to', 'is use to'],
            'Sau chỗ trống là danh từ the noise, và ý là Nam đã quen, nên cần đủ is used to. Used to một mình phải đi với động từ. Used ở đây luôn có d.',
          ),
        },
        {
          title: 'Đang dần quen',
          text: `<b>Get used to</b> nói về <b>quá trình</b> từ lạ đến quen. Get chia theo thì như động từ bình thường.
= S + get + used to + danh từ / V-ing
> I’m getting used to my new school. | Tôi đang quen dần với trường mới.
> He got used to living alone. | Anh ấy đã quen với việc sống một mình.
> Have you got used to the food yet? | Bạn quen đồ ăn chưa?
# be used to | get used to
# đã quen | trở nên quen`,
          check: ask(
            'The new job was hard at first, but after a month I ___ it.',
            'got used to',
            ['used to', 'get use to', 'was used'],
            'Từ khó đến quen sau một tháng là một quá trình đã xong, nên dùng got used to. Used to phải đi với động từ. “Was used” thiếu to nên không nối được với it.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Với be used to, dùng be. Với get used to, dùng do, does, did hoặc have.
= S + be not + used to + ...
= S + didn’t get used to + ...
> I’m not used to driving on the left. | Tôi chưa quen lái xe bên trái.
> Are you used to the cold? | Bạn quen với cái lạnh chưa?
> Did she get used to it? | Cô ấy có quen được không?
! I don’t used to the cold. | Cần be: I’m not used to the cold.
Used luôn giữ d vì là tính từ.`,
          check: ask(
            'Chọn câu đúng để nói “Tôi chưa quen ăn đồ cay”.',
            'I’m not used to eating spicy food.',
            [
              'I don’t used to eat spicy food.',
              'I’m not used to eat spicy food.',
              'I’m not use to eating spicy food.',
            ],
            'Chưa quen là I’m not used to, và sau giới từ to cần eating. Dùng eat nguyên mẫu là nhầm với used to chỉ thói quen cũ. Used giữ nguyên chữ d.',
          ),
        },
        {
          title: 'Ba cụm nhìn giống nhau',
          text: `Nhìn trước xem có be hoặc get không, nhìn sau xem là V hay V-ing.
# Cụm | Theo sau | Nghĩa
# used to | V | trước đây hay
# be used to | N, V-ing | đã quen
# get used to | N, V-ing | dần quen
> I used to drive a truck. | Trước đây tôi lái xe tải.
> I’m used to driving a truck. | Tôi quen lái xe tải rồi.`,
          check: ask(
            '“Lan is used to working at night.” nghĩa là gì?',
            'Lan đã quen làm việc ban đêm',
            [
              'Trước đây Lan làm việc ban đêm, giờ không',
              'Lan sắp làm việc ban đêm',
              'Lan không muốn làm việc ban đêm',
            ],
            'Có is đứng trước và working theo sau, nên nghĩa là đã quen. Muốn nói trước đây làm mà giờ thôi, ta dùng Lan used to work at night.',
          ),
        },
        {
          title: 'Dùng ở các thì khác',
          text: `Be và get đổi theo thì, phần used to không đổi.
# Thì | Ví dụ
# quá khứ | I wasn’t used to the heat.
# hiện tại hoàn thành | She has got used to it.
# tiếp diễn | We are getting used to it.
Người Mỹ thường nói has gotten used to.
! It takes time to get used to live here. | Sau used to là living.
! I am get used to it. | Dùng I’m getting used to it hoặc I’m used to it.`,
          check: ask(
            'When I first came to Hanoi, I ___ the cold winter.',
            'wasn’t used to',
            ['didn’t used to', 'am not used to', 'wasn’t use to'],
            'Lúc mới đến là quá khứ và theo sau là danh từ the cold winter, nên dùng wasn’t used to. Didn’t used to cần động từ theo sau. Used giữ d vì là tính từ.',
          ),
        },
      ],
      story: {
        title: 'Tuần đầu làm đêm',
        lines: [
          ['Anna started a job at the funfair last week.', 'Tuần trước Anna bắt đầu làm việc ở hội chợ.'],
          [
            'She <b>used to work</b> in an office, so everything is new.',
            'Trước đây cô ấy làm văn phòng, nên mọi thứ đều mới.',
          ],
          [
            'She <b>isn’t used to going</b> to bed at two in the morning.',
            'Cô ấy chưa quen đi ngủ lúc hai giờ sáng.',
          ],
          ['But she <b>is getting used to</b> the loud music.', 'Nhưng cô ấy đang quen dần với nhạc lớn.'],
          [
            '“You’re doing well,” says Tom. “I <b>am used to working</b> at night.”',
            '“Bạn đang làm tốt mà,” Tom nói. “Mình quen làm đêm rồi.”',
          ],
          ['“It took me a month to <b>get used to</b> it.”', '“Mình mất một tháng mới quen được.”'],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng work, còn câu của Tom dùng working?',
            'Câu hai nói thói quen cũ, câu của Tom có am nên nghĩa là đã quen',
            [
              'Câu hai nói về một người, câu của Tom nói về nhiều người',
              'Câu hai là văn viết, câu của Tom là lời nói',
              'Hai câu cùng nghĩa, chọn dạng nào cũng được',
            ],
            'Used to không có be đi với động từ nguyên mẫu, nghĩa là trước đây. Am used to có to là giới từ, nên theo sau là V-ing và nghĩa là đã quen.',
          ),
          ask(
            'Nếu Anna đã quen nhạc lớn hoàn toàn, câu thứ tư viết thế nào?',
            'She is used to the loud music.',
            [
              'She used to the loud music.',
              'She is use to the loud music.',
              'She gets use to the loud music.',
            ],
            'Đã quen hẳn là trạng thái nên dùng is used to với danh từ. Bỏ is thì câu thiếu động từ. Used ở cụm này luôn có d vì là tính từ.',
          ),
        ],
      },
      practice: [
        ask(
          'My grandmother gets up at four every day. She is used to ___ up early.',
          'getting',
          ['get', 'gets', 'got'],
          'Trước used to có is, nên to là giới từ và cần V-ing. Get nguyên mẫu chỉ đi với used to nghĩa là trước đây, khi không có be đứng trước.',
        ),
        ask(
          'I ___ live in the countryside, but now I live in a city.',
          'used to',
          ['am used to', 'get used to', 'was used to'],
          'Sau chỗ trống là live nguyên mẫu và tình trạng đã thay đổi, nên dùng used to. Các dạng có be hoặc get phải đi với living, và nghĩa sẽ thành “quen”.',
        ),
        ask(
          'Tom is from a hot country. He ___ cold weather.',
          'isn’t used to',
          ['doesn’t used to', 'didn’t use to', 'isn’t use to'],
          'Theo sau là danh từ cold weather và ý là chưa quen, nên dùng isn’t used to. Didn’t use to cần một động từ. Used là tính từ nên giữ chữ d.',
        ),
        ask(
          '___ you used to your new glasses?',
          'Are',
          ['Do', 'Did', 'Have'],
          'Used to theo sau bằng danh từ your new glasses, nghĩa là quen, nên câu hỏi dùng be: Are. Do và did không đi với tính từ used. Have thiếu got.',
        ),
        ask(
          'Mai is from Hue. She is slowly getting used to ___ in Hanoi.',
          'living',
          ['live', 'lived', 'be live'],
          'Get used to có to là giới từ nên theo sau là V-ing. Live là lỗi hay gặp vì người học tưởng to V nguyên mẫu. Lived không đứng sau giới từ.',
        ),
        ask(
          'Người nói muốn nói mình đã quen. Phần nào sai trong câu: “I am used to drink coffee without sugar.”?',
          'drink',
          ['am', 'coffee', 'without sugar'],
          'Ý là đã quen nên phải giữ am used to, và sau giới từ to cần drinking. Drink nguyên mẫu chỉ đi với used to nghĩa là trước đây hay làm.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi đang quen dần với công việc mới.”',
          'I’m getting used to my new job.',
          ['I’m used to get my new job.', 'I used to my new job.', 'I’m get used to my new job.'],
          'Đang quen dần là quá trình nên dùng be getting used to. “I’m get” ghép be với động từ nguyên mẫu. “I used to my new job” thiếu be hoặc get.',
        ),
        ask(
          'It was difficult at first, but Mai ___ to cooking for ten people.',
          'has got used',
          ['has get used', 'has got use', 'used'],
          'Từ khó đến quen, tính đến bây giờ, nên dùng has got used to và V-ing cooking. Get không phải V3. Used một mình không đi với to cooking.',
        ),
        ask(
          'Câu nào có nghĩa “Trước đây Minh hay đi bộ đi làm”?',
          'Minh used to walk to work.',
          [
            'Minh is used to walking to work.',
            'Minh got used to walking to work.',
            'Minh is getting used to walking to work.',
          ],
          'Trước đây hay làm dùng used to và walk nguyên mẫu, không có be hoặc get. Ba câu kia đều nói về việc quen: đã quen, đã trở nên quen, đang quen dần.',
        ),
        ask(
          'Tìm câu SAI.',
          'She isn’t used to work with children.',
          [
            'She isn’t used to working with children.',
            'She didn’t use to work with children.',
            'She used to work with children.',
          ],
          'Isn’t used to cần V-ing nên phải là working. Didn’t use to và used to nói về ngày trước, đi với work nguyên mẫu nên đúng.',
        ),
        ask(
          'At first the dog was afraid of us, but it slowly ___ us.',
          'got used to',
          ['was use to', 'used to', 'gets use to'],
          'Slowly cho thấy một quá trình, theo sau là us, nên dùng got used to. Used to một mình phải đi với động từ. Used trong cụm này không bao giờ mất d.',
        ),
        ask(
          'Tài xế xe tải nói: “Long trips are easy for me.” Câu nào cùng ý?',
          'I’m used to driving for hours.',
          [
            'I used to drive for hours, but not now.',
            'I’m not used to driving for hours.',
            'I didn’t use to drive for hours.',
          ],
          'Đường dài dễ với người này vì đã quen, nên dùng I’m used to driving. Câu có “not now” nói về thói quen đã bỏ. Câu có not nghĩa ngược lại.',
        ),
        ask(
          'Vì sao sau “get used to” dùng V-ing?',
          'Vì to ở đây là giới từ',
          ['Vì get luôn đi với V-ing', 'Vì việc đó đang diễn ra lúc nói', 'Vì used là quá khứ'],
          'Sau giới từ, động từ phải ở dạng V-ing, giống after eating. Vì vậy có thể thay bằng danh từ: get used to the food. V-ing ở đây không có nghĩa “đang”.',
        ),
        ask(
          'I ___ hate the city, but now I ___ to the traffic.',
          'used to / am used',
          ['am used to / used', 'used to / used', 'use to / am use'],
          'Vế đầu nói tình cảm ngày trước với hate nguyên mẫu nên dùng used to. Vế sau theo sau là the traffic, nghĩa là đã quen, nên phải có am used to.',
        ),
      ],
      tip: 'Có be hoặc get trước used to thì sau nó là V-ing.',
    },
    {
      id: 'narrative-tenses',
      title: 'Kể một câu chuyện',
      english: 'Narrative tenses',
      goal: 'Bạn phối hợp được bốn thì quá khứ để kể một câu chuyện rõ ràng, có khung cảnh và có trước có sau.',
      cards: [
        {
          title: 'Bốn thì, bốn việc',
          text: `Một câu chuyện hay thường dùng cả bốn thì quá khứ, mỗi thì một nhiệm vụ.
# Thì | Nhiệm vụ
# V2 | các việc chính nối tiếp
# was / were V-ing | khung cảnh, việc đang dở
# had V3 | việc đã xong trước đó
# had been V-ing | việc kéo dài trước đó
> It was raining. I ran home. I had lost my umbrella. | Trời đang mưa. Tôi chạy về nhà. Trước đó tôi đã làm mất ô.`,
          check: ask(
            'Trong chuyện kể, thì nào đưa các việc chính tiến lên từng bước?',
            'Quá khứ đơn',
            ['Quá khứ tiếp diễn', 'Quá khứ hoàn thành', 'Hiện tại hoàn thành'],
            'Các việc chính nối tiếp nhau dùng V2: He got up, dressed and left. Quá khứ tiếp diễn tả khung cảnh, còn quá khứ hoàn thành lùi về trước. Hiện tại hoàn thành không dùng để kể chuỗi việc.',
          ),
        },
        {
          title: 'Mở khung cảnh',
          text: `Đầu truyện, dùng quá khứ tiếp diễn để vẽ khung cảnh, rồi dùng quá khứ đơn cho việc mở đầu câu chuyện.
= S + was / were + V-ing + when + S + V2
> The sun was shining and people were eating outside. | Mặt trời đang chiếu, mọi người đang ăn ngoài trời.
> Suddenly a dog jumped on the table. | Bỗng một con chó nhảy lên bàn.
Be và các động từ trạng thái tả khung cảnh bằng V2: It was dark. We knew nobody.`,
          check: ask(
            'It ___ late and the wind ___. Suddenly, somebody screamed.',
            'was / was blowing',
            ['was being / blew', 'was / was blow', 'is / was blowing'],
            'Be chỉ trạng thái nên dùng was, còn gió thổi là khung cảnh kéo dài nên dùng was blowing. “Was blow” thiếu -ing. Cả đoạn ở quá khứ nên không dùng is.',
          ),
        },
        {
          title: 'Lùi lại để giải thích',
          text: `Khi muốn giải thích việc xảy ra trước, dùng had V3 hoặc had been V-ing. Sau đó quay lại quá khứ đơn.
> I opened my bag. My wallet was not there. I had left it at home. | Tôi mở túi. Ví không có. Tôi đã để nó ở nhà.
> Everybody was tired. We had been walking since six. | Ai cũng mệt. Chúng tôi đã đi bộ từ sáu giờ.
Đã lùi rồi thì không cần had cho mọi động từ: chỉ cần làm rõ thứ tự.`,
          check: ask(
            'Tom sat down with his first prize and smiled. He ___ the race!',
            'had won',
            ['wins', 'has won', 'was winning'],
            'Tom cười vì cuộc đua đã thắng trước lúc ngồi xuống, nên lùi lại bằng had won. Has won không đi với mốc sat và smiled. Was winning nghĩa là cuộc đua chưa kết thúc.',
          ),
        },
        {
          title: 'Từ nối câu chuyện',
          text: `Từ nối giúp người nghe theo kịp thứ tự.
- Mở đầu: one day, one evening, last summer
- Tiếp theo: first, then, after that, later
- Bất ngờ: suddenly
- Trước đó: before that, already, by the time
- Kết thúc: in the end, finally
> At first we were afraid. In the end, we laughed. | Lúc đầu chúng tôi sợ. Cuối cùng chúng tôi cười.
! After, we went home. | Đứng một mình đầu câu, nên dùng after that hoặc then.`,
          check: ask(
            'We bought our tickets. ___, we got on the big wheel.',
            'After that',
            ['By the time', 'While', 'Before that'],
            'Mua vé trước rồi mới lên vòng quay, và chỗ trống có dấu phẩy theo sau, nên dùng After that. While và by the time phải nối ngay với một mệnh đề. Before that làm ngược thứ tự.',
          ),
        },
        {
          title: 'Lỗi khi kể chuyện',
          text: `Ba lỗi thường gặp nhất:
! Last week I go to the park and see Lan. | Giữ quá khứ trong cả truyện: went, saw.
! I had got up, had eaten and had gone out. | Kể đúng thứ tự thì dùng V2: got up, ate, went out.
! While I walked, I was seeing a cat. | Việc dài và việc ngắn bị đảo: While I was walking, I saw a cat.
Trước khi kể, hãy hỏi: việc chính là gì, cảnh lúc đó thế nào, có gì xảy ra trước đó không?`,
          check: ask(
            'Chọn đoạn đúng.',
            'I got home, opened the door and turned on the light.',
            [
              'I got home, open the door and turned on the light.',
              'I was get home, opened the door and turned on the light.',
              'I get home, opened the door and turned on the light.',
            ],
            'Ba việc nối tiếp nhau nên cả ba động từ đều là quá khứ đơn: got, opened, turned. Bỏ sót một động từ ở hiện tại hoặc thêm was đều làm câu sai.',
          ),
        },
      ],
      story: {
        title: 'Con gấu bông màu xanh',
        lines: [
          [
            'One evening the funfair <b>was closing</b>, and the lights <b>were going</b> out.',
            'Một buổi tối, hội chợ sắp đóng cửa, đèn đang tắt dần.',
          ],
          [
            'Mai <b>was walking</b> to the gate when she <b>heard</b> a small voice.',
            'Mai đang đi ra cổng thì nghe một giọng nói nhỏ.',
          ],
          [
            'A little girl <b>was sitting</b> alone. She <b>had been crying</b>.',
            'Một bé gái ngồi một mình. Bé vừa khóc xong.',
          ],
          ['She <b>had lost</b> her blue teddy bear.', 'Bé đã làm mất con gấu bông màu xanh.'],
          [
            'Mai <b>took</b> her hand, and they <b>went</b> back to the big wheel.',
            'Mai nắm tay bé, rồi hai người quay lại vòng quay lớn.',
          ],
          [
            'Somebody <b>had put</b> the bear on a seat. The girl <b>laughed</b>!',
            'Ai đó đã đặt con gấu lên một chiếc ghế. Cô bé cười!',
          ],
        ],
        checks: [
          ask(
            'Vì sao dùng had been crying mà không dùng was crying ở câu thứ ba?',
            'Vì bé khóc trước lúc Mai gặp, lúc đó còn dấu vết',
            [
              'Vì bé bắt đầu khóc sau khi gặp Mai',
              'Vì cry không có dạng tiếp diễn',
              'Vì bé khóc mỗi buổi tối',
            ],
            'Had been crying cho biết việc khóc kéo dài trước mốc đó, Mai nhận ra qua dấu vết. Was crying sẽ có nghĩa lúc Mai đến bé vẫn đang khóc.',
          ),
          ask(
            'Hai động từ nào ở câu thứ năm đưa câu chuyện tiến lên?',
            'took và went',
            ['had lost và took', 'was sitting và went', 'heard và had put'],
            'Took và went là quá khứ đơn, kể hai việc chính nối tiếp nhau. Had lost lùi về trước để giải thích, còn was sitting chỉ tả khung cảnh ở câu trước.',
          ),
        ],
      },
      practice: [
        ask(
          'Last night I ___ home when I ___ a strange noise.',
          'was walking / heard',
          ['walked / was hearing', 'was walking / hear', 'walk / heard'],
          'Đi bộ là việc nền đang diễn ra, nghe tiếng động là việc ngắn cắt ngang. Hear để nguyên thì vế sau chưa ở quá khứ. Hear cũng thường không dùng tiếp diễn.',
        ),
        ask(
          'He opened the box, ___ the letter and ___ to cry.',
          'read / started',
          ['reads / started', 'was reading / start', 'had read / starts'],
          'Ba việc nối tiếp nhau nên đều là quá khứ đơn, và V2 của read vẫn viết là read. Reads, starts là hiện tại nên không khớp với opened.',
        ),
        ask(
          'When we got to the cinema, the film ___, so we missed the first part.',
          'had started',
          ['has started', 'was start', 'starts'],
          'Lỡ mất phần đầu nghĩa là phim bắt đầu trước lúc đến, nên dùng had started. Has started tính đến bây giờ, không khớp với got. “Was start” sai cấu trúc.',
        ),
        ask(
          'Mai was tired because she ___ since five in the morning.',
          'had been working',
          ['was working', 'has been working', 'had been work'],
          'Since five cho biết việc kéo dài đến lúc mệt (was tired), nên dùng had been working. Was working không đi với since theo nghĩa này. Has thuộc về hiện tại.',
        ),
        ask(
          'Phần nào sai trong câu: “While we were having lunch, a bird come in and took the bread.”?',
          'come',
          ['were having', 'took', 'While'],
          'Con chim bay vào và lấy bánh mì là hai việc ngắn nối tiếp trong quá khứ, nên come phải là came, giống took. Were having đúng vì là việc nền.',
        ),
        ask(
          'Câu nào hợp nhất để tả khung cảnh đầu truyện?',
          'It was snowing and children were playing in the street.',
          [
            'It snows and children play in the street.',
            'It has snowed and children have played in the street.',
            'It was snow and children were play in the street.',
          ],
          'Khung cảnh gồm những việc đang diễn ra lúc đó nên dùng was, were và V-ing. Hiện tại đơn và hiện tại hoàn thành không dùng để vẽ cảnh cho chuyện đã qua.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi không trả tiền được vì tôi đã để quên ví.”',
          'I couldn’t pay because I had left my wallet at home.',
          [
            'I couldn’t pay because I have left my wallet at home.',
            'I couldn’t pay because I was leaving my wallet at home.',
            'I can’t paid because I had left my wallet at home.',
          ],
          'Quên ví xảy ra trước lúc không trả tiền được, nên lùi lại bằng had left. Have left không khớp với couldn’t. Was leaving tả việc đang dở, không phải nguyên nhân có trước.',
        ),
        ask(
          '“When Lan arrived, Nam left.” và “When Lan arrived, Nam had left.” khác nhau thế nào?',
          'Ở câu sau, Lan không gặp được Nam',
          [
            'Ở câu trước, Nam đã đi từ lâu',
            'Ở câu sau, Nam đi khi Lan vừa vào',
            'Hai câu hoàn toàn cùng nghĩa',
          ],
          'Had left cho biết Nam đi trước khi Lan đến, nên họ không gặp nhau. Left ở câu trước nghĩa là Lan đến rồi Nam mới đi, hai người có thể đã gặp.',
        ),
        ask(
          '___ the train stopped, everybody got off.',
          'When',
          ['During', 'Suddenly', 'After that'],
          'Cần một từ nối đi với mệnh đề the train stopped, và hai việc nối tiếp nhau, nên dùng When. During chỉ đi với danh từ. Suddenly và after that không nối được hai mệnh đề trong một câu.',
        ),
        ask(
          'Tìm câu SAI.',
          'We were hungry because we haven’t eaten.',
          [
            'We were hungry because we hadn’t eaten.',
            'We are hungry because we haven’t eaten.',
            'We were hungry, so we ate.',
          ],
          'Mốc là were hungry trong quá khứ, nên phần có trước phải là hadn’t eaten. Haven’t eaten chỉ đi với are hungry, khi mốc là bây giờ.',
        ),
        ask(
          'Anna ___ along the beach when she ___ a ring. Somebody ___ it there.',
          'was running / found / had lost',
          ['ran / was finding / lost', 'was running / found / has lost', 'was running / finds / had lost'],
          'Chạy là việc nền, tìm thấy là việc ngắn ở mốc chính, còn ai đó làm mất nhẫn thì có trước nữa. Has lost và finds thuộc về hiện tại nên làm lệch câu chuyện.',
        ),
        ask(
          'In the end, the boy ___ his mother, and they ___ home together.',
          'found / went',
          ['was finding / were going', 'had found / go', 'finds / went'],
          'In the end mở phần kết, gồm hai việc nối tiếp, nên dùng quá khứ đơn found và went. Để lẫn finds hoặc go là đang kể quá khứ mà nhảy về hiện tại.',
        ),
        ask(
          'Vì sao câu “I ran to the door. Somebody had closed it.” dùng had closed?',
          'Cửa đóng trước khi tôi chạy đến',
          ['Cửa đóng sau khi tôi chạy đến', 'Cửa đang đóng dở lúc tôi chạy', 'Cửa đóng mỗi ngày vào giờ đó'],
          'Câu chuyện đang ở lúc ran, rồi lùi về việc có trước bằng had closed. Nếu cửa đóng sau đó, ta viết somebody closed it. Đang đóng dở thì là was closing.',
        ),
        ask(
          'Đoạn nào kể đúng: tôi đến muộn, bữa tiệc đã hết, tôi về nhà?',
          'I arrived late. The party had finished, so I went home.',
          [
            'I arrived late. The party finishes, so I went home.',
            'I had arrived late. The party has finished, so I go home.',
            'I was arriving late. The party was finish, so I went home.',
          ],
          'Hai việc chính là arrived và went, còn bữa tiệc kết thúc trước khi đến nên dùng had finished. Các đoạn còn lại lẫn thì hiện tại hoặc sai dạng động từ.',
        ),
      ],
      tip: 'V2 để tiến, was V-ing để vẽ cảnh, had V3 để lùi.',
    },
  ],
});
