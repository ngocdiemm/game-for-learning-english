/* C.III: Động từ khuyết thiếu */
defineChapter('structures', {
  id: 'modals',
  title: 'Động từ khuyết thiếu',
  blurb: 'Can, must, should, may và cách nói khả năng, bắt buộc, lời khuyên.',
  lessons: [
    {
      id: 'can-could',
      title: 'Can, could, be able to',
      english: 'Can, could, be able to',
      goal: 'Bạn nói được khả năng ở hiện tại, quá khứ, tương lai và dùng đúng dạng động từ sau can, could.',
      cards: [
        {
          title: 'Động từ khuyết thiếu là gì?',
          text: `<b>Động từ khuyết thiếu</b> (modal verb) như can, must, should đứng trước động từ chính để thêm ý “có thể, phải, nên”. <b>Can</b> nghĩa là “biết làm, có thể làm”.
= S + can + V nguyên mẫu
> Lan can swim. | Lan biết bơi.
> My parents can speak English. | Bố mẹ tôi nói được tiếng Anh.
- Mọi chủ ngữ dùng chung một dạng, không thêm -s.
! She cans swims. | Can không có -s, động từ sau can để nguyên mẫu.`,
          check: ask(
            'My brother ___ the guitar.',
            'can play',
            ['can plays', 'cans play', 'can to play'],
            'Sau can là động từ nguyên mẫu, nên viết can play. Chủ ngữ my brother là ngôi thứ ba số ít nhưng cả can lẫn play đều không thêm -s. Giữa can và động từ cũng không có to.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Can tự làm phủ định và câu hỏi, <b>không cần do, does</b>.
= S + can’t (cannot) + V
= Can + S + V?
> I can’t find my ticket. | Tôi không tìm thấy vé của mình.
> Can Nam drive? Yes, he can. | Nam biết lái xe không? Có, anh ấy biết.
- Dạng đầy đủ viết liền một từ: cannot.
! Do you can swim? | Bỏ do, đưa can lên đầu: Can you swim?`,
          check: ask(
            'Đổi thành câu hỏi: Anna can cook.',
            'Can Anna cook?',
            ['Does Anna can cook?', 'Does Anna cans cook?', 'Can Anna cooks?'],
            'Muốn hỏi với can, bạn đưa can lên trước chủ ngữ và giữ động từ nguyên mẫu: Can Anna cook? Can đã là trợ động từ nên không mượn thêm does, còn cook không nhận -s.',
          ),
        },
        {
          title: 'Could: khả năng trong quá khứ',
          text: `<b>Could</b> là quá khứ của can, nói về khả năng chung ngày trước. Phủ định là <b>couldn’t</b>.
= S + could / couldn’t + V nguyên mẫu
> I could read when I was five. | Tôi biết đọc khi lên năm.
> Grandpa couldn’t swim. | Hồi đó ông không biết bơi.
Một lần cụ thể làm được, thường phải cố gắng: dùng <b>was/were able to</b>.
> The door was stuck, but we were able to open it. | Cửa bị kẹt nhưng chúng tôi đã mở được.`,
          check: ask(
            'Mai ___ ride a bike when she was four.',
            'could',
            ['can', 'cans', 'coulds'],
            'Cụm when she was four đặt câu vào quá khứ, nên khả năng này dùng could. Can chỉ hợp với hiện tại. Động từ khuyết thiếu không bao giờ thêm -s, vì vậy cans và coulds đều không tồn tại.',
          ),
        },
        {
          title: 'Be able to cho các thì khác',
          text: `Can chỉ có hai dạng: can và could. Ở tương lai, thì hoàn thành hoặc sau một động từ khuyết thiếu khác, ta mượn <b>be able to</b>.
= will be able to + V
= have/has been able to + V
> You will be able to drive soon. | Bạn sẽ sớm lái được xe.
> I haven’t been able to sleep this week. | Tuần này tôi không ngủ được.
! You will can drive. | Hai động từ khuyết thiếu không đứng cạnh nhau. Dùng will be able to.`,
          check: ask(
            'After this course, you will ___ write emails in English.',
            'be able to',
            ['can', 'able to', 'be able'],
            'Will đã là động từ khuyết thiếu nên can không thể đứng ngay sau nó. Ta thay bằng be able to, đủ cả ba phần: be nguyên mẫu, able và to trước động từ write.',
          ),
        },
        {
          title: 'Các nghĩa khác của can',
          text: `Ngoài khả năng, can còn dùng để:
- Cho phép: You can sit here. (Bạn ngồi đây được.)
- Cấm: You can’t park here. (Không được đỗ xe ở đây.)
- Nói điều đôi khi xảy ra: It can be cold in March.
Với see, hear, smell, feel, ta dùng <b>can</b> thay cho thì tiếp diễn.
> I can hear music. | Tôi đang nghe thấy tiếng nhạc.
! I am hearing music. | Hear là động từ chỉ trạng thái, nói I can hear music.`,
          check: ask(
            'Bạn đứng ở cổng và ngửi thấy mùi bắp rang ngay lúc này. Câu nào đúng?',
            'I can smell popcorn.',
            ['I am smell popcorn.', 'I can smelling popcorn.', 'I can to smell popcorn.'],
            'Khi giác quan đang nhận ra điều gì, tiếng Anh dùng can + động từ nguyên mẫu: I can smell. “Am smell” ghép be với động từ nguyên mẫu nên sai. Sau can cũng không có -ing hay to.',
          ),
        },
      ],
      story: {
        title: 'Cậu bé trên vòng đu quay',
        lines: [
          ['Minh is at the funfair with his grandfather.', 'Minh đang ở hội chợ với ông nội.'],
          [
            'From the big wheel, they <b>can see</b> the whole town.',
            'Từ trên vòng đu quay, hai ông cháu nhìn thấy cả thị trấn.',
          ],
          [
            '“When I was young, I <b>could climb</b> any tree,” Grandpa says.',
            '“Hồi trẻ ông trèo được bất cứ cây nào,” ông nói.',
          ],
          [
            '“Now I <b>can’t climb</b> the stairs quickly.”',
            '“Giờ thì ông không leo cầu thang nhanh được nữa.”',
          ],
          [
            'Last night the wheel stopped, but the workers <b>were able to repair</b> it.',
            'Tối qua vòng quay bị dừng, nhưng các bác thợ đã sửa được.',
          ],
          [
            '“Next year I <b>will be able to go</b> on the fast rides,” Minh says.',
            '“Sang năm cháu sẽ chơi được các trò tốc độ cao,” Minh nói.',
          ],
        ],
        checks: [
          ask(
            'Vì sao ông nói “I could climb” mà không nói “I can climb”?',
            'Vì khả năng đó thuộc về thời trẻ, nay không còn.',
            [
              'Vì ông đang xin phép trèo cây.',
              'Vì chủ ngữ I luôn đi với could.',
              'Vì ông sẽ trèo cây vào năm sau.',
            ],
            'Cụm When I was young đưa câu về quá khứ, nên khả năng ngày ấy dùng could. Câu tiếp theo có now và can’t cho thấy hiện tại đã khác. Could không phụ thuộc vào chủ ngữ là I hay he.',
          ),
          ask(
            'Trong câu cuối, vì sao Minh dùng will be able to?',
            'Vì nói về khả năng ở tương lai và can không đứng sau will.',
            [
              'Vì be able to lịch sự hơn can.',
              'Vì Minh đã chơi trò đó rồi.',
              'Vì go cần có to ở phía trước trong mọi câu.',
            ],
            'Next year báo hiệu tương lai nên cần will. Will và can đều là động từ khuyết thiếu, không đứng cạnh nhau được, vì thế can được thay bằng be able to. Chuyện lịch sự không liên quan ở đây.',
          ),
        ],
      },
      practice: [
        ask(
          'Anna ___ three languages.',
          'can speak',
          ['can speaks', 'cans speak', 'can speaking'],
          'Động từ đứng sau can luôn ở dạng nguyên mẫu, nên ta có can speak. Dù Anna là ngôi thứ ba số ít, không từ nào trong cụm này thêm -s. Dạng speaking cũng không theo sau can.',
        ),
        ask(
          'Câu nào là phủ định đúng của “I can see the stage”?',
          'I can’t see the stage.',
          ['I don’t can see the stage.', 'I can’t to see the stage.', 'I no can see the stage.'],
          'Can tự nhận not để thành can’t, không cần don’t đứng trước. Sau can’t vẫn là động từ nguyên mẫu see, không có to. “No can” là cách dịch từng chữ từ tiếng Việt “không thể”.',
        ),
        ask(
          'Chọn câu hỏi đúng.',
          'Can your sister drive?',
          ['Does your sister can drive?', 'Can your sister drives?', 'Your sister can drives?'],
          'Câu hỏi với can có trật tự can + chủ ngữ + động từ nguyên mẫu. Vì can đã đứng đầu câu, does là thừa. Drive giữ nguyên dạng dù chủ ngữ your sister là số ít.',
        ),
        ask(
          'Trả lời ngắn: “Can Tom swim?”',
          'Yes, he can.',
          ['Yes, he does.', 'Yes, he is.', 'Yes, he cans.'],
          'Câu hỏi mở đầu bằng can thì câu trả lời ngắn cũng lặp lại can. Does chỉ dùng khi câu hỏi có does, is chỉ dùng khi câu hỏi có is. Can không có dạng thêm -s.',
        ),
        ask(
          'Phần nào sai trong câu: “She can to dance very well.”',
          'to dance',
          ['She', 'can', 'very well'],
          'Sau can là động từ nguyên mẫu không to, nên phải sửa thành She can dance very well. Dạng can đúng với mọi chủ ngữ, còn very well là cụm trạng từ bổ nghĩa cho dance và đặt đúng chỗ.',
        ),
        ask(
          'When my father was a student, he ___ run ten kilometres.',
          'could',
          ['can', 'is able to', 'will be able to'],
          'Mệnh đề When my father was a student nói về thời đã qua, nên khả năng khi ấy là could. Can và is able to chỉ hiện tại, will be able to chỉ tương lai, đều lệch thời gian.',
        ),
        ask(
          'Chọn câu đúng về quá khứ.',
          'I couldn’t sleep last night.',
          ['I can’t sleep last night.', 'I couldn’t slept last night.', 'I didn’t can sleep last night.'],
          'Last night là quá khứ nên phủ định của can là couldn’t, theo sau là động từ nguyên mẫu sleep. “Couldn’t slept” đánh dấu quá khứ hai lần. Did không đi cùng động từ khuyết thiếu.',
        ),
        ask(
          'The car broke down yesterday, but after two hours Dad ___ repair it.',
          'was able to',
          ['can', 'is able to', 'were able to'],
          'Đây là một lần cụ thể trong quá khứ (yesterday) và bố đã xoay xở làm được, nên dùng was able to. Chủ ngữ Dad là số ít nên không dùng were. Can và is able to thuộc hiện tại.',
        ),
        ask(
          'If you practise every day, you ___ play this song next month.',
          'will be able to',
          ['will can', 'can able to', 'will able to'],
          'Next month chỉ tương lai nên cần will, rồi thay can bằng be able to. “Will can” đặt hai động từ khuyết thiếu cạnh nhau. “Will able to” thiếu be, vì able là tính từ.',
        ),
        ask(
          'I’m sorry. I ___ to call you since Monday.',
          'haven’t been able',
          ['haven’t could', 'can’t', 'am not able'],
          'Since Monday kéo dài từ thứ Hai đến nay nên cần hiện tại hoàn thành: haven’t been able to. Could không có dạng V3 để đứng sau have. Can’t không đi với to, còn am not able không hợp với since.',
        ),
        ask(
          'Biển báo ở cổng: “You can’t take photos here.” Câu này có nghĩa gì?',
          'Bạn không được phép chụp ảnh ở đây.',
          ['Bạn không biết chụp ảnh.', 'Bạn không cần chụp ảnh ở đây.', 'Bạn không nên chụp vì ảnh xấu.'],
          'Trên biển báo, can’t mang nghĩa cấm: không được phép. Nơi đó không thể biết bạn có biết chụp ảnh hay không. Ý “không cần” phải nói bằng don’t have to, một nghĩa khác hẳn.',
        ),
        ask(
          'Listen! I ___ a baby crying.',
          'can hear',
          ['am hear', 'can hearing', 'hearing'],
          'Với giác quan ở thời điểm nói, tiếng Anh dùng can + nguyên mẫu: I can hear. “Am hear” trộn be với động từ nguyên mẫu. Sau can không có -ing, và hearing một mình thì câu thiếu động từ chính.',
        ),
        ask(
          'Dịch: “Hồi năm tuổi, tôi chưa biết đọc.”',
          'I couldn’t read when I was five.',
          [
            'I can’t read when I was five.',
            'I couldn’t to read when I was five.',
            'I wasn’t could read when I was five.',
          ],
          'Khả năng chung trong quá khứ ở dạng phủ định là couldn’t + nguyên mẫu read. Can’t mâu thuẫn với was five. Couldn’t không đi với to và cũng không ghép thêm wasn’t ở phía trước.',
        ),
        ask(
          'Vì sao câu “We will can finish it tomorrow” sai?',
          'Vì will và can không đứng cạnh nhau.',
          ['Vì tomorrow không đi với will.', 'Vì finish phải thêm -ing.', 'Vì we phải đi với shall.'],
          'Mỗi cụm động từ chỉ chứa một động từ khuyết thiếu, nên sau will ta đổi can thành be able to: We will be able to finish it tomorrow. Tomorrow hợp với will, và finish ở nguyên mẫu là đúng.',
        ),
      ],
      tip: 'Sau can và could luôn là động từ nguyên mẫu; sau will thì đổi can thành be able to.',
    },
    {
      id: 'must-have-to',
      title: 'Must và have to',
      english: 'Must, have to, need to',
      goal: 'Bạn nói được điều bắt buộc, điều cấm và điều không cần làm ở mọi thì.',
      cards: [
        {
          title: 'Must: người nói thấy cần thiết',
          text: `<b>Must</b> nghĩa là “phải”, thường khi chính người nói thấy việc đó rất cần, hoặc trong nội quy viết.
= S + must + V nguyên mẫu
> I must call my mother tonight. | Tối nay tôi phải gọi cho mẹ.
> Visitors must buy a ticket. | Khách phải mua vé.
- Must là động từ khuyết thiếu: không thêm -s, không có to theo sau.
! He must to go now. | Bỏ to: He must go now.`,
          check: ask(
            'Mai ___ her homework before dinner.',
            'must finish',
            ['must finishes', 'must to finish', 'musts finish'],
            'Must giống can: dùng một dạng cho mọi chủ ngữ và theo sau là động từ nguyên mẫu. Vì vậy chỉ must finish đúng. Finish không thêm -es, must không thêm -s và giữa hai từ không có to.',
          ),
        },
        {
          title: 'Have to: hoàn cảnh bắt buộc',
          text: `<b>Have to</b> cũng nghĩa là “phải”, thường do luật lệ, lịch làm việc hoặc người khác yêu cầu. Khi nói, have to rất thông dụng.
= I, you, we, they + have to + V
= he, she, it + has to + V
> Nurses have to work at night. | Y tá phải làm ca đêm.
> Tom has to wear a uniform. | Tom phải mặc đồng phục.
- Have ở đây là động từ thường nên chia theo chủ ngữ.
! She have to go. | She là số ít: She has to go.`,
          check: ask(
            'My sister ___ get up at five for work.',
            'has to',
            ['have to', 'must to', 'has'],
            'Chủ ngữ my sister là ngôi thứ ba số ít nên have to đổi thành has to. Have to dành cho I, you, we, they. Must không đi với to, còn has đứng một mình thì thiếu to trước get up.',
          ),
        },
        {
          title: 'Câu hỏi và phủ định của have to',
          text: `Have to là động từ thường, vì thế cần <b>do, does, did</b>.
= S + don’t/doesn’t + have to + V
= Do/Does + S + have to + V?
> Do we have to pay now? | Chúng ta có phải trả tiền bây giờ không?
> He doesn’t have to work today. | Hôm nay anh ấy không phải làm việc.
- Sau does và doesn’t, dùng have chứ không dùng has.
! Has she to go? | Does she have to go?`,
          check: ask(
            'Đổi thành câu hỏi: Nam has to work on Sunday.',
            'Does Nam have to work on Sunday?',
            [
              'Does Nam has to work on Sunday?',
              'Do Nam have to work on Sunday?',
              'Is Nam have to work on Sunday?',
            ],
            'Nam là số ít nên câu hỏi mượn does, và has trở về nguyên mẫu have to. “Does Nam has to” đánh dấu số ít hai lần. Do dành cho số nhiều, còn is không đi cùng have to.',
          ),
        },
        {
          title: 'Mustn’t khác don’t have to',
          text: `Hai câu khẳng định gần nghĩa nhau, nhưng phủ định thì <b>khác hẳn</b>.
# Dạng | Nghĩa
# mustn’t + V | cấm, không được làm
# don’t have to + V | không cần, làm hay không cũng được
> You mustn’t touch the wires. | Bạn không được chạm vào dây điện.
> You don’t have to come early. | Bạn không cần đến sớm.
- Gần nghĩa với don’t have to: <b>don’t need to</b>, <b>needn’t</b> + V.`,
          check: ask(
            'The museum is free on Sundays, so you ___ buy a ticket.',
            'don’t have to',
            ['mustn’t', 'have to', 'must'],
            'Vào cửa miễn phí nghĩa là việc mua vé không cần thiết, ta dùng don’t have to. Mustn’t lại có nghĩa bị cấm mua vé, nghe vô lý. Must và have to thì trái với thông tin free.',
          ),
        },
        {
          title: 'Quá khứ và tương lai',
          text: `Must không có dạng quá khứ. Mọi thì khác đều mượn <b>have to</b>.
# Thì | Dạng
# quá khứ | had to, didn’t have to
# tương lai | will have to
# hoàn thành | have had to
> We had to wait for an hour. | Chúng tôi đã phải đợi một tiếng.
> You will have to change trains. | Bạn sẽ phải đổi tàu.
- Khi nói, <b>have got to</b> = have to: I’ve got to go.
! I must went home. | Quá khứ nói I had to go home.`,
          check: ask(
            'Yesterday the bus didn’t come, so I ___ home.',
            'had to walk',
            ['must walk', 'had to walked', 'must walked'],
            'Yesterday đặt câu trong quá khứ, mà must không có dạng quá khứ nên ta dùng had to. Quá khứ đã nằm ở had, vì vậy walk giữ nguyên mẫu, không viết walked.',
          ),
        },
      ],
      story: {
        title: 'Ngày đầu làm ở hội chợ',
        lines: [
          [
            'Lan has a new job at the funfair, and Mr Hai explains the rules.',
            'Lan có việc mới ở hội chợ, và chú Hải giải thích nội quy.',
          ],
          ['“You <b>have to arrive</b> at five every day.', '“Cháu phải có mặt lúc năm giờ mỗi ngày.'],
          [
            'You <b>don’t have to bring</b> food because dinner is free.',
            'Cháu không cần mang đồ ăn vì bữa tối miễn phí.',
          ],
          [
            'Small children <b>mustn’t go</b> on the fast rides.',
            'Trẻ nhỏ không được chơi các trò tốc độ cao.',
          ],
          [
            'Last week I <b>had to stop</b> a ride because a boy stood up.',
            'Tuần trước chú đã phải dừng một trò chơi vì có cậu bé đứng dậy.',
          ],
          ['You <b>must watch</b> them carefully!”', 'Cháu phải để ý bọn trẻ thật kỹ!”'],
        ],
        checks: [
          ask(
            'Đổi “You don’t have to bring food” thành “You mustn’t bring food” thì nghĩa đổi ra sao?',
            'Từ không cần mang thành cấm mang.',
            ['Nghĩa không thay đổi.', 'Từ cấm mang thành không cần mang.', 'Từ nên mang thành phải mang.'],
            'Don’t have to cho Lan quyền chọn: mang cũng được, không mang cũng được. Mustn’t là lệnh cấm. Hai dạng khẳng định must và have to gần nghĩa, nhưng hai dạng phủ định thì không thay cho nhau được.',
          ),
          ask(
            'Vì sao chú Hải nói “I had to stop” chứ không nói “I must stop”?',
            'Vì việc xảy ra tuần trước, mà must không có dạng quá khứ.',
            [
              'Vì chủ ngữ I không đi với must.',
              'Vì việc dừng trò chơi là không cần thiết.',
              'Vì had to dùng cho lời khuyên.',
            ],
            'Last week là dấu hiệu quá khứ. Must chỉ dùng cho hiện tại và tương lai nên phải thay bằng had to. Chủ ngữ I vẫn đi với must bình thường, ví dụ I must go now.',
          ),
        ],
      },
      practice: [
        ask(
          'Drivers ___ stop at a red light.',
          'must',
          ['must to', 'has to', 'musts'],
          'Đèn đỏ thì tài xế bắt buộc phải dừng: must + nguyên mẫu stop. Must không đi với to và không thêm -s. Has to chỉ hợp với chủ ngữ số ít, còn drivers là số nhiều.',
        ),
        ask(
          'Tom ___ wear glasses when he reads.',
          'has to',
          ['have to', 'must to', 'having to'],
          'Tom là ngôi thứ ba số ít nên dùng has to. Must cũng có nghĩa “phải” nhưng không bao giờ kèm to. Having to không chia theo chủ ngữ nên câu sẽ thiếu động từ chính.',
        ),
        ask(
          'Câu phủ định đúng của “We have to cook tonight” là câu nào?',
          'We don’t have to cook tonight.',
          ['We haven’t to cook tonight.', 'We don’t must cook tonight.', 'We not have to cook tonight.'],
          'Have to được coi như động từ thường, nên phủ định mượn don’t: don’t have to. “Haven’t to” bỏ mất trợ động từ do. Must không đi sau don’t, và not không thể đứng một mình trước động từ.',
        ),
        ask(
          '___ your brother have to work today?',
          'Does',
          ['Do', 'Has', 'Must'],
          'Phía sau đã có have to nguyên mẫu, chủ ngữ your brother là số ít, nên câu hỏi cần does. Do dành cho số nhiều. Has và must không thể đứng đầu khi trong câu còn have to.',
        ),
        ask(
          'Phần nào sai trong câu: “She doesn’t has to get up early.”',
          'has to',
          ['She', 'doesn’t', 'get up early'],
          'Doesn’t đã mang dấu hiệu ngôi thứ ba số ít, nên động từ sau nó trở về nguyên mẫu: doesn’t have to. She đi với doesn’t là đúng, get up early cũng đúng vì theo sau to là nguyên mẫu.',
        ),
        ask(
          'Bình chứa hoá chất nguy hiểm. Biển báo nào phù hợp?',
          'You mustn’t drink this.',
          ['You don’t have to drink this.', 'You don’t need to drink this.', 'You must drink this.'],
          'Đồ nguy hiểm cần lời cấm, mà mustn’t diễn tả điều cấm. Don’t have to và don’t need to chỉ nói rằng không cần uống, ai thích vẫn uống được, nên rất sai cho tình huống này.',
        ),
        ask(
          'It’s a holiday tomorrow. We ___ get up early.',
          'don’t have to',
          ['mustn’t', 'has to', 'doesn’t have to'],
          'Ngày nghỉ nên dậy sớm là không cần thiết: don’t have to. Mustn’t nghĩa là bị cấm dậy sớm, không hợp lý. Chủ ngữ we đi với don’t, không đi với doesn’t hay has.',
        ),
        ask(
          'Last year my father ___ in another city.',
          'had to work',
          ['must work', 'had to worked', 'has to work'],
          'Last year là quá khứ nên “phải” trở thành had to, theo sau là nguyên mẫu work. Must và has to chỉ hiện tại. “Had to worked” sai vì sau to động từ không chia.',
        ),
        ask(
          'Câu hỏi đúng về quá khứ là câu nào?',
          'Did you have to pay?',
          ['Did you had to pay?', 'Had you to paid?', 'Did you must pay?'],
          'Câu hỏi quá khứ mượn did, vì vậy had to trở về have to. “Did you had to” đánh dấu quá khứ hai lần. Must không có dạng quá khứ và cũng không đi cùng did.',
        ),
        ask(
          'If we miss the last bus, we ___ take a taxi.',
          'will have to',
          ['will must', 'had to', 'will has to'],
          'Việc bắt taxi thuộc tương lai nên dùng will have to. Will không đứng cạnh must vì cả hai là động từ khuyết thiếu. Sau will luôn là nguyên mẫu have, không phải has.',
        ),
        ask(
          'Dịch: “Bạn không cần mang ô, trời đang nắng.”',
          'You don’t have to bring an umbrella. It’s sunny.',
          [
            'You mustn’t bring an umbrella. It’s sunny.',
            'You don’t must bring an umbrella. It’s sunny.',
            'You haven’t to bring an umbrella. It’s sunny.',
          ],
          '“Không cần” là don’t have to. Mustn’t nghĩa là “không được”, biến lời nhắc thành lệnh cấm. Must không kết hợp với don’t, còn have to phải mượn do để làm phủ định.',
        ),
        ask(
          'Câu nào cùng nghĩa với “You needn’t hurry”?',
          'You don’t have to hurry.',
          ['You mustn’t hurry.', 'You have to hurry.', 'You can’t hurry.'],
          'Needn’t + nguyên mẫu có nghĩa “không cần”, giống don’t have to. Mustn’t và can’t mang nghĩa cấm hoặc không thể. Have to lại nói ngược hẳn, rằng việc vội là bắt buộc.',
        ),
        ask(
          'It’s late. I’ve ___ go now.',
          'got to',
          ['must', 'got', 'to'],
          'Khi nói, người ta hay dùng have got to với nghĩa have to: I’ve got to go. Sau ’ve không thể là must. Chỉ có got thì thiếu to nối với go, chỉ có to thì cụm từ không trọn vẹn.',
        ),
        ask(
          'Vì sao câu “I must went to the doctor yesterday” sai?',
          'Vì must không dùng cho quá khứ, phải nói had to go.',
          [
            'Vì went phải đổi thành gone.',
            'Vì yesterday phải đứng đầu câu.',
            'Vì must cần thêm to: must to went.',
          ],
          'Yesterday đòi hỏi quá khứ, mà must không có dạng quá khứ, nên câu đúng là I had to go to the doctor yesterday. Yesterday đứng cuối câu là bình thường, còn must thì không bao giờ kèm to.',
        ),
      ],
      tip: 'Mustn’t là cấm, don’t have to là không cần; quá khứ của cả must và have to là had to.',
    },
    {
      id: 'should-ought',
      title: 'Should, ought to, had better',
      english: 'Should, ought to, had better',
      goal: 'Bạn đưa ra và hỏi xin lời khuyên, đồng thời phân biệt được mức mạnh nhẹ của từng cách nói.',
      cards: [
        {
          title: 'Should: nên làm gì',
          text: `<b>Should</b> dùng để khuyên hoặc nói điều đúng đắn, giống “nên” trong tiếng Việt. Nó nhẹ hơn must: người nghe có quyền chọn.
= S + should + V nguyên mẫu
> You should drink more water. | Bạn nên uống nhiều nước hơn.
> He should say sorry. | Anh ấy nên xin lỗi.
- Hay mở đầu bằng <b>I think</b>: I think you should rest.
! She should goes home. | Sau should là nguyên mẫu: She should go home.`,
          check: ask(
            'Nam looks tired. He ___ to bed early.',
            'should go',
            ['should goes', 'should to go', 'should going'],
            'Lời khuyên dùng should + động từ nguyên mẫu: should go. Chủ ngữ he không làm go thêm -es, vì should đã đứng trước. To và -ing cũng không xuất hiện sau should.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Should tự nhận not và tự đảo lên trước chủ ngữ.
= S + shouldn’t + V
= (Từ để hỏi) + should + S + V?
> You shouldn’t eat so much sugar. | Bạn không nên ăn nhiều đường thế.
> What should I wear? | Tôi nên mặc gì?
- Người Anh, Mỹ thích phủ định ở think: <b>I don’t think you should</b> go. (Tôi nghĩ bạn không nên đi.)
! Do I should call her? | Should I call her?`,
          check: ask(
            'Bạn hỏi xin lời khuyên về quà. Câu nào đúng?',
            'What should I buy?',
            ['What I should buy?', 'What do I should buy?', 'What should I to buy?'],
            'Trong câu hỏi, should đứng ngay sau từ để hỏi và trước chủ ngữ I. “What I should buy?” quên đảo. Do không đi cùng should, và động từ buy đứng sau chủ ngữ không cần to.',
          ),
        },
        {
          title: 'Ought to: gần như should',
          text: `<b>Ought to</b> có nghĩa giống should, hơi trang trọng hơn và ít gặp hơn. Điểm khác về dạng: ought luôn đi với <b>to</b>.
= S + ought to + V nguyên mẫu
> We ought to help them. | Chúng ta nên giúp họ.
> You ought to see a doctor. | Bạn nên đi khám bác sĩ.
- Phủ định là ought not to (oughtn’t to), nhưng người ta thường nói shouldn’t. Câu hỏi cũng thường dùng should.
! You ought see a doctor. | Thiếu to sau ought.`,
          check: ask(
            'You ___ to thank your teacher.',
            'ought',
            ['should', 'must', 'had better'],
            'Ngay sau chỗ trống là to thank, mà trong bốn lựa chọn chỉ ought đi kèm to. Should, must và had better đều nối thẳng với động từ nguyên mẫu, ví dụ should thank.',
          ),
        },
        {
          title: 'Had better: nên, kẻo có chuyện',
          text: `<b>Had better</b> khuyên mạnh cho một việc cụ thể ngay lúc này, ngầm ý không làm sẽ gặp rắc rối. Tuy có had, nghĩa vẫn là <b>hiện tại hoặc tương lai</b>.
= S + had better (not) + V nguyên mẫu
> It’s late. We’d better go. | Muộn rồi. Chúng ta nên đi thôi.
> You’d better not touch it. It’s hot. | Đừng chạm vào thì hơn. Nóng đấy.
- Not đứng sau better.
! You’d better to go. | Không có to: You’d better go.`,
          check: ask(
            'The bus leaves in five minutes. You ___.',
            'had better hurry',
            ['had better to hurry', 'have better hurry', 'had better hurried'],
            'Còn năm phút, không nhanh là lỡ xe, nên lời khuyên khẩn dùng had better + nguyên mẫu hurry. Cụm này không có to, không đổi had thành have, và động từ sau nó không chia quá khứ.',
          ),
        },
        {
          title: 'Mạnh hay nhẹ?',
          text: `So sánh từ nhẹ đến mạnh:
# Cách nói | Ý
# should, ought to | nên, điều tốt
# had better | nên làm ngay, kẻo có hậu quả
# must, have to | bắt buộc
Should còn dùng khi ta <b>đoán điều sẽ xảy ra</b> theo lẽ thường.
> The train should arrive at six. | Chắc tàu sẽ đến lúc sáu giờ.
- Had better không dùng cho lời khuyên chung: People <b>should</b> exercise.`,
          check: ask(
            '“They left an hour ago, so they should be home now.” Should ở đây có nghĩa gì?',
            'Người nói đoán họ đã về đến nhà.',
            ['Người nói khuyên họ về nhà.', 'Người nói cấm họ ở nhà.', 'Người nói xin phép về nhà.'],
            'Chi tiết họ đi từ một tiếng trước là căn cứ để suy ra họ đã về tới nhà. Should ở đây chỉ điều hợp lẽ, dễ xảy ra. Không có lời khuyên, vì người nói chỉ đang tính thời gian.',
          ),
        },
      ],
      story: {
        title: 'Tom bị đau bụng',
        lines: [
          [
            'Tom has eaten three ice creams at the funfair, and now he feels sick.',
            'Tom đã ăn ba cây kem ở hội chợ, giờ thấy khó chịu.',
          ],
          ['“What <b>should</b> I <b>do</b>?” he asks.', '“Mình nên làm gì đây?” Tom hỏi.'],
          [
            '“You <b>should sit</b> down and drink some water,” Mai says.',
            '“Bạn nên ngồi xuống và uống chút nước,” Mai nói.',
          ],
          [
            '“You <b>shouldn’t eat</b> so fast. It’s bad for you.”',
            '“Bạn không nên ăn nhanh như vậy. Có hại lắm.”',
          ],
          ['Then the roller coaster opens, and Tom stands up.', 'Rồi tàu lượn mở cửa, và Tom đứng dậy.'],
          [
            '“Wait! You<b>’d better not go</b> on that now!” Mai says.',
            '“Khoan đã! Bạn đừng chơi trò đó lúc này thì hơn!” Mai nói.',
          ],
        ],
        checks: [
          ask(
            'Vì sao ở câu cuối Mai chuyển sang “You’d better not go”?',
            'Vì việc sắp xảy ra ngay và có thể gây hậu quả xấu.',
            [
              'Vì Mai kể một chuyện trong quá khứ.',
              'Vì Mai cho phép Tom đi.',
              'Vì had better lịch sự hơn should.',
            ],
            'Tom đang đau bụng mà sắp lên tàu lượn, nên Mai cần lời khuyên mạnh cho đúng lúc này: had better not. Chữ had ở đây không chỉ quá khứ, và cụm này nghe gắt hơn chứ không lịch sự hơn should.',
          ),
          ask(
            'Viết lại “You should sit down” bằng ought, câu nào đúng?',
            'You ought to sit down.',
            ['You ought sit down.', 'You ought to sitting down.', 'You ought to sits down.'],
            'Ought gần nghĩa với should nhưng luôn kèm to, rồi mới đến động từ nguyên mẫu sit. “Ought sit” thiếu to. Sau to này động từ không thêm -ing hay -s.',
          ),
        ],
      },
      practice: [
        ask(
          'Your teeth hurt. You ___ see a dentist.',
          'should',
          ['should to', 'ought', 'shoulds'],
          'Đau răng thì lời khuyên là nên đi khám: should + see. Should không kèm to và không thêm -s. Ought muốn dùng được phải có to, nhưng ở đây ngay sau chỗ trống là see.',
        ),
        ask(
          'Chọn câu đúng.',
          'She should sleep more.',
          ['She should sleeps more.', 'She shoulds sleep more.', 'She should to sleep more.'],
          'Should giữ nguyên một dạng cho mọi chủ ngữ và nối thẳng với động từ nguyên mẫu, nên câu đúng là should sleep. Thêm -s vào sleep, vào should, hoặc chèn to đều sai.',
        ),
        ask(
          'Đổi sang phủ định: You should tell him.',
          'You shouldn’t tell him.',
          ['You don’t should tell him.', 'You should don’t tell him.', 'You shouldn’t to tell him.'],
          'Not gắn thẳng vào should thành shouldn’t. Vì should là động từ khuyết thiếu nên không cần don’t, dù đặt trước hay sau. Tell vẫn ở nguyên mẫu, không có to.',
        ),
        ask(
          '___ I bring my passport tomorrow?',
          'Should',
          ['Did', 'Ought', 'Am'],
          'Người nói hỏi có nên mang hộ chiếu không, nên should đứng đầu câu trước chủ ngữ I. Did chỉ quá khứ, trái với tomorrow. Ought cần có to, còn am không đi với động từ nguyên mẫu bring.',
        ),
        ask(
          'Phần nào sai trong câu: “We ought leave before it rains.”',
          'ought leave',
          ['We', 'before', 'it rains'],
          'Ought bắt buộc có to trước động từ, nên phải viết We ought to leave. Mệnh đề before it rains đúng: sau before ta dùng hiện tại đơn cho việc tương lai, và it rains có -s hợp với it.',
        ),
        ask(
          'Dịch: “Tôi nghĩ bạn không nên mua cái xe đó.”',
          'I don’t think you should buy that car.',
          [
            'I think you don’t should buy that car.',
            'I don’t think you should to buy that car.',
            'I not think you should buy that car.',
          ],
          'Tiếng Anh thường đưa phủ định lên think: I don’t think you should. “Don’t should” sai vì should không mượn do. “I not think” thiếu trợ động từ, còn “should to buy” thừa to.',
        ),
        ask(
          'It’s very cold outside. You’d better ___ a coat.',
          'wear',
          ['to wear', 'wearing', 'wore'],
          'Had better, viết tắt ’d better, đi với động từ nguyên mẫu không to: wear. To wear và wearing không theo sau cụm này. Wore là quá khứ, trong khi had better nói về lúc này.',
        ),
        ask(
          'Đổi sang phủ định: We’d better wait here.',
          'We’d better not wait here.',
          ['We’d not better wait here.', 'We’d better don’t wait here.', 'We’d better not to wait here.'],
          'Coi had better là một khối, rồi đặt not ngay sau better, tiếp theo là nguyên mẫu wait. Tách khối bằng not, thêm don’t hoặc chèn to đều phá vỡ cấu trúc này.',
        ),
        ask(
          'Trong “You’d better call him”, ’d là viết tắt của từ nào?',
          'had',
          ['would', 'did', 'should'],
          'Cụm cố định là had better, nên ’d là had. Would cũng viết tắt thành ’d nhưng không đi với better theo nghĩa “nên”. Did và should không có dạng viết tắt chuẩn này.',
        ),
        ask(
          'Vì sao không nói “People had better do sport” khi khuyên chung mọi người?',
          'Vì had better dành cho một tình huống cụ thể lúc này.',
          [
            'Vì had better chỉ dùng cho quá khứ.',
            'Vì people là danh từ số ít.',
            'Vì had better cần to: had better to do.',
          ],
          'Lời khuyên chung, đúng mọi lúc, hợp với should: People should do sport. Had better gắn với việc sắp làm và hậu quả trước mắt. Nó không chỉ quá khứ, và cũng không bao giờ đi với to.',
        ),
        ask(
          'What ___ if I lose my key?',
          'should I do',
          ['I should do', 'should I to do', 'do I should do'],
          'Câu hỏi có từ để hỏi theo thứ tự what + should + chủ ngữ + nguyên mẫu. “I should do” là trật tự câu kể. Should không đi với do trợ động từ và sau chủ ngữ không có to.',
        ),
        ask(
          'Mai mailed the letter on Monday, so it ___ here by Thursday.',
          'should be',
          ['should is', 'should to be', 'should being'],
          'Đây là điều người nói tin sẽ xảy ra theo lẽ thường: thư gửi thứ Hai thì thứ Năm chắc đến. Sau should là nguyên mẫu be. Is là dạng đã chia nên không đứng sau should.',
        ),
        ask(
          'Bác sĩ khuyên nhẹ nhàng, bệnh nhân có quyền chọn. Câu nào hợp nhất?',
          'You should walk every day.',
          ['You must walk every day.', 'You have to walk every day.', 'You mustn’t walk every day.'],
          'Lời khuyên để người nghe tự quyết là should. Must và have to biến thành bắt buộc, mạnh hơn hẳn. Mustn’t lại là cấm đi bộ, trái ngược với ý khuyên của bác sĩ.',
        ),
        ask(
          'Câu nào cùng nghĩa với “You shouldn’t drive so fast”?',
          'You ought not to drive so fast.',
          [
            'You don’t have to drive so fast.',
            'You ought to drive so fast.',
            'You don’t ought drive so fast.',
          ],
          'Phủ định của ought to là ought not to, nghĩa như shouldn’t: không nên. Don’t have to chỉ là “không cần”. Bỏ not thì nghĩa đảo ngược, còn don’t không ghép với ought trong tiếng Anh chuẩn.',
        ),
      ],
      tip: 'Should và had better đi thẳng với nguyên mẫu, riêng ought cần to.',
    },
    {
      id: 'may-might',
      title: 'May và might',
      english: 'May, might, could: possibility',
      goal: 'Bạn nói được điều có thể xảy ra, xin phép trang trọng và phân biệt may be với maybe.',
      cards: [
        {
          title: 'Có thể, có lẽ sẽ',
          text: `<b>May</b> và <b>might</b> nói điều có khả năng xảy ra ở hiện tại hoặc tương lai, nhưng ta không chắc. Might thường nghe kém chắc hơn may một chút.
= S + may / might + V nguyên mẫu
> It may rain tonight. | Tối nay trời có thể mưa.
> We might go to the beach. | Có lẽ chúng tôi sẽ đi biển.
- “Có thể” tiếng Việt có hai nghĩa: biết làm (can) và có lẽ (may, might).
! It may rains. | It may rain.`,
          check: ask(
            'Take an umbrella. It ___ later.',
            'might rain',
            ['might rains', 'might to rain', 'mights rain'],
            'Người nói không chắc trời có mưa không nên dùng might, và động từ sau might giữ nguyên mẫu rain. Chủ ngữ it không làm might hay rain thêm -s. Might cũng không đi với to.',
          ),
        },
        {
          title: 'Phủ định và cách hỏi',
          text: `Phủ định đặt not sau may, might: “có thể sẽ không”.
= S + may not / might not + V
> She may not come. | Có thể cô ấy sẽ không đến.
> I might not have time. | Có lẽ tôi sẽ không có thời gian.
- Không viết tắt may not.
Muốn hỏi về khả năng, dùng <b>Do you think ... will</b> hoặc <b>Will ...?</b>, không mở đầu bằng May.
> Do you think it will rain? | Bạn nghĩ trời có mưa không?`,
          check: ask(
            'Mai is ill, so she ___ to school tomorrow.',
            'may not go',
            ['doesn’t may go', 'may not goes', 'not may go'],
            'Mai ốm nên có khả năng không đi học: may not + nguyên mẫu go. May tự nhận not phía sau, không mượn doesn’t. Not không đứng trước may, và go không thêm -es.',
          ),
        },
        {
          title: 'May để xin phép, cho phép',
          text: `<b>May I ...?</b> là cách xin phép lịch sự, trang trọng. May còn dùng để cho phép hoặc cấm trong nội quy.
= May I / we + V?
> May I come in? | Tôi vào được không ạ?
> You may leave now. | Bạn có thể ra về.
> Guests may not smoke here. | Khách không được hút thuốc ở đây.
- Với bạn bè, <b>Can I ...?</b> tự nhiên hơn.
! May you help me? | May chỉ xin phép cho mình. Nhờ người khác: Can you help me?`,
          check: ask(
            'Bạn xin phép giáo viên ra ngoài. Câu nào đúng?',
            'May I go out?',
            ['May you go out?', 'Do I may go out?', 'May I to go out?'],
            'Xin phép cho chính mình nên chủ ngữ là I: May I go out? “May you” hướng việc vào người nghe nên sai ý. May không mượn do, và động từ sau chủ ngữ là nguyên mẫu, không có to.',
          ),
        },
        {
          title: 'May be hay maybe?',
          text: `Hai cách viết giống nhau nhưng khác vai trò.
# Từ | Loại | Vị trí
# may be | may + be | sau chủ ngữ
# maybe | trạng từ “có lẽ” | thường đầu câu
> Tom may be at home. | Tom có thể đang ở nhà.
> Maybe Tom is at home. | Có lẽ Tom đang ở nhà.
- Sau maybe, động từ chia bình thường. <b>Perhaps</b> cùng nghĩa, trang trọng hơn.
! She maybe at work. | Sau chủ ngữ cần động từ: She may be at work.`,
          check: ask(
            'The keys ___ in the kitchen.',
            'may be',
            ['maybe', 'may', 'maybe be'],
            'Sau chủ ngữ the keys, câu cần động từ, nên viết tách may be. Maybe viết liền là trạng từ, không thay được động từ. Chỉ có may thì thiếu be trước cụm chỉ nơi chốn.',
          ),
        },
        {
          title: 'Chắc đến đâu? Dạng tiếp diễn',
          text: `Mức chắc chắn về một việc:
# Từ | Ý
# will | chắc sẽ
# may, might, could | có thể, chưa chắc
# won’t | chắc không
= S + may / might + be + V-ing (đoán việc đang diễn ra)
> Don’t call now. She may be sleeping. | Đừng gọi lúc này. Có thể cô ấy đang ngủ.
- Can không dùng để đoán một việc cụ thể sắp xảy ra.
! It can rain tonight. | It may rain tonight.`,
          check: ask(
            'I don’t know where Nam is. He ___ now.',
            'might be working',
            ['might working', 'might be work', 'might is working'],
            'Đoán việc đang diễn ra lúc này cần might + be + V-ing. “Might working” thiếu be, “might be work” thiếu -ing. Sau might là nguyên mẫu be, không phải dạng đã chia is.',
          ),
        },
      ],
      story: {
        title: 'Cuối tuần này làm gì?',
        lines: [
          ['Anna and Minh are talking about Saturday night.', 'Anna và Minh đang nói về tối thứ Bảy.'],
          [
            '“I <b>might go</b> to the funfair, but I’m not sure,” Anna says.',
            '“Có thể mình sẽ đi hội chợ, nhưng chưa chắc,” Anna nói.',
          ],
          [
            '“The weather <b>may be</b> bad. <b>Maybe</b> we should stay home,” Minh answers.',
            '“Thời tiết có thể xấu. Có lẽ chúng mình nên ở nhà,” Minh đáp.',
          ],
          ['“Where is Lan? She isn’t answering her phone.”', '“Lan đâu rồi? Bạn ấy không nghe máy.”'],
          [
            '“She <b>might be working</b>. She works late on Thursdays.”',
            '“Có thể bạn ấy đang làm việc. Thứ Năm bạn ấy hay làm muộn.”',
          ],
          [
            '“Then she <b>may not know</b> about our plan yet.”',
            '“Vậy có thể bạn ấy chưa biết kế hoạch của mình.”',
          ],
        ],
        checks: [
          ask(
            'Vì sao Anna nói “might go” mà không nói “will go”?',
            'Vì Anna chưa chắc mình có đi hay không.',
            ['Vì Anna đã đi tuần trước.', 'Vì Anna đang xin phép Minh.', 'Vì Anna bắt buộc phải đi.'],
            'Câu của Anna có phần “but I’m not sure”, tức là chưa quyết. Might diễn tả đúng mức lưng chừng ấy. Will nghe như đã chắc, còn xin phép thì phải là câu hỏi May I hoặc Can I.',
          ),
          ask(
            'Trong câu của Minh, vì sao “may be” viết rời còn “Maybe” viết liền?',
            'May be là động từ của câu, Maybe là trạng từ mở đầu câu.',
            [
              'May be là quá khứ, Maybe là hiện tại.',
              'May be dùng khi nói, Maybe dùng khi viết.',
              'Hai cách viết thay nhau được ở cả hai chỗ.',
            ],
            'The weather may be bad: sau chủ ngữ cần động từ, nên có may + be. Maybe we should stay home: câu đã có should stay, maybe chỉ thêm ý “có lẽ”. Đổi chỗ thì cả hai câu đều sai.',
          ),
        ],
      },
      practice: [
        ask(
          'I’m not sure, but we ___ to Da Nang this summer.',
          'might go',
          ['might going', 'might to go', 'might goes'],
          'I’m not sure cho biết kế hoạch chưa chắc, nên dùng might với động từ nguyên mẫu go. Might giống mọi động từ khuyết thiếu khác: không theo sau bởi to, -ing hay -s.',
        ),
        ask(
          'Chọn câu đúng.',
          'She may be late.',
          ['She may is late.', 'She maybe late.', 'She may late.'],
          'May cần một động từ nguyên mẫu theo sau, và ở đây late là tính từ nên phải có be: may be late. Is là dạng đã chia. Maybe viết liền là trạng từ nên câu sẽ không có động từ.',
        ),
        ask(
          '___ Tom is stuck in traffic.',
          'Maybe',
          ['May be', 'May', 'Might'],
          'Câu đã có động từ is, chỗ trống đứng đầu câu nên cần trạng từ maybe. May be, may và might là động từ, không thể đứng trước Tom khi câu kể đã có is.',
        ),
        ask(
          'Đổi sang phủ định: He might win.',
          'He might not win.',
          ['He doesn’t might win.', 'He might doesn’t win.', 'He not might win.'],
          'Not đứng ngay sau might rồi đến nguyên mẫu win. Might không mượn doesn’t để làm phủ định, và not cũng không thể chen vào trước might như chữ “không” trong tiếng Việt.',
        ),
        ask(
          'Phần nào sai trong câu: “My parents might visits us in May.”',
          'visits',
          ['My parents', 'might', 'in May'],
          'Sau might là động từ nguyên mẫu, nên visits phải bỏ -s: might visit us. Might dùng được cho mọi chủ ngữ. In May ở cuối câu là “vào tháng Năm”, đúng giới từ in với tháng.',
        ),
        ask(
          'Ở khách sạn, bạn muốn xin phép một cách trang trọng để dùng điện thoại. Câu nào đúng?',
          'May I use your phone?',
          ['May you use your phone?', 'Do I may use your phone?', 'May I using your phone?'],
          'May I + nguyên mẫu là lời xin phép trang trọng cho chính người nói. “May you” không dùng để xin phép hay nhờ vả. May không cần do, còn using không đứng sau May I.',
        ),
        ask(
          'Muốn nhờ bạn mở cửa, vì sao không nói “May you open the door?”',
          'Vì May trong câu hỏi chỉ xin phép cho I hoặc we.',
          ['Vì open phải thêm -s.', 'Vì may chỉ dùng cho quá khứ.', 'Vì cần thêm do: Do you may open?'],
          'May I nghĩa là “tôi có được phép không”. Khi nhờ người khác làm, ta hỏi khả năng hoặc sự sẵn lòng: Can you hoặc Could you open the door? May không mượn do và không phải dạng quá khứ.',
        ),
        ask(
          'Be quiet, please. The baby ___.',
          'may be sleeping',
          ['may sleeping', 'may be sleep', 'may is sleeping'],
          'Người nói đoán việc đang diễn ra nên dùng may + be + V-ing. Bỏ be thì “may sleeping” không thành động từ. “Be sleep” thiếu -ing, còn is không đứng được sau may.',
        ),
        ask(
          'Bầu trời có mây và bạn đoán về tối nay. Câu nào đúng?',
          'It might rain tonight.',
          ['It cans rain tonight.', 'It might raining tonight.', 'It maybe rain tonight.'],
          'Đoán một việc cụ thể sắp xảy ra thì dùng might + nguyên mẫu rain. Raining cần có be phía trước. Maybe là trạng từ, không thay được động từ khuyết thiếu, và can không bao giờ thêm -s.',
        ),
        ask(
          'Dịch: “Có thể anh ấy sẽ không đồng ý.”',
          'He may not agree.',
          ['He can’t agree.', 'He mustn’t agree.', 'He doesn’t may agree.'],
          '“Có thể sẽ không” nói về khả năng chưa chắc, tức là may not. Can’t nghĩa là không thể, mustn’t là không được phép, cả hai đều chắc chắn hơn nhiều. May không đi cùng doesn’t.',
        ),
        ask(
          'Câu nào cùng nghĩa với “Maybe she is at the station”?',
          'She may be at the station.',
          ['She must be at the station.', 'She has to be at the station.', 'She may at the station.'],
          'Maybe báo rằng người nói không chắc, đúng với may be. Must và has to diễn tả ý “phải”, mạnh hơn hẳn. “She may at” thiếu be, vì sau may luôn cần một động từ nguyên mẫu.',
        ),
        ask(
          'Muốn hỏi bạn đoán xem trời có mưa không, câu nào đúng?',
          'Do you think it will rain?',
          ['May it rain?', 'Do you think it mays rain?', 'Does it may rain?'],
          'Hỏi về khả năng, người ta không mở đầu bằng may mà dùng Do you think ... will. “May it rain?” nghe như lời cầu mong. May không thêm -s và không đi cùng does.',
        ),
        ask(
          'Trong nội quy: “Visitors may not feed the animals.” Câu này có nghĩa gì?',
          'Khách không được cho thú ăn.',
          ['Khách có lẽ sẽ quên cho thú ăn.', 'Khách không cần cho thú ăn.', 'Khách không biết cho thú ăn.'],
          'Trong nội quy, may nói về sự cho phép, nên may not là không được phép. Nghĩa “có lẽ không” chỉ hợp khi người nói đang đoán. “Không cần” phải dùng don’t have to.',
        ),
        ask(
          'Câu nào cho thấy người nói chắc chắn nhất?',
          'Mai will come.',
          ['Mai may come.', 'Mai might come.', 'Mai could come.'],
          'Will diễn tả điều người nói tin chắc sẽ xảy ra. May, might và could đều để ngỏ khả năng Mai không đến, chỉ hơn kém nhau rất ít về mức chắc chắn.',
        ),
      ],
      tip: 'May be là động từ sau chủ ngữ, maybe là trạng từ ở đầu câu.',
    },
    {
      id: 'requests-offers',
      title: 'Nhờ, mời, đề nghị',
      english: 'Requests, offers, suggestions',
      goal: 'Bạn biết nhờ vả, xin phép, đề nghị giúp, mời và rủ rê bằng đúng cấu trúc.',
      cards: [
        {
          title: 'Nhờ ai làm gì',
          text: `Tiếng Việt thêm “giúp, nhé, ạ” để lịch sự. Tiếng Anh dùng câu hỏi với động từ khuyết thiếu.
= Can / Could / Will / Would + you + V?
> Can you hold my bag? | Bạn cầm giúp túi của mình nhé?
> Could you speak slowly, please? | Bạn nói chậm giúp tôi được không ạ?
- Could và would lịch sự hơn can và will.
- Could ở đây nói về hiện tại, không phải quá khứ.
! Could you to help me? | Bỏ to: Could you help me?`,
          check: ask(
            'Could you ___ the window, please?',
            'close',
            ['to close', 'closing', 'closed'],
            'Câu nhờ vả có mẫu Could you + động từ nguyên mẫu, nên chọn close. Dù could trông như quá khứ, đây là việc nhờ làm ngay, vì vậy không dùng closed. To và -ing cũng không theo sau could you.',
          ),
        },
        {
          title: 'Xin phép và trả lời',
          text: `Muốn chính mình làm gì, đổi chủ ngữ thành I.
= Can / Could / May + I + V?
# Người hỏi | Trả lời
# Could I sit here? | Yes, of course. / Sure.
# May I use this? | I’m sorry, it’s broken.
- Khi đồng ý, đáp bằng <b>can</b>, không dùng could.
> Could I borrow your pen? Yes, you can. | Mình mượn bút được không? Được chứ.
! Yes, you could. | Cho phép ở hiện tại nói Yes, you can.`,
          check: ask(
            '“Could I use your charger?” Câu trả lời đồng ý nào đúng?',
            'Yes, of course you can.',
            ['Yes, you could.', 'Yes, you do.', 'Yes, I could.'],
            'Could trong câu xin phép chỉ làm lời nói mềm hơn. Khi cho phép, người đáp dùng can: Yes, of course you can. Do không khớp với câu hỏi mở bằng could, còn I thì nhầm người được phép.',
          ),
        },
        {
          title: 'Đề nghị giúp và mời',
          text: `Khi muốn làm giúp ai:
= Shall I + V?   (hoặc: I’ll + V)
> Shall I carry that for you? | Để tôi xách giúp bạn nhé?
> I’ll open the door. | Để tôi mở cửa.
Khi mời:
= Would you like + danh từ / to V?
> Would you like some tea? | Bạn dùng trà nhé?
> Would you like to dance? | Bạn muốn nhảy không?
! Do you like some tea? | Do you like hỏi sở thích, mời phải dùng would.`,
          check: ask(
            'Khách đến nhà, bạn mời cà phê. Câu nào đúng?',
            'Would you like some coffee?',
            ['Do you like some coffee?', 'Would you like drink coffee?', 'Are you like some coffee?'],
            'Lời mời dùng Would you like + danh từ. Do you like hỏi về sở thích nói chung chứ không mời. Nếu dùng động từ thì phải có to: like to drink. Like là động từ thường nên không ghép với are.',
          ),
        },
        {
          title: 'Rủ rê và gợi ý',
          text: `# Mẫu | Ví dụ
# Shall we + V? | Shall we go?
# Let’s + V | Let’s go.
# Why don’t we + V? | Why don’t we go?
# How/What about + V-ing? | How about going?
> Let’s not wait. | Đừng đợi nữa nhé.
! Let’s to eat. | Không có to: Let’s eat.
! How about go home? | How about going home?`,
          check: ask(
            'How about ___ a movie tonight?',
            'watching',
            ['watch', 'to watch', 'we watching'],
            'About là giới từ, nên động từ theo sau thêm -ing: How about watching. Nguyên mẫu watch đi với Let’s hoặc Shall we. To watch không đứng sau giới từ, còn we watching thiếu động từ được chia.',
          ),
        },
        {
          title: 'Would you mind',
          text: `<b>Mind</b> nghĩa là “thấy phiền”, đi với V-ing. Mẫu này rất lịch sự.
= Would you mind + V-ing?
> Would you mind waiting here? | Phiền bạn đợi ở đây được không?
Đồng ý giúp nghĩa là “không phiền”, nên đáp <b>No, not at all</b> hoặc <b>Of course not</b>.
Xin phép cho mình: <b>Do you mind if I</b> + hiện tại đơn.
> Do you mind if I sit here? | Tôi ngồi đây có phiền bạn không?
! Would you mind to wait? | Would you mind waiting?`,
          check: ask(
            '“Would you mind helping me?” Bạn sẵn lòng giúp. Câu nào đúng?',
            'Not at all.',
            ['Yes, I would mind.', 'Yes, I mind.', 'No, I wouldn’t help.'],
            'Câu hỏi có nghĩa “bạn có phiền không”, vậy sẵn lòng thì đáp là không phiền: Not at all. Các câu có Yes và mind lại nghĩa là có thấy phiền, còn wouldn’t help là từ chối thẳng.',
          ),
        },
      ],
      story: {
        title: 'Ở quầy kẹo bông',
        lines: [
          [
            '“Good evening! <b>Would you like</b> some candy floss?” the seller asks.',
            '“Chào buổi tối! Hai bạn ăn kẹo bông nhé?” người bán hỏi.',
          ],
          [
            '“Yes, please. <b>Could we have</b> two?” Lan says.',
            '“Vâng ạ. Cho chúng em hai cái được không?” Lan nói.',
          ],
          ['“<b>Shall I put</b> them in a bag?”', '“Để tôi cho vào túi nhé?”'],
          [
            '“No, thank you. <b>Would you mind taking</b> a photo of us?”',
            '“Dạ thôi, cảm ơn. Phiền cô chụp giúp chúng em một tấm ảnh được không ạ?”',
          ],
          ['“Not at all. Smile!”', '“Không phiền gì đâu. Cười lên nào!”'],
          [
            '“<b>How about going</b> on the big wheel now?” Nam asks Lan.',
            '“Giờ đi vòng đu quay nhé?” Nam rủ Lan.',
          ],
        ],
        checks: [
          ask(
            'Người bán trả lời “Not at all” có nghĩa là gì?',
            'Người bán đồng ý chụp ảnh.',
            [
              'Người bán không muốn chụp ảnh.',
              'Người bán không biết chụp ảnh.',
              'Người bán chưa nghe rõ câu hỏi.',
            ],
            'Lan hỏi Would you mind, nghĩa là “có phiền không”. Đáp Not at all tức là hoàn toàn không phiền, vậy là đồng ý. Từ Smile ngay sau đó cũng cho thấy người bán đang chụp.',
          ),
          ask(
            'Đổi “How about going on the big wheel?” sang Shall we, câu nào đúng?',
            'Shall we go on the big wheel?',
            [
              'Shall we going on the big wheel?',
              'Shall we to go on the big wheel?',
              'Do we shall go on the big wheel?',
            ],
            'Shall là động từ khuyết thiếu nên theo sau chủ ngữ là nguyên mẫu go. Đuôi -ing chỉ cần khi có giới từ about. To là thừa, và shall không mượn do để làm câu hỏi.',
          ),
        ],
      },
      practice: [
        ask(
          '___ you help me with this box, please?',
          'Could',
          ['May', 'Shall', 'Are'],
          'Nhờ người nghe giúp thì dùng Could you + nguyên mẫu. May chỉ xin phép cho I hoặc we. Shall you không dùng để nhờ vả, còn are không thể đi thẳng với động từ nguyên mẫu help.',
        ),
        ask(
          'Chọn câu nhờ vả đúng.',
          'Can you wait a minute?',
          ['Can you to wait a minute?', 'Can you waiting a minute?', 'Do you can wait a minute?'],
          'Sau Can you là động từ nguyên mẫu wait, không có to hay -ing. Can tự đứng đầu câu hỏi nên thêm do là thừa. Câu này là lời nhờ thân mật, thêm please sẽ lịch sự hơn.',
        ),
        ask(
          'Would you like ___ with us?',
          'to come',
          ['come', 'coming', 'came'],
          'Sau would like, động từ đi với to: Would you like to come. Nguyên mẫu không to và V-ing không theo sau would like trong lời mời. Came là quá khứ, còn đây là lời mời cho lúc này hoặc sắp tới.',
        ),
        ask(
          'Người phục vụ mời bạn thêm nước. Câu nào là lời mời?',
          'Would you like some more water?',
          ['Do you like water?', 'Did you like the water?', 'Are you liking water?'],
          'Would you like + danh từ dùng để mời. Do you like chỉ hỏi bạn có thích nước nói chung không. Did you like hỏi cảm nhận về việc đã qua. Like là động từ chỉ trạng thái nên hầu như không dùng dạng -ing.',
        ),
        ask(
          'Phần nào sai trong câu: “Let’s to take a taxi to the station.”',
          'to take',
          ['Let’s', 'a taxi', 'to the station'],
          'Sau Let’s là động từ nguyên mẫu không to: Let’s take a taxi. Còn to ở cụm to the station là giới từ chỉ nơi đến, hoàn toàn đúng. A taxi cũng đúng vì taxi đếm được.',
        ),
        ask(
          'Đổi sang phủ định: Let’s go by bus.',
          'Let’s not go by bus.',
          ['Let’s don’t go by bus.', 'Let’s go not by bus.', 'Let’s not to go by bus.'],
          'Phủ định của Let’s đặt not ngay sau nó, rồi đến nguyên mẫu go. “Let’s don’t” không phải tiếng Anh chuẩn. Đặt not sau go hoặc thêm to đều sai trật tự và dạng.',
        ),
        ask(
          'Why don’t we ___ at home tonight?',
          'eat',
          ['eating', 'to eat', 'ate'],
          'Why don’t we là lời rủ có don’t, mà sau don’t động từ luôn ở nguyên mẫu: eat. Eating hợp với How about. Dạng ate là quá khứ nên không thể đứng sau don’t.',
        ),
        ask(
          'What about ___ Mai to the party?',
          'inviting',
          ['invite', 'to invite', 'invited'],
          'About là giới từ, vì thế động từ sau nó thêm -ing: What about inviting. Nguyên mẫu invite dùng với Let’s hay Shall we. To invite và invited không đứng được sau giới từ trong lời gợi ý này.',
        ),
        ask(
          'Bạn thấy bà cụ xách túi nặng và muốn xách giúp. Câu nào đúng?',
          'Shall I carry your bag?',
          ['Do you carry my bag?', 'Will you carry my bag?', 'Shall you carry your bag?'],
          'Người nói tự đề nghị làm giúp nên dùng Shall I + nguyên mẫu. Will you carry my bag lại là nhờ bà cụ xách cho mình. Shall you không dùng để đề nghị giúp.',
        ),
        ask(
          'Would you mind ___ the music down?',
          'turning',
          ['turn', 'to turn', 'turned'],
          'Mind đi với V-ing, nên lời nhờ này là Would you mind turning. Dù sau would you thường là nguyên mẫu, vị trí đó đã có mind rồi, và chính mind quyết định dạng của động từ kế tiếp.',
        ),
        ask(
          '“Do you mind if I open the window?” Bạn đồng ý. Câu trả lời nào đúng?',
          'No, go ahead.',
          ['Yes, I mind.', 'Yes, I do.', 'No, you can’t.'],
          'Câu hỏi nghĩa là “bạn có phiền không”, nên đồng ý là No, go ahead: không phiền, cứ mở đi. Yes, I do nghĩa là tôi có thấy phiền. You can’t là lời từ chối.',
        ),
        ask(
          'Dịch: “Bạn nói lại giúp tôi được không ạ?”',
          'Could you say that again, please?',
          [
            'May you say that again, please?',
            'Could you to say that again, please?',
            'Could you said that again, please?',
          ],
          'Nhờ lịch sự là Could you + nguyên mẫu say. May you không dùng để nhờ. Could ở đây chỉ làm lời nói mềm, không chỉ quá khứ, nên không dùng said, và cũng không cần to.',
        ),
        ask(
          'Vì sao “Could you call me later?” dùng could dù nói về tương lai?',
          'Vì could làm lời nhờ lịch sự hơn.',
          ['Vì việc gọi đã xảy ra rồi.', 'Vì you không đi với can.', 'Vì later là dấu hiệu quá khứ.'],
          'Trong lời nhờ, could không chỉ thời gian mà tạo khoảng cách lịch sự so với can. Later nói về lúc sau này, nên đây chắc chắn không phải quá khứ. Can you call me later cũng đúng, chỉ thân mật hơn.',
        ),
        ask(
          'Chọn lời rủ đúng.',
          'Shall we play a game?',
          ['Shall we playing a game?', 'How about play a game?', 'Let’s playing a game.'],
          'Shall we đi với nguyên mẫu play. How about cần playing vì about là giới từ. Let’s lại cần nguyên mẫu play. Ba lời rủ cùng nghĩa nhưng mỗi mẫu đòi một dạng động từ riêng.',
        ),
      ],
      tip: 'Could you + V, Let’s + V, nhưng How about + V-ing và Would you mind + V-ing.',
    },
  ],
});
