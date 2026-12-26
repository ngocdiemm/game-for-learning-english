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
    {
      id: 'perfect-or-past',
      title: 'Hoàn thành hay quá khứ',
      english: 'Present perfect or past simple',
      goal: 'Bạn chọn đúng giữa have V3 và V2 dựa vào thời điểm, kết quả và dấu hiệu trong câu.',
      cards: [
        {
          title: 'Câu hỏi then chốt',
          text: `Tiếng Việt dùng “đã” cho cả hai thì, nên bạn cần tự hỏi: thời điểm đã <b>kết thúc và được nêu ra</b> chưa?
# Quá khứ đơn | Hiện tại hoàn thành
# nói lúc nào | không nói lúc nào
# chuyện đã đóng lại | còn dính đến bây giờ
# I lost my key last night. | I’ve lost my key.
> I saw that film in May. | Tôi xem phim đó hồi tháng Năm.
> I’ve seen that film. | Tôi xem phim đó rồi.`,
          check: ask(
            'She ___ her leg last month.',
            'broke',
            ['has broken', 'has broke', 'breaks'],
            'Last month là thời điểm đã kết thúc và được nêu rõ, nên dùng quá khứ đơn broke. Has broken không đi với mốc như vậy. Breaks là hiện tại.',
          ),
        },
        {
          title: 'Dấu hiệu thời gian',
          text: `Nhìn từ chỉ thời gian là cách nhanh nhất.
= yesterday, last..., ...ago, in 2010, when I was... + V2
= since..., so far, yet, ever, up to now + have / has + V3
> We met two days ago. | Chúng tôi gặp nhau hai ngày trước.
> We have met three times so far. | Đến giờ chúng tôi đã gặp nhau ba lần.
! We have met two days ago. | Ago luôn đi với quá khứ đơn: We met.
! When have you arrived? | When hỏi thời điểm: When did you arrive?`,
          check: ask(
            'When ___ this phone?',
            'did you buy',
            ['have you bought', 'you bought', 'did you bought'],
            'When hỏi một thời điểm cụ thể trong quá khứ nên dùng did và động từ nguyên mẫu. Have you bought không đi với when theo nghĩa này. “Did you bought” báo quá khứ hai lần.',
          ),
        },
        {
          title: 'Khoảng thời gian chưa hết',
          text: `Today, this week, this year có thể <b>chưa kết thúc</b>. Nếu còn đang trong khoảng đó, dùng hiện tại hoàn thành để đếm đến bây giờ.
> I’ve drunk three coffees today. | Hôm nay tôi uống ba ly cà phê rồi. (ngày chưa hết)
> I drank three coffees yesterday. | Hôm qua tôi uống ba ly cà phê.
This morning tùy lúc nói. Đang buổi sáng: I’ve seen Nam this morning. Đã sang chiều: I saw Nam this morning.`,
          check: ask(
            'This week is not over. So far I ___ two books this week.',
            'have read',
            ['am read', 'was reading', 'has read'],
            'Tuần chưa hết và so far nghĩa là “tính đến giờ”, nên dùng have và V3 read. I không đi với has. Was reading chỉ tả một lúc đang đọc dở trong quá khứ.',
          ),
        },
        {
          title: 'Mở chuyện rồi kể chi tiết',
          text: `Khi báo tin hoặc hỏi trải nghiệm, ta mở đầu bằng hiện tại hoàn thành. Khi kể chi tiết (lúc nào, ở đâu, với ai), ta <b>chuyển sang quá khứ đơn</b>.
> Have you ever been to Hue? | Bạn từng đến Huế chưa?
> Yes, I went there in 2019. It was lovely. | Rồi, tôi đến đó năm 2019. Rất đẹp.
! Yes, I have been there in 2019. | Đã nêu năm thì dùng went hoặc was.`,
          check: ask(
            '“Have you ever eaten snails?” “Yes, I ___ them in Hue last year.”',
            'ate',
            ['have eaten', 'have ate', 'eat'],
            'Câu hỏi hỏi trải nghiệm chung, nhưng câu trả lời có last year nên chuyển sang quá khứ đơn ate. Have eaten không đi với mốc đã kết thúc.',
          ),
        },
        {
          title: 'Còn sống, còn tiếp tục không',
          text: `Cùng có for nhưng nghĩa khác nhau.
> He has worked here for ten years. | Anh ấy làm ở đây mười năm rồi. (vẫn làm)
> He worked here for ten years. | Anh ấy từng làm ở đây mười năm. (đã nghỉ)
Người đã mất, việc đã đóng lại thì dùng quá khứ đơn.
> My grandmother wrote many letters. | Bà tôi đã viết nhiều thư. (bà đã mất)
Người Mỹ hay dùng quá khứ đơn với just, already, yet: Did you eat yet? Cả hai cách đều đúng.`,
          check: ask(
            'Anna ___ in Da Nang for six years. She moved to Hanoi in 2020.',
            'lived',
            ['has lived', 'has been living', 'lives'],
            'Anna đã chuyển đi năm 2020 nên sáu năm đó đã khép lại, dùng lived. Has lived nghĩa là bây giờ vẫn ở Đà Nẵng, trái với câu sau.',
          ),
        },
      ],
      story: {
        title: 'Chuyện mất vé',
        lines: [
          ['Nam: “I’<b>ve lost</b> my ticket!”', 'Nam: “Mình làm mất vé rồi!”'],
          [
            'Mai: “Oh no! When <b>did</b> you last <b>see</b> it?”',
            'Mai: “Ôi không! Lần cuối bạn thấy nó là khi nào?”',
          ],
          [
            'Nam: “I <b>had</b> it at the noodle shop an hour ago.”',
            'Nam: “Một tiếng trước mình còn có nó ở quán mì.”',
          ],
          ['Mai: “<b>Have</b> you <b>looked</b> in your coat?”', 'Mai: “Bạn tìm trong áo khoác chưa?”'],
          [
            'Nam: “Yes, I <b>have</b>. I <b>looked</b> there ten minutes ago.”',
            'Nam: “Rồi. Mình tìm trong đó mười phút trước.”',
          ],
          [
            'Mai: “Wait, I’<b>ve found</b> it. It’s on your hat!”',
            'Mai: “Khoan, mình thấy rồi. Nó ở trên mũ của bạn!”',
          ],
        ],
        checks: [
          ask(
            'Vì sao Nam mở đầu bằng “I’ve lost” mà không nói thời điểm?',
            'Vì điều quan trọng là bây giờ Nam không có vé',
            ['Vì Nam làm mất vé mỗi ngày', 'Vì Nam sắp làm mất vé', 'Vì lost không có dạng quá khứ đơn'],
            'Hiện tại hoàn thành báo tin và nhấn vào kết quả hiện tại. Đến khi Mai hỏi when, cả hai chuyển sang quá khứ đơn vì đã nói đến thời điểm cụ thể.',
          ),
          ask(
            'Vì sao Nam đổi từ “I have” sang “I looked” ở cùng một lượt nói?',
            'Vì có ten minutes ago chỉ thời điểm',
            ['Vì look không có V3', 'Vì câu thứ hai nói về tương lai', 'Vì câu ngắn luôn dùng have'],
            'Ten minutes ago nêu rõ lúc nào nên phải dùng quá khứ đơn. Look vẫn có V3 là looked, như trong câu hỏi của Mai: Have you looked?',
          ),
        ],
      },
      practice: [
        ask(
          'We ___ to the zoo last Sunday.',
          'went',
          ['have gone', 'have been', 'have went'],
          'Last Sunday là thời điểm đã kết thúc nên dùng V2 went. Have gone hay have been không đi với mốc cụ thể trong quá khứ. “Have went” còn sai cả dạng V3.',
        ),
        ask(
          'I ___ him since Monday.',
          'haven’t seen',
          ['didn’t saw', 'don’t see', 'haven’t saw'],
          'Since Monday kéo dài từ thứ Hai đến bây giờ, nên dùng haven’t và V3 seen. Don’t see là hiện tại đơn, không đi với since. Saw không đứng sau haven’t hay didn’t.',
        ),
        ask(
          'She ___ the door ten minutes ago.',
          'closed',
          ['has closed', 'has close', 'closes'],
          'Ago luôn đi với quá khứ đơn, vì nó chỉ một lúc cụ thể đã qua. Has closed chỉ dùng khi không nói thời điểm. Closes là thói quen hiện tại.',
        ),
        ask(
          '___ you ever ___ a horse?',
          'Have / ridden',
          ['Have / rode', 'Do / ridden', 'Has / ridden'],
          'Ever hỏi trải nghiệm trong đời nên dùng Have và V3 ridden. Rode là V2. You không đi với has, còn Do phải đi với động từ nguyên mẫu.',
        ),
        ask(
          'Tôi làm xong báo cáo tối qua. Phần nào sai trong câu: “I have finished my report last night.”?',
          'have finished',
          ['my report', 'last night', 'Không có phần nào sai'],
          'Last night nêu rõ thời điểm đã qua, nên động từ phải là finished. Đây là lỗi hay gặp vì chữ “đã... rồi” khiến người học nghĩ ngay đến have.',
        ),
        ask(
          'What time ___ this morning?',
          'did you get up',
          ['have you got up', 'you got up', 'did you got up'],
          'What time hỏi một điểm cụ thể nên dùng did và động từ nguyên mẫu get. Have you got up không trả lời được câu hỏi mấy giờ. “Did you got” báo quá khứ hai lần.',
        ),
        ask(
          'Tôi vẫn làm ở công ty này. Câu nào đúng?',
          'I have worked here for five years.',
          [
            'I worked here for five years.',
            'I have worked here five years ago.',
            'I work here since five years.',
          ],
          'Công việc vẫn tiếp tục nên dùng have worked với for. Worked một mình nghĩa là đã nghỉ. Ago không đi với have, còn since không đi với một khoảng như five years.',
        ),
        ask(
          '“Have you been to Ha Long?” “Yes, I ___ there with my family in 2017.”',
          'went',
          ['have been', 'have gone', 'go'],
          'Câu trả lời thêm chi tiết in 2017 nên chuyển sang quá khứ đơn. Have been chỉ dùng cho trải nghiệm không nêu lúc nào. Go là hiện tại nên không hợp.',
        ),
        ask(
          'My great-grandfather ___ this house. He died in 1980.',
          'built',
          ['has built', 'has build', 'builds'],
          'Cụ đã mất và chuyện đã khép lại nên dùng quá khứ đơn built. Has built gợi một việc còn nối với hiện tại của người làm. Builds là hiện tại.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tuần này tôi gặp Lan ba lần rồi.” (tuần chưa hết)',
          'I have met Lan three times this week.',
          [
            'I have meet Lan three times this week.',
            'I meet Lan three times this week already.',
            'I has met Lan three times this week.',
          ],
          'Tuần chưa hết và ta đếm đến lúc này nên dùng have cùng V3 met. Meet để nguyên mẫu thì không đứng sau have. I không đi với has.',
        ),
        ask(
          'Look! Somebody ___ the window. There is glass on the floor.',
          'has broken',
          ['breaks', 'has broke', 'have broken'],
          'Kính còn trên sàn là kết quả hiện tại, không ai nói lúc nào, nên dùng has broken. Somebody được tính là số ít nên không dùng have. Broke không đứng sau has.',
        ),
        ask(
          'Tìm câu SAI.',
          'When have you met your wife?',
          ['When did you meet your wife?', 'How long have you known your wife?', 'Have you met my wife?'],
          'When hỏi thời điểm đã qua nên cần did you meet. How long đo đến hiện tại nên đi với have. Have you met hỏi đã từng gặp chưa, không nói lúc nào.',
        ),
        ask(
          'Vì sao câu “Mai worked in a bank for two years.” cho biết Mai đã nghỉ?',
          'Quá khứ đơn cho thấy khoảng thời gian đó đã khép lại',
          ['For chỉ đi với việc đã nghỉ', 'Two years là khoảng thời gian ngắn', 'Work là động từ có quy tắc'],
          'Worked đặt cả hai năm trong quá khứ. Nếu Mai vẫn làm, câu sẽ là has worked. For dùng được với cả hai thì nên không quyết định ý nghĩa.',
        ),
        ask(
          'I ___ my wallet! I ___ it on the bus this morning, but now it isn’t in my bag.',
          'have lost / had',
          ['lose / have had', 'have lost / have had', 'have lose / had'],
          'Vế đầu báo kết quả hiện tại nên dùng have lost. Vế sau nói một lúc đã qua, đối lập với now, nên dùng had. Lose để nguyên mẫu không đứng sau have.',
        ),
      ],
      tip: 'Có thời điểm đã qua thì V2, không có thì nghĩ đến have V3.',
    },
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
  ],
});
