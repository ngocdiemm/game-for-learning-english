/* B.IV: Hiện tại hoàn thành tiếp diễn */
defineChapter('tenses', {
  id: 'present-perfect-continuous-tense',
  title: 'Hiện tại hoàn thành tiếp diễn',
  blurb: 'Việc kéo dài liên tục đến bây giờ.',
  lessons: [
    {
      id: 'perfect-continuous',
      title: 'Have been V-ing',
      english: 'Present perfect continuous',
      goal: 'Bạn nói được việc kéo dài liên tục đến nay và phân biệt với hiện tại hoàn thành thường.',
      cards: [
        {
          title: 'Kéo dài liên tục đến nay',
          text: `Hiện tại hoàn thành tiếp diễn nói về một hoạt động <b>bắt đầu trước đây và kéo dài đến bây giờ</b>. Tiếng Việt nói “đang... được hai tiếng rồi”.
> I have been waiting for two hours. | Tôi đợi hai tiếng rồi.
> It has been raining since morning. | Trời mưa từ sáng đến giờ.
! I am waiting for two hours. | Có khoảng thời gian tính đến nay thì dùng have been waiting.
! I waiting for two hours. | Thiếu have been.`,
          check: ask(
            'She ___ for three hours, and she is still working.',
            'has been working',
            ['is working', 'works', 'has working'],
            'Việc bắt đầu ba tiếng trước và vẫn tiếp tục, nên dùng has been working. Is working chỉ nói về lúc này, không đo được ba tiếng. “Has working” thiếu been.',
          ),
        },
        {
          title: 'Cách tạo câu',
          text: `Cần đủ ba phần, thiếu phần nào cũng sai.
= S + have / has + been + V-ing
= S + haven’t / hasn’t + been + V-ing
= Have / Has + S + been + V-ing?
> He hasn’t been sleeping well. | Dạo này anh ấy ngủ không ngon.
> Have you been crying? | Nãy giờ bạn khóc à?
> How long have you been learning English? | Bạn học tiếng Anh bao lâu rồi?
! She has been work. | Sau been cần working.`,
          check: ask(
            'How long ___ here?',
            'have you been sitting',
            ['you have been sitting', 'have you been sit', 'are you been sitting'],
            'Câu hỏi đưa have lên trước you, sau đó là been sitting. “You have” là trật tự câu kể. Sau been cần V-ing, và are không thay được have.',
          ),
        },
        {
          title: 'Dấu vết của việc vừa làm',
          text: `Thì này còn giải thích một điều bạn <b>đang thấy</b>. Hoạt động có thể vừa dừng, nhưng còn dấu vết.
> Your eyes are red. Have you been crying? | Mắt bạn đỏ. Nãy giờ bạn khóc à?
> I’m tired because I’ve been running. | Tôi mệt vì nãy giờ chạy bộ.
> The ground is wet. It has been raining. | Đất ướt. Trời vừa mưa.
Nó cũng tả việc lặp lại gần đây, thường với lately, recently (dạo này).
> I’ve been going to bed late recently. | Dạo này tôi hay đi ngủ muộn.`,
          check: ask(
            'Tom’s hands are dirty because he ___ in the garden.',
            'has been working',
            ['has been work', 'is been working', 'have been working'],
            'Tay bẩn là dấu vết của việc vừa làm một lúc, nên dùng has been working. He không đi với have. Is không ghép với been, và sau been cần V-ing.',
          ),
        },
        {
          title: 'Quá trình hay kết quả',
          text: `Hai thì nhấn vào hai điều khác nhau.
# have been V-ing | have V3
# nhấn quá trình, bao lâu | nhấn kết quả, bao nhiêu
# có thể chưa xong | thường đã xong
> I’ve been reading this book all day. | Tôi đọc cuốn này cả ngày nay. (chưa chắc xong)
> I’ve read three books this month. | Tháng này tôi đọc xong ba cuốn.
! I’ve been reading three books today. | Đếm số lượng đã xong thì dùng have read.`,
          check: ask(
            'Mai ___ ten emails this morning, and now she is having a break.',
            'has written',
            ['has been writing', 'has wrote', 'have written'],
            'Ten emails là số lượng đã xong nên dùng has written. Has been writing nhấn quá trình, không đi với số lượng hoàn thành. Wrote là V2, không đứng sau has.',
          ),
        },
        {
          title: 'Trường hợp không dùng',
          text: `Động từ trạng thái (know, have nghĩa là “có”, like, believe, be) không dùng dạng tiếp diễn.
> I’ve known her for years. | Tôi quen cô ấy nhiều năm rồi.
! I’ve been knowing her for years. | Know là trạng thái, dùng have known.
Với live, work, study, cả hai dạng gần như cùng nghĩa khi có for, since.
> I’ve lived / I’ve been living here for a year. | Tôi sống ở đây được một năm.
Việc đã kết thúc ở một thời điểm đã qua vẫn dùng quá khứ đơn.`,
          check: ask(
            'I ___ this camera since 2019.',
            'have had',
            ['have been having', 'am having', 'has had'],
            'Have ở đây nghĩa là “có”, một trạng thái, nên không dùng V-ing. Since 2019 đòi hiện tại hoàn thành: have had. I không đi với has.',
          ),
        },
      ],
      story: {
        title: 'Hàng người dài',
        lines: [
          [
            'We <b>have been standing</b> in this line for forty minutes.',
            'Chúng tôi đứng trong hàng này bốn mươi phút rồi.',
          ],
          [
            'Lan <b>has been looking</b> at her phone since we arrived.',
            'Lan nhìn điện thoại từ lúc chúng tôi đến.',
          ],
          ['Minh <b>has eaten</b> three ice creams.', 'Minh đã ăn ba cây kem.'],
          ['A little boy’s face is wet. He <b>has been crying</b>.', 'Mặt một cậu bé ướt. Cậu bé vừa khóc.'],
          [
            '“How long <b>have</b> you <b>been waiting</b>?” asks a woman.',
            '“Các bạn đợi bao lâu rồi?” một phụ nữ hỏi.',
          ],
          [
            '“I don’t know, but I’<b>ve known</b> this line for a long time!”',
            '“Không biết nữa, nhưng tôi quen cái hàng này lâu lắm rồi!”',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ ba dùng has eaten mà không dùng has been eating?',
            'Vì câu đếm số kem đã ăn xong',
            ['Vì Minh vẫn đang ăn dở', 'Vì eat là động từ trạng thái', 'Vì không có chữ for'],
            'Three ice creams là số lượng hoàn thành, nên cần dạng nhấn kết quả. Eat là hành động và vẫn có thể nói he has been eating, nhưng khi đó ta nói về quá trình.',
          ),
          ask(
            'Vì sao câu cuối dùng I’ve known, không dùng I’ve been knowing?',
            'Vì know chỉ trạng thái',
            ['Vì có for a long time', 'Vì chủ ngữ là I', 'Vì câu nằm trong lời nói'],
            'Know không phải một hoạt động bắt đầu, làm dở rồi dừng, nên không dùng tiếp diễn. For a long time vẫn đi được với cả hai dạng, tùy loại động từ.',
          ),
        ],
      },
      practice: [
        ask(
          'It ___ since six o’clock. The streets are full of water.',
          'has been raining',
          ['is raining', 'rains', 'have been raining'],
          'Since six o’clock tính từ mốc đó đến nay nên cần has been raining. Is raining chỉ nói về lúc này và không đi với since. It không đi với have.',
        ),
        ask(
          'I ___ for you for an hour! Where are you?',
          'have been waiting',
          ['am waiting', 'have been wait', 'wait'],
          'Khoảng một tiếng tính đến bây giờ cần have been waiting. “Am waiting for an hour” là lỗi dịch thẳng “tôi đang đợi một tiếng”. Sau been phải là V-ing.',
        ),
        ask(
          'Phần nào sai trong câu: “They have been play cards all evening.”?',
          'play',
          ['have', 'been', 'all evening'],
          'Sau been cần V-ing, vậy phải là playing. All evening rất hợp với thì này vì nhấn mạnh quá trình kéo dài. They đi với have là đúng.',
        ),
        ask(
          'Câu phủ định của “He has been studying.” là gì?',
          'He hasn’t been studying.',
          ['He has been not study.', 'He doesn’t have been studying.', 'He hasn’t studying.'],
          'Not gắn vào has thành hasn’t, còn been studying giữ nguyên. Doesn’t không dùng vì has ở đây giúp tạo thì. Bỏ mất been thì câu sai cấu trúc.',
        ),
        ask(
          '___ your brother been feeling better lately?',
          'Has',
          ['Have', 'Is', 'Does'],
          'Your brother là một người và phía sau có been feeling, nên câu hỏi dùng Has. Have dành cho số nhiều. Is và does không đi trước been.',
        ),
        ask(
          'Anna ___ four pictures this week. They are all on the wall now.',
          'has painted',
          ['has been painting', 'has paint', 'have painted'],
          'Four pictures là số tranh đã xong và đang treo trên tường, nên nhấn kết quả bằng has painted. Has been painting không dùng khi đếm số lượng hoàn thành.',
        ),
        ask(
          'We ___ each other since we were children.',
          'have known',
          ['have been knowing', 'are knowing', 'know'],
          'Know là động từ trạng thái nên chỉ dùng have known, dù thời gian kéo dài. Know ở hiện tại đơn không đi với since. Are knowing sai loại động từ.',
        ),
        ask(
          'You look tired. What ___?',
          'have you been doing',
          ['you have been doing', 'have you been do', 'do you been doing'],
          'Vẻ mệt là dấu vết của việc vừa làm, nên hỏi bằng have you been doing. Have phải đứng trước you. Sau been là V-ing, và do không thay được have.',
        ),
        ask(
          'Chọn câu dịch đúng: “Lan học đàn được hai năm rồi.” (Lan vẫn đang học)',
          'Lan has been learning the piano for two years.',
          [
            'Lan is learning the piano for two years.',
            'Lan has been learning the piano since two years.',
            'Lan learned the piano two years ago.',
          ],
          'Việc học kéo dài đến nay nên dùng has been learning với for. Since không đi với khoảng two years. Is learning không đo thời gian đã qua, còn learned là chuyện đã xong.',
        ),
        ask(
          'Câu nào cho biết cuốn sách đã đọc xong?',
          'I’ve read your book.',
          ['I’ve been reading your book.', 'I’m reading your book.', 'I haven’t read your book yet.'],
          'Have read nhấn kết quả nên việc đọc đã hoàn tất. Have been reading chỉ nói quá trình, có thể còn dở. Hai câu còn lại nói đang đọc hoặc chưa đọc.',
        ),
        ask(
          'Tìm câu SAI.',
          'She has been being a nurse for ten years.',
          [
            'She has been a nurse for ten years.',
            'She has been working as a nurse for ten years.',
            'She has worked as a nurse for ten years.',
          ],
          'Be là trạng thái nên không dùng been being ở đây, chỉ cần has been a nurse. Work là hoạt động kéo dài nên dùng được cả has worked và has been working.',
        ),
        ask(
          'Tom ___ his car, so his clothes are wet. He has not finished.',
          'has been washing',
          ['has washed', 'washed', 'has been washed'],
          'Câu sau nói chưa xong nên dùng dạng nhấn quá trình has been washing. Has washed nghĩa là xe đã rửa xong, trái với thông tin này.',
        ),
        ask(
          'Vì sao câu “I’ve been calling you all day!” dùng been calling?',
          'Để nhấn mạnh việc gọi lặp lại suốt cả ngày',
          ['Để đếm chính xác số cuộc gọi', 'Để nói việc gọi xảy ra hôm qua', 'Để nói việc gọi sắp bắt đầu'],
          'All day và been calling cho thấy hoạt động lặp lại, kéo dài đến lúc nói. Muốn đếm số cuộc gọi thì dùng I’ve called you ten times.',
        ),
        ask(
          'Nam ___ for his keys for an hour, but he ___ them yet.',
          'has been looking / hasn’t found',
          [
            'is looking / hasn’t found',
            'has been looking / hasn’t been finding',
            'has looking / didn’t found',
          ],
          'Tìm kéo dài một tiếng đến nay nên dùng has been looking. Tìm thấy là kết quả trong chốc lát nên dùng hasn’t found với yet. Is looking không đi với for an hour theo nghĩa này.',
        ),
      ],
      tip: 'Bao lâu thì been V-ing, bao nhiêu thì V3.',
    },
    {
      id: 'perfect-simple-or-continuous',
      title: 'V3 hay been V-ing?',
      english: 'Present perfect simple or continuous',
      goal: 'Bạn chọn đúng giữa have V3 và have been V-ing dựa vào dấu hiệu trong câu.',
      cards: [
        {
          title: 'Hỏi: xong việc hay làm bao lâu?',
          text: `Cả hai thì đều nối quá khứ với hiện tại. Hãy hỏi người nói muốn kể điều gì.
= Kết quả, số lượng, số lần → have / has + V3
= Quá trình, thời gian kéo dài → have / has + been + V-ing
> I’ve cleaned the kitchen. | Tôi dọn bếp xong rồi. (bếp sạch)
> I’ve been cleaning the kitchen. | Nãy giờ tôi dọn bếp. (có thể chưa xong)`,
          check: ask(
            'Câu nào cho biết chắc chắn bức tranh đã xong?',
            'Mai has painted a picture.',
            [
              'Mai has been painting a picture.',
              'Mai is painting a picture.',
              'Mai has been painting since noon.',
            ],
            'Has painted nhấn vào kết quả nên bức tranh đã hoàn thành. Has been painting chỉ kể quá trình, có thể vẫn dở. Is painting nghĩa là lúc này còn đang vẽ.',
          ),
        },
        {
          title: 'How long và how many',
          text: `Hai câu hỏi này là dấu hiệu tốt nhất.
# How long? | How many? How much?
# for, since, all day | two, ten, three times
# been V-ing | V3
> How long have you been writing? | Bạn viết bao lâu rồi?
> How many pages have you written? | Bạn viết được bao nhiêu trang rồi?
! I have been writing five pages. | Có số lượng thì dùng have written.`,
          check: ask(
            'How many cups of coffee ___ today?',
            'have you drunk',
            ['have you been drinking', 'have you drank', 'you have drunk'],
            'How many hỏi số lượng đã xong nên dùng have drunk. Been drinking hợp với how long. Drank là V2, còn “you have drunk” chưa đảo have lên trước chủ ngữ.',
          ),
        },
        {
          title: 'Just, already, yet, ever',
          text: `Các từ này nói việc <b>đã xong hay chưa</b>, nên thường đi với V3.
= S + have / has + just / already / never + V3
> She has just left. | Cô ấy vừa mới đi.
> Have you finished yet? | Bạn xong chưa?
Các từ này nói <b>quá trình</b>, nên hợp với been V-ing: all morning, all day, lately.
> It has been raining all day. | Trời mưa cả ngày nay.
! I have been just finishing it. | Vừa xong thì nói: I have just finished it.`,
          check: ask(
            'The bus has just ___. We must wait for the next one.',
            'left',
            ['been leaving', 'leave', 'leaving'],
            'Just và ý phải đợi chuyến sau cho thấy việc rời đi đã xong, nên dùng V3 left. Leave xảy ra trong chốc lát, không kéo dài để dùng been leaving ở đây.',
          ),
        },
        {
          title: 'Động từ trạng thái',
          text: `Dù có for, since, how long, động từ trạng thái vẫn dùng V3.
= know, like, have (có), be, believe → have + V3
> I’ve known Tom for ten years. | Tôi quen Tom mười năm rồi.
> She has had a cat since May. | Cô ấy nuôi mèo từ tháng Năm.
! How long have you been knowing Tom? | Sửa: How long have you known Tom?
! I’ve been liking this film for years. | Sửa: I’ve liked this film for years.`,
          check: ask(
            'How long ___ your best friend?',
            'have you known',
            ['have you been knowing', 'do you know', 'are you knowing'],
            'How long gợi ý been V-ing, nhưng know chỉ trạng thái nên phải dùng have known. Do you know là hiện tại đơn, không đo được thời gian tính đến nay.',
          ),
        },
        {
          title: 'Khi cả hai đều đúng',
          text: `Với <b>live, work, study, teach</b>, hai thì gần như cùng nghĩa khi có for hoặc since.
> He has worked here for years. | Anh ấy làm ở đây nhiều năm rồi.
> He has been working here for years. | Anh ấy làm ở đây nhiều năm rồi.
Khi viết been V-ing, kiểm tra đủ ba mảnh:
= have / has + been + V-ing
! I have being waiting. | Been, không phải being.
! I been waiting. | Thiếu have.
! She has been studied for an hour. | Nói việc đang học thì cần studying.`,
          check: ask(
            'Câu nào đúng?',
            'She has been studying English since 2010.',
            [
              'She has been studied English since 2010.',
              'She has being studying English since 2010.',
              'She been studying English since 2010.',
            ],
            'Cần đủ has, been và studying. Been studied là dạng bị động nên không hợp nghĩa. Being không đứng sau has, còn câu cuối thiếu has.',
          ),
        },
      ],
      story: {
        title: 'Giờ nghỉ của Minh',
        lines: [
          [
            'Minh looks tired. He <b>has been fixing</b> lights since five.',
            'Minh trông mệt. Cậu ấy sửa đèn từ năm giờ đến giờ.',
          ],
          [
            'He <b>has fixed</b> twenty lights, but ten are still dark.',
            'Cậu đã sửa xong hai mươi cái đèn, nhưng còn mười cái vẫn tối.',
          ],
          ['His sister <b>has just brought</b> him some tea.', 'Em gái vừa mang trà cho cậu.'],
          ['“How long <b>have</b> you <b>been working</b>?” she asks.', '“Anh làm bao lâu rồi?” cô bé hỏi.'],
          ['“Too long! I <b>haven’t eaten</b> yet.”', '“Lâu quá rồi! Anh vẫn chưa ăn gì.”'],
          [
            '“I <b>have known</b> you for sixteen years, and you always say that.”',
            '“Em biết anh mười sáu năm rồi, lúc nào anh cũng nói thế.”',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu đầu dùng has been fixing nhưng câu sau dùng has fixed?',
            'Câu đầu kể quá trình từ năm giờ, câu sau đếm số đèn đã xong',
            [
              'Câu đầu nói quá khứ, câu sau nói tương lai',
              'Câu đầu có Minh, câu sau có he',
              'Hai câu chỉ khác nhau cho đỡ lặp',
            ],
            'Since five cho biết công việc kéo dài, nên dùng been fixing. Twenty lights là số lượng đã hoàn thành, nên dùng fixed. Chủ ngữ không ảnh hưởng đến lựa chọn này.',
          ),
          ask(
            'Vì sao em gái nói I have known, không nói I have been knowing?',
            'Vì know là động từ trạng thái',
            ['Vì có for sixteen years', 'Vì know là động từ bất quy tắc', 'Vì câu có always'],
            'Biết ai là một trạng thái, không phải hoạt động đang làm, nên không có dạng V-ing. For sixteen years vẫn đi được với been V-ing nếu động từ chỉ hành động.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ three letters this morning. Here they are.',
          'have written',
          ['have been writing', 'have wrote', 'has written'],
          'Three letters là số lượng đã xong và đang ở trước mắt, nên dùng have written. Been writing nhấn quá trình, không đi với số lượng. Wrote là V2, và I không đi với has.',
        ),
        ask(
          'You ___ TV all morning. Go outside and play!',
          'have been watching',
          ['have been watched', 'has been watching', 'have being watching'],
          'All morning nhấn vào hoạt động kéo dài, nên dùng have been watching. Been watched mang nghĩa bị xem. You không đi với has, và being không đứng sau have.',
        ),
        ask(
          'How long ___ for me?',
          'have you been waiting',
          ['you have been waiting', 'have you been waited', 'are you waiting since'],
          'How long hỏi quá trình tính đến bây giờ, nên cần have you been waiting. Câu hỏi phải đảo have lên trước you, và sau been là V-ing.',
        ),
        ask(
          'She ___ to London four times.',
          'has been',
          ['has been going', 'has being', 'have been'],
          'Four times đếm số lần đã đi, nên dùng dạng hoàn thành has been. Has been going nhấn quá trình, không hợp với số lần. She không đi với have.',
        ),
        ask(
          'Phần nào sai trong câu: “My eyes are tired because I been reading for hours.”?',
          'I been reading',
          ['My eyes', 'are tired', 'for hours'],
          'Been không tự đứng một mình được, phải có have phía trước: I have been reading. Mắt mỏi là dấu vết của quá trình đọc nên thì này đúng ý.',
        ),
        ask(
          'Nam’s car is clean now. He ___ it.',
          'has washed',
          ['has been washed', 'have washed', 'has wash'],
          'Xe sạch là kết quả thấy ngay lúc này, nên dùng has washed. Has been washed mang nghĩa bị động, không hợp với chủ ngữ he. Sau has cần V3, không phải wash.',
        ),
        ask(
          'It ___ all night, and it is still raining.',
          'has been raining',
          ['has been rained', 'have been raining', 'is raining since'],
          'All night và still raining cho thấy mưa kéo dài đến lúc này, nên dùng has been raining. It không đi với have, và sau been cần V-ing.',
        ),
        ask(
          'Câu nào sửa đúng câu “I have been liking this song for years.”?',
          'I have liked this song for years.',
          [
            'I am liking this song for years.',
            'I like this song since years.',
            'I have been like this song for years.',
          ],
          'Like chỉ trạng thái nên bỏ dạng tiếp diễn, giữ have và V3 liked. Hiện tại đơn không đi với for years theo nghĩa “đến nay”, và since cần một mốc.',
        ),
        ask(
          'Hai câu nào gần như cùng nghĩa?',
          'I’ve lived here for a year. / I’ve been living here for a year.',
          [
            'I’ve read the book. / I’ve been reading the book.',
            'I’ve lived here for a year. / I lived here for a year.',
            'I’ve fixed the car. / I’ve been fixing the car.',
          ],
          'Live kéo dài sẵn trong nghĩa nên hai dạng gần như nhau khi có for. Với read và fix, V3 báo đã xong còn been V-ing thì chưa chắc. Lived một mình là chuyện đã hết.',
        ),
        ask(
          '___ your homework yet?',
          'Have you finished',
          ['Have you been finishing', 'Did you finished', 'Have you finish'],
          'Yet hỏi việc đã xong hay chưa, nên cần V3 finished. Finish xảy ra trong chốc lát, không dùng been finishing ở đây. Sau did phải là nguyên mẫu, còn sau have phải là V3.',
        ),
        ask(
          'Lan ___ since she got home, and dinner is not ready yet.',
          'has been cooking',
          ['has cook', 'has been cooked', 'have been cooking'],
          'Since cho biết việc nấu kéo dài, và dinner is not ready cho biết còn dở, nên dùng has been cooking. Lan là một người nên không dùng have.',
        ),
        ask(
          'Phần nào sai trong câu: “He has being running for thirty minutes.”?',
          'being',
          ['has', 'running', 'for'],
          'Sau has phải là V3 của be, tức là been. Being là dạng V-ing của be nên không đứng ở đây. For thirty minutes hoàn toàn hợp với thì này.',
        ),
        ask(
          'Tìm câu SAI.',
          'I have been breaking a glass.',
          ['I have broken a glass.', 'I have been washing the glasses.', 'I have washed ten glasses.'],
          'Làm vỡ một cái ly xảy ra trong chốc lát và có kết quả ngay, nên dùng have broken. Rửa ly thì có thể nhấn quá trình bằng been washing, hoặc nhấn số lượng bằng washed ten glasses.',
        ),
        ask(
          'Tom ___ for his keys for an hour, and he ___ them at last!',
          'has been looking / has found',
          ['has looked / has been finding', 'has been looking / has find', 'is looking / has been finding'],
          'Tìm suốt một tiếng là quá trình nên dùng has been looking. Tìm thấy là kết quả trong chốc lát nên dùng has found. V3 của find là found, không phải find.',
        ),
      ],
      tip: 'How long thì been V-ing, how many thì V3, động từ trạng thái luôn V3.',
    },
  ],
});
