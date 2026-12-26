/* B.VIII: Quá khứ hoàn thành tiếp diễn */
defineChapter('tenses', {
  id: 'past-perfect-continuous-tense',
  title: 'Quá khứ hoàn thành tiếp diễn',
  blurb: 'Việc kéo dài đến một lúc đã qua.',
  lessons: [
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
