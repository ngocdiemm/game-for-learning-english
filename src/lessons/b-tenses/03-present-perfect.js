/* B.III: Hiện tại hoàn thành */
defineChapter('tenses', {
  id: 'present-perfect',
  title: 'Hiện tại hoàn thành',
  blurb: 'Nối chuyện quá khứ với hiện tại.',
  lessons: [
    {
      id: 'present-perfect',
      title: 'Have và V3',
      english: 'Present perfect: form and idea',
      goal: 'Bạn hiểu ý nghĩa của thì hiện tại hoàn thành và tạo được câu kể, câu phủ định, câu hỏi.',
      cards: [
        {
          title: 'Quá khứ dính với hiện tại',
          text: `Thì hiện tại hoàn thành nói về việc đã xảy ra nhưng <b>còn liên quan đến bây giờ</b>. Người nói quan tâm đến kết quả hoặc trải nghiệm, không nói xảy ra lúc nào. Tiếng Việt thường dùng “đã... rồi”.
> I have lost my key. | Tôi làm mất chìa khóa rồi. (bây giờ không vào nhà được)
> She has cleaned the room. | Cô ấy dọn phòng rồi. (bây giờ phòng sạch)
! I have lost my key yesterday. | Có yesterday thì dùng quá khứ đơn: I lost my key yesterday.`,
          check: ask(
            '“Tom has broken his arm.” cho biết điều gì rõ nhất?',
            'Bây giờ tay Tom vẫn đang bị gãy',
            ['Tom gãy tay vào hôm qua', 'Tom thường xuyên gãy tay', 'Tom sắp gãy tay'],
            'Has broken nối việc đã xảy ra với hiện tại: kết quả là bây giờ tay còn gãy. Câu không nói thời điểm nên không thể biết là hôm qua. Thói quen thì dùng hiện tại đơn.',
          ),
        },
        {
          title: 'Cách tạo câu',
          text: `Cần have hoặc has và <b>V3</b> (phân từ hai, dạng thứ ba của động từ).
= S + have / has + V3
# Chủ ngữ | Have | Viết tắt
# I, you, we, they | have | I’ve, we’ve
# he, she, it | has | he’s, she’s
> They have finished the test. | Họ làm xong bài kiểm tra rồi.
> He’s gone home. | Anh ấy về nhà rồi.
! She finished has the test. | Has đứng trước V3.
He’s có thể là he is hoặc he has. Sau nó là V3 như gone thì thường là he has.`,
          check: ask(
            'My sister ___ a new job.',
            'has found',
            ['have found', 'has find', 'is found'],
            'My sister là một người nên dùng has, và V3 của find là found. Have đi với I, you, we, they. “Has find” để động từ nguyên mẫu nên sai.',
          ),
        },
        {
          title: 'V3 trông như thế nào',
          text: `Động từ có quy tắc: V3 giống V2, đều có -ed. Động từ bất quy tắc phải học thuộc ba dạng.
# V | V2 | V3
# work | worked | worked
# buy | bought | bought
# come | came | come
# go | went | gone
# see | saw | seen
# eat | ate | eaten
! I have saw this film. | Sau have là V3: I have seen.`,
          check: ask(
            'We have ___ this film. It is very good.',
            'seen',
            ['saw', 'see', 'seeing'],
            'Sau have cần V3, mà ba dạng của see là see, saw, seen. Saw là V2, chỉ đứng một mình trong quá khứ đơn. See nguyên mẫu và seeing không đi sau have ở đây.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Have, has tự làm phủ định và câu hỏi, không cần do hay did.
= S + haven’t / hasn’t + V3
= Have / Has + S + V3?
> He hasn’t called me. | Anh ấy chưa gọi cho tôi.
> Have you eaten? Yes, I have. | Bạn ăn chưa? Rồi.
> What have you done? | Bạn đã làm gì vậy?
! Did you have eaten? | Đưa have lên trước chủ ngữ: Have you eaten?
! I don’t have finished. | Dùng haven’t: I haven’t finished.`,
          check: ask(
            'Chọn câu hỏi đúng cho câu “She has left.”',
            'Has she left?',
            ['Does she has left?', 'Did she has left?', 'Has she leave?'],
            'Câu có has nên chỉ cần đưa has lên trước she, V3 left giữ nguyên. Does và did không dùng khi đã có has giúp tạo thì. Leave chưa phải V3.',
          ),
        },
        {
          title: 'Ba cách dùng chính',
          text: `Cả ba cách đều nối quá khứ với hiện tại, và sẽ học kỹ ở các bài sau.
- Kết quả còn thấy bây giờ: I’ve lost my bag.
- Trải nghiệm trong đời: I’ve been to Hue.
- Việc kéo dài đến nay: I’ve lived here for years.
<b>Gone</b> và <b>been</b> khác nhau:
> Nam has gone to Hue. | Nam đi Huế rồi, còn ở đó.
> Nam has been to Hue. | Nam đã từng đến Huế, và đã về.`,
          check: ask(
            'Mẹ hỏi: “Where is Nam?” Nam đang trên đường đến chợ. Bạn trả lời: “He ___ to the market.”',
            'has gone',
            ['has been', 'has went', 'have gone'],
            'Nam chưa về nên dùng has gone. Has been nghĩa là đã đến và đã quay lại. Went là V2, không đứng sau has. He không đi với have.',
          ),
        },
      ],
      story: {
        title: 'Trước giờ mở cửa',
        lines: [
          [
            'The funfair opens in ten minutes, and the team is ready.',
            'Mười phút nữa hội chợ mở cửa, và cả đội đã sẵn sàng.',
          ],
          ['Minh <b>has turned</b> on all the lights.', 'Minh đã bật hết đèn.'],
          ['Anna and Lan <b>have cleaned</b> the seats.', 'Anna và Lan đã lau sạch các ghế.'],
          ['Tom <b>has made</b> fifty sandwiches.', 'Tom đã làm năm mươi cái bánh mì kẹp.'],
          [
            '“<b>Have</b> you <b>seen</b> my keys?” the manager asks.',
            '“Các bạn có thấy chìa khóa của tôi không?” người quản lý hỏi.',
          ],
          [
            '“No, we <b>haven’t</b>. <b>Have</b> you <b>looked</b> in your pocket?”',
            '“Không ạ. Anh đã xem trong túi áo chưa?”',
          ],
        ],
        checks: [
          ask(
            'Vì sao đoạn này dùng has turned, have cleaned, has made?',
            'Vì kết quả của các việc đó đang thấy ngay lúc này',
            [
              'Vì các việc đó xảy ra mỗi ngày',
              'Vì các việc đó đang làm dở',
              'Vì có nói rõ giờ làm từng việc',
            ],
            'Đèn đang sáng, ghế đang sạch, bánh đã có sẵn, nên đội mới sẵn sàng bây giờ. Không câu nào nói làm lúc mấy giờ. Nếu đang dở thì phải dùng be và V-ing.',
          ),
          ask(
            'Nếu chỉ có Anna lau ghế, câu thứ ba đổi thế nào?',
            'Anna has cleaned the seats.',
            ['Anna have cleaned the seats.', 'Anna has clean the seats.', 'Anna is cleaned the seats.'],
            'Anna là một người (she) nên have đổi thành has, còn V3 cleaned giữ nguyên. “Has clean” thiếu -ed. Is không ghép với V3 để nói Anna đã làm gì.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ my homework, so I can play now.',
          'have finished',
          ['has finished', 'have finish', 'am finished do'],
          'I đi với have, sau đó là V3 finished. Kết quả hiện tại là “I can play now”. Has chỉ dành cho he, she, it, còn finish thiếu -ed.',
        ),
        ask(
          'V3 của go là gì?',
          'gone',
          ['went', 'goed', 'going'],
          'Ba dạng của go là go, went, gone. Went là V2, dùng một mình trong quá khứ đơn. Going là V-ing. Go là động từ bất quy tắc nên không có “goed”.',
        ),
        ask(
          'He ___ me his new address.',
          'hasn’t given',
          ['hasn’t gave', 'haven’t given', 'doesn’t given'],
          'He đi với hasn’t, và V3 của give là given. Gave là V2 nên không đứng sau has. Doesn’t phải đi với động từ nguyên mẫu, không đi với given.',
        ),
        ask(
          '___ your parents arrived?',
          'Have',
          ['Has', 'Did', 'Are they'],
          'Your parents là hai người và arrived là V3, nên câu hỏi mở đầu bằng Have. Has dành cho một người. Did phải đi với arrive nguyên mẫu.',
        ),
        ask(
          '“Have you read this book?” Chọn câu trả lời ngắn đúng.',
          'Yes, I have.',
          ['Yes, I read.', 'Yes, I’ve.', 'Yes, I has.'],
          'Câu hỏi mở đầu bằng have nên trả lời ngắn bằng have. Trong câu trả lời ngắn khẳng định không viết tắt thành I’ve. Has không đi với I.',
        ),
        ask(
          'Phần nào sai trong câu: “Lan has wrote three emails.”?',
          'wrote',
          ['has', 'three', 'emails'],
          'Sau has cần V3, mà ba dạng của write là write, wrote, written. Wrote là V2 nên phải sửa thành written. Lan đi với has là đúng.',
        ),
        ask(
          'Câu phủ định của “They have paid.” là gì?',
          'They haven’t paid.',
          ['They don’t have paid.', 'They didn’t paid.', 'They haven’t pay.'],
          'Have ở đây giúp tạo thì nên tự thêm not thành haven’t, V3 paid giữ nguyên. Don’t have chỉ dùng khi have nghĩa là “có”. Pay chưa phải V3.',
        ),
        ask(
          'Trong câu “She’s bought a car.”, ’s là viết tắt của từ gì?',
          'has',
          ['is', 'was', 'does'],
          'Sau ’s là bought, một V3, và cô ấy là người mua, nên đây là she has bought. Nếu sau ’s là V-ing hoặc tính từ thì đó mới là is.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi quên tên anh ấy rồi.”',
          'I have forgotten his name.',
          ['I have forgot already name his.', 'I am forgotten his name.', 'I has forgotten his name.'],
          'Bây giờ tôi vẫn không nhớ, nên dùng have và V3 forgotten. Am không ghép với forgotten khi người nói là người quên. I không đi với has.',
        ),
        ask(
          'Anna is in Hue now. She will come back on Sunday. Câu nào đúng?',
          'Anna has gone to Hue.',
          ['Anna has been to Hue and come back.', 'Anna has went to Hue.', 'Anna have gone to Hue.'],
          'Anna vẫn đang ở Huế nên dùng has gone. Has been cho biết đã về, trái với tình huống. Went là V2, không đứng sau has.',
        ),
        ask(
          'Where ___ you ___ my glasses?',
          'have / put',
          ['did / putted', 'have / putted', 'has / put'],
          'You đi với have, và put có ba dạng giống nhau: put, put, put. “Putted” không tồn tại trong nghĩa này. Has chỉ dùng với he, she, it.',
        ),
        ask(
          'Tìm câu SAI.',
          'We have ate lunch.',
          ['We have eaten lunch.', 'We ate lunch at noon.', 'We haven’t eaten lunch.'],
          'Sau have cần V3 eaten, không phải V2 ate. Câu “We ate lunch at noon” đúng vì là quá khứ đơn, ate đứng một mình và có mốc giờ.',
        ),
        ask(
          'Vì sao nói “I have washed the car. Look!” mà không nói thời điểm?',
          'Vì người nói muốn chỉ kết quả hiện tại là xe sạch',
          ['Vì người nói rửa xe mỗi ngày', 'Vì người nói sắp rửa xe', 'Vì việc rửa xe đang diễn ra'],
          'Look cho thấy người nói muốn bạn nhìn chiếc xe sạch bây giờ. Hiện tại hoàn thành tập trung vào kết quả đó. Việc sắp làm hoặc đang làm cần một dạng khác.',
        ),
        ask(
          'The bus ___ and the children ___ on.',
          'has come / have got',
          ['have come / has got', 'has came / have got', 'has come / have get'],
          'The bus là một chiếc nên dùng has, the children là số nhiều nên dùng have. V3 của come vẫn là come, V3 của get là got. Came chỉ là V2.',
        ),
      ],
      tip: 'Have hoặc has, rồi V3, và luôn nghĩ đến bây giờ.',
    },
    {
      id: 'just-already-yet',
      title: 'Just, already, yet, ever',
      english: 'Just, already, yet, ever, never',
      goal: 'Bạn đặt đúng vị trí và dùng đúng nghĩa của just, already, yet, still, ever, never với hiện tại hoàn thành.',
      cards: [
        {
          title: 'Vừa mới và đã rồi',
          text: `<b>Just</b> nghĩa là vừa mới. <b>Already</b> nghĩa là đã rồi, thường là sớm hơn người ta nghĩ. Cả hai đứng giữa have và V3.
= S + have / has + just / already + V3
> The train has just left. | Tàu vừa mới đi.
> I’ve already paid. | Tôi trả tiền rồi.
- Already cũng có thể đứng cuối câu: I’ve paid already.
! I just have eaten. | Đặt just sau have: I have just eaten.`,
          check: ask(
            'Chọn câu đúng để nói “Mai vừa mới về đến nhà”.',
            'Mai has just come home.',
            ['Mai has come just home.', 'Mai have just come home.', 'Mai has just came home.'],
            'Just đứng giữa has và V3, và V3 của come là come. Mai là một người nên không dùng have. Came là V2, không đứng sau has.',
          ),
        },
        {
          title: 'Yet: chưa, và đã... chưa',
          text: `<b>Yet</b> đứng ở <b>cuối câu</b>, dùng trong câu phủ định và câu hỏi.
= S + haven’t / hasn’t + V3 + yet
= Have / Has + S + V3 + yet?
> I haven’t eaten yet. | Tôi chưa ăn.
> Has the show started yet? | Buổi diễn bắt đầu chưa?
! I have eaten yet. | Câu khẳng định dùng already: I have already eaten.
! I haven’t eaten already. | Nói “chưa” thì dùng yet.`,
          check: ask(
            'The film hasn’t started ___.',
            'yet',
            ['already', 'just', 'ever'],
            'Hasn’t là phủ định và chỗ trống ở cuối câu, nghĩa là “chưa”, nên dùng yet. Already dành cho câu khẳng định. Just và ever không đứng cuối câu như vậy.',
          ),
        },
        {
          title: 'Still: mãi vẫn chưa',
          text: `<b>Still</b> cũng có nghĩa “vẫn chưa”, nhưng nhấn mạnh rằng chờ đã lâu. Nó đứng <b>trước</b> haven’t, hasn’t.
= S + still + haven’t / hasn’t + V3
# Từ | Vị trí | Loại câu
# just | giữa have và V3 | khẳng định
# already | giữa hoặc cuối | khẳng định
# yet | cuối | phủ định, câu hỏi
# still | trước haven’t | phủ định
> He still hasn’t called. | Anh ấy mãi vẫn chưa gọi.`,
          check: ask(
            'It is ten o’clock and Nam ___ hasn’t arrived.',
            'still',
            ['yet', 'already', 'ever'],
            'Chỗ trống đứng ngay trước hasn’t và ý là mãi vẫn chưa, nên dùng still. Yet cùng nghĩa “chưa” nhưng đứng cuối câu. Already không hợp với phủ định này.',
          ),
        },
        {
          title: 'Trải nghiệm: ever và never',
          text: `<b>Ever</b> (đã từng) dùng để hỏi, <b>never</b> (chưa bao giờ) dùng trong câu khẳng định. Cả hai đứng trước V3.
= Have / Has + S + ever + V3?
= S + have / has + never + V3
> Have you ever seen snow? | Bạn đã bao giờ thấy tuyết chưa?
> I’ve never flown. | Tôi chưa bao giờ đi máy bay.
- Đếm số lần: once, twice, three times đứng cuối câu.
! I haven’t never flown. | Never đã phủ định, bỏ not.`,
          check: ask(
            'Tôi chưa bao giờ ăn món này. Câu nào đúng?',
            'I have never eaten this food.',
            [
              'I haven’t never eaten this food.',
              'I have ever eaten this food.',
              'I never have ate this food.',
            ],
            'Never tự mang nghĩa phủ định và đứng giữa have và V3. Thêm haven’t là phủ định hai lần. Ever không có nghĩa “chưa bao giờ” khi đứng một mình.',
          ),
        },
        {
          title: 'So sánh nhất và lần đầu',
          text: `Ever còn đi với so sánh nhất, và hiện tại hoàn thành đi sau “lần đầu tiên”.
= S + be + the best / worst... + N + S + have ever + V3
= This is the first time + S + have / has + V3
> This is the best cake I’ve ever eaten. | Đây là chiếc bánh ngon nhất tôi từng ăn.
> It’s the first time she has seen the sea. | Đây là lần đầu cô ấy thấy biển.
! This is the first time I eat it. | Dùng have eaten.`,
          check: ask(
            'This is the first time I ___ on a big wheel.',
            'have been',
            ['am', 'was', 'am being'],
            'Sau “This is the first time” dùng hiện tại hoàn thành, vì tính cả đời đến bây giờ. Am là dịch thẳng từ tiếng Việt. Was không khớp với is ở đầu câu.',
          ),
        },
      ],
      story: {
        title: 'Tin nhắn ở cổng',
        lines: [
          ['Lan: “I’ve <b>just</b> arrived. Where are you?”', 'Lan: “Mình vừa đến. Bạn ở đâu?”'],
          [
            'Tom: “I’m still on the bus. <b>Have</b> you <b>bought</b> the tickets <b>yet</b>?”',
            'Tom: “Mình vẫn trên xe buýt. Bạn mua vé chưa?”',
          ],
          ['Lan: “Yes, I’ve <b>already</b> bought two.”', 'Lan: “Rồi, mình mua hai vé rồi.”'],
          [
            'Tom: “Great! <b>Have</b> you <b>ever been</b> on a roller coaster?”',
            'Tom: “Tuyệt! Bạn đã bao giờ đi tàu lượn chưa?”',
          ],
          [
            'Lan: “No, <b>never</b>. This is the first time I’<b>ve come</b> here.”',
            'Lan: “Chưa bao giờ. Đây là lần đầu mình đến đây.”',
          ],
          [
            'Lan: “It’s eight now and you <b>still haven’t</b> arrived!”',
            'Lan: “Tám giờ rồi mà bạn vẫn chưa đến!”',
          ],
        ],
        checks: [
          ask(
            'Vì sao Tom dùng yet, còn Lan trả lời bằng already?',
            'Yet hợp với câu hỏi, already hợp với câu khẳng định',
            [
              'Yet dùng cho bạn bè, already dùng cho người lớn',
              'Yet nói về quá khứ, already nói về tương lai',
              'Yet đi với you, already đi với I',
            ],
            'Tom hỏi “mua chưa” nên đặt yet ở cuối câu hỏi. Lan xác nhận việc đã xong nên dùng already giữa have và V3. Chủ ngữ hay tuổi tác không ảnh hưởng.',
          ),
          ask(
            'Ở câu cuối, muốn đổi still thành yet thì viết thế nào?',
            'You haven’t arrived yet.',
            ['You yet haven’t arrived.', 'You have arrived yet.', 'You haven’t yet still arrived.'],
            'Still đứng trước haven’t, còn yet chuyển xuống cuối câu. Phải giữ haven’t vì yet không tự mang nghĩa phủ định. “Have arrived yet” là câu khẳng định dùng sai yet.',
          ),
        ],
      },
      practice: [
        ask(
          'Don’t clean the table. I ___ it.',
          'have already cleaned',
          ['have cleaned yet', 'already have clean', 'has already cleaned'],
          'Việc đã xong rồi nên không cần làm nữa, dùng already giữa have và V3. Yet không dùng trong câu khẳng định. I không đi với has.',
        ),
        ask(
          'Have you finished your homework ___?',
          'yet',
          ['ever', 'still', 'never'],
          'Câu hỏi “làm xong chưa” có yet ở cuối câu. Ever hỏi về trải nghiệm và đứng trước V3. Still và never không đứng ở vị trí cuối này.',
        ),
        ask(
          'Have you ___ eaten Japanese food?',
          'ever',
          ['yet', 'still', 'once ago'],
          'Câu hỏi về trải nghiệm trong đời dùng ever, đứng trước V3 eaten. Yet phải ở cuối câu. Still không đứng ở vị trí này trong câu hỏi về trải nghiệm.',
        ),
        ask(
          'She is full because she ___ lunch.',
          'has just had',
          ['just has had yet', 'have just had', 'has just have'],
          'She đi với has, just đứng sau has, rồi đến V3 của have là had. “Has just have” để nguyên mẫu nên sai. Yet không dùng trong câu khẳng định.',
        ),
        ask(
          'Bạn muốn giữ từ never. Phần nào phải sửa trong câu: “I haven’t never met your brother.”?',
          'haven’t',
          ['never', 'met', 'your brother'],
          'Never đã có nghĩa phủ định, nên phải dùng have: I have never met. Để cả haven’t lẫn never là phủ định hai lần. Met là V3 đúng của meet.',
        ),
        ask(
          'Chọn câu dịch đúng: “Bố tôi chưa về nhà.”',
          'My father hasn’t come home yet.',
          [
            'My father hasn’t come home already.',
            'My father hasn’t came home yet.',
            'My father yet hasn’t come home.',
          ],
          'Chữ “chưa” tương ứng với hasn’t và yet ở cuối câu. V3 của come là come, không phải came. Already dùng khi việc đã xong.',
        ),
        ask(
          'I sent him an email on Monday. Today is Friday and he ___.',
          'still hasn’t answered',
          ['hasn’t still answered it already', 'still has answered', 'yet hasn’t answered'],
          'Chờ từ thứ Hai đến thứ Sáu mà chưa có trả lời, nên dùng still trước hasn’t để nhấn mạnh. Yet phải đứng cuối câu. “Still has answered” mất nghĩa phủ định.',
        ),
        ask(
          'This is the worst hotel I have ___ stayed in.',
          'ever',
          ['never', 'just', 'since'],
          'Sau so sánh nhất the worst, ta dùng have ever và V3 với nghĩa “từng”. Never làm câu vô lý, vì bạn đang nói về khách sạn đã ở. Just nghĩa là vừa mới, không hợp với so sánh nhất.',
        ),
        ask(
          'It’s the first time Nam ___ dinner for his family.',
          'has cooked',
          ['cooks', 'is cooking', 'cook'],
          'Cụm “It’s the first time” đi với hiện tại hoàn thành, và Nam đi với has. Cooks và is cooking là lỗi dịch thẳng từ “lần đầu tiên Nam nấu”.',
        ),
        ask(
          'Tìm câu SAI.',
          'They have arrived yet.',
          ['They haven’t arrived yet.', 'Have they arrived yet?', 'They have already arrived.'],
          'Yet chỉ dùng trong câu phủ định và câu hỏi. Trong câu khẳng định phải đổi thành already. Ba câu còn lại đặt từ đúng loại câu và đúng vị trí.',
        ),
        ask(
          'I have visited Da Lat ___. The first time was in 2018 and the second was last year.',
          'twice',
          ['ever', 'two time', 'second'],
          'Có hai lần, năm 2018 và năm ngoái, nên dùng twice ở cuối câu. “Two time” thiếu -s và thường được thay bằng twice. Ever không cho biết số lần.',
        ),
        ask(
          '“Have you ever broken a bone?” Chọn câu trả lời đúng.',
          'No, I never have.',
          ['No, I ever haven’t.', 'No, I haven’t never.', 'No, I didn’t never.'],
          'Trả lời ngắn có thể dùng never với have, trong đó never đứng trước have. Hai từ phủ định đi cùng nhau như haven’t never là sai. Ever không đứng trước haven’t.',
        ),
        ask(
          'The floor is wet because Mai ___ it.',
          'has just washed',
          ['has washed yet', 'has just wash', 'have just washed'],
          'Sàn còn ướt nghĩa là Mai vừa mới lau, dùng has just và V3 washed. Mai là một người nên không dùng have. Yet không hợp với câu khẳng định.',
        ),
        ask(
          'Vì sao câu “Has she ever lived in Hue?” dùng ever?',
          'Để hỏi có lúc nào trong đời cô ấy từng sống ở Huế',
          [
            'Để hỏi cô ấy vừa mới đến Huế phải không',
            'Để hỏi cô ấy sắp chuyển đến Huế chưa',
            'Để hỏi cô ấy sống ở Huế bao lâu',
          ],
          'Ever nghĩa là “vào bất cứ lúc nào từ trước đến nay”, nên câu hỏi về trải nghiệm. Vừa mới là just. Hỏi bao lâu thì dùng how long.',
        ),
      ],
      tip: 'Just, already đứng giữa; yet đứng cuối; still đứng trước haven’t.',
    },
    {
      id: 'since-for',
      title: 'Since và for',
      english: 'Present perfect with since and for',
      goal: 'Bạn nói được một việc đã kéo dài bao lâu đến bây giờ bằng since, for và how long.',
      cards: [
        {
          title: 'Từ trước đến giờ vẫn còn',
          text: `Tiếng Việt nói “Tôi sống ở đây được năm năm”, động từ không đổi. Tiếng Anh dùng <b>hiện tại hoàn thành</b> khi việc bắt đầu trong quá khứ và bây giờ vẫn còn.
> I have lived here for five years. | Tôi sống ở đây được năm năm rồi.
> She has known Tom since 2015. | Cô ấy quen Tom từ năm 2015.
! I live here for five years. | Hiện tại đơn không diễn tả “được bao lâu rồi”.
! I am knowing Tom since 2015. | Dùng have known.`,
          check: ask(
            'We ___ each other since 2018, and we are still good friends.',
            'have known',
            ['know', 'are knowing', 'has known'],
            'Tình bạn bắt đầu năm 2018 và bây giờ vẫn còn, nên dùng have và V3 known. Know dịch thẳng tiếng Việt nhưng không đi với since 2018. We không đi với has.',
          ),
        },
        {
          title: 'For hay since',
          text: `<b>For</b> đi với một khoảng dài bao lâu. <b>Since</b> đi với điểm bắt đầu.
= S + have / has + V3 + for + khoảng thời gian
= S + have / has + V3 + since + mốc bắt đầu
# for (khoảng) | since (mốc)
# for two hours | since two o’clock
# for a week | since Monday
# for ten years | since 2015
# for a long time | since last summer`,
          check: ask(
            'Lan has worked here ___ three months.',
            'for',
            ['since', 'from', 'in the'],
            'Three months là một khoảng dài bao lâu nên dùng for. Since cần một mốc bắt đầu như March hay last Monday. From là dịch thẳng chữ “từ”, không hợp ở đây.',
          ),
        },
        {
          title: 'Since với một câu nhỏ',
          text: `Sau since có thể là cả một mệnh đề, tức là một cụm có chủ ngữ và động từ. Động từ trong đó dùng quá khứ đơn vì là điểm bắt đầu.
= S + have / has + V3 + since + S + V2
> I have liked music since I was a child. | Tôi thích nhạc từ khi còn nhỏ.
> He has been happy since he moved here. | Anh ấy vui từ khi chuyển đến đây.
! I have liked music since I am a child. | Điểm bắt đầu đã qua: since I was.`,
          check: ask(
            'She has had this bag since she ___ at school.',
            'was',
            ['is', 'has', 'were'],
            'Since mở đầu điểm bắt đầu trong quá khứ, nên động từ sau nó là quá khứ đơn. She đi với was. Is trái với mốc đã qua, còn were dành cho số nhiều.',
          ),
        },
        {
          title: 'Hỏi bao lâu và phủ định',
          text: `Hỏi khoảng thời gian bằng <b>how long</b>.
= How long + have / has + S + V3?
> How long have you had this phone? | Bạn dùng chiếc điện thoại này bao lâu rồi?
Phủ định cho biết lần cuối cách đây bao lâu.
> I haven’t seen him for two years. | Hai năm rồi tôi chưa gặp anh ấy.
> I haven’t eaten since this morning. | Từ sáng đến giờ tôi chưa ăn.
! How long do you know Lan? | Dùng How long have you known Lan?`,
          check: ask(
            'How long ___ married?',
            'have they been',
            ['are they', 'they have been', 'did they been'],
            'Hỏi bao lâu tính đến bây giờ cần have, đảo lên trước they, rồi V3 been. Are they là hiện tại nên không đo được thời gian đã qua. Did không đi với been.',
          ),
        },
        {
          title: 'Việc chớp nhoáng và lỗi hay gặp',
          text: `Buy, come, leave, start, die, marry xảy ra trong chốc lát, không “kéo dài” được. Hãy đổi sang từ chỉ trạng thái.
# Việc chớp nhoáng | Trạng thái kéo dài
# buy | have had
# come | have been here
# die | have been dead
! I have bought this bike for a year. | Sửa: I have had this bike for a year.
! since five years | Khoảng thời gian dùng for five years.
! I have come here a year ago. | Ago dùng quá khứ đơn: I came here a year ago.`,
          check: ask(
            'Chọn câu đúng để nói “Tôi mua xe này được hai năm rồi”.',
            'I have had this car for two years.',
            [
              'I have bought this car for two years.',
              'I have this car since two years.',
              'I bought this car since two years.',
            ],
            'Buy xảy ra trong chốc lát nên không đi với for two years, phải đổi thành trạng thái sở hữu have had. Two years là khoảng thời gian nên không dùng since.',
          ),
        },
      ],
      story: {
        title: 'Người giữ vòng quay',
        lines: [
          [
            'Mr. Hai <b>has worked</b> at the funfair <b>for</b> thirty years.',
            'Ông Hải làm việc ở hội chợ được ba mươi năm rồi.',
          ],
          [
            'He <b>has looked</b> after the big wheel <b>since</b> he <b>was</b> a young man.',
            'Ông chăm sóc vòng quay lớn từ khi còn là thanh niên.',
          ],
          [
            '“<b>How long have</b> you <b>had</b> this old hat?” I asked.',
            '“Ông có chiếc mũ cũ này bao lâu rồi?” tôi hỏi.',
          ],
          ['“<b>Since</b> my first day here,” he said.', '“Từ ngày đầu tiên ông đến đây,” ông nói.'],
          ['He <b>hasn’t taken</b> a holiday <b>for</b> two years.', 'Hai năm rồi ông chưa nghỉ phép.'],
          [
            'Everybody here <b>has known</b> him <b>for</b> a long time.',
            'Mọi người ở đây đều quen ông từ lâu.',
          ],
        ],
        checks: [
          ask(
            'Câu đầu tiên cho biết điều gì về ông Hải?',
            'Bây giờ ông vẫn làm ở hội chợ',
            ['Ông đã nghỉ việc sau ba mươi năm', 'Ông sẽ làm thêm ba mươi năm', 'Ông ba mươi tuổi'],
            'Has worked for thirty years nối quá khứ với hiện tại, nên việc vẫn tiếp tục. Nếu ông đã nghỉ, câu phải là quá khứ đơn: He worked there for thirty years.',
          ),
          ask(
            'Vì sao câu thứ hai viết “since he was” mà không viết “since he has been”?',
            'Vì đó là điểm bắt đầu đã nằm trong quá khứ',
            [
              'Vì he không bao giờ đi với has',
              'Vì since luôn đi với for',
              'Vì ông Hải vẫn còn là thanh niên',
            ],
            'Thời thanh niên là mốc bắt đầu, đã qua rồi, nên dùng quá khứ đơn was. Phần kéo dài đến nay nằm ở has looked. He vẫn đi với has bình thường.',
          ),
        ],
      },
      practice: [
        ask(
          'I have lived in this house ___ 2012.',
          'since',
          ['for', 'in', 'ago'],
          '2012 là mốc bắt đầu nên dùng since. For cần một khoảng như ten years. In 2012 đi với quá khứ đơn, không đi với have lived theo nghĩa kéo dài đến nay.',
        ),
        ask(
          'They have been here ___ two hours.',
          'for',
          ['since', 'from', 'during the'],
          'Two hours cho biết dài bao lâu nên dùng for. Since phải đi với một mốc như two o’clock. From không dùng để nói khoảng thời gian tính đến nay.',
        ),
        ask(
          'He ___ in this school since last September.',
          'has been',
          ['is', 'have been', 'be'],
          'Since last September tính từ mốc đó đến bây giờ, nên dùng has been. Is chỉ nói về lúc này, không đi với since. He không đi với have.',
        ),
        ask(
          'Nhóm nào đều đi với since?',
          'Monday, 2010, last week',
          ['two days, a year, an hour', 'Monday, a month, 2010', 'a long time, last week, ten minutes'],
          'Since cần mốc bắt đầu: Monday, 2010 và last week đều là mốc. A month, a long time, two days là khoảng dài bao lâu, phải đi với for.',
        ),
        ask(
          'Dì tôi làm giáo viên được mười năm rồi. Phần nào sai trong câu: “My aunt has been a teacher since ten years.”?',
          'since',
          ['has been', 'a teacher', 'ten years'],
          'Ten years là khoảng thời gian nên phải dùng for. Người Việt hay nhầm vì “từ mười năm nay” có chữ “từ”. Has been đúng vì cô ấy vẫn là giáo viên.',
        ),
        ask(
          'Chọn câu dịch đúng: “Bạn học tiếng Anh ở trường này bao lâu rồi?”',
          'How long have you studied English at this school?',
          [
            'How long do you study English at this school since?',
            'How long you have studied English at this school?',
            'How long are you study English at this school?',
          ],
          '“Bao lâu rồi” tính đến hiện tại nên cần have, đứng trước you, rồi V3 studied. Để you trước have là trật tự câu kể. Are không đi với study nguyên mẫu.',
        ),
        ask(
          'I ___ to the cinema for a year.',
          'haven’t been',
          ['don’t go', 'am not', 'haven’t went'],
          'Một năm nay chưa đi, tính đến bây giờ, nên dùng haven’t và V3 been. Hiện tại đơn không diễn tả khoảng kéo dài này. Went là V2 nên không đứng sau haven’t.',
        ),
        ask(
          'Minh has played the piano since he ___ six.',
          'was',
          ['is', 'has', 'were'],
          'Lúc sáu tuổi là điểm bắt đầu trong quá khứ, nên sau since dùng was. Is nghĩa là bây giờ mới sáu tuổi. Tuổi đi với be, không đi với has.',
        ),
        ask(
          'Tìm câu SAI.',
          'She has arrived here for three days.',
          [
            'She has been here for three days.',
            'She came here three days ago.',
            'She has been here since Friday.',
          ],
          'Arrive xảy ra trong chốc lát nên không kéo dài ba ngày được. Muốn nói đã ở đây ba ngày, dùng has been here. Came với three days ago thì đúng.',
        ),
        ask(
          'Câu nào cùng nghĩa với “I started this job in May, and I still have it.”?',
          'I have had this job since May.',
          ['I had this job in May.', 'I have this job for May.', 'I have started this job for May.'],
          'Công việc bắt đầu tháng Năm và bây giờ vẫn còn, nên dùng have had với since. Had một mình nghe như đã nghỉ việc. For không đi với một mốc như May.',
        ),
        ask(
          'Hai năm rồi tôi chưa gặp Anna. Câu nào đúng?',
          'I haven’t seen Anna for two years.',
          [
            'I haven’t seen Anna since two years.',
            'I don’t see Anna two years.',
            'I haven’t saw Anna for two years.',
          ],
          'Two years là khoảng thời gian nên đi với for, và V3 của see là seen. Since cần một mốc. Hiện tại đơn không nói được khoảng thời gian đã qua.',
        ),
        ask(
          'Her grandfather ___ since 2016.',
          'has been dead',
          ['has died', 'is dead', 'was died'],
          'Die xảy ra trong chốc lát nên không đi với since 2016, phải dùng trạng thái has been dead. Is chỉ nói về lúc này. “Was died” không tồn tại, vì die không ghép với was.',
        ),
        ask(
          'Tom ___ in Hue for three years. He left in 2015 and now lives in Hanoi.',
          'lived',
          ['has lived', 'lives', 'has live'],
          'Tom đã rời Huế năm 2015 nên ba năm đó đã kết thúc, dùng quá khứ đơn. For không luôn đi với hoàn thành. Has lived sẽ có nghĩa Tom vẫn sống ở Huế.',
        ),
        ask(
          'I have ___ this watch ___ my birthday last year.',
          'had / since',
          ['bought / for', 'had / for', 'have / since'],
          'My birthday last year là mốc nên dùng since. Trạng thái có đồng hồ kéo dài đến nay dùng have had. Buy xảy ra trong chốc lát, không kéo dài được.',
        ),
      ],
      tip: 'For cộng khoảng dài, since cộng điểm bắt đầu.',
    },
  ],
});
