/* B.XIV: Câu hỏi */
defineChapter('tenses', {
  id: 'questions',
  title: 'Câu hỏi',
  blurb: 'Đặt câu hỏi đúng ở mọi thì và trả lời thật tự nhiên.',
  lessons: [
    {
      id: 'yes-no-questions',
      title: 'Câu hỏi có hay không',
      english: 'Yes/no questions',
      goal: 'Bạn đặt được câu hỏi có hay không ở mọi thì và trả lời ngắn cho đúng.',
      cards: [
        {
          title: 'Đảo trợ động từ lên trước',
          text: `Tiếng Việt thêm “có... không?” quanh động từ. Tiếng Anh đưa <b>trợ động từ</b> (be, have, will, can, do: từ giúp động từ chính tạo thì và câu hỏi) lên trước chủ ngữ.
= Trợ động từ + S + phần còn lại?
> She is ready. Is she ready? | Cô ấy sẵn sàng rồi. Cô ấy sẵn sàng chưa?
> They will come. Will they come? | Họ sẽ đến. Họ có đến không?
! She is ready? | Trong bài viết và bài thi, hãy đảo: Is she ready?`,
          check: ask(
            'Đổi thành câu hỏi: “Nam can swim.”',
            'Can Nam swim?',
            ['Does Nam can swim?', 'Can swim Nam?', 'Can Nam swims?'],
            'Câu đã có trợ động từ can, nên chỉ đưa can lên trước chủ ngữ Nam, còn swim giữ nguyên mẫu. Không thêm does khi đã có can. “Can swim Nam” kéo nhầm cả động từ chính lên trước.',
          ),
        },
        {
          title: 'Không có trợ động từ: do, does, did',
          text: `Hiện tại đơn và quá khứ đơn (trừ be) không có sẵn trợ động từ, nên ta mượn <b>do, does, did</b>. Động từ chính trở về nguyên mẫu.
= Do/Does + S + V?
= Did + S + V?
> Does he work here? | Anh ấy có làm ở đây không?
> Did you see Anna? | Bạn có gặp Anna không?
! Does he works here? | Does đã mang -s, động từ chính bỏ -s: work.
! Did you saw Anna? | Did đã mang quá khứ, động từ chính là see.`,
          check: ask(
            '___ your sister like horror films?',
            'Does',
            ['Do', 'Is', 'Has'],
            'Động từ chính là like ở hiện tại đơn, chủ ngữ your sister là số ít, nên mượn does. Do dành cho I, you, we, they. Is và has không đứng trước động từ nguyên mẫu like.',
          ),
        },
        {
          title: 'Bảng câu hỏi ở các thì',
          text: `Khi có nhiều trợ động từ, chỉ <b>từ đầu tiên</b> lên trước chủ ngữ.
# Thì | Câu hỏi
# hiện tại tiếp diễn | Are you working?
# hiện tại hoàn thành | Have you eaten?
# hoàn thành tiếp diễn | Has he been waiting?
# quá khứ hoàn thành | Had they left?
# tương lai | Will she be staying?
! Has been he waiting? | Chỉ đưa has lên: Has he been waiting?`,
          check: ask(
            'Câu hỏi nào đúng?',
            'Have you been waiting long?',
            ['Have been you waiting long?', 'Do you have been waiting long?', 'Are you been waiting long?'],
            'Câu kể là “You have been waiting long”, trợ động từ đầu tiên là have. Chỉ mình have chuyển lên trước you, còn been waiting đứng nguyên sau chủ ngữ. Do không cần vì đã có have, are không đi với been.',
          ),
        },
        {
          title: 'Trả lời ngắn',
          text: `Trả lời ngắn dùng lại <b>đúng trợ động từ trong câu hỏi</b>, không lặp động từ chính.
= Yes, + S + trợ động từ.
= No, + S + trợ động từ + n’t.
> Did you lock the door? Yes, I did. | Bạn khóa cửa chưa? Rồi.
> Have they arrived? No, they haven’t. | Họ đến chưa? Chưa.
! Are you hungry? Yes, I’m. | Dạng yes không viết tắt: Yes, I am.
! Do you smoke? Yes, I smoke do. | Chỉ cần: Yes, I do.`,
          check: ask(
            '“Has Tom finished?” Câu trả lời ngắn nào đúng?',
            'Yes, he has.',
            ['Yes, he does.', 'Yes, he’s.', 'Yes, he is finished has.'],
            'Câu hỏi bắt đầu bằng has nên trả lời cũng dùng has. Does chỉ trả lời cho câu hỏi với does. Trong câu trả lời yes ngắn, không viết tắt thành “he’s”, vì từ cuối câu cần được nhấn.',
          ),
        },
        {
          title: 'Câu hỏi phủ định và Yes, No',
          text: `Hỏi phủ định khi bạn <b>ngạc nhiên</b> hoặc <b>chờ người kia đồng ý</b>.
= Trợ động từ + n’t + S + ...?
> Didn’t you sleep well? | Bạn ngủ không ngon à?
> Isn’t it beautiful? | Đẹp quá phải không?
- Yes, No theo <b>sự thật</b>, không theo người hỏi. “Don’t you like fish?”: không thích thì nói <b>No, I don’t</b>, dù tiếng Việt nói “Ừ, mình không thích”.
! Yes, I don’t. | Yes không đi với not. Sửa: No, I don’t.`,
          check: ask(
            '“Aren’t you cold?” Bạn không lạnh. Bạn trả lời thế nào?',
            'No, I’m not.',
            ['Yes, I’m not.', 'No, I am.', 'Yes, I am.'],
            'Sự thật là bạn không lạnh, nên câu trả lời là No đi với not. Tiếng Việt có thể nói “Ừ, không lạnh”, nhưng tiếng Anh không ghép yes với not. “Yes, I am” nghĩa là bạn đang lạnh.',
          ),
        },
      ],
      story: {
        title: 'Lạc nhau ở cổng',
        lines: [
          ['<b>Are you</b> still at the gate, Lan?', 'Lan ơi, bạn còn ở cổng không?'],
          ['Yes, <b>I am</b>. <b>Did you find</b> the ticket office?', 'Còn. Bạn tìm thấy quầy vé chưa?'],
          ['No, <b>I didn’t</b>. <b>Does it close</b> at nine?', 'Chưa. Quầy đóng cửa lúc chín giờ à?'],
          ['Yes, <b>it does</b>. <b>Haven’t you asked</b> anyone?', 'Ừ. Bạn chưa hỏi ai à?'],
          ['No, <b>I haven’t</b>. <b>Can you wait</b> for me?', 'Chưa. Bạn đợi mình được không?'],
          ['Of course I can. <b>Will you be</b> long?', 'Được chứ. Bạn có lâu không?'],
        ],
        checks: [
          ask(
            'Vì sao viết “Did you find” mà không viết “Did you found”?',
            'Vì did đã mang nghĩa quá khứ nên động từ chính về nguyên mẫu',
            [
              'Vì việc tìm vẫn đang diễn ra',
              'Vì you đi với động từ nguyên mẫu ở mọi thì',
              'Vì find không có dạng quá khứ',
            ],
            'Dấu quá khứ chỉ đặt một lần, và did đã giữ dấu đó, nên động từ chính trở về find. Find vẫn có dạng quá khứ là found, dùng trong câu kể: You found the office.',
          ),
          ask(
            '“Haven’t you asked anyone?” được trả lời “No, I haven’t”. Điều này nghĩa là gì?',
            'Người đó chưa hỏi ai.',
            ['Người đó đã hỏi rồi.', 'Người đó không đồng ý trả lời.', 'Người đó sẽ không hỏi ai.'],
            'Yes hay No theo sự thật. “No, I haven’t” là “I haven’t asked anyone”, tức chưa hỏi ai. Nếu đã hỏi, câu trả lời sẽ là “Yes, I have”, dù câu hỏi ở dạng phủ định.',
          ),
        ],
      },
      practice: [
        ask(
          '___ your parents at home now?',
          'Are',
          ['Is', 'Do', 'Does'],
          'Câu kể là “Your parents are at home”, đã có be nên chỉ đưa are lên trước. Do và does cần một động từ chính phía sau, ở đây không có. Is không hợp với chủ ngữ số nhiều.',
        ),
        ask(
          '___ you go to the park last night?',
          'Did',
          ['Do', 'Were', 'Have'],
          '“Last night” là quá khứ và động từ chính go ở nguyên mẫu, nên dùng did. Do nói về thói quen hiện tại. Were không đứng trước go nguyên mẫu, còn have cần V3 là gone.',
        ),
        ask(
          'Phần nào sai trong câu: “Does she speaks English?”',
          'speaks',
          ['Does', 'she', 'English'],
          'Does đã mang -s cho chủ ngữ she, nên động từ chính trở về nguyên mẫu: Does she speak English? Đánh dấu -s hai lần là lỗi rất thường gặp. Does ở đây đúng với she.',
        ),
        ask(
          'Đổi thành câu hỏi: “They watched the show.”',
          'Did they watch the show?',
          ['Did they watched the show?', 'Do they watched the show?', 'Watched they the show?'],
          'Watched là quá khứ đơn, không có trợ động từ, nên mượn did và trả động từ về watch. “Did they watched” đánh dấu quá khứ hai lần. Tiếng Anh ngày nay không đảo động từ thường như “watched they”.',
        ),
        ask(
          '“Do your friends play football?” Câu trả lời ngắn nào đúng?',
          'Yes, they do.',
          ['Yes, they are.', 'Yes, they play do.', 'Yes, do they.'],
          'Câu hỏi dùng do, nên câu trả lời ngắn cũng dùng do, chủ ngữ your friends đổi thành they. Are chỉ trả lời cho câu hỏi với be. “Do they” là thứ tự của câu hỏi, không phải câu trả lời.',
        ),
        ask(
          '___ it rained a lot this month?',
          'Has',
          ['Did', 'Is', 'Does'],
          'Động từ rained ở đây là V3 vì đứng sau chủ ngữ it, và “this month” chưa kết thúc, nên dùng has. Did và does đòi động từ nguyên mẫu rain. Is cần raining.',
        ),
        ask(
          'Đổi thành câu hỏi: “He will be working tomorrow.”',
          'Will he be working tomorrow?',
          ['Will be he working tomorrow?', 'Does he will be working tomorrow?', 'Will he working tomorrow?'],
          'Có hai trợ động từ là will và be, chỉ từ đầu tiên là will lên trước chủ ngữ. “Will be he” đưa lên quá nhiều, “will he working” làm rơi mất be, còn does thừa vì đã có will.',
        ),
        ask(
          'Câu nào đúng?',
          'Did Minh have breakfast this morning?',
          [
            'Did Minh had breakfast this morning?',
            'Had Minh breakfast did this morning?',
            'Does Minh had breakfast this morning?',
          ],
          'Have ở đây là động từ chính, nghĩa là ăn, nên câu hỏi quá khứ cần did + have. Had sau did là đánh dấu quá khứ hai lần. Does không khớp với bữa sáng đã xong.',
        ),
        ask(
          'Dịch câu: “Bạn đã bao giờ cưỡi ngựa chưa?”',
          'Have you ever ridden a horse?',
          ['Did you ever ridden a horse?', 'Have you ever rode a horse?', 'Are you ever ride a horse?'],
          'Hỏi về trải nghiệm từ trước đến nay thì dùng have + S + ever + V3, và V3 của ride là ridden. Rode là V2 nên không đi sau have. Did đòi động từ nguyên mẫu ride.',
        ),
        ask(
          'Bạn tưởng Mai biết Nam, nhưng Mai hỏi Nam là ai. Câu nào thể hiện sự ngạc nhiên của bạn?',
          'Don’t you know him?',
          ['Not you know him?', 'You don’t know him, do.', 'Don’t know you him?'],
          'Câu hỏi phủ định đặt n’t dính vào trợ động từ rồi mới đến chủ ngữ: Don’t you know him? Not không đứng một mình ở đầu câu hỏi. Động từ know phải ở sau chủ ngữ you.',
        ),
        ask(
          '“Didn’t you call her?” Thật ra bạn đã gọi rồi. Bạn trả lời thế nào?',
          'Yes, I did.',
          ['No, I did.', 'Yes, I didn’t.', 'No, I didn’t.'],
          'Yes và No theo sự thật. Bạn đã gọi, nên nói “Yes, I did”, dù câu hỏi có not. “No, I didn’t” nghĩa là chưa gọi. Yes không đi với didn’t, và no không đi với did.',
        ),
        ask(
          '“Are you tired?” Câu trả lời nào viết đúng?',
          'Yes, I am.',
          ['Yes, I’m.', 'Yes, I do.', 'Yes, am I.'],
          'Trong câu trả lời yes ngắn, be đứng cuối và được nhấn nên không viết tắt: Yes, I am. Do không trả lời cho câu hỏi với are. Dạng phủ định thì viết tắt được: No, I’m not.',
        ),
        ask(
          'Vì sao câu “Is he like coffee?” sai khi hỏi về sở thích?',
          'Vì like là động từ thường nên cần does',
          ['Vì coffee phải ở số nhiều', 'Vì he phải đi với are', 'Vì câu hỏi luôn bắt đầu bằng do'],
          'Like nghĩa là thích, một động từ thường ở hiện tại đơn, nên câu hỏi đúng là “Does he like coffee?”. Câu hỏi không luôn bắt đầu bằng do: khi có be, have, will hay can, ta đưa chính từ đó lên.',
        ),
        ask(
          '___ the train left when you got to the station?',
          'Had',
          ['Has', 'Did', 'Was'],
          'Mốc “when you got to the station” ở quá khứ, câu hỏi xem tàu đã rời đi trước mốc đó chưa, nên dùng had + V3. Did cần leave nguyên mẫu, has gắn với hiện tại, was cần leaving.',
        ),
      ],
      tip: 'Chỉ một trợ động từ lên trước chủ ngữ, và chỉ đánh dấu thì một lần.',
    },
    {
      id: 'wh-questions',
      title: 'Câu hỏi có từ để hỏi',
      english: 'Wh- questions',
      goal: 'Bạn chọn đúng từ để hỏi và sắp xếp đúng thứ tự câu hỏi ở mọi thì.',
      cards: [
        {
          title: 'Các từ để hỏi',
          text: `Tiếng Việt để từ hỏi ở cuối: “Bạn sống <b>ở đâu</b>?”. Tiếng Anh đưa từ hỏi lên <b>đầu câu</b>.
# Từ hỏi | Hỏi về | Từ hỏi khác
# what | cái gì | which: cái nào
# who | ai | whose: của ai
# where | ở đâu | when: khi nào
# why | vì sao | how: thế nào
> Where do you live? | Bạn sống ở đâu?
! You live where? | Đưa where lên đầu và thêm do: Where do you live?`,
          check: ask(
            '“___ is your birthday?” “In May.”',
            'When',
            ['Where', 'Who', 'Why'],
            'Câu trả lời “In May” là thời gian, nên từ hỏi phải là when. Where cần câu trả lời là một nơi, who cần một người, còn why cần một lý do bắt đầu bằng because.',
          ),
        },
        {
          title: 'Thứ tự từ',
          text: `Đặt từ hỏi trước một câu hỏi có hay không, phần sau giữ nguyên.
= Từ hỏi + trợ động từ + S + V...?
> Do you work here? Why do you work here? | Bạn làm ở đây à? Vì sao bạn làm ở đây?
> What are you doing? | Bạn đang làm gì?
> Where has she been? | Cô ấy đã ở đâu?
! What you are doing? | Chưa đảo: What are you doing?
! Where he went? | Thiếu did: Where did he go?`,
          check: ask(
            'Where ___ last weekend?',
            'did you go',
            ['you went', 'did you went', 'you did go'],
            'Sau từ hỏi vẫn cần trật tự câu hỏi: did + chủ ngữ + V nguyên mẫu. “You went” là thứ tự câu kể, “did you went” đánh dấu quá khứ hai lần, còn “you did go” chưa đảo.',
          ),
        },
        {
          title: 'Which, what và whose',
          text: `- <b>What</b>: hỏi mở, có rất nhiều khả năng.
- <b>Which</b>: chọn trong một nhóm nhỏ đã biết.
- <b>Whose</b>: hỏi chủ của vật.
= what / which / whose + danh từ + trợ động từ + S + V?
> What music do you like? | Bạn thích loại nhạc nào?
> Which bag is yours, the red one or the blue one? | Túi nào của bạn, đỏ hay xanh?
> Whose phone is this? | Điện thoại này của ai?
! Who’s phone is this? | Who’s là who is. Hỏi “của ai” viết whose.`,
          check: ask(
            '“___ umbrella is this?” “It’s Lan’s.”',
            'Whose',
            ['Who’s', 'Who', 'Which one'],
            'Câu trả lời “Lan’s” cho biết của ai, nên dùng whose đứng ngay trước danh từ umbrella. Who’s đọc giống whose nhưng là who is. Who không đứng trước danh từ, còn which one đã có one nên không thêm umbrella.',
          ),
        },
        {
          title: 'Họ nhà how',
          text: `How ghép với tính từ, trạng từ để hỏi mức độ, và từ ghép đó đi liền ở đầu câu.
# Cụm | Hỏi về
# how old / how tall | tuổi / chiều cao
# how often | bao lâu một lần
# how long | kéo dài bao lâu
# how far | bao xa
> How often do you cook? | Bạn nấu ăn bao lâu một lần?
! How do you often cook? | Hỏi mức thường xuyên: How often do you cook?`,
          check: ask(
            '“___ have you lived here?” “For six years.”',
            'How long',
            ['How often', 'How far', 'How many'],
            '“For six years” là một khoảng thời gian, nên hỏi bằng how long. How often cần câu trả lời như “twice a week”, how far hỏi quãng đường, còn how many phải có danh từ như years theo sau.',
          ),
        },
        {
          title: 'Giới từ ở cuối, what... like',
          text: `Động từ cần giới từ thì giữ giới từ ở <b>cuối câu hỏi</b>.
> Who are you waiting for? | Bạn đang đợi ai?
> Where are you from? | Bạn từ đâu đến?
! Who are you waiting? | Thiếu for, vì ta nói wait for someone.
= What + be + S + like? (hỏi đặc điểm)
> What is your teacher like? She is kind. | Cô giáo bạn là người thế nào? Cô hiền lắm.
- What does he look like? hỏi ngoại hình. How is he? hỏi sức khỏe.`,
          check: ask(
            '“___” “She’s friendly and very funny.”',
            'What is your boss like?',
            ['What does your boss like?', 'How old is your boss?', 'What is your boss doing?'],
            'Câu trả lời tả tính cách, nên câu hỏi là What is... like? Trong “What does your boss like?”, like là động từ thích, câu trả lời sẽ là một món đồ hay một sở thích.',
          ),
        },
      ],
      story: {
        title: 'Phỏng vấn người bán bỏng',
        lines: [
          [
            '<b>What do you sell</b> here? Popcorn and sweet corn.',
            'Cô bán gì ở đây ạ? Bắp rang và bắp ngọt.',
          ],
          [
            '<b>How long have you worked</b> here? For eight years.',
            'Cô làm ở đây bao lâu rồi? Tám năm rồi.',
          ],
          [
            '<b>Why did you choose</b> this job? Because I love happy faces.',
            'Vì sao cô chọn nghề này? Vì cô thích những gương mặt vui vẻ.',
          ],
          ['<b>Who do you work with</b>? My two sisters.', 'Cô làm cùng ai? Hai chị em gái của cô.'],
          [
            '<b>What are they like</b>? Noisy but very kind.',
            'Họ là người thế nào? Ồn ào nhưng rất tốt bụng.',
          ],
          [
            '<b>Which smell do you like</b> more, butter or sugar? Butter, of course.',
            'Cô thích mùi nào hơn, bơ hay đường? Bơ, tất nhiên rồi.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu “Who do you work with?” có with ở cuối?',
            'Vì ta nói work with someone nên giới từ phải được giữ lại',
            ['Vì mọi câu hỏi với who đều có with', 'Vì with làm câu lịch sự hơn', 'Vì with thay cho chủ ngữ'],
            'Câu kể là “I work with my sisters”. Khi sisters biến thành who và lên đầu câu, with vẫn ở lại sau động từ. Bỏ with đi thì câu không hỏi “làm cùng ai” nữa. Who không tự kéo theo with.',
          ),
          ask(
            'Trong câu “Which smell do you like more, butter or sugar?”, vì sao dùng which?',
            'Vì chỉ chọn giữa hai thứ đã nêu là bơ và đường',
            ['Vì smell không đếm được', 'Vì câu hỏi về người', 'Vì which đứng trước mọi danh từ'],
            '“Butter or sugar” là một nhóm nhỏ đã biết, nên hỏi chọn bằng which. Khi khả năng còn rộng mở, ta dùng what, như “What music do you like?”. Vì vậy không phải danh từ nào cũng đi với which.',
          ),
        ],
      },
      practice: [
        ask(
          '“___ do you go to school?” “By bus.”',
          'How',
          ['Where', 'When', 'What'],
          '“By bus” là cách đi lại, nên dùng how. Where hỏi nơi chốn, when hỏi thời gian. What hỏi sự vật, dù tiếng Việt nói “đi bằng gì” nên bạn dễ chọn nhầm.',
        ),
        ask(
          '“___ are you crying?” “Because I lost my dog.”',
          'Why',
          ['How', 'What', 'When'],
          'Câu trả lời bắt đầu bằng because, tức là nêu lý do, nên hỏi bằng why. How hỏi cách thức, when hỏi thời gian. What đứng đây sẽ hỏi vật, không khớp với because.',
        ),
        ask(
          'Câu nào đúng thứ tự?',
          'What time does the show start?',
          ['What time the show starts?', 'What time does start the show?', 'What time does the show starts?'],
          'Sau cụm từ hỏi what time là does + chủ ngữ + V nguyên mẫu. “The show starts” là thứ tự câu kể, “does start the show” đặt động từ trước chủ ngữ, còn starts sau does thừa -s.',
        ),
        ask(
          'Phần nào sai trong câu: “Where did you bought this hat?”',
          'bought',
          ['Where', 'did', 'this hat'],
          'Did đã mang dấu quá khứ, nên động từ chính phải là buy: Where did you buy this hat? Where và did đứng đúng chỗ. Đây là lỗi đánh dấu quá khứ hai lần.',
        ),
        ask(
          '“___ do you visit your grandparents?” “Twice a month.”',
          'How often',
          ['How long', 'How many', 'How far'],
          '“Twice a month” là mức thường xuyên, nên hỏi bằng how often. How long hỏi kéo dài bao lâu, câu trả lời sẽ là “for two days”. How many cần danh từ đi kèm, ví dụ how many times.',
        ),
        ask(
          'Tạo câu hỏi cho phần in đậm: “She is reading <b>a letter</b>.”',
          'What is she reading?',
          ['What she is reading?', 'What does she reading?', 'What is reading she?'],
          'A letter là vật, nên dùng what, rồi đưa is lên trước she. “What she is reading” chưa đảo. Does không đi với reading vì câu gốc đã có be. Reading phải đứng sau chủ ngữ.',
        ),
        ask(
          '___ seat do you want, the one by the window or the one by the door?',
          'Which',
          ['Who', 'Whose', 'How'],
          'Câu nêu rõ hai lựa chọn, by the window hoặc by the door, nên dùng which + danh từ. Whose hỏi chỗ ngồi của ai, trái với phần sau. Who và how không đứng trước danh từ seat.',
        ),
        ask(
          'Dịch câu: “Bạn đang nói chuyện với ai vậy?”',
          'Who are you talking to?',
          ['Who are you talking?', 'Who you are talking to?', 'Who do you talking to?'],
          'Ta nói talk to someone, nên to ở lại cuối câu hỏi. Câu thiếu to làm mất nghĩa “với”. “Who you are” chưa đảo be lên trước, còn do không đi với talking.',
        ),
        ask(
          '“___” “He’s tall, and he has short black hair.”',
          'What does Tom look like?',
          ['What does Tom like?', 'How does Tom like?', 'What is Tom look like?'],
          'Câu trả lời tả ngoại hình, nên hỏi What does... look like? “What does Tom like?” hỏi sở thích. Look là động từ thường nên cần does, vì vậy “What is Tom look like” sai.',
        ),
        ask(
          'Phần nào sai trong câu: “Who’s jacket is on my chair?”',
          'Who’s',
          ['jacket', 'is', 'on my chair'],
          'Trước danh từ jacket, muốn hỏi “của ai” phải viết whose: Whose jacket is on my chair? Who’s là viết tắt của who is nên câu thành “ai là áo khoác”. Hai từ đọc giống nhau nên dễ viết lẫn.',
        ),
        ask(
          '___ it take to get to the airport from here?',
          'How long does',
          ['How long is', 'How long do', 'How far does'],
          'Khung hỏi thời gian cần cho một việc là How long does it take + to V. Take là động từ thường và chủ ngữ là it nên cần does. Is không đi với take, còn how far hỏi quãng đường: How far is it?',
        ),
        ask(
          'Câu nào hỏi về tính cách của Mai?',
          'What is Mai like?',
          ['How is Mai?', 'What does Mai like?', 'Where is Mai?'],
          'What is... like? hỏi người đó thế nào về tính cách. “How is Mai?” hỏi thăm sức khỏe, tình hình. “What does Mai like?” hỏi Mai thích gì, vì like ở đó là động từ chính đi với does.',
        ),
        ask(
          'Tạo câu hỏi cho phần in đậm: “They have been waiting <b>since six</b>.”',
          'How long have they been waiting?',
          [
            'How long they have been waiting?',
            'How long have been they waiting?',
            'How long do they have been waiting?',
          ],
          'Since six cho biết đã đợi từ bao giờ đến nay, nên hỏi bằng how long. Chỉ have chuyển lên trước they, còn been waiting ở sau. Đã có have làm trợ động từ thì không thêm do.',
        ),
        ask(
          'Vì sao câu “How many money do you need?” sai?',
          'Vì money không đếm được nên phải dùng how much',
          ['Vì money phải thêm -s', 'Vì cần does thay cho do', 'Vì how many chỉ hỏi về người'],
          'How many đi với danh từ đếm được số nhiều, còn money là danh từ không đếm được nên dùng how much money. Do hợp với you nên không cần đổi. How many hỏi được cả đồ vật, như how many books.',
        ),
      ],
      tip: 'Từ hỏi + trợ động từ + chủ ngữ + động từ.',
    },
    {
      id: 'subject-questions',
      title: 'Hỏi chủ ngữ, hỏi tân ngữ',
      english: 'Subject and object questions',
      goal: 'Bạn biết khi nào câu hỏi với who, what cần do, does, did và khi nào không.',
      cards: [
        {
          title: 'Ai thích ai?',
          text: `“Ai yêu Mai?” và “Mai yêu ai?” là hai câu hỏi khác nhau. Tiếng Việt phân biệt bằng <b>vị trí</b> của “ai”, tiếng Anh phân biệt bằng <b>do/does/did</b>.
- Hỏi <b>chủ ngữ</b> (người làm): không dùng do.
- Hỏi <b>tân ngữ</b> (người nhận): dùng do.
> Who loves Mai? Tom loves Mai. | Ai yêu Mai? Tom yêu Mai.
> Who does Mai love? Mai loves Nam. | Mai yêu ai? Mai yêu Nam.`,
          check: ask(
            'Tom called Anna. Câu hỏi nào có câu trả lời là “Tom”?',
            'Who called Anna?',
            ['Who did Tom call?', 'Who did Anna call?', 'Who did call Tom?'],
            'Tom là người làm, tức chủ ngữ, nên who thế ngay vào chỗ Tom: Who called Anna? “Who did Tom call?” hỏi người nhận cuộc gọi, câu trả lời là Anna. “Who did Anna call?” đảo vai hai người.',
          ),
        },
        {
          title: 'Khung hỏi chủ ngữ',
          text: `Từ hỏi đứng đúng chỗ chủ ngữ, động từ chia bình thường như câu kể.
= Who / What + V (chia thì) + ...?
> Who lives here? | Ai sống ở đây?
> Who broke the window? | Ai làm vỡ cửa sổ?
> What happened? | Chuyện gì đã xảy ra?
! Who did break the window? | Hỏi chủ ngữ thì bỏ did và chia động từ: broke.
! What did happen? | Sửa: What happened?`,
          check: ask(
            'What ___ to your hand? It’s red.',
            'happened',
            ['did happen', 'did it happen', 'was happen'],
            'What là chủ ngữ của happen, nên động từ chia thẳng quá khứ: happened. Did không dùng khi hỏi chủ ngữ. “Did it happen” thêm chủ ngữ it trong khi what đã giữ vai đó, was happen ghép sai hai động từ.',
          ),
        },
        {
          title: 'Khung hỏi tân ngữ',
          text: `Khi câu đã có chủ ngữ riêng, who/what là tân ngữ, và câu cần trợ động từ như mọi câu hỏi.
= Who / What + do/does/did + S + V?
> Who did you meet? | Bạn đã gặp ai?
> What does he want? | Anh ấy muốn gì?
! Who you met? | Có chủ ngữ you nên cần did: Who did you meet?
- <b>Whom</b> là dạng trang trọng của who khi hỏi tân ngữ: Whom did you meet? Khi nói chuyện, người ta dùng who.`,
          check: ask(
            'Who ___ to the party last week? I hope you asked Lan.',
            'did you invite',
            ['you invited', 'did you invited', 'invited you'],
            'Câu sau cho biết bạn là người mời, nên you là chủ ngữ, who là tân ngữ, cần did + you + V. “Invited you” lại hỏi ai đã mời bạn. Invited sau did đánh dấu quá khứ hai lần.',
          ),
        },
        {
          title: 'Who, what thường số ít',
          text: `Khi who, what làm chủ ngữ, động từ thường chia <b>số ít</b>, dù câu trả lời có nhiều người.
> Who wants ice cream? We do! | Ai muốn ăn kem? Chúng con!
> What makes you happy? | Điều gì làm bạn vui?
- Với be, who chia theo danh từ phía sau: Who are those boys?
= Which / How many + danh từ + V...?
> How many people live here? | Bao nhiêu người sống ở đây?
> Which bus goes to Hue? | Xe buýt nào đi Huế?`,
          check: ask(
            'Who ___ to go on the big wheel?',
            'wants',
            ['want', 'does want', 'do want'],
            'Who là chủ ngữ và ở hiện tại đơn động từ chia số ít, có -s: wants. Want thiếu -s. Hỏi chủ ngữ không cần do hay does, nên hai cụm có do và does đều thừa.',
          ),
        },
        {
          title: 'Trả lời và mẹo kiểm tra',
          text: `Muốn biết có cần do hay không, hãy thử <b>thay who/what bằng someone/something</b>.
= Someone called you. → Who called you?
= You called someone. → Who did you call?
- Trả lời ngắn cho câu hỏi chủ ngữ: chủ ngữ + trợ động từ.
> Who made this cake? Lan did. | Ai làm bánh này? Lan làm.
> Who can drive? I can. | Ai lái xe được? Mình lái được.
- Có be, have, will, can thì từ đó đứng ngay sau who: Who is singing?`,
          check: ask(
            '“Who cooked dinner?” Câu trả lời ngắn nào đúng?',
            'My dad did.',
            ['My dad was.', 'Did my dad.', 'My dad cook did.'],
            'Cooked là động từ thường ở quá khứ đơn, nên câu trả lời ngắn mượn did thay cho cooked dinner. Was chỉ thay cho be. Chủ ngữ phải đứng trước did vì đây là câu trả lời, không phải câu hỏi.',
          ),
        },
      ],
      story: {
        title: 'Ai ăn hết kẹo?',
        lines: [
          [
            '<b>What happened</b> to my candy? The bag is empty.',
            'Kẹo của mình bị sao thế này? Túi trống trơn.',
          ],
          ['<b>Who took</b> it? I only left it for a minute.', 'Ai lấy vậy? Mình chỉ để đó một phút thôi.'],
          ['<b>Who did you see</b> near the table?', 'Bạn thấy ai ở gần bàn?'],
          ['I saw Minh. He <b>was</b> laughing.', 'Mình thấy Minh. Cậu ấy đang cười.'],
          ['And <b>what did he say</b>?', 'Thế cậu ấy nói gì?'],
          ['He said, “<b>Who likes</b> candy? I do!”', 'Cậu ấy nói: “Ai thích kẹo nào? Mình thích!”'],
        ],
        checks: [
          ask(
            'Vì sao “Who took it?” không có did, còn “Who did you see?” lại có?',
            'Vì câu đầu hỏi người làm, câu sau hỏi người được nhìn thấy',
            ['Vì take là động từ bất quy tắc', 'Vì câu sau lịch sự hơn', 'Vì see không có dạng quá khứ'],
            'Trong câu đầu who là chủ ngữ của took nên không cần trợ động từ. Trong câu sau chủ ngữ là you, who là tân ngữ, nên cần did. See cũng có dạng quá khứ là saw, vì vậy lý do không nằm ở động từ.',
          ),
          ask(
            'Nếu muốn hỏi “Minh nhìn thấy ai?”, câu nào đúng?',
            'Who did Minh see?',
            ['Who saw Minh?', 'Who Minh saw?', 'Who did see Minh?'],
            'Minh là người nhìn, tức chủ ngữ, còn who là người được nhìn thấy, nên cần did + Minh + see. “Who saw Minh?” đảo nghĩa thành ai nhìn thấy Minh. “Who Minh saw” thiếu did.',
          ),
        ],
      },
      practice: [
        ask(
          'Who ___ in that big house?',
          'lives',
          ['live', 'does live', 'is live'],
          'Who đứng chỗ chủ ngữ, nên động từ chia thẳng như câu kể với số ít: lives. Does không cần khi hỏi chủ ngữ. Live thiếu -s, còn is live ghép hai động từ không đúng khung.',
        ),
        ask(
          'Who ___ this photo? It’s beautiful.',
          'took',
          ['did take', 'did took', 'taken'],
          'Câu hỏi về người chụp, tức chủ ngữ, nên động từ chia thẳng quá khứ: took. Thêm did là áp dụng nhầm khung hỏi tân ngữ. Taken là V3, không đứng một mình làm động từ chính.',
        ),
        ask(
          'What ___ for breakfast this morning, Mai?',
          'did you eat',
          ['you ate', 'ate you', 'did you ate'],
          'Người ăn là you, tức đã có chủ ngữ riêng, nên what là tân ngữ và cần did + you + eat. “You ate” thiếu trợ động từ, “ate you” biến món ăn thành kẻ ăn bạn, ate sau did thừa dấu quá khứ.',
        ),
        ask(
          'Phần nào sai trong câu: “Who did tell you this story?” khi chỉ hỏi bình thường “Ai kể?”',
          'did tell',
          ['Who', 'you', 'this story'],
          'Người kể là who, chủ ngữ của câu, nên không cần did: Who told you this story? You ở đây là người nghe, tức tân ngữ. Did chỉ xuất hiện khi câu có một chủ ngữ khác.',
        ),
        ask(
          'Lan helped Nam. Câu hỏi nào có câu trả lời là “Nam”?',
          'Who did Lan help?',
          ['Who helped Nam?', 'Who did Nam help?', 'Who helped Lan?'],
          'Nam là người được giúp, tức tân ngữ, còn Lan là chủ ngữ, nên cần did + Lan + help. “Who helped Nam?” có câu trả lời là Lan. “Who did Nam help?” biến Nam thành người giúp.',
        ),
        ask(
          'Dịch câu: “Ai dạy bạn tiếng Anh?”',
          'Who teaches you English?',
          ['Who do you teach English?', 'Who does teach you English?', 'Who teach you English?'],
          '“Ai” là người dạy, tức chủ ngữ, nên động từ chia số ít: teaches. “Who do you teach” lại nghĩa là bạn dạy ai. Does không cần ở câu hỏi chủ ngữ, và teach thiếu -es.',
        ),
        ask(
          'How many students ___ late yesterday?',
          'came',
          ['did come', 'did they come', 'were come'],
          '“How many students” là chủ ngữ của câu, nên động từ chia thẳng: came. Did chỉ dùng khi có chủ ngữ khác, như “How many students did you see?”. Were come ghép hai động từ không đúng khung.',
        ),
        ask(
          'Which team ___ the match last night?',
          'won',
          ['did win', 'did won', 'was win'],
          'Which team là chủ ngữ, tức đội thắng, nên chỉ cần quá khứ đơn: won. Did win là khung hỏi tân ngữ, dùng khi có chủ ngữ khác như “Which match did they win?”.',
        ),
        ask(
          '“Who wants more rice?” Câu trả lời ngắn nào đúng?',
          'I do.',
          ['I am.', 'I does.', 'Do I.'],
          'Wants là động từ thường ở hiện tại đơn, nên câu trả lời ngắn dùng do, và với chủ ngữ I là do chứ không phải does. Am thay cho be. “Do I” là thứ tự của câu hỏi.',
        ),
        ask(
          'Tạo câu hỏi cho phần in đậm: “<b>The noise</b> woke the baby.”',
          'What woke the baby?',
          ['What did wake the baby?', 'What did the baby wake?', 'What the baby woke?'],
          'The noise là vật và là chủ ngữ, nên what thế vào đúng chỗ đó, động từ giữ nguyên woke. “What did the baby wake?” đổi em bé thành chủ ngữ. Hỏi chủ ngữ bình thường không thêm did.',
        ),
        ask(
          'Tạo câu hỏi cho phần in đậm: “Anna sent <b>a present</b> to her mother.”',
          'What did Anna send to her mother?',
          [
            'What sent Anna to her mother?',
            'What Anna sent to her mother?',
            'What did Anna sent to her mother?',
          ],
          'A present là tân ngữ, Anna là chủ ngữ, nên cần did + Anna + send. “What sent Anna” nghĩa là cái gì đã gửi Anna đi. Sent sau did đánh dấu quá khứ hai lần.',
        ),
        ask(
          'Who ___ at the gate? I can hear a voice.',
          'is waiting',
          ['does wait', 'is he waiting', 'waiting'],
          'Who là chủ ngữ và việc đang diễn ra, nên be đứng ngay sau who: Who is waiting? Thêm he là có hai chủ ngữ. Waiting một mình thiếu be, does không cần khi hỏi chủ ngữ.',
        ),
        ask(
          'Trong câu “Who did Tom marry?”, who giữ vai gì?',
          'Tân ngữ của marry',
          ['Chủ ngữ của marry', 'Trạng ngữ chỉ nơi chốn', 'Trợ động từ'],
          'Câu đã có chủ ngữ là Tom, và did đứng trước Tom, nên who là người được cưới, tức tân ngữ. Nếu who là chủ ngữ, câu sẽ là “Who married Tom?” và không có did.',
        ),
        ask(
          'Câu nào sai?',
          'What you want for dinner?',
          ['What makes you happy?', 'Who wants more tea?', 'What did you want?'],
          '“What you want for dinner?” đã có chủ ngữ you nên what là tân ngữ, câu phải có do: What do you want for dinner? Trong “What makes you happy?” và “Who wants more tea?”, từ hỏi chính là chủ ngữ nên không cần do.',
        ),
      ],
      tip: 'Hỏi người làm: không do. Hỏi người nhận: có do.',
    },
    {
      id: 'tag-questions',
      title: 'Câu hỏi đuôi',
      english: 'Question tags',
      goal: 'Bạn thêm đúng phần đuôi “phải không?” cho mọi loại câu và trả lời không bị nhầm.',
      cards: [
        {
          title: 'Phải không? trong tiếng Anh',
          text: `Tiếng Việt thêm “phải không, nhỉ, đúng không” cho mọi câu. Tiếng Anh thêm một <b>câu hỏi nhỏ</b> đổi theo câu chính.
= câu khẳng định, + đuôi phủ định?
= câu phủ định, + đuôi khẳng định?
> You are Nam, aren’t you? | Bạn là Nam, phải không?
> It isn’t far, is it? | Không xa, đúng không?
! You are Nam, no? | Trong tiếng Anh chuẩn, dùng đuôi theo câu: aren’t you?`,
          check: ask(
            'She is your sister, ___?',
            'isn’t she',
            ['isn’t your sister', 'isn’t her', 'doesn’t she'],
            'Câu chính khẳng định với is, nên đuôi phủ định: isn’t she. Trong đuôi phải dùng đại từ chủ ngữ she, không dùng her hay lặp lại your sister. Doesn’t đi với động từ thường, ở đây động từ là be.',
          ),
        },
        {
          title: 'Đuôi lấy từ đâu?',
          text: `Đuôi gồm <b>trợ động từ của câu chính</b> và <b>đại từ</b> thay cho chủ ngữ. Không có trợ động từ thì mượn do, does, did.
# Câu chính | Đuôi
# Lan can swim, | can’t she?
# They have left, | haven’t they?
# Tom works here, | doesn’t he?
# You didn’t call, | did you?
! Tom works here, isn’t he? | Works là động từ thường: doesn’t he?`,
          check: ask(
            'Your parents went to Hue last week, ___?',
            'didn’t they',
            ['weren’t they', 'don’t they', 'didn’t your parents'],
            'Went là quá khứ đơn của động từ thường, nên đuôi mượn did và ở dạng phủ định: didn’t they. Weren’t dành cho be. Your parents phải đổi thành they, không lặp lại danh từ trong đuôi.',
          ),
        },
        {
          title: 'Các đuôi đặc biệt',
          text: `# Câu chính | Đuôi
# I am late, | aren’t I?
# Let’s go, | shall we?
# Open the door, | will you?
# There is a lift, | isn’t there?
# This is yours, | isn’t it?
# Everyone came, | didn’t they?
- Sau câu có <b>nothing, everything</b>, đuôi dùng it: Nothing is wrong, is it?`,
          check: ask(
            'Let’s take a photo, ___?',
            'shall we',
            ['don’t we', 'are we', 'let us'],
            'Câu rủ bắt đầu bằng Let’s có đuôi cố định là shall we. Don’t we chỉ hợp với câu kể như “We take photos, don’t we?”. Không lặp lại let us trong phần đuôi.',
          ),
        },
        {
          title: 'Từ có nghĩa phủ định',
          text: `Câu có <b>never, hardly, rarely, no, nobody, nothing, few, little</b> đã mang nghĩa phủ định, dù không có not. Đuôi phải <b>khẳng định</b>.
> He never smiles, does he? | Anh ấy chẳng bao giờ cười nhỉ?
> Nobody called, did they? | Không ai gọi, phải không?
! He never smiles, doesn’t he? | Never đã là phủ định: does he?
- Với have to và have nghĩa là “ăn, uống”, đuôi mượn do: You have lunch at noon, don’t you?`,
          check: ask(
            'You have never been to Hanoi, ___?',
            'have you',
            ['haven’t you', 'do you', 'did you'],
            'Never làm câu mang nghĩa phủ định, nên đuôi phải khẳng định, và trợ động từ của câu là have: have you. Haven’t you thành phủ định hai lần. Do và did không phải trợ động từ của câu này.',
          ),
        },
        {
          title: 'Lên giọng, xuống giọng, trả lời',
          text: `- <b>Xuống giọng</b> ở đuôi: bạn khá chắc, chỉ chờ người kia đồng ý.
- <b>Lên giọng</b>: bạn thật sự muốn hỏi.
- Trả lời theo <b>sự thật</b>, dùng trợ động từ của đuôi.
= Yes + ý khẳng định. No + ý phủ định.
> You don’t eat meat, do you? No, I don’t. | Bạn không ăn thịt nhỉ? Ừ, mình không ăn.
! Yes, I don’t. | Người Việt hay nói “Vâng, không ăn”. Tiếng Anh: No, I don’t.`,
          check: ask(
            '“You aren’t from here, are you?” Đúng là bạn không phải người ở đây. Bạn trả lời thế nào?',
            'No, I’m not.',
            ['Yes, I’m not.', 'Yes, I am.', 'No, I am.'],
            'Sự thật là phủ định, nên trả lời No kèm not: No, I’m not. Tiếng Việt nói “Vâng, không phải”, nhưng yes không ghép với not. “Yes, I am” lại nghĩa là bạn đúng là người ở đây.',
          ),
        },
      ],
      story: {
        title: 'Trên vòng quay lớn',
        lines: [
          ['The view is wonderful, <b>isn’t it</b>?', 'Cảnh đẹp tuyệt nhỉ?'],
          ['Yes, it is. You’re not afraid, <b>are you</b>?', 'Ừ, đẹp thật. Bạn không sợ đấy chứ?'],
          [
            'No, I’m not. We’ve been here before, <b>haven’t we</b>?',
            'Không. Mình từng đến đây rồi mà, đúng không?',
          ],
          [
            'Yes, last summer. Your brother came too, <b>didn’t he</b>?',
            'Ừ, hè năm ngoái. Anh trai bạn cũng đến, phải không?',
          ],
          [
            'He did, but he never opened his eyes, <b>did he</b>?',
            'Có, nhưng anh ấy chẳng mở mắt lần nào, nhỉ?',
          ],
          [
            'No, he didn’t! Let’s send him a photo, <b>shall we</b>?',
            'Không hề! Mình gửi cho anh ấy một tấm ảnh nhé?',
          ],
        ],
        checks: [
          ask(
            'Vì sao đuôi của “he never opened his eyes” là did he, không phải didn’t he?',
            'Vì never đã làm câu mang nghĩa phủ định',
            ['Vì opened là động từ bất quy tắc', 'Vì eyes là số nhiều', 'Vì câu nói về tương lai'],
            'Câu chính phủ định thì đuôi khẳng định. Never không có not nhưng nghĩa vẫn là “không bao giờ”, nên dùng did he. Did xuất hiện vì opened là quá khứ đơn. Open là động từ có quy tắc.',
          ),
          ask(
            '“The view is wonderful, isn’t it?” Nếu đổi the view thành the lights và is thành are, đuôi sẽ là gì?',
            'aren’t they',
            ['isn’t it', 'aren’t the lights', 'don’t they'],
            'Chủ ngữ số nhiều the lights đổi thành they, và be là are nên đuôi phủ định là aren’t they. Isn’t it chỉ hợp với the view, số ít. Đuôi không lặp danh từ, và don’t không thay cho be.',
          ),
        ],
      },
      practice: [
        ask(
          'It’s cold today, ___?',
          'isn’t it',
          ['wasn’t it', 'doesn’t it', 'isn’t today'],
          'It’s ở đây là it is, câu khẳng định, nên đuôi phủ định là isn’t it. Wasn’t là quá khứ, không khớp với is. Doesn’t dành cho động từ thường. Đuôi lấy chủ ngữ it, không lấy today.',
        ),
        ask(
          'You don’t like milk, ___?',
          'do you',
          ['don’t you', 'are you', 'did you'],
          'Câu chính đã phủ định với don’t, nên đuôi khẳng định: do you. Don’t you làm cả hai phần cùng phủ định. Are thay cho be, còn did thuộc quá khứ, không khớp với don’t.',
        ),
        ask(
          'Nam plays the guitar, ___?',
          'doesn’t he',
          ['isn’t he', 'don’t he', 'plays he'],
          'Plays là động từ thường ở hiện tại đơn, chủ ngữ Nam là số ít, nên mượn does và thêm not: doesn’t he. Isn’t dành cho be. Don’t không đi với he. Động từ chính không nhắc lại trong đuôi.',
        ),
        ask(
          'Phần nào sai trong câu: “Your mother can drive, can’t your mother?”',
          'can’t your mother',
          ['Your mother', 'can', 'drive'],
          'Đuôi phải dùng đại từ thay cho chủ ngữ, không lặp danh từ: can’t she. Trợ động từ can’t đã chọn đúng vì câu chính khẳng định với can. Phần câu chính không có lỗi nào.',
        ),
        ask(
          'They’ve finished the new ride, ___?',
          'haven’t they',
          ['aren’t they', 'didn’t they', 'hasn’t they'],
          'They’ve là they have, thấy rõ qua V3 finished và tân ngữ phía sau, nên đuôi là haven’t they. Aren’t dành cho they’re. Didn’t cần quá khứ đơn. Hasn’t không đi với they.',
        ),
        ask(
          'He’d already left when you called, ___?',
          'hadn’t he',
          ['wouldn’t he', 'didn’t he', 'hasn’t he'],
          'He’d có thể là he had hoặc he would. Sau nó là V3 left cùng với already, nên đây là had, đuôi là hadn’t he. Wouldn’t cần V nguyên mẫu, didn’t cần quá khứ đơn.',
        ),
        ask(
          'I’m on the list, ___?',
          'aren’t I',
          ['wasn’t I', 'don’t I', 'isn’t I'],
          'Câu bắt đầu bằng I am có đuôi đặc biệt là aren’t I, vì tiếng Anh chuẩn không có dạng viết tắt của am not. Wasn’t là quá khứ, không khớp với I’m. Isn’t và don’t không hợp với I am.',
        ),
        ask(
          'There weren’t many people, ___?',
          'were there',
          ['were they', 'weren’t there', 'was there'],
          'Câu bắt đầu bằng there thì đuôi cũng dùng there, và câu chính phủ định nên đuôi khẳng định: were there. They không thay cho there trong khung này. Was không khớp với weren’t.',
        ),
        ask(
          'Nobody knows the answer, ___?',
          'do they',
          ['don’t they', 'does nobody', 'aren’t they'],
          'Nobody mang nghĩa phủ định nên đuôi khẳng định, và đại từ thay cho nobody là they: do they. Don’t they thành phủ định hai lần. Aren’t không đi với know vì đó là động từ thường.',
        ),
        ask(
          'Câu nào đúng?',
          'She hardly eats anything, does she?',
          [
            'She hardly eats anything, doesn’t she?',
            'She hardly eats anything, is she?',
            'She hardly eats anything, does her?',
          ],
          'Hardly nghĩa là hầu như không, tức đã phủ định, nên đuôi phải khẳng định: does she. Is không thay cho eats. Trong đuôi cần đại từ chủ ngữ she, không dùng her.',
        ),
        ask(
          'Dịch câu: “Lan đã nói với bạn rồi, đúng không?” (chuyện tối qua)',
          'Lan told you last night, didn’t she?',
          [
            'Lan told you last night, doesn’t she?',
            'Lan told you last night, wasn’t she?',
            'Lan told you last night, didn’t Lan?',
          ],
          'Told là quá khứ đơn, câu khẳng định, nên đuôi là didn’t she. Doesn’t thuộc hiện tại, không khớp với told. Wasn’t dành cho be, và Lan phải đổi thành she.',
        ),
        ask(
          '“You haven’t eaten, have you?” Thật ra bạn ăn rồi. Bạn trả lời thế nào?',
          'Yes, I have.',
          ['No, I have.', 'Yes, I haven’t.', 'No, I haven’t.'],
          'Trả lời theo sự thật: bạn đã ăn, nên là yes cùng dạng khẳng định have. “No, I haven’t” nghĩa là chưa ăn. Ghép no với have hoặc yes với haven’t đều mâu thuẫn trong tiếng Anh.',
        ),
        ask(
          'You have dinner at seven every day, ___?',
          'don’t you',
          ['aren’t you', 'hasn’t you', 'didn’t you'],
          'Have dinner nghĩa là ăn tối, nên have là động từ thường và đuôi mượn do: don’t you. “Every day” cho biết đây là hiện tại đơn, vì vậy didn’t không hợp. Aren’t dành cho be.',
        ),
        ask(
          'Vì sao câu “This is your bag, isn’t this?” sai?',
          'Vì this phải đổi thành it trong đuôi',
          ['Vì đuôi phải là is it', 'Vì bag phải ở số nhiều', 'Vì cần doesn’t'],
          'Trong đuôi, this và that đổi thành it, these và those đổi thành they, nên câu đúng là “This is your bag, isn’t it?”. Câu chính khẳng định nên đuôi vẫn phủ định, và be không cần does.',
        ),
      ],
      tip: 'Câu chính có thì đuôi không, câu chính không thì đuôi có.',
    },
    {
      id: 'so-neither',
      title: 'So do I, neither do I',
      english: 'So, neither and short answers',
      goal: 'Bạn nói được “tôi cũng vậy”, “tôi cũng không” và những câu đáp ngắn bằng đúng trợ động từ.',
      cards: [
        {
          title: 'Tôi cũng vậy: so',
          text: `Muốn nói “cũng vậy” sau một câu <b>khẳng định</b>, dùng so và <b>đảo</b> trợ động từ lên trước chủ ngữ. Trợ động từ lấy từ câu vừa nghe.
= So + trợ động từ + S
> I am hungry. So am I. | Tôi đói. Tôi cũng vậy.
> Tom can cook. So can Lan. | Tom biết nấu ăn. Lan cũng vậy.
> I like tea. So do I. | Tôi thích trà. Tôi cũng vậy.
! I like tea. So am I. | Like là động từ thường nên cần do: So do I.`,
          check: ask(
            '“I live near the park.” “___.”',
            'So do I',
            ['So am I', 'So I live', 'Neither do I'],
            'Live là động từ thường ở hiện tại đơn, nên câu đáp mượn do: So do I. Am chỉ đáp cho câu có am, is, are. Neither dùng sau câu phủ định, mà câu này khẳng định.',
          ),
        },
        {
          title: 'Tôi cũng không: neither, nor',
          text: `Sau câu <b>phủ định</b>, dùng neither hoặc nor. Hai từ này đã mang nghĩa không, nên trợ động từ ở dạng <b>khẳng định</b>.
= Neither / Nor + trợ động từ + S
> I don’t smoke. Neither do I. | Tôi không hút thuốc. Tôi cũng không.
> She hasn’t eaten. Nor have we. | Cô ấy chưa ăn. Chúng tôi cũng chưa.
! I don’t smoke. Neither don’t I. | Phủ định hai lần. Sửa: Neither do I.
! I don’t smoke. So do I. | Câu phủ định không đáp bằng so.`,
          check: ask(
            '“I can’t swim.” “___.”',
            'Neither can I',
            ['Neither can’t I', 'So can I', 'Neither I can'],
            'Câu nghe được là phủ định với can’t, nên đáp bằng neither + can + I. Neither đã có nghĩa không, thêm can’t là thừa. So chỉ dùng sau câu khẳng định, và trợ động từ phải đứng trước chủ ngữ.',
          ),
        },
        {
          title: 'Chọn trợ động từ theo thì',
          text: `# Câu nghe được | Đáp
# I was tired. | So was I.
# I went home. | So did I.
# I’ve finished. | So have I.
# I’ll be there. | So will I.
# I didn’t know. | Neither did I.
- Chủ ngữ mới đổi thì trợ động từ cũng đổi theo: I am tired. So <b>is</b> Tom.
! I went home. So went I. | Không đảo động từ thường, mượn did: So did I.`,
          check: ask(
            '“My brother works at night.” “___ my parents.”',
            'So do',
            ['So does', 'So are', 'So work'],
            'Works là hiện tại đơn nên mượn do hoặc does. Chủ ngữ của câu đáp là my parents, số nhiều, nên chọn do. Does khớp với my brother chứ không khớp với chủ ngữ mới.',
          ),
        },
        {
          title: 'Too, either và me too',
          text: `Cách khác, không đảo: <b>too</b> cho câu khẳng định, <b>either</b> cho câu phủ định, đều ở cuối câu.
= S + trợ động từ + , too
= S + trợ động từ + not + , either
> I do, too. | Tôi cũng vậy.
> I don’t, either. | Tôi cũng không.
- Nói thân mật: Me too. / Me neither.
! I don’t like it, too. | Câu phủ định dùng either: I don’t like it, either.`,
          check: ask(
            'Nam doesn’t eat meat, and his wife doesn’t, ___.',
            'either',
            ['too', 'neither', 'so'],
            'Vế sau đã có doesn’t nên “cũng không” ở cuối câu là either. Too chỉ dùng trong câu khẳng định. Neither tự mang nghĩa phủ định, đứng sau doesn’t sẽ thành phủ định hai lần.',
          ),
        },
        {
          title: 'Nói ngược lại và I think so',
          text: `Khi bạn <b>khác</b> người kia, chỉ dùng chủ ngữ + trợ động từ, không đảo.
> I like horror films. I don’t. | Tôi thích phim kinh dị. Tôi thì không.
> I can’t dance. I can! | Tôi không biết nhảy. Tôi thì biết!
= think / hope / believe + so
> Is it open? I think so. | Mở cửa chưa? Tôi nghĩ là rồi.
- Phủ định: <b>I don’t think so</b>, nhưng <b>I hope not</b>.
! I think yes. | Sửa: I think so.`,
          check: ask(
            '“Will it rain on our picnic?” Bạn mong là không mưa. Bạn nói gì?',
            'I hope not.',
            ['I don’t hope so.', 'I hope no.', 'I not hope.'],
            'Với hope, ý phủ định đặt ở sau: I hope not. Think thì ngược lại, phủ định đặt ở trước: I don’t think so. Vì hai động từ khác nhau nên “I don’t hope so” là lỗi suy từ think.',
          ),
        },
      ],
      story: {
        title: 'Bạn mới hợp ý',
        lines: [
          ['I love this place at night. <b>So do I</b>.', 'Mình mê chỗ này về đêm. Mình cũng vậy.'],
          [
            'I’ve never tried the ghost house. <b>Neither have I</b>.',
            'Mình chưa bao giờ thử nhà ma. Mình cũng chưa.',
          ],
          [
            'I was afraid of the dark as a child. <b>So was my sister</b>.',
            'Hồi nhỏ mình sợ bóng tối. Em gái mình cũng vậy.',
          ],
          [
            'I can’t eat spicy food. Really? <b>I can</b>!',
            'Mình không ăn cay được. Thật à? Mình thì ăn được!',
          ],
          ['I came here by bus. <b>I did, too</b>.', 'Mình đến đây bằng xe buýt. Mình cũng thế.'],
          [
            'Is the last bus at eleven? <b>I think so</b>.',
            'Chuyến xe cuối lúc mười một giờ à? Mình nghĩ là vậy.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu đáp cho “I’ve never tried the ghost house” là Neither have I?',
            'Vì never làm câu mang nghĩa phủ định và trợ động từ là have',
            ['Vì tried là quá khứ đơn', 'Vì câu đó là câu khẳng định', 'Vì neither luôn đi với have'],
            'Never nghĩa là chưa bao giờ, nên câu mang nghĩa phủ định và đáp bằng neither. I’ve là I have, vì vậy trợ động từ là have. Nếu câu là “I didn’t try it” thì đáp Neither did I.',
          ),
          ask(
            '“I was afraid of the dark as a child.” Hồi nhỏ bạn không sợ bóng tối. Bạn đáp thế nào?',
            'I wasn’t.',
            ['Neither was I.', 'So was I.', 'I didn’t.'],
            'Khi khác người kia, ta dùng chủ ngữ + trợ động từ trái dấu: I wasn’t. So was I nghĩa là cũng sợ. Neither chỉ đáp câu phủ định. Câu gốc dùng was nên không đáp bằng didn’t.',
          ),
        ],
      },
      practice: [
        ask(
          '“I’m tired.” “___.”',
          'So am I',
          ['So do I', 'So I’m', 'Neither am I'],
          'I’m là I am, câu khẳng định với be, nên đáp So am I. Do chỉ thay cho động từ thường. Neither đáp câu phủ định. “So I’m” không đảo và viết tắt be ở cuối câu.',
        ),
        ask(
          '“I don’t like coffee.” Bạn cũng không thích. “___.”',
          'Neither do I',
          ['So do I', 'Neither don’t I', 'Neither am I'],
          'Câu gốc phủ định với don’t nên cần neither + do + I. So dùng sau câu khẳng định. Neither đã nghĩa là cũng không, nên trợ động từ phía sau không có not. Am không thay cho like.',
        ),
        ask(
          '“Mai passed the exam.” “So ___ Tom.”',
          'did',
          ['was', 'passed', 'does'],
          'Passed là quá khứ đơn của động từ thường, nên câu đáp mượn did: So did Tom. Was chỉ thay cho be. Động từ chính passed không đảo lên trước chủ ngữ, còn does thuộc hiện tại.',
        ),
        ask(
          'Phần nào sai trong đoạn: “I have a dog. So has I”?',
          'has',
          ['So', 'have', 'a dog'],
          'Chủ ngữ của câu đáp là I nên không dùng has. Have a dog là động từ chính, câu đáp tự nhiên là So do I. So đứng đúng chỗ vì câu trước khẳng định.',
        ),
        ask(
          '“She can’t drive.” “___ her husband.”',
          'Neither can',
          ['Neither can’t', 'So can', 'Neither does'],
          'Can’t là phủ định, nên đáp bằng neither và dùng lại can ở dạng khẳng định. Neither can’t thành phủ định hai lần. So đi với câu khẳng định. Does không phải trợ động từ của câu gốc.',
        ),
        ask(
          '“We’ll miss the last bus.” “___.” (Tôi cũng vậy.)',
          'So will I',
          ['So do I', 'So I will be', 'Neither will I'],
          'We’ll là we will, câu khẳng định, nên đáp So will I. Do chỉ dùng cho hiện tại đơn. Neither will I nghĩa là tôi cũng sẽ không. “So I will be” không đảo và thừa be.',
        ),
        ask(
          'I don’t want dessert, and Anna doesn’t, ___.',
          'either',
          ['too', 'neither', 'also'],
          'Vế sau có doesn’t nên ở cuối câu dùng either. Too và also dành cho câu khẳng định, tiếng Việt lại dùng “cũng” cho cả hai nên dễ nhầm. Neither sau doesn’t là phủ định hai lần.',
        ),
        ask(
          'Dịch đoạn: “Tôi chưa xem phim đó. Lan cũng chưa.”',
          'I haven’t seen that film. Neither has Lan.',
          [
            'I haven’t seen that film. Neither have Lan.',
            'I haven’t seen that film. So has Lan.',
            'I haven’t seen that film. Neither hasn’t Lan.',
          ],
          'Câu đầu phủ định nên đáp bằng neither, và trợ động từ theo chủ ngữ mới Lan, số ít: has. Have khớp với I chứ không khớp với Lan. So không đáp câu phủ định, hasn’t là phủ định hai lần.',
        ),
        ask(
          '“Is Nam at home?” Bạn nghĩ là có. Bạn trả lời thế nào?',
          'I think so.',
          ['I think yes.', 'I think it so.', 'I so think.'],
          'So đứng sau think để thay cho cả câu “Nam is at home”. “I think yes” là dịch từng chữ “tôi nghĩ có”. So đã thay cả câu nên không thêm it, và nó đứng sau động từ.',
        ),
        ask(
          '“I didn’t sleep well.” Bạn thì ngủ ngon. Bạn đáp thế nào?',
          'I did.',
          ['Neither did I.', 'So did I.', 'I was.'],
          'Bạn khác người kia nên dùng chủ ngữ + trợ động từ trái dấu, không đảo: I did. Neither did I nghĩa là cũng ngủ không ngon. So không đáp câu phủ định, was không thay cho sleep.',
        ),
        ask(
          '“They were late.” “___ you!”',
          'So were',
          ['So did', 'So was', 'Neither were'],
          'Câu gốc khẳng định với were, và chủ ngữ mới là you nên vẫn dùng were: So were you! Was không đi với you. Did chỉ thay cho động từ thường. Neither dành cho câu phủ định.',
        ),
        ask(
          '“Are the tickets expensive?” Bạn nghĩ là không. Câu nào tự nhiên và đúng?',
          'I don’t think so.',
          ['I think no.', 'I don’t think yes.', 'I no think so.'],
          'Với think, ý phủ định đặt ở trước: I don’t think so. “I think no” dịch từng chữ từ “tôi nghĩ không”. Yes không đứng sau think, và muốn phủ định động từ phải có don’t.',
        ),
        ask(
          'Câu nào đúng?',
          'Tom likes jazz, and so does Mai.',
          [
            'Tom likes jazz, and so is Mai.',
            'Tom likes jazz, and so Mai does like.',
            'Tom likes jazz, and so do Mai.',
          ],
          'Likes là động từ thường, chủ ngữ mới Mai là số ít, nên dùng does và đặt trước Mai. Is không thay cho likes. Do không khớp với số ít. Sau does không nhắc lại like.',
        ),
        ask(
          'Vì sao “I’ve got a cold. So do I.” không khớp?',
          'Vì trợ động từ của câu gốc là have nên phải đáp So have I',
          ['Vì cold không đếm được', 'Vì câu gốc phủ định nên cần neither', 'Vì so không đứng đầu câu'],
          'I’ve got là I have got, have ở đây là trợ động từ, nên câu đáp dùng lại have: So have I. So do I hợp với “I have a cold”. Câu gốc khẳng định nên dùng so là đúng.',
        ),
      ],
      tip: 'Câu có: so + trợ động từ + S. Câu không: neither + trợ động từ + S.',
    },
  ],
});
