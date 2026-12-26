/* B.VII: Quá khứ hoàn thành */
defineChapter('tenses', {
  id: 'past-perfect',
  title: 'Quá khứ hoàn thành',
  blurb: 'Việc xảy ra trước một việc khác đã qua.',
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
      id: 'past-perfect-or-past',
      title: 'Had V3 hay V2?',
      english: 'Past perfect or past simple',
      goal: 'Bạn xếp đúng thứ tự hai việc trong quá khứ và chọn đúng had V3 hay V2 cho mỗi việc.',
      cards: [
        {
          title: 'Đánh số thứ tự',
          text: `Khi câu có hai việc đã qua, hãy đánh số trước khi chia động từ.
= Việc 1 (xảy ra trước) → had + V3
= Việc 2 (xảy ra sau) → V2
> The rain had stopped when I woke up. | Khi tôi thức dậy, mưa đã tạnh.
(1) mưa tạnh, (2) tôi thức dậy.
! The rain stopped when I had woken up. | Đánh số ngược rồi: had phải đi với việc 1.`,
          check: ask(
            'When we got to the station, the train ___. We had to wait for the next one.',
            'had left',
            ['has left', 'had leave', 'was left'],
            'Phải đợi chuyến sau nghĩa là tàu đi trước, chúng tôi đến sau. Việc xảy ra trước dùng had left. Has left tính đến bây giờ, không khớp với got.',
          ),
        },
        {
          title: 'Vế because',
          text: `Nguyên nhân thường xảy ra <b>trước</b> kết quả. Vì vậy vế sau because hay dùng had V3.
= S + V2 (kết quả) + because + S + had + V3 (nguyên nhân)
> She failed because she hadn’t studied. | Cô ấy trượt vì trước đó không học.
> I didn’t recognize him because he had changed a lot. | Tôi không nhận ra anh ấy vì anh ấy đã thay đổi nhiều.
Vế sau <b>so</b> thì ngược lại, là kết quả:
> We hadn’t eaten, so we were hungry. | Chúng tôi chưa ăn nên đói.`,
          check: ask(
            'The grass was yellow because it ___ for months.',
            'hadn’t rained',
            ['hasn’t rained', 'didn’t rained', 'hadn’t rain'],
            'Không mưa nhiều tháng là nguyên nhân có trước lúc cỏ vàng (was), nên dùng hadn’t rained. Hasn’t tính đến hiện tại. Sau hadn’t cần V3, và sau didn’t thì bỏ -ed.',
          ),
        },
        {
          title: 'Kể lại lời nói',
          text: `Khi kể lại điều ai đó nói về một việc xảy ra trước lúc nói, việc ấy lùi thành had V3.
= S + said / told me + that + S + had + V3
> He told me that he had lost his wallet. | Anh ấy kể với tôi rằng anh ấy đã mất ví.
> I knew that I had seen her before. | Tôi biết mình từng gặp cô ấy.
! She told me that she had saw that film. | Sau had là V3: had seen.
! He told me that he has lost it. | Kể chuyện lúc đó thì dùng had lost.`,
          check: ask(
            'She told me that she ___ that film before, so we chose another one.',
            'had seen',
            ['had saw', 'has saw', 'had see'],
            'Việc xem phim xảy ra trước lúc cô ấy kể (told), nên dùng had và V3 seen. Saw là V2, không đứng sau had hoặc has.',
          ),
        },
        {
          title: 'Hỏi và phủ định',
          text: `Ở mỗi vế, dùng đúng trợ động từ của vế đó. Vế có had không cần did.
= Had + S + V3 + before + S + V2?
> Had you finished before he came? | Bạn đã xong trước khi anh ấy đến chưa?
> They hadn’t told us, so we were surprised. | Họ chưa cho biết nên chúng tôi bất ngờ.
! They didn’t went out. | Quá khứ đơn: didn’t go out.
! Had you finish? | Sau had là V3: Had you finished?`,
          check: ask(
            '___ your homework before you went to bed?',
            'Had you finished',
            ['Had you finish', 'Did you finished', 'Have you finished'],
            'Việc làm xong bài phải xảy ra trước went nên hỏi bằng had và V3 finished. Sau did cần nguyên mẫu finish. Have tính đến bây giờ nên không khớp với went.',
          ),
        },
        {
          title: 'Một had là đủ',
          text: `Đừng cho cả hai vế thì quá khứ hoàn thành. Chỉ việc xảy ra trước mới cần had.
> After the guests had left, I cleaned the house. | Khách về rồi thì tôi dọn nhà.
! After the guests had left, I had cleaned the house. | Dọn nhà là việc sau: I cleaned.
As soon as (ngay khi) cũng theo thứ tự này:
> As soon as I had finished my exam, I felt better. | Ngay khi thi xong, tôi thấy nhẹ người.
Không có việc thứ hai thì dùng V2: I saw him yesterday.`,
          check: ask(
            'Câu nào đúng?',
            'After they had had lunch, they went for a walk.',
            [
              'After they had had lunch, they had gone for a walk.',
              'After they have had lunch, they went for a walk.',
              'After they had have lunch, they went for a walk.',
            ],
            'Ăn trưa là việc 1 nên dùng had had: had đầu tạo thì, had sau là V3 của have. Đi dạo là việc 2 nên dùng went. Have không khớp với went.',
          ),
        },
      ],
      story: {
        title: 'Chiếc ví ở quầy vé',
        lines: [
          [
            'Yesterday I <b>went</b> back to the funfair because I <b>had lost</b> my wallet.',
            'Hôm qua tôi quay lại hội chợ vì đã mất ví.',
          ],
          [
            'When I <b>got</b> there, the ticket office <b>had</b> already <b>closed</b>.',
            'Khi tôi đến nơi, quầy vé đã đóng cửa.',
          ],
          [
            'An old man <b>was</b> still there. He <b>smiled</b> at me.',
            'Một ông cụ vẫn còn ở đó. Ông mỉm cười với tôi.',
          ],
          [
            'He <b>told</b> me that he <b>had found</b> a wallet under the big wheel.',
            'Ông kể rằng ông đã nhặt được một chiếc ví dưới vòng quay lớn.',
          ],
          ['He <b>opened</b> a box and <b>gave</b> it to me.', 'Ông mở một cái hộp và đưa nó cho tôi.'],
          [
            'Nobody <b>had taken</b> anything, so I <b>was</b> very happy.',
            'Không ai lấy gì cả nên tôi rất vui.',
          ],
        ],
        checks: [
          ask(
            'Vì sao “He opened a box and gave it to me” không cần had?',
            'Vì hai việc được kể đúng thứ tự xảy ra',
            [
              'Vì hai việc xảy ra trước lúc tôi đến',
              'Vì open là động từ có quy tắc',
              'Vì câu đó không ở quá khứ',
            ],
            'Mở hộp rồi đưa ví là chuỗi việc nối tiếp, chuyện cứ tiến tới, nên dùng V2 cho cả hai. Had chỉ cần khi người kể lùi lại một việc xảy ra trước đó.',
          ),
          ask(
            'Trong câu “he had found a wallet”, việc nhặt ví xảy ra khi nào?',
            'Trước lúc ông cụ kể với tôi',
            ['Sau khi ông cụ kể với tôi', 'Đúng lúc ông cụ đang kể', 'Sau khi tôi nhận lại ví'],
            'Told là mốc quá khứ, còn had found lùi về trước mốc đó. Nếu ông nhặt được ví sau khi nói chuyện thì câu không thể dùng had found.',
          ),
        ],
      },
      practice: [
        ask(
          'After she ___ her work, she went home.',
          'had finished',
          ['had finish', 'has finished', 'finishes'],
          'Làm xong việc là việc 1, về nhà là việc 2, nên vế after dùng had finished. Has và finishes thuộc hiện tại, không khớp với went. Sau had cần V3.',
        ),
        ask(
          'The police arrived after the thief ___.',
          'had escaped',
          ['has escaped', 'had escape', 'escapes'],
          'Tên trộm trốn trước rồi cảnh sát mới đến, nên việc trốn dùng had escaped. Has escaped và escapes đều thuộc hiện tại, trong khi arrived đặt câu ở quá khứ.',
        ),
        ask(
          'Phần nào sai trong câu: “By the time he was 20, he had win several awards.”?',
          'win',
          ['By the time', 'was', 'several awards'],
          'Sau had phải là V3, và V3 của win là won. By the time đi với V2 was làm mốc, nên phần đó đúng. Câu đúng là he had won several awards.',
        ),
        ask(
          'She ___ for the test, so she failed it.',
          'hadn’t studied',
          ['hasn’t studied', 'hadn’t study', 'didn’t studied'],
          'Không học là nguyên nhân có trước việc trượt, nên dùng hadn’t studied. Hasn’t không khớp với failed. Sau hadn’t cần V3, còn sau didn’t phải là study.',
        ),
        ask(
          'Before she ___ to Hanoi, Lan had lived in Hue.',
          'moved',
          ['had moved', 'moves', 'has moved'],
          'Sống ở Huế là việc 1 với had lived, chuyển đến Hà Nội là việc 2 nên dùng V2 moved. Nếu cả hai vế đều có had, người nghe không biết việc nào trước.',
        ),
        ask(
          'Câu nào nghĩa là: tôi đến rồi thì buổi diễn mới bắt đầu?',
          'When I arrived, the show started.',
          [
            'When I arrived, the show had started.',
            'The show had started before I arrived.',
            'By the time I arrived, the show had started.',
          ],
          'Hai động từ V2 kể hai việc nối tiếp: đến rồi mới bắt đầu. Ba câu còn lại đều có had started, nghĩa là buổi diễn bắt đầu trước khi tôi đến.',
        ),
        ask(
          'He ___ me that he had lost his phone the day before.',
          'told',
          ['had tell', 'tells', 'has told'],
          'Việc kể là việc 2, xảy ra sau khi mất điện thoại, nên dùng V2 told. Tells và has told thuộc hiện tại, không khớp với had lost và the day before.',
        ),
        ask(
          'Ghép đúng câu: “I / not recognize / him / because / he / change / a lot.”',
          'I didn’t recognize him because he had changed a lot.',
          [
            'I hadn’t recognized him because he changed a lot.',
            'I didn’t recognized him because he had changed a lot.',
            'I don’t recognize him because he had change a lot.',
          ],
          'Thay đổi xảy ra trước nên là had changed, không nhận ra là kết quả nên là didn’t recognize. Hai vế ngược thì sai thứ tự. Sau didn’t bỏ -ed.',
        ),
        ask(
          'Phần nào sai trong câu: “I didn’t know her because I haven’t met her before that day.”?',
          'haven’t met',
          ['didn’t know', 'because', 'before that day'],
          'That day là mốc trong quá khứ, nên phải lùi thành hadn’t met. Haven’t met tính đến bây giờ. Didn’t know là kết quả lúc đó nên đúng.',
        ),
        ask(
          'As soon as I had finished my exam, I ___ much better.',
          'felt',
          ['feel', 'had feel', 'have felt'],
          'Thấy nhẹ người là việc xảy ra sau khi thi xong, nên dùng V2 felt. Feel và have felt thuộc hiện tại. “Had feel” sai cả dạng lẫn thứ tự.',
        ),
        ask(
          'Câu nào chỉ cần quá khứ đơn, không cần had?',
          'I ___ (buy) this bag two days ago.',
          [
            'The train ___ (leave) before we got there.',
            'She was sad because she ___ (lose) her cat.',
            'He said that he ___ (never fly) before.',
          ],
          'Two days ago chỉ có một việc tại một thời điểm, nên dùng bought. Ba câu còn lại đều có một mốc quá khứ khác và việc trong ngoặc xảy ra trước mốc đó.',
        ),
        ask(
          'What ___ before you joined this company?',
          'had you done',
          ['you had done', 'had you did', 'have you done'],
          'Việc cần hỏi xảy ra trước joined nên dùng had, đảo lên trước you, rồi V3 done. Did là V2, còn have tính đến hiện tại.',
        ),
        ask(
          'Tìm câu SAI.',
          'The teacher had gave us the results.',
          [
            'The teacher had given us the results.',
            'The teacher gave us the results.',
            'The teacher had not given us the results.',
          ],
          'Ba dạng của give là give, gave, given. Sau had phải là given. Gave là V2 nên chỉ đứng một mình trong quá khứ đơn.',
        ),
        ask(
          'We ___ anything all day, so we ___ very hungry.',
          'hadn’t eaten / were',
          ['hadn’t ate / were', 'haven’t eaten / were', 'hadn’t eaten / had been being'],
          'Chưa ăn gì là nguyên nhân có trước nên dùng hadn’t eaten, còn đói là kết quả nên dùng were. Ate là V2. Haven’t không khớp với were.',
        ),
      ],
      tip: 'Đánh số hai việc: việc 1 had V3, việc 2 V2, chỉ một vế có had.',
    },
  ],
});
