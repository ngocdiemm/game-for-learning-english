/* C.VII: Cụm động từ và mẫu động từ */
defineChapter('structures', {
  id: 'phrasal-verbs',
  title: 'Cụm động từ',
  blurb: 'Động từ đi với tiểu từ, với hai tân ngữ và các mẫu câu theo sau.',
  lessons: [
    {
      id: 'phrasal-basics',
      title: 'Cụm động từ là gì?',
      english: 'Phrasal verbs: basics',
      goal: 'Bạn nhận ra cụm động từ, hiểu nghĩa cả cụm và chia đúng động từ trong cụm.',
      cards: [
        {
          title: 'Hai từ, một nghĩa',
          text: `<b>Cụm động từ</b> (phrasal verb) gồm động từ và một từ nhỏ như up, off, on. Từ nhỏ đó gọi là <b>tiểu từ</b>. Cả cụm mang một nghĩa chung.
= động từ + tiểu từ
> I get up at six. | Tôi thức dậy lúc sáu giờ.
> The bus broke down. | Xe buýt bị hỏng.
- Break là “làm vỡ”, nhưng <b>break down</b> là “hỏng máy”. Đừng dịch từng từ.`,
          check: ask(
            'Trong câu “Our car broke down on the way home”, broke down nghĩa là gì?',
            'bị hỏng máy',
            ['bị vỡ kính', 'rơi xuống dốc', 'chạy chậm lại'],
            'Broke down là quá khứ của break down, một cụm mang nghĩa “hỏng máy, ngừng chạy”. Dịch riêng break là vỡ và down là xuống sẽ ra nghĩa sai. Nghĩa nằm ở cả cụm.',
          ),
        },
        {
          title: 'Chia động từ, giữ tiểu từ',
          text: `Khi đổi thì, chỉ <b>động từ</b> thay đổi. Tiểu từ luôn giữ nguyên.
# Dạng | wake up | give up
# he, she, it | wakes up | gives up
# V2 (quá khứ) | woke up | gave up
# V3 (phân từ hai) | woken up | given up
# V-ing | waking up | giving up
> She woke up late yesterday. | Hôm qua cô ấy dậy muộn.
! She wake upped late. | Đuôi quá khứ không gắn vào up. Sửa: woke up.`,
          check: ask(
            'Last night I ___ at 3 a.m. because of the rain.',
            'woke up',
            ['wake up', 'wake upped', 'waked upped'],
            'Last night là mốc quá khứ, nên động từ wake phải chuyển sang V2 là woke. Tiểu từ up không bao giờ thêm đuôi, vì vậy “wake upped” sai. “Wake up” chưa thể hiện quá khứ.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Dùng trợ động từ như với mọi động từ thường, rồi giữ nguyên cả cụm.
= S + don’t/doesn’t/didn’t + V + tiểu từ
= Do/Does/Did + S + V + tiểu từ?
> He didn’t give up. | Anh ấy đã không bỏ cuộc.
> What time did you get up? | Bạn dậy lúc mấy giờ?
! Did you got up early? | Sau did dùng động từ nguyên dạng. Sửa: Did you get up early?`,
          check: ask(
            'Câu phủ định đúng của “The plane took off on time” là gì?',
            'The plane didn’t take off on time.',
            [
              'The plane didn’t took off on time.',
              'The plane took not off on time.',
              'The plane doesn’t took off on time.',
            ],
            'Took off là quá khứ của take off, nên câu phủ định cần didn’t và động từ nguyên dạng: didn’t take off. “Didn’t took” đánh dấu quá khứ hai lần. Not cũng không chen vào giữa cụm.',
          ),
        },
        {
          title: 'Có hay không có tân ngữ',
          text: `Có cụm <b>không cần</b> tân ngữ (O), có cụm <b>phải có</b> tân ngữ.
# Không có O | Có O
# get up: thức dậy | turn on sth: bật
# break down: hỏng máy | put on sth: mặc vào
# grow up: lớn lên | look for sth: tìm
> I grew up in Hue. | Tôi lớn lên ở Huế.
> She put on her coat. | Cô ấy mặc áo khoác vào.
- <b>Sth</b> là something (vật), <b>sb</b> là somebody (người).`,
          check: ask(
            'Câu nào đúng?',
            'I grew up in a small town.',
            ['I grew up my small town.', 'I was grew up in a small town.', 'I grew in up a small town.'],
            'Grow up nghĩa là lớn lên, không đi với tân ngữ, nên nơi chốn cần giới từ in: in a small town. “Was grew up” thừa was. Tiểu từ up phải đứng ngay sau grew.',
          ),
        },
        {
          title: 'Một cụm, nhiều nghĩa',
          text: `Nhiều cụm có hơn một nghĩa. Hãy nhìn cả câu để hiểu.
> The plane took off at nine. | Máy bay cất cánh lúc chín giờ.
> He took off his shoes. | Anh ấy cởi giày.
> Please turn down the music. | Làm ơn vặn nhỏ nhạc.
> She turned down the job. | Cô ấy từ chối công việc đó.
Đổi tiểu từ là đổi nghĩa: <b>look for</b> là tìm, <b>look after</b> là chăm sóc.
! I am finding my keys. | Đang tìm thì nói: I am looking for my keys.`,
          check: ask(
            'Grandma is ill, so I’m staying at home to look ___ her.',
            'after',
            ['for', 'up', 'at'],
            'Bà bị ốm nên người nói ở nhà để chăm sóc: look after. Look for là tìm, look at là nhìn. Look up là tra cứu. Cùng động từ look, tiểu từ quyết định nghĩa của cả cụm.',
          ),
        },
      ],
      story: {
        title: 'Vòng quay dừng lại',
        lines: [
          [
            'Last Saturday Mai <b>got up</b> early and went to the funfair with Tom.',
            'Thứ Bảy tuần trước Mai dậy sớm và đi công viên với Tom.',
          ],
          ['They <b>got on</b> the big wheel at seven.', 'Họ lên vòng quay lớn lúc bảy giờ.'],
          ['Suddenly the wheel <b>broke down</b>.', 'Đột nhiên vòng quay bị hỏng.'],
          [
            'Mai <b>looked for</b> her phone, but it was in the car.',
            'Mai tìm điện thoại, nhưng nó ở trong xe.',
          ],
          [
            '“Don’t worry,” said Tom. “They won’t <b>give up</b>.”',
            '“Đừng lo,” Tom nói. “Họ sẽ không bỏ cuộc đâu.”',
          ],
          [
            'Ten minutes later the lights <b>came on</b> and the wheel moved again.',
            'Mười phút sau đèn sáng lên và vòng quay lại chạy.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu 5 dùng “give up” chứ không phải “gave up”?',
            'Vì sau won’t động từ ở nguyên dạng.',
            [
              'Vì give up không có dạng quá khứ.',
              'Vì chủ ngữ they là số nhiều.',
              'Vì up đã mang nghĩa quá khứ.',
            ],
            'Won’t là will not, và sau will luôn là động từ nguyên dạng, nên cụm giữ là give up. Give up vẫn có quá khứ là gave up. Tiểu từ up không cho biết thời gian.',
          ),
          ask(
            'Trong câu 4, nếu thay “looked for” bằng “looked after” thì câu nghĩa là gì?',
            'Mai chăm sóc điện thoại.',
            ['Mai tìm điện thoại sau đó.', 'Mai nhìn vào điện thoại.', 'Mai tìm thấy điện thoại.'],
            'Look for là tìm, còn look after là chăm sóc, trông nom. Chỉ đổi tiểu từ mà nghĩa cả câu đổi hẳn. After ở đây không có nghĩa “sau đó”, vì nó là một phần của cụm.',
          ),
        ],
      },
      practice: [
        ask(
          'I usually ___ at six and have breakfast at half past six.',
          'get up',
          ['get down', 'get upped', 'getting up'],
          'Usually và chủ ngữ I cho biết đây là hiện tại đơn, nên dùng get up, nghĩa là thức dậy. Get down là cúi hoặc xuống thấp. “Getting up” thiếu be nên không làm động từ chính được.',
        ),
        ask(
          'Trong “Don’t give up!”, give up nghĩa là gì?',
          'bỏ cuộc',
          ['đưa lên cao', 'tặng quà', 'trả lại đồ'],
          'Give up là một cụm mang nghĩa “bỏ cuộc, thôi cố gắng”. Dịch riêng give là đưa và up là lên sẽ ra “đưa lên cao”, sai hoàn toàn. Câu này dùng để động viên người khác.',
        ),
        ask(
          'She always ___ early on weekdays.',
          'wakes up',
          ['wake ups', 'wake up', 'waking up'],
          'Chủ ngữ she và always cho biết cần hiện tại đơn có -s. Đuôi -s gắn vào động từ wake, không gắn vào tiểu từ, nên “wake ups” sai. “Waking up” thiếu is.',
        ),
        ask(
          'It’s cold outside. ___ your coat before you go.',
          'Put on',
          ['Put off', 'Take off', 'Turn on'],
          'Trời lạnh và sắp ra ngoài nên cần mặc áo vào: put on. Take off là cởi ra, ngược nghĩa. Put off là hoãn lại. Turn on chỉ dùng cho đèn và máy móc, không dùng cho quần áo.',
        ),
        ask(
          'Our bus ___ on the motorway, so we were two hours late.',
          'broke down',
          ['breaked down', 'broke up', 'break downed'],
          'Xe hỏng nên đến muộn, vậy cần break down ở quá khứ: broke down. Break là động từ bất quy tắc nên không có “breaked”. Break up là chia tay, không nói về xe.',
        ),
        ask(
          'Phần nào sai trong câu: “Did your flight took off on time?”',
          'took off',
          ['Did', 'your flight', 'on time'],
          'Did đã mang dấu quá khứ, nên động từ sau đó phải ở nguyên dạng: Did your flight take off on time? “Took” lặp lại quá khứ lần nữa. Các phần còn lại đều đúng.',
        ),
        ask(
          'Câu nào đúng?',
          'He has given up smoking.',
          ['He has gave up smoking.', 'He has give up smoking.', 'He has given upped smoking.'],
          'Sau has cần V3 của give là given, còn up giữ nguyên: has given up. “Gave” là V2 nên không đi sau has. Tiểu từ không bao giờ thêm -ed.',
        ),
        ask(
          'Dịch câu: “Tôi đang tìm vé của tôi.”',
          'I’m looking for my ticket.',
          ['I’m looking after my ticket.', 'I’m finding for my ticket.', 'I looking for my ticket.'],
          'Đang tìm là be looking for. Look after là trông nom, còn find là tìm thấy và không đi với for. Câu “I looking for” thiếu am, lỗi thường gặp ở thì tiếp diễn.',
        ),
        ask(
          'Tom grew ___ in London, but now he lives in Da Nang.',
          'up',
          ['on', 'off', 'out'],
          'But now he lives cho biết vế đầu nói về tuổi thơ: grow up nghĩa là lớn lên. Các tiểu từ on, off, out ghép với grow ở đây không tạo ra nghĩa “lớn lên ở một nơi”.',
        ),
        ask(
          'Trong “She turned down the job because the pay was low”, turned down nghĩa là gì?',
          'từ chối',
          ['vặn nhỏ', 'xin nghỉ', 'đi xuống'],
          'Tân ngữ là the job và lý do là lương thấp, nên turned down nghĩa là từ chối. Turn down chỉ có nghĩa “vặn nhỏ” khi đi với nhạc, tivi hoặc lò sưởi. Nghĩa phụ thuộc vào cả câu.',
        ),
        ask(
          'Câu hỏi đúng cho câu trả lời “At seven” là gì?',
          'What time did you wake up?',
          ['What time did you woke up?', 'What time you woke up?', 'What time do you woke up?'],
          'Câu hỏi quá khứ có did đứng trước chủ ngữ và động từ nguyên dạng: did you wake up. “Did you woke” chia quá khứ hai lần. “What time you woke up” thiếu trợ động từ.',
        ),
        ask(
          'Câu nào dùng take off với nghĩa “cất cánh”?',
          'Our plane took off in the rain.',
          [
            'Tom took off his wet jacket.',
            'Please take off your shoes here.',
            'She took off her hat and sat down.',
          ],
          'Chủ ngữ là our plane và sau took off không có tân ngữ, nên nghĩa là cất cánh. Ba câu kia đều có tân ngữ là đồ mặc trên người, vì vậy take off nghĩa là cởi ra.',
        ),
        ask(
          'Vì sao câu “He growed up in Hue” sai?',
          'Vì quá khứ của grow là grew.',
          ['Vì grow up phải có tân ngữ.', 'Vì phải đổi up thành upped.', 'Vì trước grow cần có was.'],
          'Grow là động từ bất quy tắc: grow, grew, grown, nên câu đúng là He grew up in Hue. Grow up không cần tân ngữ. Tiểu từ up giữ nguyên và không cần thêm was.',
        ),
        ask(
          'The music is too loud. Could you ___?',
          'turn it down',
          ['turn it up', 'turn it off down', 'put it on'],
          'Nhạc quá to nên cần vặn nhỏ: turn down. Turn up là vặn to, ngược ý. Put on là bật nhạc lên hoặc mặc vào. Mỗi cụm chỉ có một tiểu từ, nên “turn off down” sai.',
        ),
      ],
      tip: 'Học cả cụm như một từ mới. Chỉ chia động từ, còn tiểu từ đứng yên.',
    },
    {
      id: 'separable',
      title: 'Cụm tách được',
      english: 'Separable phrasal verbs',
      goal: 'Bạn đặt đúng vị trí tân ngữ trong các cụm như turn on, pick up, put away.',
      cards: [
        {
          title: 'Tân ngữ đứng ở hai chỗ',
          text: `Với <b>cụm tách được</b>, tân ngữ là danh từ có thể đứng sau hoặc chen vào giữa. Nghĩa không đổi.
= V + tiểu từ + danh từ
= V + danh từ + tiểu từ
> Turn off the light. | Tắt đèn đi.
> Turn the light off. | Tắt đèn đi.
Tiếng Việt nói “tắt đèn” với một từ, còn tiếng Anh cần đủ cả turn và off.
! Turn the light. | Thiếu off nên câu mất nghĩa “tắt”.`,
          check: ask(
            'Câu nào có cùng nghĩa với “Turn off the TV”?',
            'Turn the TV off.',
            ['Turn the TV on.', 'Turn the TV.', 'Turn the off TV.'],
            'Turn off tách được, nên the TV có thể chen vào giữa turn và off mà nghĩa không đổi. “Turn the TV” thiếu tiểu từ. Off không thể đứng giữa the và TV.',
          ),
        },
        {
          title: 'Đại từ phải ở giữa',
          text: `Nếu tân ngữ là <b>đại từ</b> (me, it, him, her, us, them), nó <b>bắt buộc</b> đứng giữa.
= V + it/them/him... + tiểu từ
> Your shoes are wet. Take them off. | Giày bạn ướt rồi. Cởi ra đi.
> I’ll pick you up at six. | Tôi sẽ đón bạn lúc sáu giờ.
! Take off them. | Đại từ không đứng sau tiểu từ. Sửa: Take them off.`,
          check: ask(
            'The radio is too loud. Please ___.',
            'turn it off',
            ['turn off it', 'turn off', 'it turn off'],
            'Tân ngữ là đại từ it, nên phải đứng giữa động từ và tiểu từ: turn it off. “Turn off it” là lỗi rất phổ biến. Turn off với nghĩa tắt cần có tân ngữ.',
          ),
        },
        {
          title: 'Các cụm tách được hay gặp',
          text: `# Cụm | Nghĩa
# turn on, turn off | bật, tắt
# put on, take off | mặc vào, cởi ra
# pick up | nhặt lên, đón
# throw away | vứt đi
# fill in | điền (mẫu đơn)
# look up | tra (từ)
> Please fill in this form. | Vui lòng điền vào mẫu này.
- Thêm vài cụm: <b>put away</b> (cất đi), <b>give back</b> (trả lại), <b>write down</b> (ghi lại).`,
          check: ask(
            'I don’t know this word. I’ll ___ in the dictionary.',
            'look it up',
            ['look up it', 'look it for', 'look it after'],
            'Tra từ điển là look up, và đại từ it phải đứng giữa: look it up. Look for là tìm, look after là chăm sóc, cả hai đều không hợp nghĩa và cũng không tách được.',
          ),
        },
        {
          title: 'Tân ngữ dài để ở cuối',
          text: `Khi tân ngữ là một cụm dài, đặt nó <b>sau tiểu từ</b> để câu dễ hiểu.
> She threw away all the old newspapers in the kitchen. | Cô ấy vứt hết báo cũ trong bếp.
! She threw all the old newspapers in the kitchen away. | Động từ và away cách nhau quá xa, nghe rất nặng nề.
Ba trường hợp cần nhớ:
- Đại từ: ở giữa.
- Danh từ ngắn: ở giữa hoặc ở cuối.
- Cụm dài: ở cuối.`,
          check: ask(
            'Vì sao nên nói “Write down the names of all the new students” thay vì để down ở cuối câu?',
            'Vì tân ngữ quá dài.',
            ['Vì write down không tách được.', 'Vì tân ngữ là đại từ.', 'Vì down luôn đứng sau động từ.'],
            'The names of all the new students là cụm dài, nên để sau tiểu từ cho câu dễ hiểu. Write down vẫn tách được, ví dụ write it down. Tân ngữ ở đây là danh từ, không phải đại từ.',
          ),
        },
        {
          title: 'Trong câu hỏi, phủ định, bị động',
          text: `Quy tắc vị trí giữ nguyên ở mọi thì và mọi loại câu.
> Did you pick them up? | Bạn đã đón họ chưa?
> I haven’t put it away. | Tôi chưa cất nó đi.
Trong câu bị động, tân ngữ lên làm chủ ngữ nên động từ và tiểu từ đứng <b>liền nhau</b>.
= S + be + V3 + tiểu từ
> The lights were turned off. | Đèn đã được tắt.
! The lights were turned. | Đừng bỏ rơi tiểu từ off.`,
          check: ask(
            'Câu bị động đúng của “They threw away the food” là gì?',
            'The food was thrown away.',
            ['The food was thrown.', 'The food was threw away.', 'The food threw away.'],
            'Câu bị động cần be và V3, nên throw thành was thrown, và tiểu từ away vẫn đi theo. “Was thrown” chỉ nghĩa là bị ném. Threw là V2 nên không đi sau was.',
          ),
        },
      ],
      story: {
        title: 'Dọn quầy trò chơi',
        lines: [
          [
            'It was midnight, and Nam wanted to <b>turn off</b> the lights at his stall.',
            'Đã nửa đêm, Nam muốn tắt đèn ở quầy của mình.',
          ],
          ['“Wait! Don’t <b>turn them off</b> yet,” said Lan.', '“Khoan! Đừng tắt vội,” Lan nói.'],
          [
            'There were toys on the floor, so she <b>picked them up</b>.',
            'Có đồ chơi trên sàn nên cô ấy nhặt chúng lên.',
          ],
          ['Nam <b>put</b> the balls <b>away</b> in a big box.', 'Nam cất bóng vào một cái hộp lớn.'],
          [
            'Lan <b>threw away</b> the old paper cups from the party.',
            'Lan vứt những chiếc cốc giấy cũ của bữa tiệc.',
          ],
          [
            'At last the lights were <b>turned off</b>, and they went home.',
            'Cuối cùng đèn được tắt và họ về nhà.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu 3 viết “picked them up” mà không viết “picked up them”?',
            'Vì them là đại từ nên phải đứng giữa.',
            [
              'Vì them chỉ người nên phải đứng giữa.',
              'Vì câu ở quá khứ nên phải tách cụm.',
              'Vì pick up lúc nào cũng phải tách.',
            ],
            'Them thay cho toys và là đại từ, nên bắt buộc chen giữa picked và up. Pick up không phải lúc nào cũng tách: picked up the toys vẫn đúng. Thì của câu không ảnh hưởng tới vị trí này.',
          ),
          ask(
            'Có thể viết lại câu 4 bằng cách nào mà nghĩa không đổi?',
            'Nam put away the balls in a big box.',
            [
              'Nam put away them in a big box.',
              'Nam put the balls in away a big box.',
              'Nam puts away the balls in a big box.',
            ],
            'The balls là danh từ ngắn nên đứng giữa hoặc sau away đều được. Nếu dùng them thì phải nói put them away. “Puts” chuyển câu sang hiện tại, làm đổi thời gian của câu chuyện.',
          ),
        ],
      },
      practice: [
        ask(
          'It’s dark in here. Can you ___ the light?',
          'turn on',
          ['turn', 'turn off', 'put up'],
          'Phòng tối nên cần bật đèn: turn on. Chỉ dùng turn thì thiếu nghĩa “bật”. Turn off là tắt, trái với tình huống. Put up là dựng hoặc treo lên, không dùng để bật đèn.',
        ),
        ask(
          'Your jacket is on the floor. Please ___.',
          'pick it up',
          ['pick up it', 'pick up', 'pick them up'],
          'Your jacket là một vật nên thay bằng it, và đại từ phải đứng giữa: pick it up. “Pick up it” đặt sai chỗ. Them dùng cho số nhiều nên không khớp với jacket.',
        ),
        ask(
          'These papers are old. I’m going to throw ___.',
          'them away',
          ['away them', 'it away', 'away'],
          'These papers là số nhiều nên dùng them, đặt giữa throw và away. “Throw away them” sai vị trí đại từ. It chỉ thay cho một vật. Throw away với nghĩa vứt cần có tân ngữ.',
        ),
        ask(
          'Câu nào đúng?',
          'She put her glasses on.',
          ['She put on them.', 'She put her on glasses.', 'She her glasses put on.'],
          'Her glasses là cụm danh từ ngắn nên có thể đứng giữa put và on. “Put on them” sai vì đại từ không đứng sau tiểu từ. Cụm her glasses cũng không thể bị on tách đôi.',
        ),
        ask(
          'Phần nào sai trong câu: “My children are at school, so I’ll pick up them at four.”',
          'pick up them',
          ['are at school', 'so I’ll', 'at four'],
          'Them là đại từ nên phải nằm giữa động từ và tiểu từ: I’ll pick them up at four. Nếu dùng danh từ thì pick up the children vẫn đúng. Các phần khác không có lỗi.',
        ),
        ask(
          'Dịch câu: “Vui lòng điền vào mẫu đơn này.”',
          'Please fill in this form.',
          ['Please fill this in form.', 'Please write in fill this form.', 'Please filling in this form.'],
          'Điền mẫu đơn là fill in. This form là một cụm liền nhau, nên in không thể chen giữa this và form. Câu mệnh lệnh dùng động từ nguyên dạng, vì vậy “filling” sai.',
        ),
        ask(
          'Tom borrowed my bike last week, but he hasn’t ___ yet.',
          'given it back',
          ['given back it', 'gave it back', 'give it back'],
          'Sau hasn’t cần V3 là given, và it đứng giữa given và back: given it back, nghĩa là trả lại. “Gave” là V2 và “give” là nguyên dạng nên đều không đi sau hasn’t.',
        ),
        ask(
          'Thay danh từ bằng đại từ trong câu “Did you turn off the computers?”',
          'Did you turn them off?',
          ['Did you turn off them?', 'Did you turn it off?', 'Did you turned them off?'],
          'The computers là số nhiều nên thay bằng them và đặt giữa turn và off. “Turn off them” sai vị trí, còn it không khớp số nhiều. Sau did động từ giữ nguyên dạng, không thêm -ed.',
        ),
        ask(
          'Câu nào đúng?',
          'Take off your shoes, please.',
          [
            'Take off them, please.',
            'Take your off shoes, please.',
            'Take your shoes, please, they are dirty off.',
          ],
          'Your shoes là danh từ nên được đứng sau off. Đại từ them thì không, phải nói take them off. Tiểu từ off cũng không được chen vào giữa your và shoes hay bị đẩy sang vế khác.',
        ),
        ask(
          'The meeting is important, so I’ll ___ the main ideas.',
          'write down',
          ['writing down', 'write it down', 'write down it'],
          'Tân ngữ đã có sẵn là the main ideas, nên chỉ cần write down đứng trước. Thêm it thì câu thừa một tân ngữ. Sau I’ll cần động từ nguyên dạng, vì vậy “writing down” sai.',
        ),
        ask(
          'Câu bị động đúng của “Someone turned on the big wheel” là gì?',
          'The big wheel was turned on.',
          ['The big wheel was turned.', 'The big wheel turned on by someone.', 'The big wheel was turn on.'],
          'Khi đổi sang bị động, dùng was và V3 là turned, giữ tiểu từ on đứng ngay sau. Thiếu on thì câu chỉ còn nghĩa “bị xoay”. “Was turn on” sai vì turn chưa ở dạng V3.',
        ),
        ask(
          'Vì sao câu “I looked up it” sai?',
          'Vì it phải đứng giữa looked và up.',
          [
            'Vì look up không có dạng quá khứ.',
            'Vì look up không đi với tân ngữ.',
            'Vì phải dùng them thay cho it.',
          ],
          'It là đại từ, mà look up với nghĩa tra cứu là cụm tách được, nên câu đúng là I looked it up. Look up có quá khứ là looked up và luôn cần thứ được tra.',
        ),
        ask(
          'Câu nào nghe tự nhiên và rõ nhất?',
          'He put away the books on the desk and the pens under it.',
          [
            'He put the books on the desk and the pens under it away.',
            'He put away them on the desk and under it.',
            'He put the books on away the desk and the pens under it.',
          ],
          'Tân ngữ ở đây rất dài nên để cả cụm sau put away. Đẩy away xuống cuối làm động từ và tiểu từ cách nhau quá xa. Đại từ them không đứng sau away, và away không chen giữa on và the desk.',
        ),
        ask(
          'Where are my keys? I think Mai ___ in the drawer.',
          'put them away',
          ['put away them', 'put it away', 'putting them'],
          'My keys là số nhiều nên dùng them, đặt giữa put và away. Put away nghĩa là cất đi. It không khớp với keys. “Put away them” sai vì đại từ đứng sau tiểu từ.',
        ),
      ],
      tip: 'Danh từ đứng đâu cũng được, còn đại từ it, them phải nằm ở giữa.',
    },
    {
      id: 'inseparable',
      title: 'Cụm không tách được',
      english: 'Inseparable and three-part verbs',
      goal: 'Bạn dùng đúng các cụm không tách như look after và cụm ba từ như look forward to.',
      cards: [
        {
          title: 'Tân ngữ luôn ở cuối',
          text: `Với <b>cụm không tách được</b>, động từ và tiểu từ luôn đi liền. Mọi tân ngữ, kể cả đại từ, đứng <b>sau cả cụm</b>.
= V + tiểu từ + danh từ/đại từ
> I look after my brother. | Tôi trông em trai.
> I look after him. | Tôi trông nó.
! I look him after. | Look after không tách. Sửa: I look after him.`,
          check: ask(
            'My keys are missing. Can you help me ___?',
            'look for them',
            ['look them for', 'look for it', 'look them'],
            'Look for là cụm không tách được, nên đại từ đứng sau for: look for them. “Look them for” áp dụng nhầm quy tắc của cụm tách được. Keys là số nhiều nên không dùng it.',
          ),
        },
        {
          title: 'Các cụm không tách hay gặp',
          text: `# Cụm | Nghĩa
# look for | tìm
# look after | chăm sóc
# run into | tình cờ gặp
# get on, get off | lên, xuống (xe)
# get over | vượt qua (bệnh, nỗi buồn)
# go over | xem lại
> I ran into an old friend at the station. | Tôi tình cờ gặp một người bạn cũ ở ga.
> We got off the bus at the park. | Chúng tôi xuống xe buýt ở công viên.`,
          check: ask(
            'Yesterday I ___ my old teacher at the market. What a surprise!',
            'ran into',
            ['ran out of', 'got over', 'looked after'],
            '“What a surprise” cho biết đây là cuộc gặp tình cờ: run into, quá khứ là ran into. Run out of là hết thứ gì đó, get over là vượt qua, look after là chăm sóc, đều không hợp.',
          ),
        },
        {
          title: 'Cụm ba từ',
          text: `Nhiều cụm có động từ và <b>hai</b> từ nhỏ. Chúng không tách, tân ngữ luôn ở cuối.
= V + tiểu từ + giới từ + O
# Cụm | Nghĩa
# run out of | hết, cạn
# get on with | hòa thuận với
# put up with | chịu đựng
# come up with | nghĩ ra
> We have run out of milk. | Nhà mình hết sữa rồi.
> I get on with her very well. | Tôi rất hợp với cô ấy.`,
          check: ask(
            'I can’t ___ this noise any more. I’m moving out!',
            'put up with',
            ['put up', 'put with up', 'put it up with'],
            'Không chịu nổi tiếng ồn là can’t put up with. Đây là cụm ba từ, thiếu with thì put up chỉ còn nghĩa dựng lên. Tân ngữ this noise đã có sẵn nên không thêm it.',
          ),
        },
        {
          title: 'Look forward to + V-ing',
          text: `To trong <b>look forward to</b> là giới từ, nên sau nó là danh từ hoặc <b>V-ing</b>.
= look forward to + danh từ/V-ing
> I’m looking forward to the holiday. | Tôi đang mong tới kỳ nghỉ.
> We look forward to seeing you. | Chúng tôi mong được gặp bạn.
! I look forward to see you. | Đây không phải to V. Sửa: to seeing you.
- Tương tự: give up smoking, think about moving, put up with waiting.`,
          check: ask(
            'She’s looking forward to ___ her new job.',
            'starting',
            ['start', 'started', 'starts'],
            'To trong look forward to là giới từ, vì vậy động từ theo sau phải là V-ing: starting. “Start” là lỗi thường gặp do tưởng đây là to V như trong want to start.',
          ),
        },
        {
          title: 'Tách được hay không?',
          text: `Không có mẹo nào đúng cho mọi cụm, hãy học kèm ví dụ có <b>it</b>.
# Tách được | Không tách
# turn it on | look for it
# pick it up | look after it
# throw it away | get over it
# look it up | run out of it
Trong câu hỏi, tiểu từ vẫn đứng sau động từ:
> What are you looking for? | Bạn đang tìm gì vậy?
! What are you looking? | Thiếu for nên không ra nghĩa “tìm”.`,
          check: ask(
            'Cụm nào KHÔNG tách được?',
            'look after',
            ['pick up', 'throw away', 'turn off'],
            'Ta nói look after it, không nói “look it after”, nên look after không tách được. Ba cụm kia đều cho đại từ vào giữa: pick it up, throw it away, turn it off.',
          ),
        },
      ],
      story: {
        title: 'Hết kẹo bông',
        lines: [
          [
            'Lan was <b>looking after</b> her little cousin at the funfair.',
            'Lan đang trông em họ ở công viên.',
          ],
          ['He was <b>looking forward to</b> eating candy floss.', 'Cậu bé đang mong được ăn kẹo bông.'],
          ['But the shop had <b>run out of</b> sugar.', 'Nhưng cửa hàng đã hết đường.'],
          [
            'The boy began to cry, and Lan had to <b>put up with</b> the noise.',
            'Cậu bé bắt đầu khóc và Lan phải chịu đựng tiếng ồn.',
          ],
          ['Then they <b>ran into</b> Minh at the gate.', 'Rồi họ tình cờ gặp Minh ở cổng.'],
          [
            'Minh <b>came up with</b> a good idea: ice cream for everyone!',
            'Minh nghĩ ra một ý hay: kem cho tất cả mọi người!',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu 2 dùng “eating” sau to?',
            'Vì to ở đây là giới từ.',
            ['Vì câu đang ở thì tiếp diễn.', 'Vì sau to luôn là V-ing.', 'Vì eat đứng sau was.'],
            'To thuộc cụm look forward to và là giới từ, nên động từ theo sau thêm -ing. Không phải to nào cũng vậy: want to eat dùng nguyên dạng. Was đi với looking, không đi với eating.',
          ),
          ask(
            'Nếu thay “her little cousin” trong câu 1 bằng đại từ, câu nào đúng?',
            'Lan was looking after him.',
            ['Lan was looking him after.', 'Lan was looking after he.', 'Lan was after looking him.'],
            'Look after không tách được, nên đại từ đứng sau cả cụm: looking after him. Đại từ làm tân ngữ phải là him, không phải he. Chen him vào giữa là quy tắc của cụm tách được.',
          ),
        ],
      },
      practice: [
        ask(
          'Can you ___ my cat while I’m on holiday?',
          'look after',
          ['look for', 'look up', 'look'],
          'Chủ đi nghỉ nên nhờ trông giúp con mèo: look after. Look for là tìm, chỉ hợp khi mèo bị lạc. Look up là tra cứu, còn look đứng một mình không đi thẳng với tân ngữ.',
        ),
        ask(
          'Câu nào đúng?',
          'I’m looking for it.',
          ['I’m looking it for.', 'I’m look for it.', 'I’m looking it.'],
          'Look for không tách được nên it đứng sau for. “Looking it for” chen đại từ sai chỗ, còn “looking it” thiếu for. Sau am cần V-ing, vì vậy “look” cũng sai.',
        ),
        ask(
          'We’ve run out ___ coffee. I’ll go to the shop.',
          'of',
          ['with', 'from', 'to'],
          'Cụm đầy đủ là run out of, nghĩa là dùng hết thứ gì đó. Phải đi mua thêm cho thấy cà phê đã hết. With, from và to không ghép với run out để tạo nghĩa này.',
        ),
        ask(
          'This is our stop. Let’s get ___ the bus.',
          'off',
          ['out', 'over', 'up'],
          'Đến bến rồi nên phải xuống xe: get off the bus. Get out đi với of và dùng cho ô tô, taxi. Get over là vượt qua, get up là thức dậy, cả hai đều sai nghĩa.',
        ),
        ask(
          'Phần nào sai trong câu: “I look forward to hear from you soon.”',
          'to hear',
          ['I look', 'from you', 'soon'],
          'To trong look forward to là giới từ, nên phải viết to hearing from you. Đây là câu kết thư rất quen thuộc. Các phần còn lại đúng, kể cả hear from nghĩa là nhận tin từ ai.',
        ),
        ask(
          'Dịch câu: “Tôi rất hòa thuận với đồng nghiệp.”',
          'I get on with my colleagues very well.',
          [
            'I get with my colleagues on very well.',
            'I get on my colleagues very well.',
            'I am get on with my colleagues very well.',
          ],
          'Hòa thuận với ai là get on with somebody, ba từ đi liền nhau. Thiếu with thì get on nghĩa là lên xe. “Am get” thừa am vì get là động từ thường ở hiện tại đơn.',
        ),
        ask(
          'She was sad for weeks, but now she has ___.',
          'got over it',
          ['got it over', 'got over', 'get over it'],
          'Get over là vượt qua nỗi buồn và không tách được, nên it đứng cuối. Get over cần tân ngữ, vì vậy không bỏ it. Sau has phải là V3 got, không phải get.',
        ),
        ask(
          'Who ___ this brilliant idea?',
          'came up with',
          ['came up', 'came with up', 'come up with'],
          'Nghĩ ra ý tưởng là come up with, quá khứ là came up with. Thiếu with thì cụm không nối được với tân ngữ. Who làm chủ ngữ số ít nên “come” nguyên dạng cũng không đúng.',
        ),
        ask(
          'Câu hỏi nào đúng?',
          'What are you looking for?',
          ['What are you looking?', 'What for are you looking it?', 'What do you looking for?'],
          'Look for nghĩa là tìm, nên trong câu hỏi for vẫn phải đứng sau looking. Bỏ for thì mất nghĩa. What đã là tân ngữ nên không thêm it. Do không đi với V-ing.',
        ),
        ask(
          'Câu nào SAI?',
          'I’ll look it after.',
          ['I’ll look it up.', 'I’ll pick it up.', 'I’ll throw it away.'],
          'Look after không tách được, phải nói I’ll look after it. Ba câu kia dùng cụm tách được là look up, pick up và throw away, nên đại từ it đứng giữa là đúng.',
        ),
        ask(
          'He’s often late. I don’t know how you put up with ___ for him.',
          'waiting',
          ['wait', 'to wait', 'waited'],
          'With là giới từ nên động từ theo sau phải là V-ing: put up with waiting. “To wait” và “wait” không đứng sau giới từ. Cả cụm có nghĩa là chịu đựng việc phải chờ.',
        ),
        ask(
          'Before the exam, let’s ___ our notes again.',
          'go over',
          ['go off', 'get over', 'run into'],
          'Trước kỳ thi cần xem lại ghi chép: go over. Get over là vượt qua bệnh hoặc nỗi buồn. Run into là tình cờ gặp. Go off dùng cho chuông reo hoặc thức ăn hỏng.',
        ),
        ask(
          'Thay “my old boss” bằng đại từ: “I ran into my old boss.”',
          'I ran into her.',
          ['I ran her into.', 'I ran into she.', 'I ran into hers.'],
          'Run into không tách được nên đại từ đứng sau into. Vì là tân ngữ nên dùng her. She là đại từ chủ ngữ, còn hers là đại từ sở hữu, không chỉ người ở đây.',
        ),
        ask(
          'Vì sao nói “turn it on” nhưng lại nói “look for it”?',
          'Vì turn on tách được, look for thì không.',
          ['Vì turn on ngắn hơn look for.', 'Vì it chỉ đứng sau for.', 'Vì look for là cụm ba từ.'],
          'Vị trí của đại từ phụ thuộc loại cụm. Turn on tách được nên it vào giữa, look for không tách nên it đứng cuối. Độ dài của cụm không quyết định, và look for chỉ có hai từ.',
        ),
      ],
      tip: 'Học cụm mới kèm chữ it: turn it on, nhưng look for it.',
    },
    {
      id: 'two-objects',
      title: 'Động từ có hai tân ngữ',
      english: 'Verbs with two objects',
      goal: 'Bạn nói đúng “đưa ai cái gì” theo hai cách và chọn đúng to hay for.',
      cards: [
        {
          title: 'Người trước, vật sau',
          text: `Một số động từ như give, send, show, buy cần hai tân ngữ: <b>người nhận</b> và <b>vật</b>. Trật tự giống tiếng Việt “cho tôi quyển sách”.
= S + V + người + vật
> She gave me a ticket. | Cô ấy cho tôi một tấm vé.
> I sent Tom a message. | Tôi gửi Tom một tin nhắn.
! She gave to me a ticket. | Người đứng ngay sau động từ thì không có to.`,
          check: ask(
            'Can you ___ your photos?',
            'show me',
            ['show to me', 'show I', 'me show'],
            'Người nhận đứng ngay sau show và trước vật, nên không cần to: show me your photos. Me là tân ngữ, vì vậy không dùng I. Tân ngữ cũng không đứng trước động từ.',
          ),
        },
        {
          title: 'Vật trước, thêm to hoặc for',
          text: `Khi đặt <b>vật trước</b>, phải thêm to hoặc for trước người.
= S + V + vật + to/for + người
> She gave a ticket to me. | Cô ấy đưa một tấm vé cho tôi.
> He bought a toy for his son. | Anh ấy mua đồ chơi cho con trai.
! She gave a ticket me. | Vật đứng trước mà thiếu to. Sửa: gave a ticket to me.`,
          check: ask(
            'Câu nào có cùng nghĩa với “I sent Anna an email”?',
            'I sent an email to Anna.',
            ['I sent an email Anna.', 'I sent to Anna an email to.', 'I sent an email for to Anna.'],
            'Khi an email đứng trước, người nhận phải có giới từ, và send đi với to: sent an email to Anna. Bỏ to thì câu sai. Mỗi câu chỉ cần một giới từ đặt ngay trước người.',
          ),
        },
        {
          title: 'To hay for?',
          text: `<b>To</b>: chuyển vật từ người này sang người kia. <b>For</b>: làm hoặc mua hộ, vì lợi ích của ai.
# Đi với to | Đi với for
# give, send, lend | buy, get
# show, teach, tell | make, cook
# pay, offer, sell | find, choose
> Lend it to me. | Cho tôi mượn nó đi.
> Mum made a cake for us. | Mẹ làm bánh cho chúng tôi.
! He bought it to me. | Buy đi với for: He bought it for me.`,
          check: ask(
            'Dad cooked dinner ___ us last night.',
            'for',
            ['to', 'with to', 'at'],
            'Cook là làm món ăn vì lợi ích của người khác, nên đi với for: cooked dinner for us. To dùng với động từ chuyển đồ như give, send. Tiếng Việt đều nói “cho” nên rất dễ nhầm.',
          ),
        },
        {
          title: 'Khi vật là it hoặc them',
          text: `Nếu vật là <b>it</b> hoặc <b>them</b>, đặt vật trước rồi mới đến to/for + người.
= V + it/them + to/for + người
> This is my pen. Give it to me. | Đây là bút của tôi. Đưa nó cho tôi.
> The photos are great. Send them to Lan. | Ảnh đẹp lắm. Gửi cho Lan đi.
! Give Lan it. | Nghe không tự nhiên trong tiếng Anh chuẩn. Sửa: Give it to Lan.`,
          check: ask(
            'I need those keys. Please ___.',
            'give them to me',
            ['give to me them', 'give them for me', 'give them me to'],
            'Vật là đại từ them nên đứng ngay sau give, rồi đến to me. Give đi với to, không đi với for. “Give to me them” đảo sai trật tự, còn to phải đứng trước me.',
          ),
        },
        {
          title: 'Explain, say và câu bị động',
          text: `Vài động từ <b>không</b> cho người đứng ngay sau: explain, say, describe, suggest.
= explain/say + vật + to + người
> She explained the rule to us. | Cô ấy giải thích quy tắc cho chúng tôi.
! She explained us the rule. | Phải có to us sau vật.
Câu bị động thường lấy người làm chủ ngữ:
> I was given a ticket. | Tôi được cho một tấm vé.`,
          check: ask(
            'Câu nào đúng?',
            'Can you explain this word to me?',
            [
              'Can you explain me this word?',
              'Can you explain this word me?',
              'Can you explain for me to this word?',
            ],
            'Explain không có mẫu “người + vật” như give, nên phải nói explain this word to me. “Explain me” là lỗi dịch từ “giải thích cho tôi”. Vật đứng trước mà bỏ to cũng sai.',
          ),
        },
      ],
      story: {
        title: 'Quà ở quầy ném vòng',
        lines: [
          [
            'Nam won a big teddy bear and <b>gave it to</b> his sister.',
            'Nam thắng một con gấu bông to và tặng nó cho em gái.',
          ],
          ['She <b>showed</b> her friends the bear.', 'Cô bé khoe con gấu với các bạn.'],
          [
            'Then she <b>bought</b> a hot chocolate <b>for</b> Nam.',
            'Rồi cô bé mua một cốc sô cô la nóng cho Nam.',
          ],
          [
            'The man at the stall <b>explained</b> the next game <b>to</b> them.',
            'Người ở quầy giải thích trò tiếp theo cho họ.',
          ],
          ['He <b>gave</b> them three rings.', 'Ông ấy đưa họ ba cái vòng.'],
          ['Later Nam <b>sent</b> Mum a photo of the bear.', 'Sau đó Nam gửi mẹ một tấm ảnh con gấu.'],
        ],
        checks: [
          ask(
            'Vì sao câu 3 dùng for chứ không dùng to?',
            'Vì buy là mua cho ai, đi với for.',
            ['Vì vật đứng trước người.', 'Vì Nam là tên riêng.', 'Vì câu ở thì quá khứ.'],
            'Buy thuộc nhóm làm việc gì đó vì người khác, nên người nhận đi sau for. Vật đứng trước chỉ cho biết cần có giới từ, chưa cho biết là to hay for. Chính động từ quyết định.',
          ),
          ask(
            'Câu nào viết lại đúng câu 6?',
            'Later Nam sent a photo of the bear to Mum.',
            [
              'Later Nam sent a photo of the bear Mum.',
              'Later Nam sent to Mum a photo of the bear for.',
              'Later Nam sent a photo of the bear by Mum.',
            ],
            'Khi đưa vật lên trước, send cần to trước người nhận: sent a photo of the bear to Mum. Bỏ to thì câu sai. By Mum sẽ thành “do mẹ”, không phải người nhận.',
          ),
        ],
      },
      practice: [
        ask(
          'My grandma told ___ a funny story.',
          'us',
          ['to us', 'we', 'for us'],
          'Người nghe đứng ngay sau told nên không có giới từ: told us a funny story. We là đại từ chủ ngữ, không làm tân ngữ. To chỉ cần khi vật đứng trước người.',
        ),
        ask(
          'Could you lend ___?',
          'me your pen',
          ['your pen me', 'to me your pen', 'I your pen'],
          'Mẫu người + vật là lend me your pen, không cần giới từ. Nếu đặt your pen trước thì phải nói your pen to me. I không dùng làm tân ngữ sau động từ.',
        ),
        ask(
          'She sent a birthday card ___ her uncle.',
          'to',
          ['for to', 'at', 'with'],
          'Vật là a birthday card đứng trước, nên người nhận cần giới từ, và send đi với to vì tấm thiệp được chuyển tới người đó. At và with không chỉ người nhận trong mẫu này.',
        ),
        ask(
          'Tom made a cup of tea ___ me.',
          'for',
          ['to', 'at', 'of'],
          'Make là làm ra thứ gì cho ai, thuộc nhóm đi với for: made a cup of tea for me. To dùng với give, send, show. Dịch từ “cho” trong tiếng Việt dễ khiến bạn chọn nhầm to.',
        ),
        ask(
          'Phần nào sai trong câu: “He bought a new phone to his mother.”',
          'to',
          ['bought', 'a new phone', 'his mother'],
          'Buy đi với for khi nói mua cho ai: bought a new phone for his mother. Cũng có thể nói bought his mother a new phone. Động từ bought và hai tân ngữ đều đúng.',
        ),
        ask(
          'This book is Lan’s. Please ___.',
          'give it to her',
          ['give to her it', 'give it her to', 'give it for her'],
          'Vật là đại từ it nên đứng ngay sau give, tiếp theo là to her. Give chuyển vật sang người khác nên đi với to, không phải for. To luôn đứng trước người nhận.',
        ),
        ask(
          'Câu nào đúng?',
          'The teacher explained the homework to us.',
          [
            'The teacher explained us the homework.',
            'The teacher explained to the homework us.',
            'The teacher explained the homework us.',
          ],
          'Explain chỉ có mẫu vật + to + người, nên câu đúng là explained the homework to us. “Explained us” là lỗi thường gặp do bắt chước give us. Thiếu to trước us cũng sai.',
        ),
        ask(
          'Dịch câu: “Mẹ nấu cho chúng tôi món phở.”',
          'Mum cooked us pho.',
          ['Mum cooked to us pho.', 'Mum cooked pho to us.', 'Mum cooked for pho us.'],
          'Cook dùng được mẫu người + vật: cooked us pho, hoặc vật + for + người: cooked pho for us. Cook không đi với to. For cũng không đứng trước món ăn mà đứng trước người.',
        ),
        ask(
          'Viết lại “Minh showed me his new bike”, bắt đầu bằng “Minh showed his new bike...”.',
          '...to me.',
          ['...me.', '...for me.', '...at me.'],
          'Khi vật là his new bike đứng trước, show cần to trước người xem: showed his new bike to me. Show không thuộc nhóm for. Bỏ giới từ chỉ được khi người đứng ngay sau động từ.',
        ),
        ask(
          'What did she say ___ you?',
          'to',
          ['for', 'with', 'at'],
          'Say cần to trước người nghe: say something to somebody. Tell thì khác, người đứng ngay sau: tell you. For you sẽ thành “nói thay bạn” và không hợp câu hỏi này.',
        ),
        ask(
          'Câu bị động đúng của “They gave Anna a prize” là gì?',
          'Anna was given a prize.',
          ['Anna was given to a prize.', 'Anna gave a prize.', 'Anna was gave a prize.'],
          'Đưa Anna làm chủ ngữ rồi dùng was và V3 given, vật a prize giữ nguyên phía sau, không thêm to. “Anna gave a prize” nghĩa là Anna trao giải, đảo ngược vai trò.',
        ),
        ask(
          'Nhóm động từ nào đều đi với for khi nói “cho ai”?',
          'buy, make, cook',
          ['give, send, lend', 'show, teach, pay', 'buy, send, tell'],
          'Buy, make, cook là làm hoặc mua vì lợi ích của ai nên đi với for. Give, send, lend, show, teach, pay, tell chuyển vật hoặc thông tin tới ai nên đi với to.',
        ),
        ask(
          'Câu nào SAI?',
          'She taught English for us children to.',
          ['She taught us English.', 'She taught English to us.', 'She taught the children English.'],
          'Teach có hai mẫu: teach us English và teach English to us. Câu “for us children to” vừa chọn nhầm for vừa để to lơ lửng ở cuối. Hai câu có người đứng ngay sau taught đều đúng.',
        ),
        ask(
          'Vì sao câu “I gave to him the money” không đúng chuẩn?',
          'Vì người đứng ngay sau give thì bỏ to.',
          ['Vì give phải đi với for.', 'Vì phải dùng he thay cho him.', 'Vì money phải đứng đầu câu.'],
          'Khi người nhận đứng trước vật, không có giới từ: I gave him the money. Muốn dùng to thì đặt vật trước: I gave the money to him. Him là tân ngữ nên giữ nguyên.',
        ),
      ],
      tip: 'Give me it nghe lạ, hãy nói give it to me. Chuyển đồ thì to, làm hộ thì for.',
    },
    {
      id: 'verb-patterns',
      title: 'Động từ + O + gì nữa?',
      english: 'Verb patterns with objects',
      goal: 'Bạn chọn đúng to V, V nguyên dạng, V-ing hay tính từ sau động từ và tân ngữ.',
      cards: [
        {
          title: 'Muốn ai làm gì: O + to V',
          text: `Tiếng Việt nói “muốn tôi đi”, tiếng Anh cần <b>to</b> trước động từ thứ hai.
= S + want/ask/tell + O + to V
> I want you to come. | Tôi muốn bạn đến.
> She asked me to wait. | Cô ấy nhờ tôi đợi.
- Cùng nhóm: need, would like, allow, teach, advise, invite, expect, help.
! I want that you come. | Want không đi với that. Sửa: I want you to come.`,
          check: ask(
            'My parents want ___ a doctor.',
            'me to become',
            ['that I become', 'me become', 'I to become'],
            'Want theo mẫu want + O + to V, nên câu đúng là want me to become. Want không đi với that. “Me become” dịch thẳng từ tiếng Việt nên thiếu to. I không làm tân ngữ.',
          ),
        },
        {
          title: 'Phủ định: not to V',
          text: `Muốn nói “đừng làm”, đặt <b>not</b> ngay trước to V.
= S + V + O + not to V
> He told us not to run. | Anh ấy bảo chúng tôi đừng chạy.
> The doctor advised her not to work late. | Bác sĩ khuyên cô ấy không làm việc muộn.
! He told us don’t run. | Sau tân ngữ không dùng don’t. Sửa: not to run.
- Khác nghĩa: He <b>didn’t tell</b> us to run là anh ấy không hề bảo chúng tôi chạy.`,
          check: ask(
            'Mum told me ___ the door to strangers.',
            'not to open',
            ['don’t open', 'to not opening', 'no open'],
            'Tell đi với O + to V, và dạng phủ định là not to V: told me not to open. “Don’t open” là câu mệnh lệnh trực tiếp, không ghép sau told me. No không phủ định động từ.',
          ),
        },
        {
          title: 'Make, let: O + V nguyên dạng',
          text: `<b>Make</b> (bắt, khiến) và <b>let</b> (cho phép) không có to phía sau.
= make/let + O + V
> The film made me cry. | Bộ phim làm tôi khóc.
> They let us use the pool. | Họ cho chúng tôi dùng hồ bơi.
# Có to | Không có to
# allow me to go | let me go
# force me to go | make me go
- Help đi được cả hai: help me (to) carry it.`,
          check: ask(
            'Her boss doesn’t allow her ___ from home.',
            'to work',
            ['work', 'working', 'works'],
            'Allow + O + to V, nên cần to work. Let cũng nghĩa là cho phép nhưng đi với động từ nguyên dạng: let her work. Hai mẫu này rất dễ lẫn. Có tân ngữ her nên không dùng working.',
          ),
        },
        {
          title: 'See, hear, keep: O + V-ing',
          text: `Sau <b>keep, find, catch</b> và <b>see, hear, notice</b>, V-ing cho biết việc <b>đang diễn ra</b>.
= see/hear/keep/find + O + V-ing
> I saw Tom waiting at the gate. | Tôi thấy Tom đang đợi ở cổng.
> Sorry to keep you waiting. | Xin lỗi đã để bạn đợi.
- See, hear + O + V nguyên dạng là thấy <b>trọn vẹn</b> cả việc:
> I saw him fall off the bike. | Tôi thấy anh ấy ngã khỏi xe.`,
          check: ask(
            'Sorry I’m late. Did I keep you ___ long?',
            'waiting',
            ['wait', 'to wait', 'waited'],
            'Keep + O + V-ing nghĩa là để ai phải làm gì mãi, nên dùng waiting. Keep không đi với to V hay động từ nguyên dạng trong mẫu này. Câu này hay dùng khi đến muộn.',
          ),
        },
        {
          title: 'Make, keep, find: O + tính từ',
          text: `Tính từ có thể đứng ngay sau tân ngữ để tả <b>trạng thái</b> của nó.
= make/keep/find/leave + O + tính từ
> The news made us happy. | Tin đó làm chúng tôi vui.
> Keep your room clean. | Giữ phòng bạn sạch sẽ.
> I found the book boring. | Tôi thấy quyển sách chán.
! The news made us happily. | Không dùng trạng từ, vì happy tả us.
! The news made us are happy. | Không thêm be.`,
          check: ask(
            'Hot milk makes me ___.',
            'sleepy',
            ['sleepily', 'am sleepy', 'to sleepy'],
            'Sleepy tả trạng thái của me, nên dùng tính từ ngay sau tân ngữ: makes me sleepy. Trạng từ sleepily tả hành động. Mẫu này cũng không có am hay to trước tính từ.',
          ),
        },
      ],
      story: {
        title: 'Ngôi nhà ma',
        lines: [
          [
            'Lan <b>wanted</b> her brother <b>to go</b> into the ghost house with her.',
            'Lan muốn em trai vào nhà ma cùng mình.',
          ],
          ['“Don’t <b>make</b> me <b>go</b> in there!” he said.', '“Đừng bắt em vào đó!” cậu bé nói.'],
          [
            'They <b>heard</b> someone <b>laughing</b> behind the door.',
            'Họ nghe thấy ai đó đang cười sau cánh cửa.',
          ],
          ['The noise <b>made</b> him <b>nervous</b>.', 'Tiếng động làm cậu bé lo lắng.'],
          ['The ticket seller <b>told</b> them <b>not to worry</b>.', 'Người bán vé bảo họ đừng lo.'],
          ['In the end she <b>let</b> them <b>go</b> in for free.', 'Cuối cùng cô ấy cho họ vào miễn phí.'],
        ],
        checks: [
          ask(
            'Câu 6 dùng “let them go”. Nếu thay let bằng allow thì viết thế nào?',
            'She allowed them to go in for free.',
            [
              'She allowed them go in for free.',
              'She allowed them going in for free.',
              'She allowed to them go in for free.',
            ],
            'Allow cũng nghĩa là cho phép nhưng cần to V sau tân ngữ: allowed them to go in. Chỉ let mới đi với động từ nguyên dạng. Giữa allowed và them không có to.',
          ),
          ask(
            'Vì sao câu 3 dùng “laughing”?',
            'Vì lúc họ nghe, tiếng cười đang diễn ra.',
            [
              'Vì sau someone luôn là V-ing.',
              'Vì hear là động từ tiếp diễn.',
              'Vì laugh không có dạng nguyên.',
            ],
            'Hear + O + V-ing cho biết việc đang diễn ra khi ta nghe thấy. Nếu nghe trọn một việc ngắn thì dùng nguyên dạng, ví dụ heard someone laugh once. Someone không quyết định dạng động từ.',
          ),
        ],
      },
      practice: [
        ask(
          'I want you ___ me with this box.',
          'to help',
          ['help', 'helped', 'that help'],
          'Want + O + to V, nên sau you là to help. Tiếng Việt nói “muốn bạn giúp” không có từ nối, vì vậy nhiều người viết thiếu to. Want cũng không đi với that.',
        ),
        ask(
          'My dad let me ___ his car last weekend.',
          'drive',
          ['to drive', 'driving', 'drove'],
          'Let + O + động từ nguyên dạng, không có to: let me drive. Let ở đây là quá khứ (let, let, let), nhưng động từ sau tân ngữ không chia thì nên “drove” sai.',
        ),
        ask(
          'That song always makes me ___.',
          'smile',
          ['to smile', 'smiling', 'smiles'],
          'Make chủ động đi với O + V nguyên dạng: makes me smile. “To smile” chỉ xuất hiện trong câu bị động như was made to smile. Động từ thứ hai cũng không thêm -s.',
        ),
        ask(
          'Câu nào đúng?',
          'She asked me to close the window.',
          [
            'She asked me close the window.',
            'She asked to me to close the window.',
            'She asked that I to close the window.',
          ],
          'Ask ai làm gì theo mẫu ask + O + to V. “Asked me close” thiếu to trước động từ. Giữa asked và me không có giới từ. That I không thể đi với to close.',
        ),
        ask(
          'Phần nào sai trong câu: “The teacher told us don’t be late again.”',
          'don’t be',
          ['The teacher', 'told us', 'late again'],
          'Sau told us, lời dặn “đừng” phải là not to V: told us not to be late again. Don’t be late là câu mệnh lệnh nói trực tiếp. Told us đúng vì tell có người đứng ngay sau.',
        ),
        ask(
          'Please keep the door ___. It’s cold outside.',
          'closed',
          ['close it', 'to close', 'closely'],
          'Keep + O + tính từ nói về giữ một trạng thái, nên dùng closed (đang đóng). Closely là trạng từ nghĩa là sát sao. Tân ngữ the door đã có nên không thêm it, và keep không đi với to V.',
        ),
        ask(
          'Dịch câu: “Tôi thấy bộ phim rất thú vị.”',
          'I found the film very interesting.',
          [
            'I found the film very interested.',
            'I found the film was very interestingly.',
            'I found very interesting the film.',
          ],
          'Find + O + tính từ nghĩa là thấy cái gì thế nào. Bộ phim gây cảm giác nên dùng interesting, còn interested tả người xem. Tính từ đứng sau tân ngữ, không đứng trước.',
        ),
        ask(
          'When I walked past, I saw Mai ___ for the bus, so I stopped to talk to her.',
          'waiting',
          ['to wait', 'waited', 'is waiting'],
          'Lúc đi ngang qua thì Mai đang đợi dở, nên dùng see + O + V-ing: saw Mai waiting. See không đi với to V sau tân ngữ ở câu chủ động. Mẫu này cũng không có is.',
        ),
        ask(
          'The doctor advised my father ___ smoking.',
          'to give up',
          ['give up', 'giving up', 'that give up'],
          'Advise có tân ngữ my father nên theo mẫu advise + O + to V: advised my father to give up. Advise + V-ing chỉ dùng khi không nêu người. “Give up” thiếu to.',
        ),
        ask(
          'Câu nào có nghĩa “Anh ấy bảo tôi đừng gọi”?',
          'He told me not to call.',
          ['He didn’t tell me to call.', 'He told me to call.', 'He told me no call.'],
          'Not đứng trước to call nên phủ định việc gọi: bảo đừng gọi. “Didn’t tell me to call” nghĩa là anh ấy không hề bảo tôi gọi. No không đứng trước động từ để tạo phủ định.',
        ),
        ask(
          'Viết lại với let: “They allowed us to take photos.”',
          'They let us take photos.',
          ['They let us to take photos.', 'They let us taking photos.', 'They letted us take photos.'],
          'Let bỏ to và dùng động từ nguyên dạng: let us take. Quá khứ của let vẫn là let, không có “letted”. Allow mới cần to take, nên khi đổi động từ phải đổi cả mẫu.',
        ),
        ask(
          'The long walk made the children ___.',
          'tired',
          ['tiredly', 'were tired', 'to be tire'],
          'Make + O + tính từ: tired tả trạng thái của the children. Không thêm were vì made đã là động từ chính. Tiredly là trạng từ, dùng để tả cách làm một hành động.',
        ),
        ask(
          'Câu nào SAI?',
          'I want that she calls me.',
          ['I want her to call me.', 'I’d like her to call me.', 'I asked her to call me.'],
          'Want không đi với that + câu, phải dùng want + O + to V: I want her to call me. Would like và ask cũng theo mẫu này nên hai câu còn lại đúng. Đây là lỗi dịch từ “muốn rằng”.',
        ),
        ask(
          'Nhóm động từ nào đều theo mẫu O + to V?',
          'invite, expect, allow',
          ['let, invite, expect', 'make, allow, tell', 'keep, ask, want'],
          'Invite, expect và allow đều cần to V sau tân ngữ: invite me to come. Let và make đi với động từ nguyên dạng, còn keep đi với V-ing hoặc tính từ, nên ba nhóm kia đều lẫn một từ khác mẫu.',
        ),
      ],
      tip: 'Want you to go, make you go, keep you waiting: học động từ kèm cả mẫu.',
    },
  ],
});
