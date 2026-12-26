/* B.XIII: Tổng ôn 12 thì */
defineChapter('tenses', {
  id: 'choosing-tenses',
  title: 'Tổng ôn 12 thì',
  blurb: 'Ghép 12 thì vào một tấm bản đồ và chọn thì cho đúng.',
  lessons: [
    {
      id: 'tense-map',
      title: 'Bản đồ 12 thì',
      english: 'Overview of the 12 tenses',
      goal: 'Bạn nhìn 12 thì như một bảng gồm 3 thời gian và 4 dạng, rồi chọn thì theo hai câu hỏi.',
      cards: [
        {
          title: 'Ba thời gian, bốn dạng',
          text: `Tiếng Việt thêm “đã, đang, sẽ” và động từ giữ nguyên. Tiếng Anh đổi chính động từ. 12 thì chỉ là <b>3 thời gian</b> (quá khứ, hiện tại, tương lai) nhân với <b>4 dạng</b>.
# Dạng | Cách nhìn sự việc
# đơn | sự thật, thói quen, việc trọn vẹn
# tiếp diễn | việc đang dở
# hoàn thành | việc xong trước một mốc
# hoàn thành tiếp diễn | việc kéo dài đến một mốc`,
          check: ask(
            'Muốn nói một việc đang dở ở một thời điểm, bạn chọn dạng nào?',
            'Tiếp diễn',
            ['Đơn', 'Hoàn thành', 'Nguyên mẫu'],
            'Việc đang dở, chưa kết thúc ở thời điểm đó thì dùng dạng tiếp diễn: be + V-ing. Dạng đơn kể thói quen hoặc việc trọn vẹn, còn dạng hoàn thành nhìn việc đã xong trước một mốc.',
          ),
        },
        {
          title: 'Công thức của bốn dạng',
          text: `Mỗi dạng có một khung cố định. Đổi thời gian thì chỉ đổi <b>từ đầu tiên</b> của khung. V3 là phân từ hai.
= tiếp diễn: be + V-ing
= hoàn thành: have + V3
= hoàn thành tiếp diễn: have + been + V-ing
# Thời gian | Tiếp diễn | Hoàn thành
# quá khứ | was working | had worked
# hiện tại | is working | has worked
# tương lai | will be working | will have worked`,
          check: ask(
            '“Had been waiting” là thì nào?',
            'Quá khứ hoàn thành tiếp diễn',
            ['Quá khứ tiếp diễn', 'Hiện tại hoàn thành tiếp diễn', 'Quá khứ hoàn thành'],
            'Had cho biết thời gian là quá khứ, còn khung have + been + V-ing là dạng hoàn thành tiếp diễn. Quá khứ tiếp diễn là was waiting, quá khứ hoàn thành là had waited, hiện tại thì phải là has hoặc have been waiting.',
          ),
        },
        {
          title: 'Nhóm hiện tại',
          text: `Bốn thì hiện tại đều nối với bây giờ, nhưng nhìn sự việc theo bốn cách.
> She works here. | Cô ấy làm ở đây. (sự thật)
> She is working now. | Bây giờ cô ấy đang làm việc.
> She has finished her work. | Cô ấy làm xong việc rồi. (giờ có kết quả)
> She has been working since six. | Cô ấy làm việc từ sáu giờ đến giờ.
! She is working since six. | Có since kéo đến hiện tại nên cần has been working.`,
          check: ask(
            'Look! The children ___ on the big wheel.',
            'are riding',
            ['ride', 'have ridden', 'rode'],
            '“Look!” cho biết việc đang xảy ra trước mắt, nên dùng hiện tại tiếp diễn: are riding. Ride kể thói quen, have ridden nói về trải nghiệm hay kết quả, còn rode kể việc đã kết thúc.',
          ),
        },
        {
          title: 'Nhóm quá khứ và tương lai',
          text: `Tìm <b>mốc</b> trước, rồi xem việc nằm ở đâu so với mốc: tại mốc, đang dở ở mốc, hay xong trước mốc.
# Việc so với mốc | Mốc quá khứ | Mốc tương lai
# trọn vẹn | I ate at 7. | I will eat at 7.
# đang dở | I was eating at 7. | I will be eating at 7.
# xong trước | I had eaten by 7. | I will have eaten by 7.
- Muốn nhấn việc kéo dài đến mốc: had been eating, will have been eating.`,
          check: ask(
            'By ten o’clock tomorrow night, the show ___.',
            'will have ended',
            ['had ended', 'has ended', 'was ending'],
            '“By ten o’clock tomorrow night” là một mốc tương lai, và buổi diễn xong trước mốc đó. Vì vậy cần tương lai hoàn thành: will have ended. Had ended và was ending thuộc quá khứ, has ended gắn với hiện tại.',
          ),
        },
        {
          title: 'Hai câu hỏi để chọn thì',
          text: `Trước khi viết động từ, hãy tự hỏi:
- <b>Khi nào?</b> Quá khứ, hiện tại hay tương lai. Tìm từ như yesterday, now.
- <b>Nhìn việc ra sao?</b> Trọn vẹn, đang dở, hay tính đến một mốc.
> I have lost my ticket. | Tôi mất vé rồi. (giờ không có vé)
> I lost my ticket yesterday. | Hôm qua tôi làm mất vé.
! I have lost my ticket yesterday. | Yesterday là thời điểm đã xong, dùng lost.
! I am knowing him. | Động từ trạng thái: I know him.`,
          check: ask(
            'Câu nào đúng?',
            'We visited Da Lat last summer.',
            [
              'We have visited Da Lat last summer.',
              'We visit Da Lat last summer.',
              'We are visited Da Lat last summer.',
            ],
            '“Last summer” là thời điểm quá khứ đã kết thúc, nên động từ ở quá khứ đơn: visited. Hiện tại hoàn thành không đi với thời điểm đã xong. Visit không mang dấu quá khứ, còn are visited thừa be.',
          ),
        },
      ],
      story: {
        title: 'Một đêm của Minh',
        lines: [
          ['Minh <b>works</b> at the park every weekend.', 'Cuối tuần nào Minh cũng làm việc ở công viên.'],
          ['Right now he <b>is selling</b> tickets at the gate.', 'Ngay lúc này cậu ấy đang bán vé ở cổng.'],
          ['He <b>has been standing</b> there since five o’clock.', 'Cậu ấy đứng ở đó từ năm giờ đến giờ.'],
          [
            'Last night he <b>lost</b> his phone near the wheel.',
            'Tối qua cậu ấy làm mất điện thoại gần vòng quay.',
          ],
          [
            'A girl <b>had found</b> it before he came back.',
            'Một cô bé đã nhặt được nó trước khi cậu ấy quay lại.',
          ],
          [
            'By midnight tonight, he <b>will have sold</b> five hundred tickets.',
            'Đến nửa đêm nay, cậu ấy sẽ bán được năm trăm vé.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu “A girl had found it before he came back” dùng had found?',
            'Vì việc nhặt được xảy ra trước một việc khác trong quá khứ',
            [
              'Vì việc nhặt được đang diễn ra',
              'Vì việc nhặt được lặp lại mỗi tối',
              'Vì việc nhặt được sẽ xảy ra tối nay',
            ],
            'Trong câu có hai việc quá khứ: cô bé nhặt điện thoại, rồi Minh quay lại. Việc xảy ra trước lùi thêm một bậc thành had + V3. Việc đang dở sẽ là was finding, việc lặp lại là found every night.',
          ),
          ask(
            'Trong câu “Minh works at the park every weekend”, nếu đổi “every weekend” thành “now”, works đổi thành gì?',
            'is working',
            ['worked', 'has worked', 'work'],
            'Every weekend nói thói quen nên dùng works. Now chỉ việc đang diễn ra, động từ chuyển sang hiện tại tiếp diễn: is working. Worked là quá khứ, has worked nói việc tính đến hiện tại, còn work thiếu cả be lẫn đuôi.',
          ),
        ],
      },
      practice: [
        ask(
          'Có tất cả bao nhiêu thì khi ghép 3 thời gian với 4 dạng?',
          '12',
          ['7', '9', '16'],
          'Ba thời gian là quá khứ, hiện tại, tương lai. Bốn dạng là đơn, tiếp diễn, hoàn thành, hoàn thành tiếp diễn. Lấy 3 nhân 4 được 12 thì, vì thế bạn chỉ cần hiểu bốn dạng rồi đổi thời gian.',
        ),
        ask(
          '“She has eaten” thuộc thì nào?',
          'Hiện tại hoàn thành',
          ['Quá khứ đơn', 'Quá khứ hoàn thành', 'Hiện tại tiếp diễn'],
          'Khung has + V3 là hiện tại hoàn thành, vì has là dạng hiện tại của have. Quá khứ hoàn thành phải là had eaten, quá khứ đơn là ate, còn hiện tại tiếp diễn là is eating.',
        ),
        ask(
          'My father ___ coffee every morning.',
          'drinks',
          ['is drinking', 'has drunk', 'drink'],
          '“Every morning” chỉ thói quen lặp lại, nên dùng hiện tại đơn. Chủ ngữ my father là he nên động từ thêm -s: drinks. Is drinking nói việc đang làm lúc này, còn drink thiếu -s.',
        ),
        ask(
          'Be quiet, please. The baby ___.',
          'is sleeping',
          ['sleeps', 'slept', 'sleeping'],
          'Lời nhắc “Be quiet” cho biết em bé đang ngủ ngay lúc nói, vì vậy dùng is sleeping. Sleeps kể thói quen, slept kể việc đã qua. Sleeping đứng một mình thì thiếu be.',
        ),
        ask(
          'Yesterday at 8 p.m., we ___ dinner, so we did not hear the phone.',
          'were having',
          ['are having', 'have had', 'will be having'],
          '“Yesterday at 8 p.m.” là một mốc quá khứ, và bữa tối lúc đó đang dở, nên dùng were having. Are having là hiện tại, will be having là tương lai, còn have had không đi với một mốc đã qua.',
        ),
        ask(
          'Nam ___ in Hanoi since 2015, and he still loves it.',
          'has lived',
          ['lives', 'lived', 'is living'],
          '“Since 2015” cộng với “still” cho biết việc bắt đầu trong quá khứ và kéo đến bây giờ, nên cần has lived. Tiếng Việt nói “sống từ năm 2015” không đổi động từ, vì vậy dễ chọn nhầm lives.',
        ),
        ask(
          'Phần nào sai trong câu: “I have seen Anna two days ago”?',
          'have seen',
          ['Anna', 'two days', 'ago'],
          '“Two days ago” là thời điểm đã kết thúc, phải đi với quá khứ đơn: I saw Anna two days ago. Hiện tại hoàn thành have seen không dùng cùng thời điểm quá khứ cụ thể. Cụm two days ago viết đúng.',
        ),
        ask(
          'This time tomorrow, we ___ over the sea.',
          'will be flying',
          ['were flying', 'have flown', 'will have been flown'],
          '“This time tomorrow” là một mốc tương lai, lúc đó chuyến bay đang diễn ra, nên dùng will be + V-ing. Were flying thuộc quá khứ, have flown gắn với hiện tại, còn will have been flown không phải khung chủ động.',
        ),
        ask(
          'When we arrived, the last train ___, so we took a taxi.',
          'had left',
          ['has left', 'leaves', 'will have left'],
          'Mốc là lúc chúng tôi đến, trong quá khứ. Tàu chạy trước mốc đó nên phải đi taxi, vì vậy dùng had left. Has left gắn với hiện tại, will have left gắn với mốc tương lai.',
        ),
        ask(
          'Câu nào đúng?',
          'She has been cooking for two hours, and she is still busy.',
          [
            'She is cooking for two hours, and she is still busy.',
            'She has been cook for two hours, and she is still busy.',
            'She had been cooking for two hours, and she is still busy.',
          ],
          'Việc nấu ăn kéo dài hai tiếng tính đến bây giờ và còn tiếp tục, nên dùng has been + V-ing. Is cooking không diễn tả khoảng thời gian tính đến hiện tại. Had been cooking dừng ở một mốc quá khứ, trái với “is still busy”.',
        ),
        ask(
          'Dịch câu: “Đến tháng Sáu tới, tôi sẽ học ở đây được ba năm.”',
          'By next June, I will have been studying here for three years.',
          [
            'By next June, I am studying here for three years.',
            'By next June, I had been studying here for three years.',
            'By next June, I will be study here for three years.',
          ],
          'Có mốc tương lai “by next June” và khoảng thời gian kéo đến mốc “for three years”, nên dùng will have been + V-ing. Had been studying là mốc quá khứ, còn will be study sai khung vì thiếu -ing.',
        ),
        ask(
          'Vì sao câu “I have broken my arm, so I can’t drive” dùng have broken?',
          'Vì việc đã xảy ra nhưng kết quả còn ở hiện tại',
          ['Vì việc đang diễn ra lúc nói', 'Vì việc xảy ra vào một ngày được nói rõ', 'Vì đây là thói quen'],
          'Phần “so I can’t drive” cho thấy hậu quả còn đến bây giờ, đó là cách dùng của hiện tại hoàn thành. Nếu nói rõ ngày, như last Monday, ta phải đổi sang I broke my arm.',
        ),
        ask(
          'Đổi câu “They are building a new ride” sang quá khứ tiếp diễn.',
          'They were building a new ride.',
          ['They built a new ride.', 'They had building a new ride.', 'They was building a new ride.'],
          'Dạng tiếp diễn giữ khung be + V-ing, chỉ đổi be sang quá khứ: are thành were. Built là quá khứ đơn, had không đi với V-ing, còn was không hợp với chủ ngữ số nhiều they.',
        ),
        ask(
          'Câu nào sai?',
          'I am knowing the answer now.',
          ['I know the answer now.', 'I am looking for the answer now.', 'I have found the answer.'],
          'Know là động từ trạng thái, nói về hiểu biết chứ không phải hành động, nên không dùng tiếp diễn dù có now. Sửa thành I know the answer now. Look for là hành động nên am looking for vẫn đúng.',
        ),
      ],
      tip: 'Hỏi “khi nào?” trước, rồi hỏi “đang dở, trọn vẹn hay xong trước mốc?”.',
    },
    {
      id: 'time-clauses',
      title: 'Mệnh đề thời gian',
      english: 'Time clauses',
      goal: 'Bạn nối hai việc bằng when, while, before, after, until, as soon as với đúng thì ở mỗi vế.',
      cards: [
        {
          title: 'Mệnh đề thời gian là gì?',
          text: `<b>Mệnh đề</b> là một cụm có chủ ngữ và động từ riêng. Mệnh đề thời gian bắt đầu bằng when, while, before, after, until, as soon as và cho biết việc chính xảy ra khi nào.
= When + S + V, S + V
= S + V + when + S + V
> When I got home, I called Lan. | Khi về đến nhà, tôi gọi cho Lan.
> I called Lan when I got home. | Tôi gọi cho Lan khi về đến nhà.
- Mệnh đề thời gian đứng đầu câu thì có dấu phẩy ở giữa.`,
          check: ask(
            'Câu nào viết đúng?',
            'When the rain stopped, we went out.',
            [
              'When stopped the rain, we went out.',
              'When the rain stopped, went out.',
              'When the rain stop, we went out.',
            ],
            'Mỗi vế cần đủ chủ ngữ và động từ theo thứ tự S + V: the rain stopped, we went out. “Stopped the rain” đảo thứ tự, “went out” thiếu chủ ngữ, còn stop chưa chia quá khứ.',
          ),
        },
        {
          title: 'Nói về tương lai: không will',
          text: `Khi cả câu nói về tương lai, vế chính dùng will, còn vế thời gian dùng <b>hiện tại đơn</b>.
= S + will + V + when / before / after / until / as soon as + S + V (hiện tại)
> I will text you when I arrive. | Tôi sẽ nhắn bạn khi tôi đến.
> We will wait until the show ends. | Chúng tôi sẽ đợi đến khi buổi diễn kết thúc.
! I will text you when I will arrive. | Tiếng Việt cũng chỉ nói “khi tôi đến”. Bỏ will: when I arrive.`,
          check: ask(
            'I will call you as soon as I ___ the results.',
            'get',
            ['will get', 'got', 'getting'],
            'As soon as mở đầu mệnh đề thời gian nói về tương lai, nên động từ ở hiện tại đơn: get. Will chỉ đứng ở vế chính “I will call”. Got là quá khứ, còn getting thiếu động từ được chia.',
          ),
        },
        {
          title: 'Hoàn thành trong vế thời gian',
          text: `Muốn nhấn việc trong vế thời gian <b>phải xong hẳn</b> rồi việc kia mới xảy ra, dùng have/has + V3 thay cho hiện tại đơn.
= after / when / until / as soon as + S + have/has + V3
> You can go out after you have finished your homework. | Con được ra ngoài sau khi làm xong bài tập.
> I won’t sign until I have read everything. | Tôi sẽ không ký đến khi đọc xong hết.
! after you will have finished | Vẫn không có will. Sửa: after you have finished.`,
          check: ask(
            'Don’t open the door until the wheel ___.',
            'has stopped',
            ['will stop', 'will have stopped', 'had stop'],
            'Until mở đầu mệnh đề thời gian nên không nhận will, kể cả will have stopped. Has stopped nhấn rằng vòng quay phải dừng hẳn rồi mới mở cửa. Had stop sai khung vì sau had phải là V3.',
          ),
        },
        {
          title: 'When và while trong quá khứ',
          text: `<b>While</b> đi với việc dài, thường dùng quá khứ tiếp diễn. <b>When</b> thường đi với việc ngắn, dùng quá khứ đơn.
= While + S + was/were + V-ing, S + V2
= S + was/were + V-ing + when + S + V2
> While I was cooking, the lights went out. | Trong khi tôi đang nấu ăn thì mất điện.
> I was cooking when the lights went out. | Tôi đang nấu ăn thì mất điện.
> When he saw us, he smiled. | Khi thấy chúng tôi, anh ấy cười. (hai việc nối nhau)`,
          check: ask(
            'While we ___ in line, it started to rain.',
            'were waiting',
            ['are waiting', 'have waited', 'was waiting'],
            'While mở đầu việc dài đang dở thì việc ngắn “it started to rain” xen vào, nên dùng quá khứ tiếp diễn. Chủ ngữ we đi với were, không đi với was. Are waiting là hiện tại, lệch với started.',
          ),
        },
        {
          title: 'Before, until, by the time',
          text: `<b>Until</b>: việc kéo dài cho đến lúc đó. <b>By the time</b>: đến lúc đó thì việc đã xong.
= By the time + S + V2, S + had + V3
= By the time + S + V (hiện tại), S + will have + V3
> By the time we arrived, they had left. | Lúc chúng tôi đến thì họ đã đi rồi.
> By the time you wake up, I will have left. | Lúc bạn dậy thì tôi đã đi rồi.
! I will wait by the time you come. | Đợi là việc kéo dài, dùng until: wait until you come.`,
          check: ask(
            'I will stay here ___ you come back. Then I will go home.',
            'until',
            ['by the time', 'while', 'as soon as'],
            'Việc ở lại kéo dài liên tục cho đến lúc bạn về, nên dùng until. By the time nói một việc đã xong trước mốc, while cần việc diễn ra song song, còn as soon as nghĩa là “ngay khi”, trái với “Then I will go home”.',
          ),
        },
      ],
      story: {
        title: 'Trước giờ pháo hoa',
        lines: [
          [
            '<b>When we got</b> to the park, the sun was going down.',
            'Khi chúng tôi đến công viên, mặt trời đang lặn.',
          ],
          [
            '<b>While Tom was buying</b> popcorn, I found a good seat.',
            'Trong khi Tom mua bắp rang, tôi tìm được một chỗ ngồi tốt.',
          ],
          [
            'The fireworks will start <b>as soon as it gets</b> dark.',
            'Pháo hoa sẽ bắt đầu ngay khi trời tối.',
          ],
          [
            'We won’t leave <b>until the last light goes out</b>.',
            'Chúng tôi sẽ không về cho đến khi ánh đèn cuối cùng tắt.',
          ],
          [
            '<b>After we have watched</b> everything, we will eat noodles.',
            'Sau khi xem xong hết, chúng tôi sẽ đi ăn mì.',
          ],
          [
            '<b>By the time we get</b> home, my parents will have gone to bed.',
            'Lúc chúng tôi về đến nhà thì bố mẹ tôi đã đi ngủ rồi.',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “as soon as it gets dark” mà không viết “will get”?',
            'Vì sau as soon as không dùng will, dù nói về tương lai',
            ['Vì trời đã tối rồi', 'Vì trời tối là một thói quen', 'Vì it không đi với will'],
            'Vế chính “will start” đã cho biết câu nói về tương lai. Vế thời gian sau as soon as chỉ cần hiện tại đơn: gets. It vẫn đi được với will ở vế chính, như “It will get dark soon”.',
          ),
          ask(
            'Chuyện tối qua: “By the time we got home, my parents ___ to bed.” Cần từ nào?',
            'had gone',
            ['will have gone', 'have gone', 'go'],
            'Mốc “we got home” nằm trong quá khứ, việc đi ngủ xong trước mốc đó, nên dùng had + V3: had gone. Will have gone chỉ đi với mốc tương lai, còn have gone tính đến hiện tại.',
          ),
        ],
      },
      practice: [
        ask(
          'When I ___ home last night, everyone was asleep.',
          'got',
          ['get', 'will get', 'have got'],
          '“Last night” đặt cả câu trong quá khứ, nên vế when dùng quá khứ đơn: got. Get là hiện tại, will get là tương lai và còn không được đứng sau when, have got không đi với last night.',
        ),
        ask(
          'I will send you the photos when I ___ home tonight.',
          'get',
          ['will get', 'got', 'will be'],
          'Cả câu nói về tối nay, nhưng mệnh đề bắt đầu bằng when không nhận will. Động từ ở hiện tại đơn: when I get home. Will đã có ở vế chính. Got sẽ kéo câu về quá khứ.',
        ),
        ask(
          'Phần nào sai trong câu: “We will start after the teacher will come”?',
          'will come',
          ['will start', 'after', 'the teacher'],
          'After mở đầu mệnh đề thời gian, nên phải bỏ will: after the teacher comes. Will start nằm ở vế chính nên đúng. Tiếng Việt cũng nói “sau khi cô đến”, không cần chữ “sẽ”.',
        ),
        ask(
          'Câu nào đặt dấu phẩy đúng?',
          'Before you leave, turn off the lights.',
          [
            'Before you leave turn, off the lights.',
            'Before, you leave turn off the lights.',
            'Before you, leave turn off the lights.',
          ],
          'Mệnh đề thời gian “Before you leave” đứng đầu câu, dấu phẩy đặt ngay sau khi mệnh đề đó kết thúc, trước mệnh lệnh “turn off the lights”. Đặt phẩy chỗ khác sẽ cắt rời chủ ngữ với động từ.',
        ),
        ask(
          'While Lan ___ the bus, she saw an old friend.',
          'was waiting for',
          ['is waiting for', 'waits for', 'has waited for'],
          'Vế chính có saw, tức chuyện quá khứ. While đi với việc dài đang dở, nên dùng quá khứ tiếp diễn: was waiting for. Is waiting, waits và has waited đều thuộc nhóm hiện tại nên lệch thời gian.',
        ),
        ask(
          'Chọn từ nối: “I was having a shower ___ the phone rang.”',
          'when',
          ['until', 'as soon as', 'by the time'],
          'Việc dài “was having a shower” bị việc ngắn “the phone rang” chen vào, nên dùng when. Until nghĩa là kéo dài đến lúc, as soon as cần hai việc nối tiếp nhau, còn by the time cần một việc đã xong.',
        ),
        ask(
          'Phần nào sai trong câu: “As soon as I will finish work, I will join you”?',
          'will finish',
          ['As soon as', 'will join', 'you'],
          'As soon as mở đầu mệnh đề thời gian, vì vậy động từ sau nó dùng hiện tại: as soon as I finish work. Will join ở vế chính là đúng. Chỉ một trong hai vế được mang will.',
        ),
        ask(
          'She won’t buy a car until she ___ enough money.',
          'has saved',
          ['will save', 'will have saved', 'had saving'],
          'Until mở đầu mệnh đề thời gian nên không có will. Has saved nhấn rằng việc để dành phải xong rồi cô ấy mới mua xe. Will save và will have saved đều vi phạm quy tắc này, had saving sai khung.',
        ),
        ask(
          'Dịch câu: “Tôi sẽ đợi ở đây cho đến khi bạn quay lại.”',
          'I will wait here until you come back.',
          [
            'I will wait here until you will come back.',
            'I will wait here by the time you come back.',
            'I wait here until you came back.',
          ],
          '“Cho đến khi” là until, vì việc đợi kéo dài đến mốc đó. Sau until dùng hiện tại đơn: you come back. Bản có will come back thừa will, còn by the time dành cho việc đã xong trước mốc.',
        ),
        ask(
          'By the time the ambulance came, the man ___ up and was feeling better.',
          'had woken',
          ['wakes', 'has woken', 'will have woken'],
          'By the time đi với quá khứ đơn came, và việc tỉnh dậy đã xong trước lúc đó, nên dùng had woken. Has woken tính đến hiện tại, will have woken cần mốc tương lai, còn wakes là hiện tại đơn.',
        ),
        ask(
          'By the time you get this letter, I ___ the country.',
          'will have left',
          ['had left', 'left', 'have leave'],
          '“You get this letter” ở hiện tại đơn sau by the time nên mốc nằm trong tương lai. Việc rời đi xong trước mốc đó: will have left. Had left cần mốc quá khứ, have leave sai vì sau have phải là V3.',
        ),
        ask(
          'Vì sao câu “When the bell rang, the students stood up” dùng quá khứ đơn ở cả hai vế?',
          'Vì hai việc ngắn xảy ra nối tiếp nhau',
          ['Vì hai việc đều đang dở', 'Vì when luôn đi với quá khứ', 'Vì đây là thói quen hiện tại'],
          'Chuông reo rồi học sinh đứng dậy: hai việc ngắn, việc này xong tới việc kia, nên cả hai dùng quá khứ đơn. When không bắt buộc đi với quá khứ, vì vẫn nói được “when the bell rings”.',
        ),
        ask(
          'Nối hai câu, việc thứ nhất xảy ra trước: “I will do my homework. Then I will watch TV.”',
          'I will watch TV after I do my homework.',
          [
            'I will watch TV before I do my homework.',
            'I will watch TV after I will do my homework.',
            'I will do my homework after I watch TV.',
          ],
          'Bài tập làm trước, TV xem sau, nên “xem TV sau khi làm bài”: after I do my homework. Vế after không có will. Hai câu có before và “after I watch TV” đảo ngược thứ tự hai việc.',
        ),
        ask(
          'Câu nào sai?',
          'I will wait until it will stop raining.',
          [
            'I will go out when it stops raining.',
            'I will wait until it has stopped raining.',
            'It will stop raining before we leave.',
          ],
          'Until mở đầu mệnh đề thời gian, phải viết until it stops hoặc until it has stopped raining. Trong câu “It will stop raining before we leave”, will nằm ở vế chính nên hoàn toàn đúng.',
        ),
      ],
      tip: 'Sau when, before, after, until, as soon as: nói tương lai mà không có will.',
    },
    {
      id: 'future-in-the-past',
      title: 'Tương lai trong quá khứ',
      english: 'Future in the past',
      goal: 'Bạn kể được dự định và dự đoán nhìn từ một thời điểm trong quá khứ.',
      cards: [
        {
          title: 'Đứng ở quá khứ nhìn tới',
          text: `Khi kể chuyện, đôi khi bạn đứng ở một lúc trong quá khứ và nói về việc <b>lúc đó còn ở phía trước</b>. Tiếng Việt vẫn nói “sẽ”, tiếng Anh lùi will và am/is/are going to về quá khứ.
# Nhìn từ hiện tại | Nhìn từ quá khứ
# will + V | would + V
# am/is/are going to + V | was/were going to + V
# am/is/are + V-ing | was/were + V-ing
> I knew you would come. | Tôi đã biết là bạn sẽ đến.`,
          check: ask(
            'Nhìn từ quá khứ, will đổi thành từ nào?',
            'would',
            ['willed', 'was will', 'had will'],
            'Dạng quá khứ của will là would: I think it will rain đổi thành I thought it would rain. Willed không dùng cho nghĩa “sẽ”, còn was hay had không ghép được với will.',
          ),
        },
        {
          title: 'Would: dự đoán, lời hứa',
          text: `Dùng would + V để kể lại điều ai đó <b>nghĩ, hứa, tin</b> về phía trước, thường sau thought, knew, said, promised, hoped.
= S + V2 (thought, knew...) + S + would + V
= phủ định: would not (wouldn’t) + V
> She promised she would help me. | Cô ấy hứa là sẽ giúp tôi.
> We thought it wouldn’t rain. | Chúng tôi nghĩ trời sẽ không mưa.
! I thought it will rain. | Thought là quá khứ, nên will lùi thành would.`,
          check: ask(
            'Last week Nam said he ___ me on Sunday, but he forgot.',
            'would call',
            ['will call', 'would called', 'calls'],
            'Nam nói từ tuần trước, và Chủ nhật đó đã qua, nên “sẽ gọi” phải lùi thành would call. Will call chỉ dùng khi việc còn ở phía trước lúc nói. Sau would là V nguyên mẫu, không phải called.',
          ),
        },
        {
          title: 'Was/were going to: dự định',
          text: `Dùng cho <b>kế hoạch đã có</b> lúc đó. Rất hay gặp khi kế hoạch <b>không thành</b>, theo sau là but.
= S + was/were + going to + V
> I was going to call you, but my phone died. | Tôi định gọi cho bạn, nhưng điện thoại hết pin.
> They weren’t going to stay long. | Họ không định ở lại lâu.
> Were you going to tell me? | Bạn có định nói với tôi không?
! I am going to call you, but I forgot. | Việc định làm ở quá khứ: was going to.`,
          check: ask(
            'We ___ to the beach, but it rained all day, so we stayed home.',
            'were going to go',
            ['are going to go', 'was going to go', 'were going go'],
            'Kế hoạch nằm trong quá khứ và không thành vì trời mưa, nên dùng were going to + V. Chủ ngữ we đi với were, không đi với was. Are going to là kế hoạch bây giờ, còn were going go thiếu to.',
          ),
        },
        {
          title: 'Quá khứ tiếp diễn: việc đã hẹn',
          text: `Như I am meeting Tom tonight nói lịch hẹn tương lai, <b>was/were + V-ing</b> nói lịch hẹn nhìn từ quá khứ.
= S + was/were + V-ing
> I was nervous because I was starting a new job the next day. | Tôi hồi hộp vì hôm sau tôi bắt đầu công việc mới.
- Từ thời gian cũng đổi điểm nhìn: tomorrow thành <b>the next day</b>, next week thành <b>the following week</b>, tonight thành <b>that night</b>.`,
          check: ask(
            'Kể chuyện năm ngoái: “She went to bed early because she was flying to Hue ___.”',
            'the next day',
            ['tomorrow', 'yesterday', 'the day before'],
            'Chuyện kể từ năm ngoái, nên “ngày mai” nhìn từ lúc đó là the next day. Tomorrow tính từ hôm nay của người nói. Yesterday và the day before chỉ ngày trước, không hợp với lý do ngủ sớm.',
          ),
        },
        {
          title: 'Would hay was going to?',
          text: `<b>Kế hoạch định sẵn mà không làm</b>: dùng was/were going to, không dùng would.
> I was going to buy it, but it was too expensive. | Tôi định mua nó, nhưng nó đắt quá.
! I would buy it, but it was too expensive. | “Định mua” là kế hoạch: was going to buy.
- <b>Kể việc về sau có xảy ra thật</b>: dùng would.
> He moved to Hue in 1990. He would live there for thirty years. | Ông chuyển đến Huế năm 1990. Ông sẽ sống ở đó ba mươi năm.`,
          check: ask(
            'Bạn đã có ý định nấu ăn nhưng hết ga. Câu nào diễn tả đúng?',
            'I was going to cook, but there was no gas.',
            [
              'I will cook, but there was no gas.',
              'I am going to cook, but there was no gas.',
              'I was going cook, but there was no gas.',
            ],
            'Ý định có sẵn trong quá khứ và không thành dùng was going to + V. Will cook và am going to cook nói về lúc sắp tới, không khớp với “there was no gas”. Was going cook thiếu to.',
          ),
        },
      ],
      story: {
        title: 'Kế hoạch bất ngờ',
        lines: [
          [
            'Last Friday was Mai’s birthday, and we <b>were going to have</b> a picnic.',
            'Thứ Sáu tuần trước là sinh nhật Mai, và chúng tôi định đi dã ngoại.',
          ],
          ['I thought the weather <b>would be</b> nice.', 'Tôi nghĩ thời tiết sẽ đẹp.'],
          ['Tom promised he <b>would bring</b> the cake.', 'Tom hứa là sẽ mang bánh đến.'],
          [
            'But at noon it started to rain, and Tom <b>was working</b> that night.',
            'Nhưng đến trưa trời bắt đầu mưa, và tối đó Tom có lịch làm.',
          ],
          ['So we took Mai to the night park instead.', 'Vì vậy chúng tôi đưa Mai đến công viên đêm.'],
          [
            'We didn’t know it <b>would become</b> her favorite place.',
            'Chúng tôi không biết nơi đó sẽ trở thành chỗ cô ấy thích nhất.',
          ],
        ],
        checks: [
          ask(
            '“We were going to have a picnic, but it rained.” Câu này cho biết điều gì?',
            'Họ đã có kế hoạch, và sau đó kế hoạch thay đổi',
            [
              'Họ đang ăn dã ngoại lúc trời mưa',
              'Tuần sau họ sẽ đi dã ngoại',
              'Tuần nào họ cũng đi dã ngoại',
            ],
            'Were going to + V nói dự định trong quá khứ. Phần “but it rained” cho biết kế hoạch không thành. Đang ăn dã ngoại phải là were having a picnic, thói quen là had a picnic every week.',
          ),
          ask(
            'Kể chuyện tuần trước: “Tom promised he would bring the cake.” Vì sao không viết “will bring”?',
            'Vì lời hứa và việc mang bánh đều thuộc chuyện đã qua',
            ['Vì Tom không thích mang bánh', 'Vì would lịch sự hơn will', 'Vì sau he không dùng will'],
            'Promised ở quá khứ và buổi hẹn cũng đã qua, nên “sẽ” nhìn từ lúc đó là would. Would lịch sự hơn là trong lời nhờ như “Would you help me?”, không phải trường hợp này.',
          ),
        ],
      },
      practice: [
        ask(
          'I thought you ___ late, but you were early.',
          'would be',
          ['will be', 'are', 'would'],
          'Thought là quá khứ, việc đến muộn lúc đó còn ở phía trước, nên “sẽ” là would. Sau would cần động từ nguyên mẫu be vì late là tính từ. Would đứng một mình trước late là thiếu be.',
        ),
        ask(
          'Dạng nhìn từ quá khứ của “She is going to move” là gì?',
          'She was going to move.',
          ['She was going to moved.', 'She went to move.', 'She is going to moved.'],
          'Chỉ cần đổi is thành was, còn going to + V giữ nguyên: was going to move. Sau to là V nguyên mẫu nên không viết moved. Went to move mang nghĩa “đã đi để chuyển”, không phải “định chuyển”.',
        ),
        ask(
          'He ___ going to buy the red bike, but someone else bought it first.',
          'was',
          ['is', 'did', 'were'],
          'Kế hoạch thuộc quá khứ vì chiếc xe đã bị mua mất. Chủ ngữ he đi với was: was going to buy. Is là kế hoạch bây giờ, were dành cho you, we, they, còn did không đi với going to.',
        ),
        ask(
          'Câu nào đúng?',
          'She said she would phone me that night.',
          [
            'She said she would phoned me that night.',
            'She said she would to phone me that night.',
            'She said she woulds phone me that night.',
          ],
          'Sau would luôn là động từ nguyên mẫu không to: would phone. Phoned đã chia quá khứ thêm một lần nữa, to phone thừa to. Would cũng giống will, không bao giờ thêm -s theo chủ ngữ.',
        ),
        ask(
          'Chọn câu phủ định của “They were going to sell the house.”',
          'They weren’t going to sell the house.',
          [
            'They didn’t going to sell the house.',
            'They wouldn’t going to sell the house.',
            'They weren’t go to sell the house.',
          ],
          'Câu có be là were, nên chỉ thêm not sau were: weren’t going to sell. Did và would không đi với going to trong khung này. Going phải giữ đuôi -ing, vì vậy weren’t go to cũng sai.',
        ),
        ask(
          'Phần nào sai trong câu: “Yesterday I am going to clean my room, but I was too tired”?',
          'am going to',
          ['Yesterday', 'clean', 'was too tired'],
          'Yesterday cùng với “was too tired” cho biết dự định nằm trong quá khứ, nên am phải đổi thành was: I was going to clean my room. Clean là V nguyên mẫu sau to nên đúng.',
        ),
        ask(
          'Tom: “Did you see Anna?” Mai: “No. I ___ her, but she was away.”',
          'was going to visit',
          ['am going to visit', 'will visit', 'was going visit'],
          'Mai có kế hoạch thăm Anna trong quá khứ nhưng không thành vì Anna đi vắng, nên dùng was going to visit. Will visit và am going to visit hướng về sau này. Was going visit thiếu to.',
        ),
        ask(
          'In 1998 we didn’t know that the small shop ___ a big company one day.',
          'would become',
          ['will become', 'became', 'has become'],
          'Đứng ở năm 1998, việc trở thành công ty lớn còn ở phía trước, dấu hiệu là “one day”. Vì vậy dùng would become. Will tính từ bây giờ, còn has become nói kết quả ở hiện tại.',
        ),
        ask(
          'Dịch câu: “Tôi định nhắn cho bạn, nhưng tôi ngủ quên mất.”',
          'I was going to text you, but I fell asleep.',
          [
            'I am going to text you, but I fell asleep.',
            'I will text you, but I fell asleep.',
            'I texted you, but I fell asleep.',
          ],
          '“Định” chỉ ý định trong quá khứ, và fell asleep cho biết ý định không thành: was going to text. Am going to và will hướng về sau này. Texted nghĩa là đã nhắn thật rồi.',
        ),
        ask(
          'Lan was excited because she ___ her cousin at the airport that evening. She had the time and place ready.',
          'was meeting',
          ['is meeting', 'has met', 'meets'],
          'Cuộc gặp đã hẹn giờ và chỗ, nhìn từ quá khứ (was excited, that evening), nên dùng was meeting. Is meeting là lịch hẹn nhìn từ hiện tại, has met là đã gặp rồi, meets không khớp với was.',
        ),
        ask(
          'Kể chuyện tháng trước: “He was worried because he had an exam ___.”',
          'the following week',
          ['next week', 'last week', 'the week before'],
          'Người kể đứng ở tháng trước nhìn tới, nên “tuần sau” là the following week. Next week tính từ hôm nay nên không khớp với had và was worried. Last week và the week before chỉ tuần đã qua, trong khi kỳ thi lúc đó chưa đến.',
        ),
        ask(
          'Chuyển câu: “I think it will be easy” sang quá khứ.',
          'I thought it would be easy.',
          [
            'I thought it will be easy.',
            'I think it would be easy yesterday.',
            'I thought it would was easy.',
          ],
          'Think lùi thành thought, will lùi thành would, còn be giữ nguyên mẫu: I thought it would be easy. Lỗi hay gặp là chỉ lùi động từ đầu và để nguyên will. Would was sai vì sau would phải là V nguyên mẫu.',
        ),
        ask(
          'Vì sao câu “We were going to take the bus, but we walked” dùng were going to?',
          'Vì đi xe buýt là kế hoạch đã không thực hiện',
          ['Vì họ đang ngồi trên xe buýt', 'Vì họ thường đi xe buýt', 'Vì ngày mai họ đi xe buýt'],
          'Phần “but we walked” cho biết cuối cùng họ đi bộ, nên đi xe buýt chỉ là dự định. Đang ngồi trên xe là were taking, thói quen cũ là used to take, còn kế hoạch ngày mai là are going to take.',
        ),
        ask(
          'Câu nào sai?',
          'Dad promised yesterday morning that he will cook that night, but he forgot.',
          [
            'Dad promised that he would cook that night.',
            'Dad was going to cook that night, but he forgot.',
            'Dad thought he would have time that night.',
          ],
          'Lời hứa từ sáng hôm qua về tối hôm qua, tất cả đã qua, nên will phải lùi thành would cook. Will chỉ hợp khi việc còn ở phía trước lúc nói. Các câu dùng would và was going to đều đặt điểm nhìn ở quá khứ.',
        ),
      ],
      tip: 'Định làm mà không làm: was/were going to + V, but...',
    },
    {
      id: 'subject-verb-agreement',
      title: 'Động từ theo chủ ngữ',
      english: 'Subject-verb agreement',
      goal: 'Bạn tìm đúng chủ ngữ chính và chia động từ số ít hay số nhiều trong cả những câu khó.',
      cards: [
        {
          title: 'Tìm danh từ chính',
          text: `Tiếng Việt không đổi động từ theo chủ ngữ. Tiếng Anh thì có: chủ ngữ số ít đi với is, was, has, V-s; số nhiều đi với are, were, have, V.
= <b>danh từ chính</b> + of/in/with + danh từ khác + V theo danh từ chính
> The box of apples is heavy. | Thùng táo nặng.
> The lights on the wheel are pink. | Những ngọn đèn trên vòng quay màu hồng.
! The box of apples are heavy. | Cái nặng là the box (số ít), không phải apples: is.`,
          check: ask(
            'The price of these tickets ___ too high.',
            'is',
            ['are', 'have', 'be'],
            'Danh từ chính là the price, số ít, nên dùng is. These tickets chỉ nằm trong phần of bổ nghĩa cho price, dù đứng ngay cạnh động từ. Have không đi với tính từ high.',
          ),
        },
        {
          title: 'Each, every, everyone: số ít',
          text: `Những từ này nghĩa là “mọi” nhưng động từ luôn <b>số ít</b>.
= every / each + danh từ số ít + V số ít
= everyone, someone, nobody, everything... + V số ít
= one of + danh từ số nhiều + V số ít
> Everyone is here. | Mọi người đều ở đây.
> One of my friends lives in Hue. | Một người bạn của tôi sống ở Huế.
! Everyone are happy. | Nghĩa là nhiều người, nhưng ngữ pháp số ít: is happy.`,
          check: ask(
            'One of my brothers ___ a doctor.',
            'is',
            ['are', 'were', 'have been'],
            'Chủ ngữ chính là one, tức là một người trong số các anh em, nên động từ số ít: is. Brothers ở số nhiều vì đứng sau one of. Are, were và have been đều đi với chủ ngữ số nhiều.',
          ),
        },
        {
          title: 'And, or và as well as',
          text: `- <b>A and B</b>: số nhiều.
- <b>A or B</b>, <b>either A or B</b>, <b>neither A nor B</b>: theo danh từ <b>gần động từ</b> nhất.
- <b>A with B</b>, <b>A as well as B</b>: theo A.
> Mai and Lan are sisters. | Mai và Lan là chị em.
> Either Tom or his parents are coming. | Hoặc Tom hoặc bố mẹ cậu ấy sẽ đến.
> Tom, as well as his friends, is coming. | Tom, cùng với các bạn, sẽ đến.
- Một món, một ý: Fish and chips is cheap here.`,
          check: ask(
            'Either my sisters or my mother ___ dinner on Sundays.',
            'cooks',
            ['cook', 'are cooking', 'have cooked'],
            'Với either A or B, động từ theo danh từ đứng gần nó nhất. Ở đây là my mother, số ít, và “on Sundays” là thói quen, nên dùng cooks. Cook, are cooking và have cooked đều là dạng số nhiều.',
          ),
        },
        {
          title: 'Số lượng, tiền, thời gian',
          text: `Khoảng tiền, thời gian, quãng đường tính là <b>một khối</b>, nên số ít.
> Ten dollars is enough. | Mười đô là đủ.
= a number of + danh từ số nhiều + V số nhiều
= the number of + danh từ số nhiều + V số ít
> A number of people are waiting. | Một số người đang đợi.
> The number of visitors is rising. | Số lượng khách đang tăng.
- Most of, some of, half of: theo danh từ phía sau. Most of the rice is gone. Most of the seats are free.`,
          check: ask(
            'The number of students in my class ___ thirty.',
            'is',
            ['are', 'have', 'were'],
            'The number of nghĩa là “con số”, danh từ chính là number, số ít, nên dùng is. A number of nghĩa là “một số, nhiều” mới đi với động từ số nhiều. Đừng để students kéo sang are.',
          ),
        },
        {
          title: 'Có -s mà số ít, và ngược lại',
          text: `- Có -s nhưng <b>số ít</b>: news, maths, physics, tên nước (the United States), tên bệnh (measles).
- Không -s nhưng <b>số nhiều</b>: people, children, police.
- Đồ có hai phần là <b>số nhiều</b>: trousers, glasses, scissors.
= A pair of + danh từ + V số ít
> The news is good. | Tin tốt lành.
> The police are here. | Cảnh sát đã đến.
! The news are good. | News là không đếm được: is.
- There is/are theo danh từ đứng sau: There are two gates.`,
          check: ask(
            'The police ___ looking for the lost boy.',
            'are',
            ['is', 'has', 'be'],
            'Police chỉ cả lực lượng nên luôn đi với động từ số nhiều dù không có -s: the police are. Muốn nói một người thì dùng a police officer is. Has không ghép với looking.',
          ),
        },
      ],
      story: {
        title: 'Báo cáo cuối tuần',
        lines: [
          ['The number of visitors <b>is</b> very high tonight.', 'Tối nay số lượng khách rất đông.'],
          [
            'A number of children <b>are waiting</b> at the carousel.',
            'Một số em nhỏ đang đợi ở vòng ngựa gỗ.',
          ],
          ['Everyone <b>wants</b> to ride the white horse.', 'Ai cũng muốn cưỡi con ngựa trắng.'],
          ['One of the lights near the gate <b>is</b> broken.', 'Một trong những ngọn đèn gần cổng bị hỏng.'],
          [
            'Neither the manager nor the workers <b>have</b> the key.',
            'Cả quản lý lẫn nhân viên đều không có chìa khóa.',
          ],
          [
            'The news <b>is</b> not all bad: twenty minutes <b>is</b> enough to fix it.',
            'Tin không hẳn là xấu: hai mươi phút là đủ để sửa.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu “One of the lights near the gate is broken” dùng is?',
            'Vì chủ ngữ chính là one',
            ['Vì gate là số ít', 'Vì broken là tính từ', 'Vì light không đếm được'],
            'One of the lights nghĩa là chỉ một ngọn trong số đó, nên động từ theo one: is. Near the gate chỉ là phần chỉ chỗ, không quyết định động từ. Light ở đây đếm được, thấy rõ qua đuôi -s.',
          ),
          ask(
            '“Neither the manager nor the workers have the key.” Đổi thành “Neither the workers nor the manager ___ the key” thì cần từ nào?',
            'has',
            ['have', 'are', 'having'],
            'Với neither A nor B, động từ theo danh từ gần nhất. Sau khi đổi chỗ, danh từ gần nhất là the manager, số ít, nên have đổi thành has. Are không ghép được với the key theo nghĩa “có”.',
          ),
        ],
      },
      practice: [
        ask(
          'My parents ___ in a small town.',
          'live',
          ['lives', 'is living', 'living'],
          'My parents là hai người, số nhiều, nên động từ ở hiện tại đơn không thêm -s: live. Lives và is living dành cho chủ ngữ số ít. Living đứng một mình thì thiếu be.',
        ),
        ask(
          'Everyone in my family ___ noodles.',
          'likes',
          ['like', 'are liking', 'have liked'],
          'Everyone luôn đi với động từ số ít, dù nghĩa là mọi người, nên dùng likes. Family ở phần “in my family” không ảnh hưởng. Like và have liked là dạng số nhiều, còn like cũng không dùng tiếp diễn theo nghĩa này.',
        ),
        ask(
          'Phần nào sai trong câu: “Every student have a book”?',
          'have',
          ['Every', 'student', 'a book'],
          'Every đi với danh từ số ít student và động từ số ít, nên phải là has: Every student has a book. Nghĩa tiếng Việt là “mọi học sinh” nên dễ nghĩ là số nhiều, nhưng ngữ pháp vẫn tính từng người một.',
        ),
        ask(
          'The keys to the car ___ on the table.',
          'are',
          ['is', 'has', 'was'],
          'Danh từ chính là the keys, số nhiều, nên động từ là are. The car chỉ nằm trong phần “to the car” để nói chìa của xe nào. Is và was hợp với car, nhưng car không phải chủ ngữ chính.',
        ),
        ask(
          'Tom and Anna ___ to work together every day.',
          'walk',
          ['walks', 'is walking', 'has walked'],
          'Hai người nối bằng and tạo thành chủ ngữ số nhiều, tương đương they, nên dùng walk không có -s. Walks, is walking và has walked đều là dạng số ít, chỉ hợp khi có một người.',
        ),
        ask(
          'The news about the storm ___ very bad this morning.',
          'was',
          ['were', 'have been', 'are'],
          'News có chữ s ở cuối nhưng là danh từ không đếm được, luôn đi với động từ số ít: was. Were, are và have been dành cho số nhiều. Phần “about the storm” chỉ bổ nghĩa cho news.',
        ),
        ask(
          'Five kilometres ___ too far to walk with a baby.',
          'is',
          ['are', 'were', 'have'],
          'Quãng đường “năm cây số” được xem là một khối, nên đi với động từ số ít: is. Quy tắc này cũng dùng cho tiền và thời gian. Chữ -s trong kilometres dễ làm bạn chọn are.',
        ),
        ask(
          'A number of students ___ absent today.',
          'are',
          ['is', 'was', 'has been'],
          'A number of nghĩa là “một số, nhiều”, phần quyết định là students, số nhiều, nên dùng are. Is, was và has been hợp với the number of, nghĩa là “con số”. Một chữ a hay the đổi cả cách chia.',
        ),
        ask(
          'Neither Lan nor her friends ___ how to swim.',
          'know',
          ['knows', 'is knowing', 'has known'],
          'Với neither A nor B, động từ chia theo danh từ gần nhất. Danh từ đó là her friends, số nhiều, nên dùng know. Nếu đảo lại thành “Neither her friends nor Lan” thì mới dùng knows.',
        ),
        ask(
          'Câu nào đúng?',
          'My teacher, as well as her students, is excited.',
          [
            'My teacher, as well as her students, are excited.',
            'My teacher and her students is excited.',
            'My teacher with her students are be excited.',
          ],
          'As well as chỉ thêm thông tin, động từ vẫn theo my teacher, số ít: is. Khi nối bằng and, chủ ngữ mới thành số nhiều và phải dùng are. Are be đặt hai động từ be cạnh nhau nên sai.',
        ),
        ask(
          'Most of the water in this bottle ___ gone.',
          'is',
          ['are', 'were', 'have'],
          'Sau most of, động từ theo danh từ đứng sau. Water không đếm được nên dùng số ít: is gone. Nếu là most of the bottles thì mới dùng are. Have không đi với gone cho chủ ngữ số ít này.',
        ),
        ask(
          'Dịch câu: “Quần của tôi ướt rồi.”',
          'My trousers are wet.',
          ['My trousers is wet.', 'My trouser is wet.', 'My trousers wet.'],
          'Trousers có hai ống nên luôn ở số nhiều và đi với are, dù tiếng Việt nói một cái quần. Trouser không dùng một mình ở số ít. Câu “My trousers wet” thiếu be trước tính từ.',
        ),
        ask(
          'Vì sao câu “A pair of shoes was left on the bus” dùng was?',
          'Vì danh từ chính là pair, số ít',
          ['Vì shoes không đếm được', 'Vì bus là số ít', 'Vì quá khứ luôn dùng was'],
          'A pair of shoes nghĩa là một đôi, danh từ chính là pair, số ít, nên dùng was. Bỏ “a pair of” đi thì shoes là số nhiều: The shoes were left. Quá khứ vẫn có cả was và were.',
        ),
        ask(
          'There ___ a bank and two cafés on this street, and each of them ___ early.',
          'is / opens',
          ['is / open', 'have / opens', 'be / open'],
          'There is chia theo danh từ gần nhất là a bank, số ít. Each of them tính từng nơi một nên dùng opens có -s. Have không dùng để nói “ở đâu có gì” trong khung there, còn be chưa được chia.',
        ),
      ],
      tip: 'Bỏ phần of, in, with đi, nhìn danh từ chính rồi mới chia động từ.',
    },
    {
      id: 'tense-mix',
      title: 'Phối hợp các thì',
      english: 'Mixed tenses',
      goal: 'Bạn giữ thì thống nhất trong một đoạn văn và chỉ đổi thì khi thời gian thật sự thay đổi.',
      cards: [
        {
          title: 'Chọn một thì làm nền',
          text: `Mỗi đoạn văn có một <b>thì nền</b>. Kể chuyện đã qua: nền là quá khứ đơn. Tả thói quen, sự thật: nền là hiện tại đơn. Tiếng Việt không đánh dấu nên bạn dễ nhảy thì giữa chừng.
= chuyện quá khứ: S + V2, and then S + V2
> He opened the door and walked in. | Anh ấy mở cửa rồi bước vào.
! He opened the door and walks in. | Hai việc cùng thời điểm, cùng thì nền: walked in.`,
          check: ask(
            'She bought two tickets and ___ one to her brother.',
            'gave',
            ['gives', 'give', 'has given'],
            'Bought cho biết chuyện kể ở quá khứ, và việc đưa vé nối tiếp ngay sau đó, nên giữ quá khứ đơn: gave. Gives và has given kéo câu về hiện tại mà không có lý do nào, còn give thiếu dấu thì.',
          ),
        },
        {
          title: 'Các thì quanh nền quá khứ',
          text: `Khi nền là quá khứ đơn, những thì khác đóng vai riêng.
# Vai trò | Thì | Ví dụ
# việc chính | quá khứ đơn | the lights went out
# cảnh đang có | quá khứ tiếp diễn | we were eating
# việc trước đó | quá khứ hoàn thành | he had left
# việc sau đó | would + V | it would rain
> We were eating when the lights went out. Tom had already left. | Chúng tôi đang ăn thì mất điện. Tom đã về trước đó rồi.`,
          check: ask(
            'I couldn’t pay because I ___ my wallet at home that morning.',
            'had left',
            ['have left', 'leave', 'would leave'],
            'Nền là quá khứ (couldn’t pay), còn việc để quên ví xảy ra trước đó, từ buổi sáng, nên lùi thành had left. Have left và leave thuộc hiện tại. Would leave nói việc xảy ra sau mốc, trái thứ tự.',
          ),
        },
        {
          title: 'Các thì quanh nền hiện tại',
          text: `Nền là hiện tại đơn, ta đổi thì khi thời gian đổi.
# Vai trò | Thì
# thói quen, sự thật | hiện tại đơn
# việc lúc này | hiện tại tiếp diễn
# từ trước đến nay | hiện tại hoàn thành
# việc sắp tới | be going to, will
> I live in Hue. I have lived here for ten years, but I am going to move soon. | Tôi sống ở Huế. Tôi sống ở đây mười năm rồi, nhưng tôi sắp chuyển đi.`,
          check: ask(
            'Lan works in a bank. She ___ there for five years.',
            'has worked',
            ['works', 'is working', 'had worked'],
            'Lan vẫn đang làm ở ngân hàng, còn “for five years” đo từ lúc bắt đầu đến nay, nên dùng has worked. Works và is working không diễn tả khoảng thời gian đến nay. Had worked cần một mốc quá khứ.',
          ),
        },
        {
          title: 'Khi nào được đổi thì?',
          text: `Đổi thì khi <b>thời gian đổi</b>, thường có từ báo hiệu.
= S + have/has + V3 (tin mới). S + V2 (chi tiết: khi nào, ở đâu)
> I have lost my bag. I left it on the bus this morning. | Tôi mất túi rồi. Sáng nay tôi để quên trên xe buýt.
> I was shy as a child, but now I love parties. | Hồi nhỏ tôi nhút nhát, nhưng giờ tôi thích tiệc tùng.
! I have lost my bag. I have left it on the bus at 8 this morning. | At 8 đã qua: I left it.`,
          check: ask(
            'Anna has bought a new car. She ___ it last week.',
            'got',
            ['has got', 'gets', 'had got'],
            'Câu đầu báo tin mới bằng hiện tại hoàn thành. Câu sau nêu chi tiết “last week”, thời điểm đã qua, nên chuyển sang quá khứ đơn: got. Has got không đi với last week, had got cần một mốc quá khứ khác.',
          ),
        },
        {
          title: 'Bốn bước soát thì',
          text: `Viết xong, bạn soát từng động từ:
- <b>Từ thời gian</b> nào đi kèm? ago, since, by, now...
- Việc này <b>cùng lúc, trước hay sau</b> việc chính?
- Có phải <b>vế when, after, until</b> nói về tương lai không? Nếu có, bỏ will.
- Động từ đã <b>khớp chủ ngữ</b> chưa?
! When I was young, I live near a lake. | “When I was young” là quá khứ: I lived.
! She will call when she will be free. | Vế when: when she is free.`,
          check: ask(
            'Phần nào sai trong câu: “When I was ten, my family moves to Da Nang”?',
            'moves',
            ['was', 'my family', 'to'],
            '“When I was ten” đặt câu chuyện trong quá khứ, nên việc chuyển nhà cũng phải ở quá khứ đơn: moved to Da Nang. Was đã đúng với chủ ngữ I. To chỉ nơi chuyển đến nên cũng đúng.',
          ),
        },
      ],
      story: {
        title: 'Người thợ đèn',
        lines: [
          [
            'My uncle <b>works</b> at the night park and <b>fixes</b> the lights.',
            'Chú tôi làm ở công viên đêm và sửa đèn.',
          ],
          ['He <b>has had</b> this job for twelve years.', 'Chú làm công việc này mười hai năm rồi.'],
          [
            'One night last winter, he <b>was checking</b> the wheel when everything <b>went</b> dark.',
            'Một đêm mùa đông năm ngoái, chú đang kiểm tra vòng quay thì tất cả tối om.',
          ],
          ['Someone <b>had cut</b> a cable by mistake.', 'Ai đó đã lỡ cắt đứt một sợi cáp.'],
          [
            'He <b>worked</b> until midnight and <b>saved</b> the show.',
            'Chú làm đến nửa đêm và cứu được buổi diễn.',
          ],
          ['Next month he <b>is going to teach</b> me his job.', 'Tháng sau chú sẽ dạy nghề cho tôi.'],
        ],
        checks: [
          ask(
            '“My uncle works at the park. One night last winter, he was checking the wheel.” Vì sao đổi từ works sang was checking?',
            'Vì người kể chuyển từ sự thật hiện tại sang một đêm trong quá khứ',
            [
              'Vì chú không còn làm ở công viên nữa',
              'Vì trong một đoạn phải dùng đủ các thì',
              'Vì câu dài thì phải dùng quá khứ',
            ],
            'Cụm “One night last winter” báo hiệu thời gian đổi sang quá khứ, nên động từ đổi theo. Works cho biết hiện nay chú vẫn đang làm. Độ dài câu không quyết định thì.',
          ),
          ask(
            '“The lights went out. Someone had cut a cable.” Vì sao không viết has cut?',
            'Vì cáp bị cắt trước lúc đèn tắt trong quá khứ',
            ['Vì cáp vừa bị cắt lúc này', 'Vì someone là số ít', 'Vì cáp bị cắt mỗi năm'],
            'Mốc của câu chuyện là lúc “the lights went out”. Việc cắt cáp xảy ra trước mốc đó nên dùng had + V3. Has cut hợp khi việc gắn với hiện tại. Someone là số ít nhưng had dùng cho mọi chủ ngữ.',
          ),
        ],
      },
      practice: [
        ask(
          'Last night I came home, had dinner and ___ to bed.',
          'went',
          ['go', 'goes', 'have gone'],
          'Ba việc nối tiếp nhau trong “last night”, nên cả ba cùng ở quá khứ đơn: came, had, went. Go và goes nhảy sang hiện tại giữa câu, have gone không đi với thời điểm đã qua.',
        ),
        ask(
          'Phần nào sai trong câu: “He sat down and starts to read”?',
          'starts',
          ['sat', 'down', 'to read'],
          'Sat là quá khứ của sit, nên chuyện đang kể ở quá khứ. Việc bắt đầu đọc nối tiếp ngay sau đó phải cùng thì: started to read. Đổi thì giữa câu mà thời gian không đổi là lỗi rất thường gặp.',
        ),
        ask(
          'It ___ when we left the house, so we took an umbrella.',
          'was raining',
          ['is raining', 'has rained', 'rains'],
          'Mốc là lúc “we left the house”, và cơn mưa đang diễn ra, làm khung cảnh cho chuyện quá khứ, nên dùng was raining. Is raining, has rained và rains đều thuộc nhóm hiện tại, không khớp với left và took.',
        ),
        ask(
          'I can’t find my glasses. I think I ___ them at work yesterday.',
          'left',
          ['leave', 'have left', 'had leave'],
          'Câu đầu ở hiện tại, nhưng việc để quên có mốc “yesterday” nên phải chuyển sang quá khứ đơn: left. Have left không dùng cùng yesterday. Had leave sai vì sau had phải là V3.',
        ),
        ask(
          'My brother is a chef. He ___ in three countries so far.',
          'has worked',
          ['works', 'worked', 'is working'],
          '“So far” nghĩa là tính đến nay, dấu hiệu của hiện tại hoàn thành: has worked. Worked cắt đứt với hiện tại, trong khi anh ấy vẫn là đầu bếp. Works và is working không diễn tả số lần tính đến nay.',
        ),
        ask(
          'Câu nào dùng thì thống nhất?',
          'She was tired, so she went home.',
          [
            'She was tired, so she goes home.',
            'She is tired, so she went home tomorrow.',
            'She were tired, so she go home.',
          ],
          'Hai việc cùng nằm trong một câu chuyện quá khứ, nên was và went khớp nhau. Goes nhảy sang hiện tại. Went không đi với tomorrow, còn she were sai cả về chủ ngữ và động từ.',
        ),
        ask(
          'We got to the cinema at eight, but the film ___ ten minutes before.',
          'had started',
          ['has started', 'starts', 'was starting'],
          'Mốc là lúc đến rạp, tám giờ, và “ten minutes before” cho biết phim bắt đầu trước mốc đó, nên lùi thành had started. Has started gắn với hiện tại, was starting nói việc đang xảy ra đúng lúc đến.',
        ),
        ask(
          'When I was a child, I ___ milk, but now I drink it every day.',
          'hated',
          ['hate', 'have hated', 'am hating'],
          'Câu có hai thời gian. Phần “When I was a child” cần quá khứ đơn: hated. Phần “but now” mới chuyển sang hiện tại. Hate và have hated kéo dài đến bây giờ nên trái với vế sau.',
        ),
        ask(
          'Dịch câu: “Tôi biết Nam lâu rồi. Chúng tôi gặp nhau năm 2010.”',
          'I have known Nam for a long time. We met in 2010.',
          [
            'I know Nam for a long time. We met in 2010.',
            'I have known Nam for a long time. We have met in 2010.',
            'I knew Nam for a long time. We meet in 2010.',
          ],
          'Quen biết kéo dài đến nay dùng have known. Năm 2010 là thời điểm đã qua nên dùng met. Câu có “I know Nam for” bỏ mất ý kéo dài đến nay, còn have met không đi với năm cụ thể trong quá khứ.',
        ),
        ask(
          'Tomorrow I ___ Mai and tell her everything when she gets back.',
          'will call',
          ['called', 'have called', 'was calling'],
          'Tomorrow đặt vế chính trong tương lai nên dùng will call, còn vế when giữ hiện tại đơn gets. Called và was calling thuộc quá khứ. Have called nói việc đã làm rồi, không hợp với tomorrow.',
        ),
        ask(
          'Anna ___ dinner when I phoned, so she called me back after she had finished.',
          'was having',
          ['is having', 'has had', 'had'],
          'Cô ấy gọi lại sau khi ăn xong, tức là lúc tôi gọi bữa ăn đang dở, nên dùng was having. Had sẽ thành “tôi gọi rồi cô ấy mới ăn”, không hợp với phần sau. Is having và has had thuộc hiện tại.',
        ),
        ask(
          'Vì sao câu “I have cut my finger. I did it while I was cooking” chuyển từ have cut sang did?',
          'Vì câu sau kể chi tiết việc xảy ra lúc nào',
          ['Vì câu sau nói về thói quen', 'Vì hai câu liền nhau phải khác thì', 'Vì ngón tay đã khỏi rồi'],
          'Câu đầu báo tin có kết quả ở hiện tại. Khi kể rõ lúc nào và thế nào, tiếng Anh chuyển sang quá khứ đơn. Không có quy tắc nào bắt hai câu khác thì, và have cut cho biết vết thương vẫn còn.',
        ),
        ask(
          'Every time my grandmother visits us, she ___ cakes.',
          'brings',
          ['brought', 'is bringing', 'bring'],
          '“Every time” cùng với visits cho biết thói quen hiện tại, nên vế chính cũng dùng hiện tại đơn: brings, có -s vì chủ ngữ là she. Brought lệch thì với visits, còn bring thiếu -s.',
        ),
        ask(
          'Chọn đoạn viết đúng.',
          'I moved here in 2020. I have made many friends since then.',
          [
            'I have moved here in 2020. I made many friends since then.',
            'I moved here in 2020. I make many friends since then.',
            'I move here in 2020. I had made many friends since then.',
          ],
          'Năm 2020 là thời điểm đã qua nên dùng moved. “Since then” kéo từ lúc đó đến nay nên dùng have made. Have moved không đi với năm cụ thể, còn make và move không cho biết thời gian đúng.',
        ),
      ],
      tip: 'Giữ một thì nền, chỉ đổi thì khi thời gian đổi.',
    },
  ],
});
