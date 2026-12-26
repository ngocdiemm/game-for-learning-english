/* B.XII: Tương lai hoàn thành tiếp diễn */
defineChapter('tenses', {
  id: 'future-perfect-continuous-tense',
  title: 'Tương lai hoàn thành tiếp diễn',
  blurb: 'Việc sẽ kéo dài được bao lâu tính đến một mốc.',
  lessons: [
    {
      id: 'future-perfect-continuous',
      title: 'Will have been V-ing',
      english: 'Future perfect continuous',
      goal: 'Bạn nói được một việc sẽ kéo dài được bao lâu tính đến một mốc trong tương lai.',
      cards: [
        {
          title: 'Kéo dài được bao lâu?',
          text: `Tương lai hoàn thành tiếp diễn đứng ở một mốc tương lai và <b>đo thời gian</b> một việc đã kéo dài đến lúc đó. Tiếng Việt nói “đến lúc đó sẽ được... năm”.
> By June, I’ll have been working here for ten years. | Đến tháng Sáu, tôi sẽ làm ở đây được mười năm.
> At nine, we’ll have been driving for three hours. | Đến chín giờ, chúng tôi sẽ lái xe được ba tiếng.
Việc đó có thể vẫn tiếp tục sau mốc ấy.`,
          check: ask(
            '“By June, Lan will have been studying here for two years.” Câu này đo điều gì?',
            'Việc học kéo dài bao lâu tính đến tháng Sáu',
            [
              'Lan sẽ bắt đầu học vào tháng Sáu',
              'Lan sẽ học thêm hai năm sau tháng Sáu',
              'Lan đã nghỉ học hai năm trước',
            ],
            'By June là mốc, còn for two years là độ dài tính ngược từ mốc đó. Câu không nói việc bắt đầu vào tháng Sáu hay kéo dài thêm hai năm sau đó.',
          ),
        },
        {
          title: 'Bốn mảnh cố định',
          text: `Công thức dài nhất trong 12 thì, nhưng không đổi theo chủ ngữ.
= S + will + have + been + V-ing
# will | have | been | V-ing
# tương lai | hoàn thành | V3 của be | tiếp diễn
> She’ll have been sleeping for an hour. | Cô ấy sẽ ngủ được một tiếng.
! She will has been sleeping. | Sau will luôn là have.
! She will have being sleeping. | Been, không phải being.
! She will have been sleep. | Cần sleeping.`,
          check: ask(
            'By ten, the kids ___ for three hours.',
            'will have been sleeping',
            ['will has been sleeping', 'will have being sleeping', 'will have been sleep'],
            'Cần đủ bốn mảnh will, have, been, sleeping. Sau will không dùng has, sau have dùng been chứ không phải being, và mảnh cuối phải có -ing.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Chỉ will đổi: thêm not hoặc đảo lên trước chủ ngữ.
= S + won’t + have been + V-ing
= Will + S + have been + V-ing?
= How long + will + S + have been + V-ing?
> I won’t have been waiting long. | Lúc đó tôi sẽ chưa đợi lâu.
> How long will you have been living here? | Đến lúc đó bạn sẽ sống ở đây được bao lâu?
! How long will have you been living here? | Chỉ đảo will.`,
          check: ask(
            'How long ___ Spanish by the time you move to Madrid?',
            'will you have been learning',
            ['will have you been learning', 'you will have been learning', 'will you have been learn'],
            'Sau how long, chỉ will đứng trước you, rồi have been learning. Đảo cả have hoặc giữ trật tự câu kể đều sai. Sau been cần V-ing.',
          ),
        },
        {
          title: 'Dấu hiệu nhận biết',
          text: `Câu thường có <b>đủ hai</b> thông tin: một mốc tương lai và một khoảng thời gian.
= By + mốc tương lai ... + for + khoảng thời gian
# Mốc tương lai | Khoảng
# by next month | for five years
# by the time he retires | for 40 years
# by noon | for 24 hours
> By the time he retires, he’ll have been working for 40 years. | Đến lúc nghỉ hưu, ông ấy sẽ làm việc được 40 năm.
Sau by the time vẫn dùng hiện tại đơn.`,
          check: ask(
            'Câu nào có đủ dấu hiệu của tương lai hoàn thành tiếp diễn?',
            'By next May, she ___ (teach) here for ten years.',
            [
              'She ___ (teach) here since 2015.',
              'She ___ (teach) at nine tomorrow.',
              'She ___ (teach) here ten years ago.',
            ],
            'By next May là mốc tương lai và for ten years là khoảng thời gian. Since 2015 đi với hiện tại hoàn thành, at nine tomorrow với tương lai tiếp diễn, ago với quá khứ đơn.',
          ),
        },
        {
          title: 'Trường hợp không dùng',
          text: `Động từ trạng thái không có V-ing, nên dùng will have V3.
= know, like, have (có), be → will have + V3
> By May, we’ll have known each other for a year. | Đến tháng Năm chúng tôi quen nhau được một năm.
! We’ll have been knowing each other for a year. | Know là trạng thái.
Có số lượng hoàn thành cũng dùng V3:
> By May, I’ll have read ten books. | Đến tháng Năm tôi sẽ đọc xong mười cuốn.`,
          check: ask(
            'By next week, I ___ her for ten years.',
            'will have known',
            ['will have been knowing', 'will have been known', 'will known'],
            'Know là động từ trạng thái nên bỏ been V-ing, dùng will have known dù có for ten years. Been known là bị động, còn “will known” thiếu have.',
          ),
        },
      ],
      story: {
        title: 'Người chạy marathon',
        lines: [
          ['Minh starts running at six tomorrow morning.', 'Sáu giờ sáng mai Minh bắt đầu chạy.'],
          [
            'By nine, he <b>will have been running</b> for three hours.',
            'Đến chín giờ, cậu ấy sẽ chạy được ba tiếng.',
          ],
          [
            'His friends <b>will have been waiting</b> at the gate since eight.',
            'Bạn bè cậu sẽ đợi ở cổng từ lúc tám giờ.',
          ],
          [
            'By then, he <b>will have drunk</b> four bottles of water.',
            'Đến lúc đó, cậu sẽ uống hết bốn chai nước.',
          ],
          ['He started training in January.', 'Cậu bắt đầu tập từ tháng Một.'],
          [
            'By tomorrow, he <b>will have been training</b> for six months!',
            'Tính đến ngày mai, cậu sẽ tập được sáu tháng!',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ tư dùng will have drunk mà không dùng will have been drinking?',
            'Vì câu đếm số chai nước đã uống hết',
            ['Vì drink là động từ trạng thái', 'Vì câu không có mốc thời gian', 'Vì Minh chưa uống nước'],
            'Four bottles là số lượng hoàn thành tính đến lúc đó, nên dùng V3. Drink là hành động, vẫn có dạng tiếp diễn khi nói về quá trình. Mốc của câu là by then.',
          ),
          ask(
            'Nếu Minh chạy từ bảy giờ, câu thứ hai đổi thế nào?',
            'By nine, he will have been running for two hours.',
            [
              'By nine, he will have been running since two hours.',
              'By nine, he will be running for seven hours.',
              'By nine, he will have been run for two hours.',
            ],
            'Từ bảy giờ đến chín giờ là hai tiếng, một khoảng thời gian nên đi với for. Since cần mốc bắt đầu. Sau been phải là running.',
          ),
        ],
      },
      practice: [
        ask(
          'By next month, I ___ English for five years.',
          'will have been studying',
          ['will have being studying', 'will been studying', 'will have been study'],
          'Có mốc by next month và khoảng for five years, nên dùng will have been studying. Hãy đếm đủ bốn mảnh: thiếu have, sai being hoặc mất -ing đều hỏng câu.',
        ),
        ask(
          'They ___ in this city for a decade by the end of this year.',
          'will have been living',
          ['will has been living', 'will have been live', 'have will been living'],
          'A decade là mười năm tính đến cuối năm nay, nên dùng will have been living. Sau will luôn là have, và will phải đứng đầu trong bốn mảnh.',
        ),
        ask(
          'Phần nào sai trong câu: “By the time you arrive, I will has been waiting for two hours.”?',
          'has',
          ['arrive', 'been', 'waiting'],
          'Sau will là động từ nguyên mẫu nên phải là have, với mọi chủ ngữ. Arrive ở hiện tại đơn sau by the time là đúng, been waiting cũng đúng.',
        ),
        ask(
          'By the time the sun ___, they will have been walking for eight hours.',
          'sets',
          ['will set', 'set', 'setting'],
          'Vế by the time nói về tương lai dùng hiện tại đơn, và the sun là số ít nên động từ là sets. Will chỉ có ở vế chính. Set không có -s thì sai với chủ ngữ này.',
        ),
        ask(
          '___ for an hour before we meet him at the gym?',
          'Will your brother have been exercising',
          [
            'Will have your brother been exercising',
            'Will your brother has been exercising',
            'Will your brother have been exercise',
          ],
          'Chỉ will đứng trước your brother, phần have been exercising giữ nguyên phía sau. Sau will không dùng has, và sau been cần V-ing.',
        ),
        ask(
          'Câu phủ định của “We will have been travelling for a day.” là gì?',
          'We won’t have been travelling for a day.',
          [
            'We will have been not travel for a day.',
            'We don’t will have been travelling for a day.',
            'We won’t been travelling for a day.',
          ],
          'Not gắn vào will thành won’t, ba mảnh have been travelling giữ nguyên. Do không đi cùng will. Câu cuối mất have nên thiếu một mảnh.',
        ),
        ask(
          'By next June, she ___ this car for a long time.',
          'will have had',
          ['will have been having', 'will has had', 'will have have'],
          'Have ở đây là sở hữu, một trạng thái, nên không dùng been having. V3 của have là had, tạo thành will have had. Sau will không dùng has.',
        ),
        ask(
          'Chọn câu dịch đúng: “Đến trưa, mẹ tôi sẽ nấu ăn được bốn tiếng.”',
          'By noon, my mother will have been cooking for four hours.',
          [
            'By noon, my mother will be cooking since four hours.',
            'By noon, my mother will have been cooked for four hours.',
            'By noon, my mother has been cooking for four hours.',
          ],
          'Mốc by noon và khoảng for four hours cần will have been cooking. Been cooked biến mẹ thành người bị nấu. Has been cooking tính đến bây giờ, không phải đến trưa.',
        ),
        ask(
          'The train is late again. By six, we ___ here for two hours!',
          'will have been standing',
          ['will have standing', 'will be been standing', 'will have been stood'],
          'Tính đến sáu giờ, việc đứng đợi kéo dài hai tiếng, nên dùng will have been standing. Thiếu been hoặc thay have bằng be đều sai công thức.',
        ),
        ask(
          'Vì sao câu “By May, we’ll have been married for ten years.” không có V-ing?',
          'Vì be married là một trạng thái',
          ['Vì câu có for ten years', 'Vì we là số nhiều', 'Vì May là tương lai'],
          'Đã kết hôn là trạng thái nên dùng will have been married, không thêm being. Khoảng thời gian, chủ ngữ và mốc tương lai đều không cấm dạng V-ing.',
        ),
        ask(
          'Câu nào đúng?',
          'He won’t have been living there for long by July.',
          [
            'He won’t have being living there for long by July.',
            'He won’t has been living there for long by July.',
            'He won’t have been live there for long by July.',
          ],
          'Won’t đi với have, been và V-ing. Being không đứng sau have, has không đứng sau won’t, và sau been phải là living.',
        ),
        ask(
          'How long ___ at this school by the time she leaves?',
          'will she have been teaching',
          ['she will have been teaching', 'will she have been taught', 'will have she been teaching'],
          'How long hỏi độ dài tính đến lúc cô ấy rời đi. Will đứng trước she, rồi have been teaching. Been taught nghĩa là được dạy, sai ý.',
        ),
        ask(
          'Cửa hàng mở lúc 8 giờ sáng và không nghỉ. Câu nào đúng về lúc 8 giờ tối?',
          'At 8 p.m., the staff will have been working for twelve hours.',
          [
            'At 8 p.m., the staff will have been working for eight hours.',
            'At 8 p.m., the staff will have been working since twelve hours.',
            'At 8 p.m., the staff will have been work for twelve hours.',
          ],
          'Từ 8 giờ sáng đến 8 giờ tối là mười hai tiếng, nên dùng for twelve hours. Since cần mốc bắt đầu, và sau been phải là working.',
        ),
        ask(
          'Phần nào sai trong câu: “They will have being playing for three hours by then.”?',
          'being',
          ['will', 'playing', 'by then'],
          'Sau have phải là V3 của be, tức là been. Being là V-ing nên không đứng ở vị trí này. By then là mốc tương lai, rất hợp với thì này.',
        ),
      ],
      tip: 'Bốn mảnh: will, have, been, V-ing. Có mốc by và khoảng for.',
    },
    {
      id: 'future-perfect-or-continuous',
      title: 'Will have V3 hay been V-ing?',
      english: 'Future perfect simple or continuous',
      goal: 'Bạn chọn đúng giữa will have V3 và will have been V-ing, và phân biệt với các dạng hoàn thành khác.',
      cards: [
        {
          title: 'Xong bao nhiêu, kéo dài bao lâu',
          text: `Hai thì cùng nhìn lại từ một mốc tương lai nhưng trả lời hai câu hỏi khác nhau.
= How many? Đã xong? → will have + V3
= How long? → will have been + V-ing
> By six, I’ll have written ten emails. | Đến sáu giờ tôi sẽ viết xong mười email.
> By six, I’ll have been writing for two hours. | Đến sáu giờ tôi sẽ viết được hai tiếng.`,
          check: ask(
            'By the end of the trip, we ___ six cities.',
            'will have visited',
            ['will have been visiting', 'will have visit', 'will has visited'],
            'Six cities là số lượng đã xong tính đến cuối chuyến đi, nên dùng will have visited. Been visiting nhấn quá trình, không đi với số lượng hoàn thành.',
          ),
        },
        {
          title: 'Lùi mốc: ba thì cùng họ',
          text: `Ba thì này cùng đo một việc kéo dài bao lâu, chỉ khác mốc.
# Mốc | Dạng
# lúc đó hôm qua | had been V-ing
# bây giờ | have been V-ing
# lúc đó ngày mai | will have been V-ing
= had / have / will have + been + V-ing
> I’ve been waiting for an hour. | Tôi đợi được một tiếng rồi.
> By six, I’ll have been waiting for two hours. | Đến sáu giờ tôi sẽ đợi được hai tiếng.`,
          check: ask(
            'When he came last night, I ___ for an hour.',
            'had been waiting',
            ['will have been waiting', 'have been waiting', 'had being waiting'],
            'Mốc là came last night, trong quá khứ, nên dùng had been waiting. Have been tính đến bây giờ, will have been tính đến tương lai. Being không đứng sau had.',
          ),
        },
        {
          title: 'So với will be V-ing',
          text: `Will be V-ing chỉ cho thấy việc đang dở. Muốn thêm “được bao lâu” thì dùng will have been V-ing.
= At nine, S + will be V-ing
= By nine, S + will have been V-ing + for...
> At nine, I’ll be driving. | Lúc chín giờ tôi sẽ đang lái xe.
> By nine, I’ll have been driving for five hours. | Đến chín giờ tôi sẽ lái xe được năm tiếng.
! By nine, I’ll be driving since five hours. | Đo thời gian: have been driving for.`,
          check: ask(
            'Câu nào cho biết việc lái xe kéo dài bao lâu tính đến trưa?',
            'By noon, he will have been driving for four hours.',
            ['At noon, he will be driving.', 'He will drive at noon.', 'By noon, he will have driven home.'],
            'For four hours cùng will have been driving đo độ dài tính đến trưa. Will be driving chỉ nói đang lái lúc đó, will drive nói sẽ lái, còn will have driven home nói đã về đến nhà.',
          ),
        },
        {
          title: 'Since và for ở tương lai',
          text: `For đi với khoảng, dùng được cho cả hai thì. Since đi với mốc bắt đầu.
= will have been V-ing + for two hours / since morning
> By tonight, she’ll have been studying since morning. | Đến tối nay cô ấy sẽ học từ sáng.
! We’ll have been married for ten years since next month. | Mốc tương lai dùng by: by next month.
Next month không bao giờ đi với since, vì nó chưa bắt đầu.`,
          check: ask(
            'We will have been living here for ten years ___ next month.',
            'by',
            ['since', 'for', 'until'],
            'Next month là mốc tương lai để nhìn lại, nên dùng by. Since chỉ điểm bắt đầu đã qua, for đi với khoảng thời gian, until không dùng để nhìn lại từ mốc.',
          ),
        },
        {
          title: 'Sơ đồ chọn nhanh',
          text: `Khi câu có by + mốc tương lai, hỏi lần lượt:
- Động từ trạng thái (know, have, be)? Dùng will have V3.
- Có số lượng, hoặc việc xong hẳn? Dùng will have V3.
- Chỉ có for, since, how long? Dùng will have been V-ing.
= By + mốc → will have V3 / will have been V-ing
> By May, I’ll have had this phone for a year. | Đến tháng Năm tôi dùng chiếc điện thoại này được một năm.`,
          check: ask(
            'By 2027, my aunt ___ a doctor for twenty years.',
            'will have been',
            ['will have been being', 'will be been', 'will has been'],
            'Be là trạng thái nên chỉ cần will have been, dù có for twenty years. “Been being” không dùng ở đây. Sau will luôn là have, không phải has hay be.',
          ),
        },
      ],
      story: {
        title: 'Mười năm hội chợ',
        lines: [
          [
            'Next Friday is a big day for our funfair.',
            'Thứ Sáu tới là ngày trọng đại của hội chợ chúng tôi.',
          ],
          [
            'By then, we <b>will have been working</b> here for ten years.',
            'Đến lúc đó, chúng tôi sẽ làm việc ở đây được mười năm.',
          ],
          [
            'We <b>will have welcomed</b> one million visitors.',
            'Chúng tôi sẽ đón được một triệu lượt khách.',
          ],
          [
            'Mr Ba <b>will have been</b> our manager for all that time.',
            'Ông Ba sẽ làm quản lý của chúng tôi suốt thời gian đó.',
          ],
          [
            'At eight, everyone <b>will be dancing</b> under the lights.',
            'Lúc tám giờ, mọi người sẽ đang nhảy dưới ánh đèn.',
          ],
          [
            'By midnight, we <b>will have been celebrating</b> for five hours!',
            'Đến nửa đêm, chúng tôi sẽ ăn mừng được năm tiếng!',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ ba dùng will have welcomed, không dùng been welcoming?',
            'Vì one million visitors là số lượng đạt được',
            ['Vì welcome là động từ trạng thái', 'Vì câu không có by', 'Vì khách chưa đến'],
            'Một triệu là con số hoàn thành tính đến thứ Sáu, nên dùng V3. Welcome vẫn là hành động. Mốc by then ở câu trước vẫn áp dụng cho câu này.',
          ),
          ask(
            'Câu “Mr Ba will have been our manager” không có V-ing vì sao?',
            'Vì be là động từ trạng thái',
            ['Vì ông Ba sắp nghỉ việc', 'Vì câu nói về quá khứ', 'Vì thiếu dấu hiệu for'],
            'Làm quản lý được diễn tả bằng be, một trạng thái, nên dùng will have been rồi đến danh từ. Câu vẫn có for all that time, và mốc là thứ Sáu tới.',
          ),
        ],
      },
      practice: [
        ask(
          'By 10 p.m., we ___ all six films.',
          'will have watched',
          ['will have been watching', 'will have watch', 'will watched'],
          'All six films là số lượng đã xem xong, nên dùng will have watched. Been watching nhấn vào quá trình, không hợp với con số hoàn thành. Watch chưa phải V3.',
        ),
        ask(
          'By 10 p.m., we ___ films for six hours without a break.',
          'will have been watching',
          ['will be watching since', 'will have been watch', 'will been watching'],
          'For six hours without a break nhấn vào độ dài của quá trình, nên dùng will have been watching. Hãy kiểm tra đủ have, been và đuôi -ing.',
        ),
        ask(
          'Phần nào sai trong câu: “She will have been knowing him for a year by May.”?',
          'been knowing',
          ['will', 'for a year', 'by May'],
          'Know là động từ trạng thái nên không có dạng tiếp diễn. Câu đúng là She will have known him for a year by May. Hai dấu hiệu thời gian đều phù hợp.',
        ),
        ask(
          'It ___ for three days now. The streets are full of water.',
          'has been raining',
          ['will have been raining', 'had been raining', 'has being raining'],
          'Now và are đặt mốc ở bây giờ, nên dùng has been raining. Will have been cần mốc tương lai, had been cần mốc quá khứ, còn being không đứng sau has.',
        ),
        ask(
          'By tomorrow morning, it ___ for four days.',
          'will have been raining',
          ['has been raining', 'had been raining', 'will has been raining'],
          'By tomorrow morning là mốc tương lai, nên cần will have been raining. Has been tính đến bây giờ, had been tính đến một lúc đã qua. Sau will không dùng has.',
        ),
        ask(
          'They ___ the bridge by next year. Then we can use it.',
          'will have built',
          ['will have been building', 'will have build', 'will be built'],
          'Dùng được cầu nghĩa là cầu đã xong, nên nhấn kết quả bằng will have built. Been building chưa cho biết cầu xong. Will be built là bị động, không hợp với they và the bridge.',
        ),
        ask(
          'Điền từ đúng: “By next week, I will have been using this app ___ six months.”',
          'for',
          ['since', 'by', 'from'],
          'Six months là khoảng thời gian nên đi với for. Since cần mốc bắt đầu như January. By đã dùng cho mốc next week ở đầu câu.',
        ),
        ask(
          'How many kilometres ___ by the time they stop?',
          'will they have run',
          ['will they have been running', 'they will have run', 'will they have ran'],
          'How many hỏi số lượng đạt được nên dùng will they have run. Been running trả lời cho how long. V3 của run là run, còn ran là V2.',
        ),
        ask(
          'How long ___ by the time they stop?',
          'will they have been running',
          ['will have they been running', 'they will have been running', 'will they have been run'],
          'How long hỏi quá trình kéo dài nên dùng been running, và chỉ will đảo lên trước they. Sau been phải có V-ing thì mới đúng nghĩa đang chạy.',
        ),
        ask(
          'At this time tomorrow, I ___ to Hue. I leave at six and arrive at ten. (Bây giờ là tám giờ.)',
          'will be travelling',
          ['will have travelled', 'will travelling', 'will have been travelled'],
          'Tám giờ nằm giữa sáu và mười giờ nên chuyến đi đang dở: will be travelling. Will have travelled nghĩa là đã đến nơi. Câu không đo thời gian kéo dài.',
        ),
        ask(
          'Tìm câu SAI.',
          'By June, I will have been reading five books.',
          [
            'By June, I will have read five books.',
            'By June, I will have been reading this book for a month.',
            'By June, I won’t have read this book.',
          ],
          'Five books là số lượng đã xong nên phải dùng will have read. Dạng been reading chỉ hợp khi nói quá trình kéo dài, như câu có for a month.',
        ),
        ask(
          'Chọn câu dịch đúng: “Đến tháng Năm, tôi sẽ có con mèo này được ba năm.”',
          'By May, I will have had this cat for three years.',
          [
            'By May, I will have been having this cat for three years.',
            'By May, I will have this cat since three years.',
            'Until May, I will had this cat for three years.',
          ],
          'Have nghĩa là “có” chỉ trạng thái, nên dùng will have had. By chỉ mốc nhìn lại, for đi với ba năm. Since không đi với khoảng, và sau will không dùng had.',
        ),
        ask(
          'Before I moved here, I ___ in Hue for five years.',
          'had been living',
          ['will have been living', 'have been living', 'had been live'],
          'Mốc là moved, một việc đã qua, nên dùng had been living. Will have been cần mốc tương lai, have been tính đến bây giờ. Sau been phải có -ing.',
        ),
        ask(
          '“By five, I ___ for three hours, and I ___ twenty pages.”',
          'will have been typing / will have typed',
          [
            'will have typed / will have been typing',
            'will be typed / will have type',
            'will have been type / will typed',
          ],
          'For three hours đo quá trình nên dùng been typing. Twenty pages đếm kết quả nên dùng typed. Đổi chỗ hai dạng thì số lượng lại đi với dạng tiếp diễn, không đúng.',
        ),
      ],
      tip: 'Bao lâu: will have been V-ing. Bao nhiêu, hoặc trạng thái: will have V3.',
    },
  ],
});
