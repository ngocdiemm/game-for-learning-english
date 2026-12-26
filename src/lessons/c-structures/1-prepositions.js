/* C.I: Giới từ */
defineChapter('structures', {
  id: 'prepositions',
  title: 'Giới từ',
  blurb: 'In, on, at và những giới từ đi liền với tính từ, động từ.',
  lessons: [
    {
      id: 'prepositions-time',
      title: 'Giới từ chỉ thời gian',
      english: 'Prepositions of time',
      goal: 'Bạn chọn đúng in, on, at và các giới từ for, since, by, until, during khi nói về thời gian.',
      cards: [
        {
          title: 'In, on, at: từ rộng đến hẹp',
          text: `<b>Giới từ</b> là từ nhỏ đứng trước danh từ để chỉ thời gian, nơi chốn, quan hệ. Tiếng Việt nói “vào” cho mọi lúc, tiếng Anh chia ba cỡ.
# Giới từ | Cỡ | Ví dụ
# in | rộng: tháng, năm, mùa | in May, in 2020, in summer
# on | một ngày | on Monday, on 5 May
# at | một điểm giờ | at 7 o’clock, at noon
> The park opens at six on Fridays. | Công viên mở cửa lúc sáu giờ vào các thứ Sáu.`,
          check: ask(
            'My birthday is ___ October.',
            'in',
            ['on', 'at', 'by'],
            'October là một tháng, tức khoảng thời gian rộng, nên dùng in. On chỉ dùng khi có ngày cụ thể như on 10 October. At dành cho điểm giờ như at noon.',
          ),
        },
        {
          title: 'Các buổi trong ngày',
          text: `= in + the morning / afternoon / evening
= at + night
= on + ngày + buổi: on Monday morning
> I study in the evening. | Tôi học vào buổi tối.
> The lights are beautiful at night. | Đèn rất đẹp về đêm.
> We met on Sunday evening. | Chúng tôi gặp nhau tối Chủ nhật.
! in Monday morning | Có tên ngày thì ngày quyết định: on Monday morning.`,
          check: ask(
            'We have a test ___ Friday morning.',
            'on',
            ['in', 'at', 'in the'],
            'Có tên ngày Friday thì ngày quyết định giới từ: on Friday morning. In chỉ dùng khi buổi đứng một mình như in the morning. Vì thấy chữ morning nên bạn dễ chọn nhầm in.',
          ),
        },
        {
          title: 'Khi nào không dùng giới từ?',
          text: `Trước <b>this, last, next, every</b> và <b>today, tomorrow, yesterday, tonight</b> không có in, on, at.
= this / last / next / every + danh từ thời gian
> I saw her last Monday. | Tôi gặp cô ấy thứ Hai tuần trước.
> See you tomorrow morning. | Hẹn gặp bạn sáng mai.
! I saw her on last Monday. | Có last thì bỏ on: last Monday.
- Với ngày lễ: <b>at Christmas</b> (cả dịp), <b>on Christmas Day</b> (đúng ngày đó).`,
          check: ask(
            'Câu nào đúng?',
            'I’m going to Hue next Tuesday.',
            [
              'I’m going to Hue on next Tuesday.',
              'I’m going to Hue in next Tuesday.',
              'I’m going to Hue at next Tuesday.',
            ],
            'Tuesday bình thường đi với on, nhưng khi có next đứng trước thì bỏ giới từ: next Tuesday. Quy tắc này cũng dùng cho this, last và every. Tiếng Việt nói “vào thứ Ba tới” nên bạn dễ thêm on.',
          ),
        },
        {
          title: 'For, since, during, from... to',
          text: `# Giới từ | Theo sau | Ví dụ
# for | độ dài | for two hours
# since | mốc bắt đầu | since 2019
# during | một sự kiện | during the show
# from... to | đầu và cuối | from 5 to 9
> I slept during the film. | Tôi ngủ trong lúc xem phim.
! during two hours | Độ dài dùng for: for two hours.
! during I was asleep | During + danh từ. Có S + V thì dùng while.`,
          check: ask(
            'Nobody spoke ___ the exam.',
            'during',
            ['while', 'since', 'for'],
            'The exam là một sự kiện, không có động từ theo sau, nên dùng during. While cần một mệnh đề như while we were writing. For đi với độ dài như for an hour, since đi với mốc bắt đầu.',
          ),
        },
        {
          title: 'By, until, in và on time',
          text: `- <b>until</b>: kéo dài đến lúc đó. <b>by</b>: xong chậm nhất lúc đó.
- <b>in</b> + độ dài: sau bao lâu tính từ bây giờ.
- <b>on time</b>: đúng giờ. <b>in time</b>: kịp lúc.
= V + by + hạn chót
> I will be here until six. | Tôi sẽ ở đây đến sáu giờ.
> Please pay by Friday. | Hãy trả tiền chậm nhất là thứ Sáu.
> The bus leaves in ten minutes. | Mười phút nữa xe chạy.
! Finish it until Friday. | Hạn chót dùng by: by Friday.`,
          check: ask(
            'You must return the book ___ Monday. Any day before that is fine too.',
            'by',
            ['until', 'during', 'since'],
            '“Any day before that is fine too” cho biết Monday là hạn chót, nên dùng by. Until diễn tả việc kéo dài liên tục, mà trả sách là việc làm một lần. Tiếng Việt nói “đến thứ Hai” cho cả hai nên dễ nhầm.',
          ),
        },
      ],
      story: {
        title: 'Lịch của công viên',
        lines: [
          [
            'The night park opens <b>at</b> six and closes <b>at</b> midnight.',
            'Công viên đêm mở cửa lúc sáu giờ và đóng cửa lúc nửa đêm.',
          ],
          [
            '<b>In</b> summer, there are fireworks <b>on</b> Saturday nights.',
            'Vào mùa hè, có pháo hoa các tối thứ Bảy.',
          ],
          [
            'Last Saturday it rained <b>for</b> an hour <b>during</b> the show.',
            'Thứ Bảy tuần trước trời mưa một tiếng trong lúc diễn.',
          ],
          ['We waited under a tree <b>until</b> nine.', 'Chúng tôi đợi dưới gốc cây đến chín giờ.'],
          ['The next show is <b>on</b> 12 July.', 'Buổi diễn tiếp theo là ngày 12 tháng Bảy.'],
          [
            'You need to buy a ticket <b>by</b> the evening before.',
            'Bạn cần mua vé chậm nhất là tối hôm trước.',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “on Saturday nights” mà không viết “at Saturday nights”?',
            'Vì có tên ngày Saturday nên dùng on',
            ['Vì nights ở số nhiều', 'Vì night luôn đi với on', 'Vì pháo hoa chỉ có vào mùa hè'],
            'Khi buổi đi cùng tên ngày, ngày quyết định giới từ: on Saturday night, on Saturday nights. Night đứng một mình thì đi với at: at night. Số nhiều chỉ cho biết việc lặp lại mỗi tuần.',
          ),
          ask(
            '“It rained during the show.” Đổi thành “It rained ___ we were watching the show” thì cần từ nào?',
            'while',
            ['during', 'for', 'by'],
            'Phần theo sau bây giờ có chủ ngữ và động từ “we were watching”, nên cần từ nối while. During và for chỉ đứng trước danh từ. By chỉ hạn chót nên cũng không hợp nghĩa.',
          ),
        ],
      },
      practice: [
        ask(
          'The film starts ___ 8:30.',
          'at',
          ['in', 'on', 'for'],
          '8:30 là một điểm giờ chính xác, nên dùng at. In dành cho khoảng rộng như tháng, năm, còn on dành cho ngày. For đi với độ dài như for two hours, không đi với động từ start ở nghĩa này.',
        ),
        ask(
          'She was born ___ 2008.',
          'in',
          ['on', 'at', 'since'],
          'Năm là khoảng thời gian rộng nên đi với in. On chỉ dùng khi có cả ngày, ví dụ on 3 March 2008. Since cần một việc kéo dài đến nay, mà việc sinh ra chỉ xảy ra một lần.',
        ),
        ask(
          'Our wedding was ___ 14 February.',
          'on',
          ['in', 'at', 'during'],
          'Có số ngày cụ thể 14 nên dùng on. In chỉ dùng khi nói tháng một mình: in February. Từ tháng đứng cuối dễ làm bạn chọn in, nhưng ngày mới là phần quyết định.',
        ),
        ask(
          'Phần nào sai trong câu: “I always drink tea at the morning”?',
          'at',
          ['always', 'drink', 'the morning'],
          'Buổi sáng đi với in: in the morning. At dùng cho điểm giờ và cho night. The morning viết đúng vì cụm này luôn có the. Always cũng đứng đúng chỗ, trước động từ thường.',
        ),
        ask(
          'Owls hunt ___ night.',
          'at',
          ['in', 'on', 'in a'],
          'Night là trường hợp riêng: at night, không có the. Các buổi khác dùng in the morning, in the afternoon, in the evening. Vì quen với in the evening nên nhiều người viết nhầm in night.',
        ),
        ask(
          'Câu nào đúng?',
          'We go camping every summer.',
          [
            'We go camping in every summer.',
            'We go camping on every summer.',
            'We go camping at every summer.',
          ],
          'Trước every không dùng in, on, at. Summer đứng một mình thì mới có in: in summer. Quy tắc bỏ giới từ này cũng áp dụng cho this, last và next.',
        ),
        ask(
          'He has been ill ___ last Wednesday.',
          'since',
          ['for', 'during', 'on'],
          'Last Wednesday là mốc bắt đầu, và has been cho biết việc còn kéo đến nay, nên dùng since. For cần độ dài như for five days. On không đi với last và cũng không diễn tả sự kéo dài.',
        ),
        ask(
          'I read ___ two hours last night.',
          'for',
          ['during', 'since', 'in the'],
          'Two hours là độ dài nên dùng for. During phải đi với tên một sự kiện hay khoảng như during the night. Tiếng Việt nói “trong hai tiếng” nên nhiều người dịch nhầm thành during.',
        ),
        ask(
          'The shop is open ___ ten p.m., so we still have time.',
          'until',
          ['by', 'since', 'on'],
          'Cửa hàng mở liên tục cho đến mười giờ, đây là việc kéo dài nên dùng until. By chỉ hạn chót của một việc làm xong. Since cần mốc bắt đầu, còn on dành cho ngày.',
        ),
        ask(
          'It’s 5:50 now. The train leaves at 6:00. Câu nào đúng?',
          'The train leaves in ten minutes.',
          [
            'The train leaves after ten minutes ago.',
            'The train leaves for ten minutes.',
            'The train leaves by ten minutes.',
          ],
          'Từ 5:50 đến 6:00 là mười phút tính từ bây giờ, nên dùng in ten minutes. For ten minutes nghĩa là kéo dài mười phút. By cần một mốc giờ như by six, còn ago nói về quá khứ.',
        ),
        ask(
          'Dịch câu: “Bạn phải nộp bài chậm nhất là thứ Năm.”',
          'You must hand in your work by Thursday.',
          [
            'You must hand in your work until Thursday.',
            'You must hand in your work since Thursday.',
            'You must hand in your work for Thursday long.',
          ],
          '“Chậm nhất là” chỉ hạn chót, nên dùng by. Until làm câu mang nghĩa nộp bài liên tục đến thứ Năm. Since chỉ mốc bắt đầu, còn for cần một độ dài như for three days.',
        ),
        ask(
          'We ran fast and got to the station just ___ time. The doors closed behind us.',
          'in',
          ['at', 'for', 'by'],
          'Cửa đóng ngay sau lưng nghĩa là vừa kịp, nên dùng in time, thường đi với just. On time lại nghĩa là đúng giờ đã định, như “The train left on time”. At và by không tạo thành cụm này.',
        ),
        ask(
          'Vì sao câu “During I was cooking, Tom called” sai?',
          'Vì during chỉ đứng trước danh từ',
          ['Vì during chỉ dùng cho tương lai', 'Vì cook không dùng tiếp diễn', 'Vì phải thêm the trước I'],
          'Sau during là danh từ như during dinner. Ở đây có cả chủ ngữ và động từ “I was cooking”, nên phải dùng while: While I was cooking, Tom called. Cook là hành động nên dùng tiếp diễn được.',
        ),
        ask(
          'I work ___ Monday ___ Friday, and I rest at the weekend.',
          'from / to',
          ['since / to', 'in / until', 'for / by'],
          'Khoảng có điểm đầu và điểm cuối dùng cặp from... to. Since chỉ mốc bắt đầu của việc còn kéo đến nay, không ghép với to. In không đi với tên ngày, for không đi với mốc.',
        ),
      ],
      tip: 'In cho khoảng rộng, on cho ngày, at cho giờ.',
    },
    {
      id: 'prepositions-place',
      title: 'Giới từ chỉ nơi chốn',
      english: 'Prepositions of place',
      goal: 'Bạn nói đúng vật hay người ở đâu bằng in, on, at, under, between, next to và các giới từ khác.',
      cards: [
        {
          title: 'In, on, at theo hình dung',
          text: `Tiếng Việt nói “ở” cho gần như mọi nơi. Tiếng Anh hình dung nơi đó thế nào rồi mới chọn từ.
- <b>in</b>: bên trong một không gian: in the box, in the room.
- <b>on</b>: chạm bề mặt: on the table, on the wall.
- <b>at</b>: một điểm: at the door, at the bus stop.
= S + be + in / on / at + nơi chốn
> Your keys are on the table in the kitchen. | Chìa khóa của bạn ở trên bàn trong bếp.`,
          check: ask(
            'There is a beautiful picture ___ the wall.',
            'on',
            ['in', 'at', 'into'],
            'Bức tranh chạm vào bề mặt bức tường nên dùng on. In nghĩa là nằm bên trong bức tường. At chỉ một điểm, còn into nói về chuyển động đi vào, trong khi bức tranh đứng yên.',
          ),
        },
        {
          title: 'Địa chỉ và nơi chốn quen',
          text: `# in | on | at
# thành phố, nước: in Hue | tầng: on the second floor | số nhà: at 15 Le Loi Street
# in bed | on the left | at home
# in the sky | on the bus | at work, at school
> She lives in Da Nang, on the third floor. | Cô ấy sống ở Đà Nẵng, trên tầng ba.
! I live at Vietnam. | Đất nước là vùng rộng: in Vietnam.
- Trên giấy, trên màn hình: on page 5, on the screen. Nhưng: in a book, in the photo.`,
          check: ask(
            'My grandparents live ___ a small village.',
            'in',
            ['on', 'at the', 'to'],
            'Ngôi làng là một vùng có không gian bao quanh, nên dùng in, giống in a city, in Vietnam. On dành cho bề mặt hay tầng nhà. To chỉ hướng đi, không đi với live.',
          ),
        },
        {
          title: 'Trên, dưới, trước, sau',
          text: `# Giới từ | Nghĩa
# under / below | ngay dưới / thấp hơn
# over / above | ngay phía trên / cao hơn
# in front of / behind | phía trước / phía sau
# next to / opposite | bên cạnh / đối diện
> The cat is under the chair. | Con mèo ở dưới ghế.
> The bank is opposite the school. | Ngân hàng đối diện trường học.
! The lamp is on my head. | Không chạm mà ở phía trên: above my head.`,
          check: ask(
            'The bank and the café face each other across the street. The bank is ___ the café.',
            'opposite',
            ['behind', 'next to', 'under'],
            '“Face each other across the street” nghĩa là hai nơi nhìn vào nhau qua con đường, tức là opposite. Next to là sát bên cạnh, cùng một phía đường. Behind là ở phía sau lưng.',
          ),
        },
        {
          title: 'Between và among',
          text: `= between + A + and + B
= among + danh từ số nhiều (một nhóm)
> The shop is between the bank and the park. | Cửa hàng nằm giữa ngân hàng và công viên.
> I found my son among the children. | Tôi tìm thấy con trai giữa đám trẻ.
! The shop is among the bank and the park. | Hai vật tách riêng: between.
- <b>Near</b> không có to: near the station. Nhưng <b>next to</b>, <b>close to</b> phải có to.`,
          check: ask(
            'Lan is sitting ___ Tom and Anna.',
            'between',
            ['among', 'in front', 'next'],
            'Lan ở giữa hai người được gọi tên, nên dùng between A and B. Among dành cho một nhóm không tách riêng từng người. In front thiếu of, còn next thiếu to.',
          ),
        },
        {
          title: 'Các cặp dễ nhầm',
          text: `- <b>in the car, in a taxi</b> (ngồi trong xe nhỏ), nhưng <b>on the bus, on the train, on the plane</b>.
- <b>at the corner</b> of the street (góc đường), <b>in the corner</b> of the room (góc phòng).
- <b>at the cinema</b>: đi xem phim. <b>in the cinema</b>: bên trong rạp.
= at the top / bottom of, in the middle of
> There is a bed in the corner of the room. | Có một cái giường ở góc phòng.
! in front the house | Thiếu of: in front of the house.`,
          check: ask(
            'I left my umbrella ___ the bus this morning.',
            'on',
            ['at', 'to', 'between'],
            'Xe buýt, tàu, máy bay là phương tiện lớn, bạn đi lại được bên trên, nên dùng on. Chỉ xe con và taxi mới đi với in. At không dùng để nói bên trong phương tiện, to chỉ hướng đi.',
          ),
        },
      ],
      story: {
        title: 'Tìm bạn giữa đám đông',
        lines: [
          ['Hi, Minh! I’m <b>at</b> the gate. Where are you?', 'Chào Minh! Mình đang ở cổng. Bạn ở đâu?'],
          [
            'I’m <b>in front of</b> the ghost house, <b>next to</b> a big tree.',
            'Mình ở trước nhà ma, cạnh một cái cây to.',
          ],
          ['There are two ghost houses <b>on</b> the map!', 'Trên bản đồ có hai nhà ma lận!'],
          ['Mine is <b>between</b> the café and the lake.', 'Chỗ mình nằm giữa quán cà phê và hồ nước.'],
          [
            'I see it. Are you the boy <b>under</b> the red light?',
            'Mình thấy rồi. Bạn là cậu con trai dưới ánh đèn đỏ à?',
          ],
          ['Yes! There is a seat for you <b>on</b> the bench.', 'Đúng rồi! Có một chỗ cho bạn trên ghế dài.'],
        ],
        checks: [
          ask(
            'Vì sao dùng at trong “I’m at the gate”?',
            'Vì cổng được xem là một điểm hẹn',
            ['Vì cổng là một bề mặt', 'Vì cổng là một không gian kín', 'Vì người nói đang đi tới cổng'],
            'At chỉ một điểm trên bản đồ, như at the bus stop, at the door. Muốn nói bề mặt thì dùng on, bên trong thì dùng in. Người nói đang đứng ở đó, không phải đang di chuyển, nên không dùng to.',
          ),
          ask(
            'Nếu ghế ngồi nằm lẫn giữa rất nhiều cây, câu nào đúng?',
            'The bench is among the trees.',
            [
              'The bench is between the tree.',
              'The bench is among the tree.',
              'The bench is above the trees.',
            ],
            'Nhiều cây tạo thành một nhóm nên dùng among + danh từ số nhiều. Between và among đều không đi với danh từ số ít the tree. Above nghĩa là cao hơn ngọn cây, sai tình huống.',
          ),
        ],
      },
      practice: [
        ask(
          'The milk is ___ the fridge.',
          'in',
          ['on', 'at', 'to'],
          'Tủ lạnh là không gian kín, sữa nằm bên trong nên dùng in. On the fridge nghĩa là đặt trên nóc tủ, không phải chỗ thường để sữa. At chỉ một điểm, to chỉ hướng.',
        ),
        ask(
          'My phone is ___ the table, next to my cup.',
          'on',
          ['in', 'at', 'of'],
          'Điện thoại chạm mặt bàn, cạnh cái cốc, nên dùng on. In dùng khi vật nằm bên trong, ví dụ in the drawer. At the table dành cho người ngồi vào bàn, không phải đồ vật đặt trên bàn.',
        ),
        ask(
          'Tom is waiting for you ___ the bus stop.',
          'at',
          ['in', 'between', 'into'],
          'Trạm xe là một điểm trên đường, nên dùng at. In cần một không gian bao quanh. Between phải có hai vật, còn into nói về chuyển động đi vào trong khi Tom đang đứng yên đợi.',
        ),
        ask(
          'Phần nào sai trong câu: “There is a small garden in front the house”?',
          'in front',
          ['There is', 'a small garden', 'the house'],
          'Cụm giới từ đầy đủ là in front of, nên câu đúng là in front of the house. There is đi đúng với a small garden, số ít. Bỏ of là lỗi rất hay gặp vì tiếng Việt chỉ nói “trước nhà”.',
        ),
        ask(
          'We live ___ the fifth floor.',
          'on',
          ['in', 'at', 'under of'],
          'Tầng nhà được xem như một mặt sàn nên đi với on: on the fifth floor. Tiếng Việt nói “ở tầng năm” nên dễ chọn in hoặc at. Under không bao giờ đi với of.',
        ),
        ask(
          'She lives ___ 27 Tran Phu Street.',
          'at',
          ['in', 'to', 'between'],
          'Có số nhà cụ thể thì địa chỉ là một điểm chính xác, nên dùng at. In dùng cho vùng rộng như thành phố hay đất nước. To chỉ hướng đi, không đi với live.',
        ),
        ask(
          'Câu nào đúng?',
          'The pharmacy is near the hospital.',
          [
            'The pharmacy is near of the hospital.',
            'The pharmacy is next the hospital.',
            'The pharmacy is close the hospital.',
          ],
          'Near đứng thẳng trước danh từ, không thêm of. Next và close ở nghĩa này phải có to: next to the hospital, close to the hospital. Ba từ gần nghĩa nhưng cấu trúc khác nhau.',
        ),
        ask(
          'The plane flew high ___ the clouds.',
          'above',
          ['on', 'under of', 'at'],
          'Máy bay ở cao hơn mây và không chạm vào, nên dùng above. On cần có tiếp xúc với bề mặt. At chỉ một điểm, còn under không đi với of.',
        ),
        ask(
          'Look at the family photo. I am the girl ___ my mother and my father.',
          'between',
          ['among', 'next', 'in front'],
          'Có đúng hai người nối bằng and nên dùng between. Among cần một nhóm, như among my cousins. Next phải có to, còn in front phải có of thì mới đứng trước danh từ được.',
        ),
        ask(
          'Dịch câu: “Có ba người trong ảnh.”',
          'There are three people in the photo.',
          [
            'There are three people on the photo.',
            'There are three people at the photo.',
            'There is three people in the photo.',
          ],
          'Người trong ảnh được xem là nằm bên trong khung hình, nên dùng in the photo. On dễ bị chọn nhầm vì ảnh là một mặt giấy. Three people là số nhiều nên cần there are.',
        ),
        ask(
          'Children, please sit quietly ___ the back of the car.',
          'in',
          ['on', 'to', 'between'],
          'Ngồi bên trong xe con, ở hàng ghế sau, là in the back of the car. On dành cho xe buýt và tàu: on the bus. To chỉ hướng đi, between cần hai vật ở hai bên.',
        ),
        ask(
          'Write your name ___ the top of the page.',
          'at',
          ['in', 'to', 'between'],
          'At the top of và at the bottom of là cụm cố định, vì đầu trang được xem là một điểm. In lại đi với the middle: in the middle of the page. Ba cụm này nên nhớ cùng nhau.',
        ),
        ask(
          'Vì sao nói “in the corner of the room” nhưng “at the corner of the street”?',
          'Vì góc phòng là không gian bao quanh, góc đường là một điểm',
          ['Vì phòng nhỏ hơn đường', 'Vì room là danh từ đếm được', 'Vì street luôn đi với at'],
          'Trong phòng, hai bức tường ôm lấy cái góc nên dùng in. Trên đường, chỗ hai con đường gặp nhau là một điểm nên dùng at. Kích cỡ không quyết định. Street cũng không luôn đi với at.',
        ),
        ask(
          'Có gì đó dưới giường nhưng không nhìn thấy. Câu nào đúng?',
          'There is something under the bed.',
          [
            'There is something behind of the bed.',
            'There is something above the bed.',
            'There is something among the bed.',
          ],
          'Ngay phía dưới một vật là under. Above ngược nghĩa, là ở phía trên. Behind không đi với of, và nghĩa là phía sau. Among cần một nhóm nhiều vật, không dùng cho một cái giường.',
        ),
      ],
      tip: 'In: bên trong. On: chạm bề mặt. At: một điểm.',
    },
    {
      id: 'prepositions-movement',
      title: 'Giới từ chỉ chuyển động',
      english: 'Prepositions of movement',
      goal: 'Bạn tả được hướng đi bằng to, into, out of, across, through, along và dùng đúng get to, arrive, by, on foot.',
      cards: [
        {
          title: 'Ở đâu và đi đâu',
          text: `Vị trí đứng yên dùng at, in, on. <b>Chuyển động đến đích</b> dùng <b>to</b>.
= go / come / walk / drive + to + nơi đến
> I am at school. | Tôi đang ở trường.
> I go to school. | Tôi đi đến trường.
! I go at school. | Go có đích đến, dùng to: go to school.
- Không có to trước <b>home, here, there</b>: go home, come here.
! I went to home. | Bỏ to: I went home.`,
          check: ask(
            'After the show, we went ___.',
            'home',
            ['to home', 'at home', 'in home'],
            'Home sau go là trạng từ, đã có nghĩa “về nhà”, nên không cần giới từ. At home dùng khi ở yên: we stayed at home. Tiếng Việt nói “về nhà” khiến bạn dễ thêm to.',
          ),
        },
        {
          title: 'Into, out of, onto, off',
          text: `# Vị trí | Đi vào | Đi ra
# in | into | out of
# on | onto | off
= V + into / out of / onto / off + nơi chốn
> She ran into the room. | Cô ấy chạy vào phòng.
> The cat jumped onto the table. | Con mèo nhảy lên bàn.
> The cup fell off the shelf. | Cái cốc rơi khỏi kệ.
! He got out the taxi. | Trong tiếng Anh chuẩn cần of: out of the taxi.`,
          check: ask(
            'It was cold outside, so they came ___ the house and sat by the fire.',
            'into',
            ['out of', 'off', 'onto'],
            'Bên ngoài lạnh và họ ngồi cạnh lò sưởi, nên hướng đi là từ ngoài vào trong: into. Out of là chiều ngược lại. Off là rời khỏi bề mặt, onto là lên một bề mặt.',
          ),
        },
        {
          title: 'Across, through, along, past',
          text: `Tiếng Việt nói “qua” cho nhiều kiểu đi. Tiếng Anh tách ra.
# Giới từ | Hình ảnh
# across | từ bên này sang bên kia mặt phẳng
# through | xuyên qua bên trong
# along | dọc theo đường dài
# past | đi ngang qua, không dừng
> We walked across the road. | Chúng tôi băng qua đường.
> The train went through a tunnel. | Tàu chạy xuyên đường hầm.`,
          check: ask(
            'The road was dark because it went ___ a thick forest.',
            'through',
            ['onto', 'off', 'out'],
            'Rừng rậm bao quanh con đường nên hình ảnh là đi xuyên qua bên trong: through. Onto là lên trên một bề mặt, off là rời bề mặt. Out thiếu of và ngược với ý đang ở trong rừng.',
          ),
        },
        {
          title: 'Lên, xuống, vòng quanh, về phía',
          text: `- <b>up / down</b>: lên / xuống: up the stairs, down the hill.
- <b>around</b>: vòng quanh: around the lake.
- <b>towards</b>: về phía (chưa đến).
- <b>from... to</b>: từ đâu đến đâu.
= V + from + A + to + B
> A dog ran towards us, then stopped. | Con chó chạy về phía chúng tôi rồi dừng lại.
> We drove from Hue to Vinh. | Chúng tôi lái xe từ Huế đến Vinh.
! She went up to the stairs. | Câu này là đi đến chân cầu thang. Leo lên: went up the stairs.`,
          check: ask(
            'The moon goes ___ the Earth.',
            'around',
            ['up', 'from', 'off'],
            'Mặt trăng chuyển động theo vòng tròn nên dùng around. Up là đi lên, from là xuất phát từ, off là rời khỏi bề mặt. Tiếng Việt nói “quay quanh”, đúng nghĩa của around.',
          ),
        },
        {
          title: 'Arrive, get to và phương tiện',
          text: `= get to + nơi đến
= arrive in + thành phố, nước
= arrive at + toà nhà, nhà ga, điểm nhỏ
> We arrived in Hanoi at nine. | Chúng tôi đến Hà Nội lúc chín giờ.
! We arrived to the airport. | Arrive không đi với to: arrived at the airport.
- <b>Reach, visit, enter</b> không cần giới từ: enter the room.
- Phương tiện: <b>by bus, by car</b> (không the), nhưng <b>on foot</b>.
! by my car | Có my thì dùng in: in my car.`,
          check: ask(
            'What time did you arrive ___ the station?',
            'at',
            ['to', 'into', 'on'],
            'Arrive đi với at khi nơi đến là nhà ga, sân bay, toà nhà. To chỉ đi với get hoặc go: get to the station. Tiếng Việt “đến nhà ga” dễ khiến bạn ghép arrive với to.',
          ),
        },
      ],
      story: {
        title: 'Con mèo chạy trốn',
        lines: [
          [
            'A black cat jumped <b>out of</b> a basket and ran <b>across</b> the path.',
            'Một con mèo đen nhảy ra khỏi giỏ và chạy băng qua lối đi.',
          ],
          ['It went <b>through</b> a hole in the fence.', 'Nó chui qua một cái lỗ trên hàng rào.'],
          ['Mai ran <b>along</b> the fence to the gate.', 'Mai chạy dọc hàng rào đến cổng.'],
          [
            'The cat climbed <b>up</b> a tree and looked <b>down</b> at her.',
            'Con mèo trèo lên cây và nhìn xuống cô bé.',
          ],
          [
            'When Tom <b>arrived at</b> the tree, he had some fish.',
            'Khi Tom đến chỗ cái cây, cậu ấy có mang theo ít cá.',
          ],
          [
            'The cat came <b>towards</b> them slowly, and they all went <b>home</b>.',
            'Con mèo từ từ tiến về phía họ, rồi tất cả cùng về nhà.',
          ],
        ],
        checks: [
          ask(
            'Vì sao dùng through trong “through a hole in the fence”?',
            'Vì con mèo xuyên qua bên trong cái lỗ',
            [
              'Vì con mèo đi vòng quanh hàng rào',
              'Vì con mèo nhảy lên trên hàng rào',
              'Vì hàng rào là một mặt phẳng rộng',
            ],
            'Through dùng khi vật chuyển động xuyên qua không gian có gì đó bao quanh, như lỗ, đường hầm, rừng. Vượt phía trên hàng rào là over, đi vòng quanh là around, băng qua mặt phẳng là across.',
          ),
          ask(
            'Vì sao câu “They all went home” không có to?',
            'Vì home ở đây là trạng từ, đã có nghĩa “về nhà”',
            ['Vì go không bao giờ đi với to', 'Vì họ chưa về đến nhà', 'Vì home là danh từ số ít'],
            'Home sau go, come, get không cần giới từ, giống here và there. Go vẫn đi với to trước nơi khác: go to school, go to the park. Nếu dùng house thì phải có to: go to the house.',
          ),
        ],
      },
      practice: [
        ask(
          'My children walk ___ school every day.',
          'to',
          ['at', 'in', 'on'],
          'Walk ở đây là đi đến một đích, nên dùng to: walk to school. At school dùng khi đã ở đó. In và on cũng chỉ vị trí đứng yên, không chỉ đích đến.',
        ),
        ask(
          'Come ___! I want to show you something.',
          'here',
          ['to here', 'at here', 'in to here'],
          'Here đã có nghĩa “đến đây” sau come, nên không thêm giới từ. There và home cũng vậy: go there, go home. Thêm to là lỗi do dịch chữ “đến” trong tiếng Việt.',
        ),
        ask(
          'Phần nào sai trong câu: “She arrived to the hotel late”?',
          'to',
          ['arrived', 'the hotel', 'late'],
          'Arrive đi với at trước một toà nhà: arrived at the hotel. To chỉ đi với go, come, get. Late đứng cuối câu là đúng, vì ở đây late là trạng từ nghĩa là muộn.',
        ),
        ask(
          'The shop is on the other side. Look left and right before you walk ___ the road.',
          'across',
          ['through', 'off', 'out of'],
          '“On the other side” cho biết bạn phải băng từ bên này sang bên kia đường, nên dùng across. Through là xuyên qua bên trong, như qua rừng hay đường hầm. Off và out of nói về rời khỏi một chỗ.',
        ),
        ask(
          'We go to work ___ bus.',
          'by',
          ['on', 'in', 'with'],
          'Nói phương tiện chung, không có a hay the, thì dùng by: by bus, by car. On cần mạo từ: on the bus. With là lỗi do dịch chữ “bằng” như khi nói dùng dụng cụ.',
        ),
        ask(
          'The school is close, so I go there ___.',
          'on foot',
          ['by foots', 'with foot', 'in my foot'],
          'Đi bộ là on foot, một ngoại lệ so với by bus, by car. Foot giữ số ít và không có my hay the. Hai cụm có with và in dịch từng chữ từ “bằng chân” nên không đúng.',
        ),
        ask(
          'The bird flew ___ the window and landed on my bed.',
          'through',
          ['off', 'around', 'along'],
          'Chim bay từ ngoài vào trong qua ô cửa sổ rồi đậu lên giường, nên dùng through. Around là bay vòng quanh, along là bay dọc theo, đều không đưa chim vào phòng. Off là rời một bề mặt.',
        ),
        ask(
          'Take your feet ___ the chair, please!',
          'off',
          ['out of', 'into', 'through'],
          'Chân đang đặt trên mặt ghế, tức on the chair, nên chiều ngược lại là off. Out of là ngược của in, dùng cho không gian kín như out of the box. Into và through không hợp với bề mặt ghế.',
        ),
        ask(
          'Câu nào đúng?',
          'They entered the room quietly.',
          [
            'They entered to the room quietly.',
            'They entered at the room quietly.',
            'They entered in to the room quietly.',
          ],
          'Enter đã có nghĩa “đi vào” nên theo sau là tân ngữ trực tiếp, không cần giới từ. Muốn dùng giới từ thì nói go into the room. Reach và visit cũng không có giới từ như vậy.',
        ),
        ask(
          'Dịch câu: “Chúng tôi đến Việt Nam vào tháng Ba.”',
          'We arrived in Vietnam in March.',
          [
            'We arrived to Vietnam in March.',
            'We arrived at Vietnam on March.',
            'We arrived Vietnam in March.',
          ],
          'Arrive đi với in khi nơi đến là đất nước hay thành phố. To không đi với arrive, và cũng không được bỏ hẳn giới từ. Tháng March đi với in, không phải on.',
        ),
        ask(
          'He walked ___ the bank without stopping and turned left at the corner.',
          'past',
          ['off', 'out of', 'onto'],
          '“Without stopping” cho biết chỉ đi ngang qua ngân hàng rồi đi tiếp, nên dùng past. Out of là từ bên trong đi ra. Onto là bước lên một bề mặt, off là rời bề mặt, đều không hợp với toà nhà.',
        ),
        ask(
          'A man walked ___ me, but he turned back before he reached me.',
          'towards',
          ['into', 'through', 'past'],
          'Người đó đi về phía tôi nhưng không đến nơi, nên dùng towards. Past nghĩa là đã đi ngang qua rồi, trái với “before he reached me”. Into và through không hợp khi chưa chạm tới.',
        ),
        ask(
          'Vì sao “We drove along the river” khác “We drove across the river”?',
          'Vì along là đi dọc theo sông, across là sang bờ bên kia',
          [
            'Vì along là đi nhanh, across là đi chậm',
            'Vì along là quá khứ, across là hiện tại',
            'Vì along là đi dưới sông, across là đi trên trời',
          ],
          'Along giữ cùng hướng với con sông, còn across cắt ngang từ bờ này sang bờ kia. Giới từ chỉ cho biết hướng, không cho biết tốc độ hay thì. Thì của câu nằm ở động từ drove.',
        ),
        ask(
          'How do I get ___ the museum from here?',
          'to',
          ['at', 'in', 'on'],
          'Get + to + nơi đến nghĩa là đi tới nơi, rất hay dùng khi hỏi đường. At chỉ đi với arrive khi nơi đến là toà nhà. Trước home, here và there thì mới bỏ to: get home.',
        ),
      ],
      tip: 'Có đích đến thì dùng to, trừ home, here, there.',
    },
    {
      id: 'adjective-preposition',
      title: 'Tính từ + giới từ',
      english: 'Adjective + preposition',
      goal: 'Bạn dùng đúng giới từ sau tính từ như good at, afraid of, interested in và dạng từ theo sau.',
      cards: [
        {
          title: 'Học cả cặp, đừng học rời',
          text: `Nhiều tính từ đi với <b>một giới từ cố định</b>. Bạn không đoán được từ tiếng Việt: “sợ chó” không có giới từ, tiếng Anh lại có of.
= S + be + tính từ + giới từ + danh từ / đại từ
> I am afraid of dogs. | Tôi sợ chó.
> She is good at maths. | Cô ấy giỏi toán.
! I am afraid dogs. | Thiếu of: afraid of dogs.
! I afraid of dogs. | Afraid là tính từ nên cần be: I am afraid of dogs.`,
          check: ask(
            'Mai is afraid ___ the dark.',
            'of',
            ['from', 'with', 'at'],
            'Afraid luôn đi với of khi nói sợ cái gì. Tiếng Việt “sợ bóng tối” không có giới từ nên bạn phải học cả cụm afraid of. From, with và at không ghép với afraid.',
          ),
        },
        {
          title: 'Nhóm of và nhóm at',
          text: `# of | at
# afraid of: sợ | good at: giỏi
# proud of: tự hào về | bad at: kém
# full of: đầy | surprised at: ngạc nhiên về
> We are proud of you. | Bố mẹ tự hào về con.
> Tom is bad at sports. | Tom kém thể thao.
! good in football | Giỏi một kỹ năng: good at football.
- Surprised cũng đi với by. <b>Tired of</b>: chán. <b>Tired from</b>: mệt vì.`,
          check: ask(
            'The bag was full ___ old toys.',
            'of',
            ['with', 'by', 'in'],
            'Tính từ full đi với of: full of toys. With dễ bị chọn nhầm vì filled with mới dùng with, và tiếng Việt chỉ nói “đầy đồ chơi”. By và in không đi với full theo nghĩa này.',
          ),
        },
        {
          title: 'Nhóm in, for, to, with, from',
          text: `# Giới từ | Tính từ
# in | interested in: quan tâm đến
# for | famous for: nổi tiếng vì, ready for: sẵn sàng cho, late for: muộn
# to | married to: kết hôn với, similar to: giống
# with | busy with: bận, bored with: chán
# from | different from: khác với
> Lan is married to a doctor. | Lan kết hôn với một bác sĩ.
! She is married with a doctor. | “Kết hôn với” là married to.`,
          check: ask(
            'Are you interested ___ old films?',
            'in',
            ['on', 'about', 'with'],
            'Interested đi với in. Về nghĩa là “quan tâm về” nên bạn dễ chọn about, nhưng about không ghép với interested. On và with cũng không tạo thành cụm đúng với tính từ này.',
          ),
        },
        {
          title: 'Sau giới từ là V-ing',
          text: `Khi muốn đặt một <b>việc</b> sau giới từ, động từ phải thêm -ing. Giới từ nào cũng vậy.
= tính từ + giới từ + V-ing
> She is good at drawing. | Cô ấy vẽ giỏi.
> I’m tired of waiting. | Tôi chán đợi rồi.
> He is afraid of flying. | Anh ấy sợ đi máy bay.
! She is good at draw. | Sau at phải là drawing.
! She is good at to draw. | Không dùng to V sau at.`,
          check: ask(
            'Nam is interested in ___ English songs.',
            'learning',
            ['learn', 'to learn', 'learned'],
            'In là giới từ nên động từ theo sau phải thêm -ing: learning. To learn dễ bị chọn vì tiếng Việt nói “thích học”, nhưng to V không đứng sau giới từ. Learn và learned cũng vậy.',
          ),
        },
        {
          title: 'Đổi giới từ, đổi nghĩa',
          text: `- <b>good at</b>: giỏi. <b>good for</b>: có lợi cho. <b>good to</b>: tốt với ai.
- <b>angry with</b> người, <b>angry about</b> việc.
- <b>sorry about/for</b> việc, <b>sorry for</b> người (thương).
= It is + tính từ + of + người (tính cách): It’s kind of you.
> Fruit is good for you. | Trái cây tốt cho bạn.
> My boss is good to me. | Sếp tốt với tôi.
> I’m angry with Tom about the money. | Tôi giận Tom về chuyện tiền.`,
          check: ask(
            'Vegetables are good ___ your health.',
            'for',
            ['at', 'with', 'of'],
            'Nói cái gì có lợi thì dùng good for. Good at nghĩa là giỏi một kỹ năng, rau thì không “giỏi” được. Good with thường nói khéo với trẻ con hay đồ vật, không hợp với health ở đây.',
          ),
        },
      ],
      story: {
        title: 'Chú hề mới',
        lines: [
          [
            'Tom is <b>good at</b> juggling, so he got a job at the night park.',
            'Tom giỏi tung hứng nên có việc làm ở công viên đêm.',
          ],
          [
            'On the first night, he was <b>afraid of</b> making mistakes.',
            'Đêm đầu tiên, cậu ấy sợ mắc lỗi.',
          ],
          ['The tent was <b>full of</b> noisy children.', 'Căn lều đầy những đứa trẻ ồn ào.'],
          [
            'One little girl was <b>interested in</b> his red shoes.',
            'Một bé gái thích thú với đôi giày đỏ của cậu.',
          ],
          [
            '“You are <b>different from</b> the other clowns,” she said.',
            'Cô bé nói: “Chú khác với những chú hề khác.”',
          ],
          ['Now Tom is <b>proud of</b> his work.', 'Giờ Tom tự hào về công việc của mình.'],
        ],
        checks: [
          ask(
            'Vì sao viết “afraid of making” mà không viết “afraid of make”?',
            'Vì động từ sau giới từ phải thêm -ing',
            ['Vì việc mắc lỗi đang diễn ra lúc nói', 'Vì câu ở quá khứ', 'Vì mistakes là số nhiều'],
            'Of là giới từ, nên động từ theo sau ở dạng V-ing: making. Đuôi -ing này không có be đi kèm và không phải thì tiếp diễn. Quá khứ của câu nằm ở was.',
          ),
          ask(
            'Juggling là tung hứng. Muốn nói tung hứng có lợi cho Tom, câu nào đúng?',
            'Juggling is good for Tom.',
            ['Juggling is good at Tom.', 'Juggling is good of Tom.', 'Juggling is good in Tom.'],
            'Có lợi cho ai thì dùng good for. Good at đi với kỹ năng và chủ ngữ là người: Tom is good at juggling. Đổi giới từ là đổi hẳn nghĩa. Good in không diễn tả ý có lợi.',
          ),
        ],
      },
      practice: [
        ask(
          'My brother is very good ___ chess.',
          'at',
          ['in', 'on', 'of'],
          'Nói giỏi một môn hay kỹ năng thì dùng good at. Tiếng Việt “giỏi về cờ” dễ kéo bạn sang in hoặc on. Good of chỉ có trong cụm như “It’s good of you”.',
        ),
        ask(
          'We are proud ___ our team.',
          'of',
          ['about', 'with', 'for'],
          'Proud đi với of: proud of someone. Tiếng Việt nói “tự hào về” nên nhiều người dùng about, nhưng cặp chuẩn là of. With và for cũng không diễn tả ý tự hào về ai.',
        ),
        ask(
          'Phần nào sai trong câu: “Anna is married with a teacher”?',
          'with',
          ['is', 'married', 'a teacher'],
          'Kết hôn với ai là married to someone, nên with phải đổi thành to. Đây là lỗi dịch từng chữ từ “với”. Is và a teacher đều đúng, vì married là tính từ và nghề nghiệp cần a.',
        ),
        ask(
          'Hoi An is famous ___ its lanterns.',
          'for',
          ['by', 'of', 'with'],
          'Nổi tiếng vì điều gì là famous for. Famous as thì nói nổi tiếng với vai trò gì. By, of và with không đi với famous trong câu nói về lý do nổi tiếng.',
        ),
        ask(
          'Hurry up! We’ll be late ___ school.',
          'for',
          ['to', 'at', 'with'],
          'Muộn giờ học, giờ làm, giờ hẹn là late for. To dễ bị chọn vì bạn nghĩ đến hướng đi, như go to school, nhưng late là tính từ và có cặp riêng của nó.',
        ),
        ask(
          'She is bad at ___ people’s names.',
          'remembering',
          ['remember', 'to remember', 'remembers'],
          'Sau giới từ at, động từ ở dạng V-ing: remembering. Remember và remembers là dạng đứng sau chủ ngữ. To remember không đứng sau giới từ, dù tiếng Việt chỉ nói “kém nhớ tên”.',
        ),
        ask(
          'Your phone is similar ___ mine. They have the same colour.',
          'to',
          ['with', 'as', 'of'],
          'Similar đi với to. Tiếng Việt nói “giống với” nên dễ chọn with. As đi với the same: the same as mine. Hai cách diễn đạt gần nghĩa nhưng giới từ khác nhau.',
        ),
        ask(
          'Câu nào đúng?',
          'I’m tired of eating noodles every day.',
          [
            'I’m tired of eat noodles every day.',
            'I tired of eating noodles every day.',
            'I’m tired of to eat noodles every day.',
          ],
          'Câu cần đủ be, giới từ of và V-ing: I’m tired of eating. Câu “I tired of” thiếu be vì tired là tính từ. Eat và to eat không đứng được sau giới từ of.',
        ),
        ask(
          'Dịch câu: “Tôi không quan tâm đến bóng đá.”',
          'I’m not interested in football.',
          [
            'I’m not interesting in football.',
            'I don’t interested in football.',
            'I’m not interested about football.',
          ],
          'Người có cảm xúc dùng interested, đi với be và in. Interesting tả vật gây hứng thú. “Don’t interested” sai vì interested là tính từ, cần be. About không ghép với interested.',
        ),
        ask(
          'My new school is very different ___ my old one.',
          'from',
          ['with', 'of', 'at'],
          'Cặp chuẩn dùng được ở mọi nơi là different from. Tiếng Việt nói “khác với” nên with là lỗi rất phổ biến. Of và at không đi với different trong câu so sánh hai vật.',
        ),
        ask(
          'Smoking is bad ___ you.',
          'for',
          ['at', 'of', 'with'],
          'Có hại cho ai là bad for. Bad at nghĩa là kém một kỹ năng: I’m bad at chess. Good và bad có cùng cách ghép: for cho lợi hại, at cho khả năng.',
        ),
        ask(
          'Dad is angry ___ me because I broke his glasses.',
          'with',
          ['of', 'to', 'for'],
          'Giận một người dùng angry with. Nếu nói giận về một việc thì dùng angry about. Tiếng Việt “giận tôi” không có giới từ. Of, to và for không đi với angry trước người bị giận.',
        ),
        ask(
          'Vì sao câu “I’m good at swim” sai?',
          'Vì sau at phải là swimming',
          ['Vì phải dùng good in', 'Vì swim cần thêm -s', 'Vì phải bỏ am'],
          'At là giới từ, nên động từ theo sau thêm -ing: good at swimming. Giới từ at đã đúng vì nói về kỹ năng. Am cũng cần vì good là tính từ, còn đuôi -s chỉ có sau he, she, it.',
        ),
        ask(
          'It was very kind ___ you to help us. Thank you!',
          'of',
          ['for', 'with', 'at'],
          'Khen tính cách của ai qua một việc thì dùng It is + kind, nice, silly + of + người. For dùng khi nói việc đó dễ hay khó với ai: It’s easy for you. Ở đây kind là phẩm chất của người giúp.',
        ),
      ],
      tip: 'Học tính từ kèm giới từ của nó, và sau giới từ là V-ing.',
    },
    {
      id: 'verb-preposition',
      title: 'Động từ + giới từ',
      english: 'Verb + preposition',
      goal: 'Bạn dùng đúng listen to, wait for, depend on và biết những động từ không cần giới từ.',
      cards: [
        {
          title: 'Động từ cần giới từ',
          text: `Nhiều động từ phải có giới từ rồi mới đến tân ngữ (O), dù tiếng Việt không có.
= S + V + giới từ + O
> I listen to music. | Tôi nghe nhạc.
> We are waiting for the bus. | Chúng tôi đang đợi xe buýt.
> Look at the lights! | Nhìn những ngọn đèn kìa!
! I listen music. | Thiếu to: listen to music.
! We are waiting the bus. | Thiếu for: waiting for the bus.
- Không có tân ngữ thì bỏ giới từ: Listen! Wait!`,
          check: ask(
            'Please listen ___ the teacher.',
            'to',
            ['at', 'for the', 'with'],
            'Listen cần to trước người hoặc vật được nghe. Tiếng Việt “nghe cô giáo” không có giới từ nên bạn dễ bỏ sót. At đi với look, còn with không ghép với listen theo nghĩa này.',
          ),
        },
        {
          title: 'Các cặp hay gặp',
          text: `# Giới từ | Động từ
# to | listen to, talk to, belong to (thuộc về)
# for | wait for, look for (tìm), ask for (xin), pay for
# on / in | depend on (tuỳ vào), believe in (tin vào)
# about | think about, worry about, talk about
# at | look at, laugh at (cười nhạo)
> It depends on the weather. | Còn tuỳ vào thời tiết.
! It depends of the weather. | Depend đi với on.`,
          check: ask(
            'This bike belongs ___ my sister.',
            'to',
            ['of', 'for', 'with'],
            'Belong to nghĩa là thuộc về ai. Of dễ bị chọn vì tiếng Việt nói “của chị tôi”, nhưng of không đi sau belong. For là dành cho, còn belong with là hợp với, khác nghĩa sở hữu.',
          ),
        },
        {
          title: 'Động từ không cần giới từ',
          text: `Ngược lại, một số động từ đi <b>thẳng</b> với tân ngữ, dù tiếng Việt có “với, về, đến, cho”.
= discuss / marry / answer / phone / reach / enter + O
> We discussed the plan. | Chúng tôi bàn về kế hoạch.
> She married Tom. | Cô ấy kết hôn với Tom.
> He answered my question. | Anh ấy trả lời câu hỏi của tôi.
! We discussed about the plan. | Bỏ about: discussed the plan.
! She married with Tom. | Bỏ with: married Tom.`,
          check: ask(
            'Câu nào đúng?',
            'Let’s discuss the problem.',
            [
              'Let’s discuss about the problem.',
              'Let’s discuss on the problem.',
              'Let’s discuss with the problem.',
            ],
            'Discuss đã có nghĩa “bàn về” nên đi thẳng với tân ngữ. About chỉ cần khi dùng talk: talk about the problem. Discuss with chỉ dùng trước người: discuss it with my boss.',
          ),
        },
        {
          title: 'Động từ + O + giới từ + O',
          text: `Một số động từ có tân ngữ trước, giới từ sau.
= thank / blame + người + for + việc
= ask + người + for + vật
= borrow + vật + from + người
= explain + việc + to + người
> Thank you for your help. | Cảm ơn bạn đã giúp.
> I borrowed a pen from Lan. | Tôi mượn Lan một cây bút.
! Explain me this word. | Explain cần to trước người: Explain this word to me.`,
          check: ask(
            'Can you explain this rule ___?',
            'to me',
            ['me', 'for I', 'with me to'],
            'Explain theo khung explain + việc + to + người, nên cần to me. Bỏ to là lỗi do dịch “giải thích tôi nghe”. Sau giới từ phải dùng đại từ tân ngữ me, không dùng I.',
          ),
        },
        {
          title: 'Đổi giới từ và V-ing',
          text: `- <b>look at</b> nhìn, <b>look for</b> tìm, <b>look after</b> chăm sóc.
- <b>think about</b> nghĩ về, <b>think of</b> nảy ra ý.
- <b>shout at</b> quát ai, <b>shout to</b> gọi to cho ai nghe.
= V + giới từ + V-ing
> She looks after two dogs. | Cô ấy chăm hai con chó.
> Thank you for coming. | Cảm ơn bạn đã đến.
> I’m thinking about moving. | Tôi đang nghĩ đến việc chuyển nhà.
! Thank you for come. | Sau for là V-ing: coming.`,
          check: ask(
            'I can’t find my wallet. Can you help me look ___ it?',
            'for',
            ['at', 'after', 'to'],
            '“Can’t find” cho biết đang tìm, nên dùng look for. Look at là nhìn, mà ví thì chưa thấy đâu. Look after là chăm sóc, dùng cho người, con vật hoặc đồ cần giữ gìn.',
          ),
        },
      ],
      story: {
        title: 'Chuyện của chiếc khăn',
        lines: [
          [
            'Lan was <b>waiting for</b> her turn when she found a scarf.',
            'Lan đang đợi đến lượt mình thì nhặt được một chiếc khăn.',
          ],
          ['“Who does this <b>belong to</b>?” she asked.', 'Cô ấy hỏi: “Cái này của ai vậy ạ?”'],
          [
            'An old man was <b>looking for</b> something under a bench.',
            'Một ông cụ đang tìm gì đó dưới ghế dài.',
          ],
          ['He <b>looked at</b> the scarf and smiled.', 'Ông nhìn chiếc khăn và mỉm cười.'],
          [
            '“<b>Thank you for</b> finding it. My wife gave it to me.”',
            '“Cảm ơn cháu đã tìm thấy nó. Vợ ông tặng ông đấy.”',
          ],
          [
            'He <b>paid for</b> her ticket, and they <b>talked about</b> the old days.',
            'Ông trả tiền vé cho cô, và hai người nói chuyện về ngày xưa.',
          ],
        ],
        checks: [
          ask(
            '“He was looking for a scarf” và “He looked at the scarf” khác nhau thế nào?',
            'Look for là tìm, look at là nhìn',
            [
              'Look for là nhìn lâu, look at là nhìn nhanh',
              'Look for là chăm sóc, look at là tìm',
              'Hai cụm cùng nghĩa, chỉ khác thì',
            ],
            'Giới từ đổi thì nghĩa của động từ đổi. Ông ấy chưa thấy khăn nên look for, thấy rồi mới look at. Chăm sóc là look after. Thì của hai câu không tạo ra sự khác nghĩa này.',
          ),
          ask(
            'Vì sao viết “Thank you for finding my scarf”?',
            'Vì sau giới từ for, động từ phải là V-ing',
            ['Vì việc tìm vẫn đang diễn ra', 'Vì thank luôn đi thẳng với V-ing', 'Vì sau này sẽ tìm tiếp'],
            'Khung là thank + người + for + danh từ hoặc V-ing. Người được cảm ơn đã tìm thấy đồ rồi, nên -ing ở đây không phải tiếp diễn mà do for quyết định. Thank không đi thẳng với động từ.',
          ),
        ],
      },
      practice: [
        ask(
          'Look ___ that big balloon in the sky!',
          'at',
          ['to', 'on', 'after'],
          'Hướng mắt về một vật là look at. To dễ bị nhầm vì listen đi với to. Look after là chăm sóc, không hợp với quả bóng trên trời. On không ghép với look theo nghĩa nhìn.',
        ),
        ask(
          'I waited ___ Tom for an hour.',
          'for',
          ['to', 'at', 'with'],
          'Đợi ai là wait for someone. Trong câu có hai chữ for: chữ đầu đi với wait, chữ sau chỉ độ dài một tiếng. Waited with Tom là cùng Tom đợi, nhưng câu hỏi về người được đợi.',
        ),
        ask(
          'Phần nào sai trong câu: “She married with an engineer last year”?',
          'with',
          ['married', 'an engineer', 'last year'],
          'Động từ marry đi thẳng với tân ngữ: She married an engineer. With xuất hiện do dịch “kết hôn với”. Nếu dùng tính từ thì là was married to. Last year đi đúng với quá khứ đơn.',
        ),
        ask(
          'Are we going out? It depends ___ the weather.',
          'on',
          ['of', 'to', 'with'],
          'Depend luôn đi với on: it depends on something. Of và with là lỗi thường gặp vì tiếng Việt chỉ nói “tuỳ thời tiết”, không gợi ý giới từ nào. To cũng không ghép với depend.',
        ),
        ask(
          'Don’t worry ___ me. I’m fine.',
          'about',
          ['for to', 'with', 'of'],
          'Lo lắng về ai hay việc gì là worry about. With và of không đi với worry. Tính từ cũng ghép giống vậy: worried about. Bạn có thể nhớ nhóm about: think, talk, worry.',
        ),
        ask(
          'Câu nào đúng?',
          'He answered my email quickly.',
          [
            'He answered to my email quickly.',
            'He answered for my email quickly.',
            'He answered with my email quickly.',
          ],
          'Động từ answer đi thẳng với tân ngữ: answer an email, answer a question. Reply thì mới cần to: reply to my email. Hai từ cùng nghĩa trả lời nhưng cấu trúc khác nhau.',
        ),
        ask(
          'How much did you pay ___ those shoes?',
          'for',
          ['on', 'to', 'about'],
          'Trả tiền để mua món gì là pay for. On đi với spend: spend money on shoes. Pay to là trả cho người nhận tiền. Tiếng Việt nói “trả bao nhiêu cho đôi giày” khớp với for.',
        ),
        ask(
          'My grandmother looks ___ my little brother when my parents are at work.',
          'after',
          ['for', 'at', 'to'],
          'Bố mẹ đi làm nên bà trông em, tức là look after. Look for là tìm, dùng khi không thấy em đâu. Look at chỉ là nhìn. Cùng một động từ, giới từ quyết định nghĩa.',
        ),
        ask(
          'Dịch câu: “Cảm ơn bạn đã giúp tôi.”',
          'Thank you for helping me.',
          ['Thank you for help me.', 'Thank you to help me.', 'Thank you helped me.'],
          'Khung đúng là thank + người + for + V-ing. Help sau for thiếu đuôi -ing. To help là lỗi dịch từ, vì thank không đi với to V. “Thank you helped me” ghép hai động từ chia không đúng.',
        ),
        ask(
          'Can I borrow some money ___ you?',
          'from',
          ['to', 'of', 'by'],
          'Mượn của ai là borrow + vật + from + người. Of dễ bị nhầm vì chữ “của”. To đi với lend theo chiều ngược lại: lend money to someone. By không chỉ nguồn của vật được mượn.',
        ),
        ask(
          'Phần nào sai trong câu: “The teacher explained us the lesson again”?',
          'explained us',
          ['The teacher', 'the lesson', 'again'],
          'Explain không đi thẳng với người. Câu đúng là explained the lesson to us. Lỗi này thường do bắt chước give us hoặc tell us. The lesson và again đều dùng đúng.',
        ),
        ask(
          'I’m thinking about ___ a new job.',
          'finding',
          ['find', 'to find', 'found'],
          'About là giới từ nên động từ theo sau là V-ing: finding. To find không đứng sau giới từ. Find và found là dạng chia theo chủ ngữ, không dùng được ở vị trí này.',
        ),
        ask(
          'We ___ the holiday plans at dinner yesterday.',
          'discussed',
          ['discussed about', 'talked', 'discussed on'],
          'Discuss đi thẳng với tân ngữ, không có about hay on. Talked muốn đứng đây phải có about: talked about the plans. Hai động từ cùng nghĩa “bàn, nói về” nhưng chỉ một từ cần giới từ.',
        ),
        ask(
          'Vì sao nói “Listen!” nhưng “Listen to me!”?',
          'Vì chỉ khi có tân ngữ mới cần to',
          ['Vì câu mệnh lệnh không có to', 'Vì me là chủ ngữ', 'Vì to làm câu lịch sự hơn'],
          'Giới từ nối động từ với tân ngữ. Không có tân ngữ thì to không còn việc gì để làm nên bỏ đi. “Listen to me!” cũng là câu mệnh lệnh, và me là đại từ tân ngữ.',
        ),
      ],
      tip: 'Nghe là listen to, đợi là wait for, nhưng bàn về chỉ là discuss.',
    },
  ],
});
