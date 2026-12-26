/* B.XI: Tương lai hoàn thành */
defineChapter('tenses', {
  id: 'future-perfect-tense',
  title: 'Tương lai hoàn thành',
  blurb: 'Việc sẽ xong trước một mốc sau này.',
  lessons: [
    {
      id: 'future-perfect',
      title: 'Sẽ đã xong trước lúc đó',
      english: 'Future perfect',
      goal: 'Bạn nói được việc sẽ hoàn thành trước một mốc tương lai, và phủ định, đặt câu hỏi với will have V3.',
      cards: [
        {
          title: 'Xong trước một mốc tương lai',
          text: `Tương lai hoàn thành nhìn từ một mốc tương lai <b>ngược lại</b>: đến lúc đó, việc đã xong rồi. Tiếng Việt nói “đến lúc đó thì đã... xong”.
= S + will + have + V3
> I will have finished by six. | Đến sáu giờ tôi sẽ làm xong rồi.
> She will have left before you arrive. | Trước khi bạn đến, cô ấy sẽ đi rồi.
! I will finished by six. | Thiếu have.
! She will has left. | Sau will luôn là have, kể cả với she.`,
          check: ask(
            'By ten o’clock, the shops ___.',
            'will have closed',
            ['will have close', 'will has closed', 'will closed'],
            'By ten o’clock nghĩa là muộn nhất lúc mười giờ việc đóng cửa đã xong, nên dùng will have closed. Sau will luôn là have, và sau have là V3.',
          ),
        },
        {
          title: 'By, by the time và until',
          text: `<b>By</b> + mốc: chậm nhất là lúc đó. <b>By the time</b> + mệnh đề ở hiện tại đơn.
= By the time + S + V hiện tại, S + will have + V3
> By the time you wake up, I’ll have gone. | Lúc bạn thức dậy, tôi sẽ đi rồi.
> By 2050, many things will have changed. | Đến năm 2050, nhiều thứ sẽ đã thay đổi.
Until nói về việc <b>kéo dài đến</b> một mốc:
> I’ll work until six. | Tôi sẽ làm việc đến sáu giờ.
! By the time you will come, ... | Sau by the time dùng you come.`,
          check: ask(
            'By the time the film ___, the children will have fallen asleep.',
            'ends',
            ['will end', 'end', 'ended'],
            'Sau by the time nói về tương lai, động từ ở hiện tại đơn, và the film cần ends. Will end là lỗi lặp will. Ended không khớp với will have fallen ở vế sau.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Chỉ will thay đổi vị trí hoặc thêm not. Have và V3 giữ nguyên.
= S + won’t + have + V3
= Will + S + have + V3?
> I won’t have finished by noon. | Đến trưa tôi vẫn chưa làm xong.
> Will they have arrived by then? | Đến lúc đó họ đã tới chưa?
> How many will you have read? | Bạn sẽ đọc được bao nhiêu cuốn rồi?
! Will have they arrived? | Chỉ đảo will: Will they have arrived?
! I haven’t will finished. | Dùng won’t have.`,
          check: ask(
            '___ the meal by seven?',
            'Will you have cooked',
            ['Will have you cooked', 'Will you have cook', 'Do you will have cooked'],
            'Chỉ đưa will lên trước you, còn have cooked ở sau. Đảo cả will have là sai trật tự. Cook chưa phải V3, và do không dùng cùng will.',
          ),
        },
        {
          title: 'Already, just và never',
          text: `Các từ quen thuộc của thì hoàn thành đứng giữa have và V3.
= S + will + have + already / just + V3
> The show will have already started by then. | Đến lúc đó buổi diễn đã bắt đầu rồi.
> When you call, I’ll have just got up. | Khi bạn gọi, tôi sẽ vừa mới dậy.
Động từ trạng thái có thể đi với for:
> In May, we’ll have known each other for a year. | Đến tháng Năm, chúng tôi sẽ quen nhau được một năm.
! The train will already left. | Thiếu have: will have already left.`,
          check: ask(
            'Hurry! By the time we get there, the film ___.',
            'will have already started',
            ['will already started', 'will have already start', 'will has already started'],
            'Phim bắt đầu trước lúc đến nơi nên cần will have started, already đứng giữa have và V3. “Will already started” thiếu have, và sau will không dùng has.',
          ),
        },
        {
          title: 'Chọn trong ba dạng tương lai',
          text: `Cùng một mốc, ba dạng kể ba điều khác nhau.
# Dạng | Lúc mười giờ
# will V | việc bắt đầu từ lúc đó
# will be V-ing | việc đang dở
# will have V3 | việc đã xong
> At ten I’ll eat. | Mười giờ tôi sẽ ăn.
> At ten I’ll be eating. | Lúc mười giờ tôi sẽ đang ăn.
> By ten I’ll have eaten. | Đến mười giờ tôi đã ăn xong.`,
          check: ask(
            'Bạn đến lúc tám giờ. Tôi nấu xong lúc bảy rưỡi. Câu nào đúng?',
            'When you arrive, I will have cooked dinner.',
            [
              'When you arrive, I will be cooking dinner.',
              'When you arrive, I am cooking dinner.',
              'When you will arrive, I will cook dinner.',
            ],
            'Nấu xong trước lúc bạn đến nên dùng will have cooked. Will be cooking nghĩa là tám giờ vẫn đang nấu, trái với tình huống. Sau when cũng không dùng will.',
          ),
        },
      ],
      story: {
        title: 'Trước lúc nửa đêm',
        lines: [
          [
            'It is nine now, and the funfair closes at midnight.',
            'Bây giờ là chín giờ, và hội chợ đóng cửa lúc nửa đêm.',
          ],
          [
            'By midnight, we <b>will have sold</b> two thousand tickets.',
            'Đến nửa đêm, chúng tôi sẽ bán được hai nghìn vé.',
          ],
          [
            'The children <b>will have gone</b> home, and the music <b>will have stopped</b>.',
            'Trẻ em sẽ về nhà hết, và nhạc sẽ tắt.',
          ],
          ['Minh <b>will have cleaned</b> half of the floor.', 'Minh sẽ lau xong một nửa sàn.'],
          [
            'But he <b>won’t have finished</b>, because the floor is always dirty.',
            'Nhưng cậu ấy vẫn chưa xong, vì sàn lúc nào cũng bẩn.',
          ],
          [
            'At one, he <b>will be cleaning</b>, and I <b>will be sleeping</b>!',
            'Lúc một giờ, cậu ấy sẽ đang lau dọn, còn tôi đang ngủ!',
          ],
        ],
        checks: [
          ask(
            'Câu thứ tư cho biết điều gì về lúc nửa đêm?',
            'Một nửa sàn đã được lau xong',
            ['Minh mới bắt đầu lau sàn', 'Minh đã lau xong cả sàn', 'Minh sẽ không lau sàn'],
            'Will have cleaned nói phần việc đã hoàn thành tính đến nửa đêm, và phần đó là half of the floor. Mới bắt đầu thì phải nói he will start cleaning at midnight.',
          ),
          ask(
            'Câu cuối đổi sang will be cleaning vì lý do nào?',
            'Lúc một giờ việc lau dọn đang dở',
            [
              'Lúc một giờ việc lau dọn đã xong',
              'Việc lau dọn xảy ra vào hôm qua',
              'Việc lau dọn xong trước nửa đêm',
            ],
            'At one là một điểm và việc lau đang diễn ra lúc đó, nên dùng will be V-ing. Nếu đã xong trước một giờ, câu sẽ là he will have cleaned.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ this book by Friday, so you can have it then.',
          'will have read',
          ['will has read', 'will have reading', 'have will read'],
          'By Friday nghĩa là chậm nhất thứ Sáu sẽ đọc xong, nên dùng will have và V3 read. Sau will luôn là have, và will phải đứng trước have.',
        ),
        ask(
          'She ___ home by the time we get there.',
          'will have gone',
          ['will have went', 'will has gone', 'will gone'],
          'Lúc chúng tôi đến thì cô ấy đã về rồi, nên dùng will have và V3 gone. Went là V2. “Will gone” thiếu have.',
        ),
        ask(
          'Câu phủ định của “They will have arrived.” là gì?',
          'They won’t have arrived.',
          ['They will haven’t arrived.', 'They don’t will have arrived.', 'They won’t have arrive.'],
          'Not gắn vào will thành won’t, còn have arrived giữ nguyên. Không viết will haven’t, và don’t không dùng cùng will. Arrive thiếu -d nên không phải V3.',
        ),
        ask(
          'Phần nào sai trong câu: “By next month he will has saved enough money.”?',
          'has',
          ['By', 'saved', 'enough money'],
          'Sau will là động từ nguyên mẫu nên phải dùng have, kể cả với he. By next month báo việc xong trước mốc, vì vậy saved đúng là V3.',
        ),
        ask(
          'Next year my parents ___ married for thirty years.',
          'will have been',
          ['will have being', 'will has been', 'will been'],
          'Tính đến năm sau, tình trạng kết hôn kéo dài được ba mươi năm, nên dùng will have been. Being không đứng sau have. “Will been” thiếu have.',
        ),
        ask(
          'Chọn câu dịch đúng: “Đến sáu giờ tôi sẽ làm xong bài tập rồi.”',
          'I will have finished my homework by six.',
          [
            'I will have finished my homework until six.',
            'I will finished my homework by six.',
            'I will be finished do my homework by six.',
          ],
          '“Đến sáu giờ đã xong” là by six với will have finished. Until dùng cho việc kéo dài đến một mốc, không dùng cho lúc hoàn thành. “Will finished” thiếu have.',
        ),
        ask(
          'Điền từ đúng: “I’ll wait for you ___ nine, and then I’ll go home.”',
          'until',
          ['by', 'by the time', 'since'],
          'Việc đợi kéo dài liên tục đến chín giờ nên dùng until. By chỉ hạn chót để một việc xong. By the time cần một mệnh đề, còn since chỉ điểm bắt đầu.',
        ),
        ask(
          'By December, Lan ___ all the lessons in this course.',
          'will have learned',
          ['will have learn', 'will be learned', 'will has learned'],
          'All the lessons sẽ học xong trước tháng Mười hai nên dùng will have learned. Sau have cần V3, sau will không dùng has, còn will be learned là dạng bị động.',
        ),
        ask(
          'How many pages ___ by tonight?',
          'will you have written',
          ['will have you written', 'you will have written', 'will you have wrote'],
          'Trong câu hỏi chỉ will đứng trước you, rồi have written theo sau. Wrote là V2, không phải V3. Giữ you trước will là trật tự câu kể.',
        ),
        ask(
          'Bài thi từ hai giờ đến bốn giờ. Câu nào đúng về lúc năm giờ?',
          'By five, I will have finished the exam.',
          [
            'At five, I will be taking the exam.',
            'By five, I will finished the exam.',
            'At five, I will start the exam.',
          ],
          'Bài thi hết lúc bốn giờ nên đến năm giờ đã xong: will have finished. Will be taking chỉ đúng với lúc ba giờ, khi bài thi đang diễn ra.',
        ),
        ask(
          'Tìm câu SAI.',
          'By the time you will read this, I will have left.',
          [
            'By the time you read this, I will have left.',
            'I will have left by then.',
            'Will you have left by then?',
          ],
          'Sau by the time phải là hiện tại đơn read, không dùng will. Vế chính will have left thì đúng. Hai câu với by then đặt will đúng chỗ.',
        ),
        ask(
          'In May, I ___ this car for ten years.',
          'will have had',
          ['will have been having', 'will have have', 'will had'],
          'Have ở đây nghĩa là sở hữu, một trạng thái, nên không dùng been having mà dùng V3 had. “Will had” thiếu have.',
        ),
        ask(
          '“Don’t come at seven. I ___ the house then. Come at nine. I ___ by then.”',
          'will be cleaning / will have finished',
          [
            'will have cleaned / will be finishing',
            'will be clean / will have finish',
            'will cleaning / will finished',
          ],
          'Lúc bảy giờ việc dọn đang dở nên dùng will be cleaning, còn đến chín giờ đã xong nên dùng will have finished. Đổi ngược hai dạng thì lời khuyên thành vô lý.',
        ),
        ask(
          '“The train will have left by six.” Bạn đến ga lúc sáu giờ thì sao?',
          'Bạn bị lỡ tàu',
          ['Bạn thấy tàu đang rời ga', 'Bạn còn phải đợi tàu đến', 'Bạn lên tàu đúng giờ'],
          'Will have left by six nghĩa là chậm nhất sáu giờ tàu đã đi, nên đến lúc đó là quá muộn. Tàu đang rời ga thì phải nói will be leaving at six.',
        ),
      ],
      tip: 'By cộng mốc tương lai: nghĩ ngay đến will have V3.',
    },
    {
      id: 'future-continuous-or-perfect',
      title: 'Lúc đó đang làm hay đã xong?',
      english: 'Future continuous or future perfect',
      goal: 'Bạn phân biệt at với by và chọn đúng giữa will be V-ing và will have V3.',
      cards: [
        {
          title: 'At nhìn vào, by nhìn lại',
          text: `Cùng là chín giờ, nhưng hai giới từ kể hai điều khác nhau.
= At nine + will be + V-ing (đang dở)
= By nine + will have + V3 (đã xong)
> At nine, I’ll be doing my homework. | Lúc chín giờ, tôi sẽ đang làm bài tập.
> By nine, I’ll have done my homework. | Đến chín giờ, tôi sẽ làm xong bài tập.
By nghĩa là muộn nhất lúc đó, có thể xong sớm hơn.`,
          check: ask(
            'By midnight, the workers ___ all the lights.',
            'will have fixed',
            ['will be fix', 'will have fix', 'will has fixed'],
            'By midnight đặt hạn chót nên việc sửa đã xong tính đến lúc đó: will have fixed. Fix chưa phải V3, và sau will luôn là have, không phải has.',
          ),
        },
        {
          title: 'Các dấu hiệu của hoàn thành',
          text: `Khi gặp các cụm này, hãy nghĩ đến will have V3.
# Dấu hiệu | Nghĩa
# by Friday, by 2030 | muộn nhất lúc đó
# by the end of May | trước khi hết tháng Năm
# by then | đến lúc đó
# by the time + S + V | đến lúc việc kia xảy ra
> They’ll have built it by the end of May. | Trước khi hết tháng Năm họ sẽ xây xong.
! They’ll have built it since May. | Since không đi với việc sẽ xong.`,
          check: ask(
            'Cụm nào hợp nhất với “I will have read this book ___”?',
            'by the end of the week',
            ['since last week', 'every week', 'a week ago'],
            'Will have read cần một mốc tương lai để việc xong trước đó, và by the end of the week là mốc như vậy. Since, every week và ago thuộc các thì khác.',
          ),
        },
        {
          title: 'When thì xem nghĩa',
          text: `Sau when, cả hai dạng đều có thể dùng, nhưng nghĩa khác nhau.
= When + S + V hiện tại, S + will be V-ing / will have V3
> When you get home, I’ll be cooking. | Khi bạn về, tôi sẽ đang nấu. (chưa ăn được)
> When you get home, I’ll have cooked. | Khi bạn về, tôi đã nấu xong. (ăn được ngay)
By the time thì thường đi với will have V3, vì nó hỏi điều đã xong.`,
          check: ask(
            '“When you get home, I will have cooked.” Khi bạn về thì sao?',
            'Bữa ăn đã sẵn',
            ['Tôi đang nấu dở', 'Tôi mới bắt đầu nấu', 'Tôi chưa định nấu'],
            'Will have cooked cho biết việc nấu xong trước lúc bạn về. Đang nấu dở phải là will be cooking, còn bắt đầu sau khi bạn về là will cook.',
          ),
        },
        {
          title: 'Chưa xong thì nói sao?',
          text: `Phủ định của will have V3 nghĩa là đến lúc đó <b>vẫn chưa xong</b>.
= S + won’t have + V3 + by + mốc
> We won’t have saved enough by May. | Đến tháng Năm chúng tôi vẫn chưa để dành đủ.
Phủ định của will be V-ing nghĩa là lúc đó <b>không làm</b> việc ấy.
> I won’t be working at nine. | Lúc chín giờ tôi sẽ không làm việc.
! I will have not finished by five. | Cách tự nhiên là won’t have finished.`,
          check: ask(
            'I’m a slow reader. I ___ this long book by tomorrow.',
            'won’t have finished',
            ['won’t have finish', 'don’t will have finished', 'won’t has finished'],
            'Đọc chậm nên đến ngày mai vẫn chưa xong: won’t have finished. Sau have cần V3. Do không đi cùng will, và sau won’t không dùng has.',
          ),
        },
        {
          title: 'Lỗi hay gặp',
          text: `Kiểm tra đủ ba mảnh, và vế thời gian không có will.
= will + have + V3
! I will have finish. | V3: finished.
! She will has gone. | Sau will luôn là have.
! The train will already left. | Thiếu have: will already have left.
! I’ll have written it by the time he will come. | Vế by the time: he comes.
Already đứng sau will hoặc sau have đều được.`,
          check: ask(
            'By the time we arrive, the train ___.',
            'will have left',
            ['will left', 'will has left', 'will have leave'],
            'Tàu rời đi trước khi chúng tôi đến nên dùng will have left. “Will left” thiếu have. Sau will không dùng has, và leave chưa phải V3.',
          ),
        },
      ],
      story: {
        title: 'Đêm khai mạc',
        lines: [
          ['The new roller coaster opens on Saturday at six.', 'Tàu lượn mới mở cửa lúc sáu giờ thứ Bảy.'],
          [
            'By Friday, we <b>will have painted</b> all the cars.',
            'Đến thứ Sáu, chúng tôi sẽ sơn xong tất cả các toa.',
          ],
          [
            'By five on Saturday, Lan <b>will have checked</b> the lights.',
            'Đến năm giờ thứ Bảy, Lan sẽ kiểm tra xong đèn.',
          ],
          [
            'At five thirty, people <b>will be standing</b> in line.',
            'Lúc năm rưỡi, mọi người sẽ đang đứng xếp hàng.',
          ],
          ['When the gate opens, the band <b>will be playing</b>.', 'Khi cổng mở, ban nhạc sẽ đang chơi.'],
          [
            'I <b>won’t have slept</b> much by then, but I <b>will be smiling</b>.',
            'Đến lúc đó tôi vẫn chưa ngủ được nhiều, nhưng tôi sẽ đang mỉm cười.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ tư dùng will be standing, không dùng will have stood?',
            'Vì lúc năm rưỡi việc xếp hàng đang diễn ra',
            ['Vì lúc năm rưỡi việc xếp hàng đã xong', 'Vì people là số nhiều', 'Vì stand không có V3'],
            'At five thirty nhìn vào đúng một lúc, và hàng người còn đó vì cổng chưa mở. V3 của stand là stood, nhưng dạng hoàn thành sẽ cho nghĩa việc xếp hàng đã xong.',
          ),
          ask(
            'Đổi “By Friday” thành “On Friday at noon” và việc sơn đang dở. Câu thứ hai đổi thế nào?',
            'On Friday at noon, we will be painting the cars.',
            [
              'On Friday at noon, we will have painted the cars.',
              'On Friday at noon, we will painting the cars.',
              'On Friday at noon, we will be paint the cars.',
            ],
            'Việc đang dở ở một thời điểm cần will be painting. Will have painted nghĩa là đã xong, trái với tình huống. Hai câu cuối thiếu be hoặc thiếu -ing.',
          ),
        ],
      },
      practice: [
        ask(
          'By next month, I ___ my English course.',
          'will have finished',
          ['will have finish', 'will finished', 'will has finished'],
          'By next month là hạn chót trong tương lai, việc học xong trước đó, nên dùng will have finished. Cần đủ will, have và V3, và have không đổi theo chủ ngữ.',
        ),
        ask(
          'At ten tomorrow morning, the students ___ their exam. It starts at nine and ends at eleven.',
          'will be taking',
          ['will have taken', 'will taking', 'will be take'],
          'Mười giờ nằm giữa chín và mười một giờ, bài thi đang diễn ra, nên dùng will be taking. Will have taken chỉ đúng sau mười một giờ, khi bài thi đã xong.',
        ),
        ask(
          'It ends at eleven. By noon, the students ___ their exam.',
          'will have finished',
          ['will be finishing', 'will finished', 'will have finish'],
          'Bài thi kết thúc lúc mười một giờ nên đến trưa đã xong: will have finished. Will be finishing nghĩa là trưa vẫn chưa xong hẳn, trái với thông tin.',
        ),
        ask(
          'Phần nào sai trong câu: “By 2030, they will have find a new way.”?',
          'find',
          ['By 2030', 'will', 'have'],
          'Sau have phải là V3, và V3 của find là found. By 2030 và will have đều đúng cho việc sẽ xong trước một mốc tương lai.',
        ),
        ask(
          'My father will have retired by the time he ___ 65.',
          'is',
          ['will be', 'was', 'be'],
          'Vế by the time nói về tương lai dùng hiện tại đơn, nên be chia thành is với he. Will chỉ có ở vế chính. Was là quá khứ nên không khớp.',
        ),
        ask(
          'Don’t ring the bell at one. The baby ___.',
          'will be sleeping',
          ['will have slept', 'will sleeping', 'will be sleep'],
          'Lúc một giờ em bé đang ngủ nên đừng làm ồn: will be sleeping. Will have slept nghĩa là đã ngủ xong, khi đó không cần giữ im lặng nữa.',
        ),
        ask(
          '___ the report by five? The boss needs it then.',
          'Will you have written',
          ['Will you have wrote', 'Will have you written', 'Will you written'],
          'Hỏi việc có xong trước năm giờ không thì dùng Will you have written. Wrote là V2. Chỉ will đứng trước you, và không được bỏ have.',
        ),
        ask(
          'Câu nào nghĩa là “Đến tám giờ tôi sẽ ăn xong.”?',
          'I’ll have eaten by eight.',
          ['I’ll be eating at eight.', 'I’ll eat at eight.', 'I’ll have eaten until eight.'],
          '“Đến tám giờ đã xong” là by eight với will have eaten. Will be eating là đang ăn dở, will eat là lúc đó mới ăn. Until không dùng cho hạn chót.',
        ),
        ask(
          'We haven’t got much money. We ___ enough for the trip by June.',
          'won’t have saved',
          ['won’t have save', 'haven’t will saved', 'won’t be save'],
          'Đến tháng Sáu việc để dành vẫn chưa đủ, nên dùng won’t have saved. Sau have cần V3 saved. Haven’t và will không ghép với nhau.',
        ),
        ask(
          'How many books ___ by the end of the summer?',
          'will she have read',
          ['she will have read', 'will have she read', 'will she has read'],
          'Câu hỏi đưa will lên trước she, còn have read ở sau. Giữ she trước will là câu kể. Sau will luôn là have, kể cả khi chủ ngữ là she.',
        ),
        ask(
          'Tìm câu SAI.',
          'By six, I will finished my homework.',
          [
            'By six, I will have finished my homework.',
            'At six, I will be doing my homework.',
            'I won’t have finished by six.',
          ],
          'Will không đứng ngay trước V3, phải có have ở giữa: will have finished. Các câu còn lại đủ mảnh, kể cả câu phủ định với won’t have finished.',
        ),
        ask(
          'Tàu rời ga lúc bảy giờ. Bảy giờ mười thì sao?',
          'The train will have left.',
          ['The train will be leaving.', 'The train will left.', 'The train won’t have left.'],
          'Bảy giờ mười là sau giờ tàu chạy nên việc rời ga đã xong: will have left. Will be leaving chỉ hợp với đúng bảy giờ, còn “will left” thiếu have.',
        ),
        ask(
          'Ghép đúng câu: “She / leave / for work / by the time / the kids / wake up.”',
          'She will have left for work by the time the kids wake up.',
          [
            'She will have left for work by the time the kids will wake up.',
            'She will left for work by the time the kids wake up.',
            'She will has left for work by the time the kids wake up.',
          ],
          'Vế chính là will have left vì cô ấy đi trước, còn vế by the time dùng hiện tại đơn wake up. Thêm will ở vế thời gian là lỗi lặp.',
        ),
        ask(
          '“At eight I ___, but by nine I ___, so come at nine.”',
          'will be cooking / will have finished',
          [
            'will have cooked / will be finishing',
            'will cooking / will finished',
            'will be cook / will have finish',
          ],
          'At eight việc nấu đang dở nên dùng will be cooking. By nine đã xong nên dùng will have finished, vì vậy chín giờ đến là hợp. Đổi ngược thì lời mời vô lý.',
        ),
      ],
      tip: 'At thì đang dở: will be V-ing. By thì đã xong: will have V3.',
    },
  ],
});
