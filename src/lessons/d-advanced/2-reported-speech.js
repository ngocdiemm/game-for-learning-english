/* D.II: Câu tường thuật */
defineChapter('advanced', {
  id: 'reported-speech',
  title: 'Câu tường thuật',
  blurb: 'Kể lại lời người khác: lời nói, câu hỏi, lời nhờ và lời hứa.',
  lessons: [
    {
      id: 'reported-statements',
      title: 'Kể lại lời nói',
      english: 'Reported statements',
      goal: 'Bạn kể lại lời người khác bằng said, told và lùi thì đúng cách.',
      cards: [
        {
          title: 'Trực tiếp và gián tiếp',
          text: `<b>Câu trực tiếp</b> lặp lại nguyên văn, có dấu ngoặc kép. <b>Câu tường thuật</b> kể lại bằng lời của mình, không có ngoặc kép.
= S + said (that) + S + V (lùi thì)
> Mai said, “I am tired.” | Mai nói: “Tôi mệt.”
> Mai said that she was tired. | Mai nói rằng cô ấy mệt.
Tiếng Việt giữ nguyên động từ. Tiếng Anh thường <b>lùi một thì</b> vì lời nói đã thuộc quá khứ.
- That có thể bỏ: Mai said she was tired.`,
          check: ask(
            '“I am hungry,” said Tom. → Tom said that he ___ hungry.',
            'was',
            ['be', 'has been', 'were'],
            'Said ở quá khứ nên am lùi về quá khứ đơn, và chủ ngữ he đi với was. Were dùng cho they, we, you. Has been là hiện tại hoàn thành, không phải bước lùi của am.',
          ),
        },
        {
          title: 'Bảng lùi thì',
          text: `Mỗi thì lùi về quá khứ một bước.
# Lời gốc | Kể lại
# work | worked
# is working | was working
# worked, has worked | had worked
# will work | would work
# can work, must work | could work, had to work
> “I have lost my key.” | “Tôi làm mất chìa khóa rồi.”
> He said he had lost his key. | Anh ấy nói đã làm mất chìa khóa.`,
          check: ask(
            '“I will call you,” she said. → She said she ___ me.',
            'would call',
            ['would called', 'will called', 'had called'],
            'Will lùi thành would, và sau would là động từ nguyên dạng: would call. “Would called” thừa đuôi -ed. Had called kể việc đã xảy ra trước đó, trong khi lời gốc nói về việc sẽ làm.',
          ),
        },
        {
          title: 'Say và tell',
          text: `<b>Tell</b> phải có người nghe ngay sau. <b>Say</b> thì không.
= say (that) + câu
= tell + người (that) + câu
> She said she was busy. | Cô ấy nói cô ấy bận.
> She told me she was busy. | Cô ấy nói với tôi là cô ấy bận.
! She said me she was busy. | Say không có người ngay sau. Sửa: told me.
! She told that she was busy. | Tell thiếu người nghe. Sửa: told us that.`,
          check: ask(
            'Nam ___ that he liked his new school.',
            'told me',
            ['said me', 'told', 'told to me'],
            'Tell cần người nghe đứng ngay sau, không có to: told me that. “Said me” sai vì say không đi thẳng với người. “Told that” thiếu người nghe.',
          ),
        },
        {
          title: 'Đổi đại từ',
          text: `Khi kể lại, đổi <b>I, my, we, you</b> theo góc nhìn của người kể.
# Lời Lan nói với tôi | Tôi kể lại
# I | she
# my | her
# you | I hoặc me
# we | they
> Lan said, “I like your hat.” | Lan nói: “Mình thích mũ của bạn.”
> Lan said she liked my hat. | Lan nói cô ấy thích mũ của tôi.
! Lan said I like your hat. | Thành ra chính bạn thích mũ của người nghe.`,
          check: ask(
            'Tom nói với bạn: “I need your help.” Bạn kể lại thế nào?',
            'Tom said he needed my help.',
            ['Tom said I needed your help.', 'Tom said he needed your help.', 'Tom said I needed my help.'],
            'I là Tom nên đổi thành he, còn your chỉ bạn, tức người đang kể, nên đổi thành my. Giữ nguyên I và your sẽ làm người nghe hiểu sai ai cần giúp và giúp ai.',
          ),
        },
        {
          title: 'Những dạng không lùi nữa',
          text: `Một số dạng <b>giữ nguyên</b> vì không còn bước lùi:
- had + V3: had left → had left
- would, could, might, should, ought to, used to
> “You should rest.” | “Bạn nên nghỉ.”
> The doctor said I should rest. | Bác sĩ nói tôi nên nghỉ.
Còn <b>may</b> thường đổi thành <b>might</b>, <b>must</b> (bắt buộc) thành <b>had to</b>.
! She said she would had come. | Không lùi would. Sửa: would come.`,
          check: ask(
            '“I could swim when I was five,” said Minh. → Minh said he ___ when he was five.',
            'could swim',
            ['could swam', 'can swim', 'could had swum'],
            'Could không có bước lùi nên giữ nguyên, theo sau là động từ nguyên dạng swim. “Can swim” đi ngược về hiện tại, không hợp với lúc năm tuổi. Swam và had không đứng sau could.',
          ),
        },
      ],
      story: {
        title: 'Tin nhắn từ công viên',
        lines: [
          [
            'Anna called me last night. She <b>said</b> she <b>was</b> at the funfair.',
            'Tối qua Anna gọi cho mình. Bạn ấy nói đang ở công viên.',
          ],
          ['She <b>told me</b> she <b>had won</b> a prize.', 'Bạn ấy kể với mình là đã thắng một giải.'],
          ['She said the lights <b>were</b> beautiful.', 'Bạn ấy nói đèn rất đẹp.'],
          [
            'I said I <b>couldn’t</b> come because I <b>had to</b> study.',
            'Mình nói không đến được vì phải học.',
          ],
          ['She said she <b>would</b> bring me some popcorn.', 'Bạn ấy nói sẽ mang bỏng ngô cho mình.'],
        ],
        checks: [
          ask(
            'Lời gốc của Anna trong câu 5 là gì?',
            '“I will bring you some popcorn.”',
            [
              '“I would brought you some popcorn.”',
              '“She will bring me some popcorn.”',
              '“I brought you some popcorn.”',
            ],
            'Would trong câu kể lại là bước lùi của will, còn she và me trở lại thành I và you. Nếu Anna đã mang rồi thì câu kể lại phải là she had brought me some popcorn.',
          ),
          ask(
            'Vì sao câu 2 dùng told mà không dùng said?',
            'Vì ngay sau đó có me.',
            ['Vì câu 1 đã dùng said.', 'Vì tin này là tin vui.', 'Vì had won cần đi với told.'],
            'Người nghe me đứng ngay sau động từ, nên chỉ dùng được told. Nếu bỏ me thì viết she said she had won. Nội dung tin hay thì của động từ sau không quyết định việc chọn này.',
          ),
        ],
      },
      practice: [
        ask(
          '“I like pho,” said Tom. → Tom said he ___ pho.',
          'liked',
          ['liking', 'like', 'had like'],
          'Said ở quá khứ nên hiện tại đơn like lùi thành quá khứ đơn liked. Sau he không dùng like thiếu đuôi. Had like vừa lùi quá một bước vừa thiếu V3.',
        ),
        ask(
          'She ___ she was from Hue.',
          'told us',
          ['said us', 'told', 'told to us'],
          'Tell cần người nghe ngay sau và không có to: told us. “Said us” là lỗi rất phổ biến vì tiếng Việt đều dùng “nói”. Chỉ có told mà thiếu người nghe cũng sai.',
        ),
        ask(
          '“We are waiting for the bus,” they said. → They said they ___ for the bus.',
          'were waiting',
          ['was waiting', 'are waited', 'had waiting'],
          'Hiện tại tiếp diễn lùi thành quá khứ tiếp diễn: were waiting, chia theo they. Was chỉ đi với số ít. Had waiting thiếu been nên không phải thì nào cả.',
        ),
        ask(
          '“I can’t find my phone,” said Lan. Câu kể lại nào đúng?',
          'Lan said she couldn’t find her phone.',
          [
            'Lan said I couldn’t find my phone.',
            'Lan said she couldn’t found her phone.',
            'Lan told she couldn’t find her phone.',
          ],
          'Can’t lùi thành couldn’t, I đổi thành she và my thành her. Sau couldn’t là find nguyên dạng. Told thiếu người nghe. Giữ I và my sẽ thành chuyện của người kể.',
        ),
        ask(
          '“I have finished my homework,” he said. → He said he ___ his homework.',
          'had finished',
          ['had finish', 'have finished', 'had finishing'],
          'Hiện tại hoàn thành lùi thành quá khứ hoàn thành had + V3: had finished. “Had finish” thiếu -ed. Have không đi với he. Sau had là V3, không phải V-ing.',
        ),
        ask(
          'Phần nào sai trong câu: “Minh said me that he was sorry.”',
          'said me',
          ['that he', 'was', 'sorry'],
          'Say không có người nghe đứng ngay sau, phải nói told me that he was sorry hoặc said that he was sorry. That, was và sorry đều đúng, vì am đã lùi thành was.',
        ),
        ask(
          '“I saw a ghost,” said the boy. Lùi thì đầy đủ, câu nào đúng?',
          'The boy said he had seen a ghost.',
          [
            'The boy said he had saw a ghost.',
            'The boy said he has seen a ghost.',
            'The boy said I had seen a ghost.',
          ],
          'Quá khứ đơn saw lùi thành had seen, với seen là V3. Saw là V2 nên không đi sau had. Has seen không hợp với said ở quá khứ. I phải đổi thành he.',
        ),
        ask(
          'Dịch câu: “Bà nói với chúng tôi rằng bà sẽ nấu bữa tối.”',
          'Grandma told us she would cook dinner.',
          [
            'Grandma said us she would cook dinner.',
            'Grandma told us she would cooked dinner.',
            'Grandma told that she would cook dinner.',
          ],
          'Có người nghe “chúng tôi” nên dùng told us, và “sẽ” trong câu kể lại là would + nguyên dạng. “Said us” và “told that” đều sai mẫu. Cooked không đứng sau would.',
        ),
        ask(
          '“You must wear a helmet,” the man said to me. → The man said I ___ a helmet.',
          'had to wear',
          ['must to wear', 'had wear', 'had to wore'],
          'Must nói về bắt buộc lùi thành had to + động từ nguyên dạng. “Must to wear” sai vì sau must không có to. Had wear thiếu to, còn wore là V2 nên không đứng sau to.',
        ),
        ask(
          'Lời gốc của câu “She said she was leaving” là gì?',
          '“I’m leaving.”',
          ['“I left.”', '“She is leaving.”', '“I’ll leave.”'],
          'Was leaving là bước lùi của am leaving, và she thay cho I. Nếu lời gốc là I left thì câu kể lại có had left. Nếu là I’ll leave thì có would leave.',
        ),
        ask(
          'Anna nói với bạn: “My brother knows you.” Bạn kể lại thế nào?',
          'Anna said her brother knew me.',
          [
            'Anna said my brother knew me.',
            'Anna said her brother knew you.',
            'Anna said her brother knew I.',
          ],
          'My là của Anna nên đổi thành her, còn you chỉ bạn, người đang kể, nên đổi thành me. Tân ngữ sau knew là me, không phải I. Knows lùi thành knew.',
        ),
        ask(
          'Dạng nào giữ nguyên khi kể lại?',
          'should',
          ['will', 'can', 'is'],
          'Should không có bước lùi nên giữ nguyên: He said I should go. Will đổi thành would, can thành could, is thành was. Would, could, might và had + V3 cũng giữ nguyên như should.',
        ),
        ask(
          '“I don’t eat meat,” said Mai. → Mai said she ___ meat.',
          'didn’t eat',
          ['didn’t ate', 'don’t eat', 'not ate'],
          'Don’t eat ở hiện tại lùi thành didn’t eat, động từ vẫn nguyên dạng. “Didn’t ate” đánh dấu quá khứ hai lần. Don’t không đi với she. Not không đứng một mình trước động từ.',
        ),
        ask(
          'Câu nào đúng?',
          'He said that he might be late.',
          [
            'He said that he might was late.',
            'He told that he might be late.',
            'He said me that he might be late.',
          ],
          'May hoặc might kể lại là might, theo sau là be nguyên dạng. Might was sai vì động từ khuyết thiếu không đi với động từ đã chia. Told thiếu người nghe, còn said lại không được có me.',
        ),
      ],
      tip: 'Told me, said that. Kể lại thì lùi một bước và đổi I, you cho đúng người.',
    },
    {
      id: 'reported-changes',
      title: 'Đổi thời gian, nơi chốn',
      english: 'Time, place, no backshift',
      goal: 'Bạn đổi đúng now, tomorrow, here khi kể lại và biết khi nào không cần lùi thì.',
      cards: [
        {
          title: 'Vì sao phải đổi?',
          text: `Khi kể lại vào <b>ngày khác</b>, “hôm nay” của lời gốc không còn là hôm nay của bạn. Tiếng Việt cũng đổi: “hôm nay” thành “hôm đó”.
= now → then, today → that day, here → there
> “I am busy today.” | “Hôm nay tôi bận.”
> She said she was busy that day. | Cô ấy nói hôm đó cô ấy bận.
! Last week she said she was busy today. | Today là hôm nay của bạn, không phải ngày cô ấy nói.`,
          check: ask(
            'Tuần trước Tom nói: “I’m working today.” Hôm nay bạn kể: Tom said he was working ___.',
            'that day',
            ['today', 'this day', 'the today'],
            'Lời nói cách đây một tuần, nên today của Tom phải thành that day. Giữ today sẽ nghĩa là ngày bạn đang kể. This day cũng chỉ hiện tại, còn “the today” không tồn tại.',
          ),
        },
        {
          title: 'Bảng đổi thời gian',
          text: `# Lời gốc | Kể lại
# tonight | that night
# yesterday | the day before
# tomorrow | the next day
# last week | the week before
# next week | the following week
# two days ago | two days before
> “I’ll come tomorrow.” | “Mai tôi sẽ đến.”
> He said he would come the next day. | Anh ấy nói hôm sau sẽ đến.`,
          check: ask(
            'Tháng trước Lan nói: “I bought it yesterday.” → Lan said she had bought it ___.',
            'the day before',
            ['yesterday', 'the next day', 'the day ago'],
            'Yesterday của lời gốc là ngày trước hôm Lan nói, nên đổi thành the day before. Giữ yesterday sẽ thành hôm qua của bạn. The next day là hôm sau. Ago cần số lượng đứng trước.',
          ),
        },
        {
          title: 'Nơi chốn và this, that',
          text: `Khi bạn không còn ở chỗ cũ, đổi các từ chỉ gần thành từ chỉ xa.
# Lời gốc | Kể lại
# here | there
# this + danh từ | that/the + danh từ
# these + danh từ | those/the + danh từ
# come | go (khi đổi hướng)
> “I like this place.” | “Tôi thích chỗ này.”
> She said she liked that place. | Cô ấy nói thích chỗ đó.
- Vẫn đang ở đúng chỗ đó thì giữ here.`,
          check: ask(
            'Ở Huế, Minh nói: “I live here.” Bạn về Hà Nội rồi kể: Minh said he lived ___.',
            'there',
            ['here', 'this place', 'that'],
            'Bạn đang ở Hà Nội, còn Minh nói về Huế, nên here phải thành there. Giữ here thì người nghe hiểu là Hà Nội. That đứng một mình không chỉ nơi chốn, và this place cũng là chỗ của bạn.',
          ),
        },
        {
          title: 'Khi không cần lùi thì',
          text: `Giữ nguyên thì khi:
- Động từ kể ở <b>hiện tại</b>: says, tells.
> Mum says dinner is ready. | Mẹ bảo cơm chín rồi.
- Điều được nói <b>vẫn đúng</b>. Lùi thì hay không đều được.
> He said the Earth goes round the Sun. | Thầy nói Trái Đất quay quanh Mặt Trời.
= S + says + S + V (giữ thì)
! Look at this message! Tom says he was tired now. | Says và now, nên giữ is.`,
          check: ask(
            'Bạn đang nghe điện thoại rồi báo với cả nhà: “Dad says he ___ late tonight.”',
            'will be',
            ['would been', 'will was', 'be'],
            'Says ở hiện tại nên giữ nguyên thì của lời gốc: will be late. Tonight cũng chưa qua nên không đổi. Would been và will was ghép sai dạng động từ. Be đứng một mình thì chưa chia.',
          ),
        },
        {
          title: 'Đừng đổi máy móc',
          text: `Hãy hỏi: <b>lúc mình kể</b>, mốc đó còn đúng không?
- Kể ngay trong ngày: today vẫn là today.
> This morning she said she was busy today. | Sáng nay cô ấy nói hôm nay cô ấy bận.
- Ngày tháng cụ thể thì giữ nguyên: in 2019, on Monday.
! He said he was born in that year. | Lời gốc là in 2019 thì giữ: born in 2019.
- Quá khứ đơn có mốc rõ thường giữ được: He said he was born in 1990.`,
          check: ask(
            'Sáng nay Nam nói: “I’ll call you tonight.” Chiều nay bạn kể lại thế nào?',
            'Nam said he would call me tonight.',
            [
              'Nam said he would call me that night.',
              'Nam said he would call me the next night.',
              'Nam said he would call me last night.',
            ],
            'Bạn kể ngay trong chiều nay nên tối nay vẫn chưa tới và giữ tonight. That night chỉ một đêm đã qua, dùng khi kể vào ngày khác. The next night là đêm hôm sau, sai thời điểm.',
          ),
        },
      ],
      story: {
        title: 'Lời hẹn tuần trước',
        lines: [
          ['I met Tom at the funfair last Friday.', 'Mình gặp Tom ở công viên thứ Sáu tuần trước.'],
          [
            'He said he <b>was</b> tired because he <b>had worked</b> all day <b>the day before</b>.',
            'Cậu ấy nói mệt vì đã làm việc cả ngày hôm trước.',
          ],
          ['He told me he <b>loved that place</b>.', 'Cậu ấy bảo mình là cậu ấy thích nơi đó.'],
          ['He said he <b>would</b> come back <b>the next day</b>.', 'Cậu ấy nói hôm sau sẽ quay lại.'],
          [
            'I waited <b>there</b> on Saturday, but he didn’t come.',
            'Thứ Bảy mình đợi ở đó nhưng cậu ấy không đến.',
          ],
          [
            'Here is a new message: he <b>says</b> he <b>is</b> sorry!',
            'Có tin nhắn mới đây: cậu ấy nói cậu ấy xin lỗi!',
          ],
        ],
        checks: [
          ask(
            'Lời gốc của Tom trong câu 4 là gì?',
            '“I’ll come back tomorrow.”',
            ['“I came back yesterday.”', '“I’ll come back today.”', '“I would come back the day before.”'],
            'Would là bước lùi của will, và the next day là bước đổi của tomorrow. Nếu Tom nói today thì câu kể lại phải là that day. The day before ứng với yesterday.',
          ),
          ask(
            'Vì sao câu 6 giữ “is” mà không lùi thành “was”?',
            'Vì says ở hiện tại.',
            ['Vì sorry là tính từ.', 'Vì câu có dấu chấm than.', 'Vì he là số ít.'],
            'Động từ kể là says, hiện tại, và tin nhắn vừa đến, nên thì của lời gốc được giữ. Các câu trên dùng said, told nên mới lùi. Tính từ sorry không ảnh hưởng tới thì.',
          ),
        ],
      },
      practice: [
        ask(
          'Năm ngoái cô ấy nói: “I’m leaving tomorrow.” → She said she was leaving ___.',
          'the next day',
          ['tomorrow', 'the day before', 'next day before'],
          'Lời nói từ năm ngoái nên tomorrow phải thành the next day. Giữ tomorrow sẽ thành ngày mai của bạn. The day before là hôm trước, ngược chiều thời gian.',
        ),
        ask(
          'Khi kể lại vào tuần sau, “now” thường đổi thành gì?',
          'then',
          ['there', 'ago', 'before'],
          'Now chỉ lúc nói, khi kể lại về sau thì đổi thành then, nghĩa là lúc đó. There thay cho here, chỉ nơi chốn. Before thay cho ago trong những cụm như two days before.',
        ),
        ask(
          'My sister says she ___ hungry. Can you make her a sandwich?',
          'is',
          ['be', 'were', 'are'],
          'Says ở hiện tại và người em vẫn đang đói, nên giữ is. Chủ ngữ she không đi với are hay were. Be nguyên dạng không đứng ngay sau chủ ngữ trong câu kể.',
        ),
        ask(
          'Hôm thứ Hai tuần trước Lan nói: “I saw him last week.” Câu kể lại nào đúng?',
          'Lan said she had seen him the week before.',
          [
            'Lan said she had seen him the next week.',
            'Lan said she had seen him the week ago.',
            'Lan said she had saw him the week before.',
          ],
          'Last week đổi thành the week before, và saw lùi thành had seen. The next week là tuần sau. Ago phải có số lượng như two weeks ago. Saw không đi với had.',
        ),
        ask(
          'Phần nào sai trong câu: “In 2020 he told me he would visit us tomorrow.”',
          'tomorrow',
          ['told me', 'would', 'visit us'],
          'Lời hứa từ năm 2020 nên ngày mai lúc đó phải là the next day. Told me đúng mẫu vì có người nghe. Would là bước lùi của will, và sau would dùng visit nguyên dạng.',
        ),
        ask(
          'Ở bãi biển, Mai nói: “I love this beach.” Về nhà bạn kể: Mai said she loved ___ beach.',
          'that',
          ['this', 'these', 'there'],
          'Bạn không còn ở bãi biển nên this đổi thành that. These và those đi với số nhiều, mà beach là số ít. There là trạng từ chỉ nơi chốn, không đứng trước danh từ như vậy.',
        ),
        ask(
          'Dịch câu: “Anh ấy nói hôm đó anh ấy không khỏe.”',
          'He said he wasn’t well that day.',
          [
            'He said he wasn’t well this day.',
            'He said me he wasn’t well that day.',
            'He said he not well that day.',
          ],
          '“Hôm đó” là that day, bước đổi của today. This day không chỉ ngày đã qua. Say không đi thẳng với me. Câu cuối thiếu động từ was trước not.',
        ),
        ask(
          'Trong câu nào việc giữ thì hiện tại là đúng?',
          'She said water boils at 100 degrees.',
          [
            'She said last year she is ill that day.',
            'She told me in 2018 she has a cold then.',
            'He said he is sleeping when I called.',
          ],
          'Nước sôi ở 100 độ là sự thật luôn đúng, nên giữ boils được. Ba câu kia nói về chuyện nhất thời đã qua, có các mốc như that day, then, when I called, nên phải lùi thì.',
        ),
        ask(
          'Hai tuần trước Minh nói: “I started two days ago.” → Minh said he had started ___.',
          'two days before',
          ['two days ago', 'before two days', 'two days after'],
          'Ago tính từ lúc bạn đang nói, còn before tính từ lúc Minh nói, nên cần two days before. “Before two days” dịch thẳng từ “trước hai ngày” và sai trật tự. After là sau đó.',
        ),
        ask(
          'Lời gốc của câu “She said she would stay there that night” là gì?',
          '“I’ll stay here tonight.”',
          ['“I’ll stay there last night.”', '“I stayed here tonight.”', '“She’ll stay here that night.”'],
          'Đổi ngược lại: would thành will, there thành here, that night thành tonight, she thành I. I stayed sẽ cho had stayed. Will không đi với last night vì đó là quá khứ.',
        ),
        ask(
          'Bạn vẫn đang đứng ở quán cà phê. Một phút trước Tom nói: “I like it here.” Bạn kể lại thế nào?',
          'Tom said he likes it here.',
          ['Tom said he likes it there.', 'Tom said I like it here.', 'Tom said he like it here.'],
          'Bạn vẫn ở quán nên here giữ nguyên, và điều đó còn đúng nên likes ở hiện tại được. There sẽ chỉ chỗ khác. I phải đổi thành he, và he đi với likes có -s.',
        ),
        ask(
          '“Next month” khi kể lại sau một năm thường đổi thành gì?',
          'the following month',
          ['the last month', 'the month before', 'this month'],
          'Next month là tháng sau lúc nói, nên khi kể lại dùng the following month hoặc the next month. The month before là tháng trước đó, ứng với last month. This month chỉ hiện tại.',
        ),
        ask(
          'Vì sao câu “Nam says he was coming now” không ổn?',
          'Vì says và now cần thì hiện tại: is coming.',
          ['Vì says phải có người nghe đi kèm.', 'Vì now phải đổi thành then.', 'Vì he phải đổi thành I.'],
          'Says ở hiện tại nên không lùi thì, và now cho biết việc đang diễn ra: Nam says he is coming now. Say không cần người nghe. Now chỉ đổi thành then khi kể lại về sau.',
        ),
        ask(
          'Hôm 5 tháng 3 Anna nói: “The show is tonight.” Đến tháng 6 bạn kể: Anna said the show was ___.',
          'that night',
          ['tonight', 'the night before', 'this night'],
          'Ba tháng đã trôi qua nên tonight phải thành that night. The night before là đêm hôm trước, ứng với last night. Tonight và this night đều chỉ đêm nay của người kể.',
        ),
      ],
      tip: 'Trước khi đổi, hãy hỏi: lúc mình kể, “hôm nay, ở đây” có còn đúng không?',
    },
    {
      id: 'reported-questions',
      title: 'Kể lại câu hỏi',
      english: 'Reported questions',
      goal: 'Bạn kể lại câu hỏi với trật tự câu kể, không dùng do, does, did.',
      cards: [
        {
          title: 'Hỏi thành kể',
          text: `Khi kể lại câu hỏi, nó không còn là câu hỏi nữa. Chủ ngữ đứng <b>trước</b> động từ và cuối câu là dấu chấm. Giống tiếng Việt: “Cô ấy hỏi tôi sống ở đâu.”
= S + asked (+ người) + từ hỏi + S + V
> “Where are you?” | “Bạn ở đâu?”
> She asked me where I was. | Cô ấy hỏi tôi đang ở đâu.
! She asked me where was I. | Giữ trật tự câu hỏi là sai. Sửa: where I was.`,
          check: ask(
            '“What is your name?” → He asked me what ___.',
            'my name was',
            ['was my name', 'is my name', 'my name be'],
            'Trong câu kể lại, chủ ngữ my name đứng trước động từ, và is lùi thành was. “Was my name” còn giữ trật tự câu hỏi, đây là lỗi hay gặp nhất. Be phải được chia.',
          ),
        },
        {
          title: 'Bỏ do, does, did',
          text: `Do, does, did chỉ để đặt câu hỏi. Khi kể lại, bỏ chúng và chia động từ chính.
> “Where do you work?” | “Bạn làm ở đâu?”
> He asked where I worked. | Anh ấy hỏi tôi làm ở đâu.
> “When did you arrive?” | “Bạn đến khi nào?”
> She asked when I had arrived. | Cô ấy hỏi tôi đã đến khi nào.
! He asked where did I work. | Bỏ did. Sửa: where I worked.`,
          check: ask(
            '“Where does Lan live?” → He asked me where ___.',
            'Lan lived',
            ['did Lan live', 'Lan did lived', 'does Lan lived'],
            'Bỏ does, đưa Lan lên trước và lùi live thành lived. “Did Lan live” vẫn là trật tự câu hỏi. Does không đi với động từ đã thêm đuôi -d, và cũng không còn chỗ trong câu kể lại.',
          ),
        },
        {
          title: 'If và whether',
          text: `Câu hỏi có/không thì không có từ hỏi, nên thêm <b>if</b> hoặc <b>whether</b>, nghĩa là “có ... không”.
= S + asked (+ người) + if/whether + S + V
> “Are you hungry?” | “Bạn có đói không?”
> She asked if I was hungry. | Cô ấy hỏi tôi có đói không.
> “Can you drive?” | “Bạn biết lái xe không?”
> He asked whether I could drive. | Anh ấy hỏi tôi có biết lái xe không.
! She asked that I was hungry. | That không dùng để hỏi.`,
          check: ask(
            '“Do you like tea?” → She asked me ___ tea.',
            'if I liked',
            ['did I like', 'that I liked', 'if did I like'],
            'Đây là câu hỏi có/không nên cần if, bỏ do và lùi like thành liked. That dùng cho lời kể, không dùng cho câu hỏi. Đã có if thì không giữ did.',
          ),
        },
        {
          title: 'Khi từ hỏi là chủ ngữ',
          text: `Nếu <b>who, what, which</b> đã là chủ ngữ trong câu hỏi, trật tự <b>không đổi</b>, chỉ lùi thì.
= asked + who/what + V
> “Who called?” | “Ai đã gọi?”
> He asked who had called. | Anh ấy hỏi ai đã gọi.
> “What happened?” | “Chuyện gì đã xảy ra?”
> She asked what had happened. | Cô ấy hỏi chuyện gì đã xảy ra.
! She asked what did happen. | Không thêm did.`,
          check: ask(
            '“Who broke the cup?” → Mum asked who ___ the cup.',
            'had broken',
            ['was broken', 'had broke', 'did it break'],
            'Who là chủ ngữ nên động từ đứng ngay sau, và broke lùi thành had broken với V3. Had broke dùng nhầm V2. Did không xuất hiện trong câu hỏi được kể lại.',
          ),
        },
        {
          title: 'Ask, want to know, wonder',
          text: `Ngoài ask, dùng được <b>want to know</b> và <b>wonder</b> (tự hỏi).
> He wanted to know how old I was. | Anh ấy muốn biết tôi bao nhiêu tuổi.
> I wondered if she was ill. | Tôi tự hỏi cô ấy có ốm không.
- Người nghe đứng ngay sau ask, không có to.
! She asked to me where I lived. | Sửa: She asked me where I lived.
! He told me where did I live. | Hỏi thì dùng ask, và bỏ did.`,
          check: ask(
            'The guide ___ where I came from.',
            'asked me',
            ['asked to me', 'said me', 'asked for me'],
            'Ask có người nghe đứng ngay sau, không có giới từ: asked me. “Asked to me” dịch từ “hỏi với tôi”. Say không đi thẳng với người. Ask for me nghĩa là xin gặp tôi.',
          ),
        },
      ],
      story: {
        title: 'Lạc ở công viên',
        lines: [
          [
            'A little boy was crying, so Lan asked him <b>what was</b> wrong.',
            'Một cậu bé đang khóc, nên Lan hỏi có chuyện gì.',
          ],
          ['She asked <b>where his mother was</b>.', 'Cô ấy hỏi mẹ cậu bé ở đâu.'],
          ['She wanted to know <b>if he had</b> a phone.', 'Cô ấy muốn biết cậu có điện thoại không.'],
          ['The boy asked <b>whether she could</b> help him.', 'Cậu bé hỏi cô ấy có thể giúp không.'],
          [
            'Then a guard came and asked <b>what had happened</b>.',
            'Rồi một bác bảo vệ đến hỏi chuyện gì đã xảy ra.',
          ],
          [
            'He asked the boy <b>what his name was</b> and called his mother.',
            'Bác hỏi cậu bé tên gì và gọi cho mẹ cậu.',
          ],
        ],
        checks: [
          ask(
            'Câu hỏi gốc của Lan trong câu 3 là gì?',
            '“Do you have a phone?”',
            ['“Where is your phone?”', '“Did you had a phone?”', '“If you have a phone?”'],
            'Có if nên câu gốc là câu hỏi có/không, và had là bước lùi của have. Câu hỏi where không cần if. Did you had chia quá khứ hai lần. If không mở đầu câu hỏi trực tiếp.',
          ),
          ask(
            'Vì sao câu 2 viết “where his mother was” chứ không phải “where was his mother”?',
            'Vì câu hỏi kể lại dùng trật tự câu kể.',
            [
              'Vì his mother là số ít.',
              'Vì where luôn đứng trước danh từ.',
              'Vì was không đứng trước chủ ngữ bao giờ.',
            ],
            'Sau she asked, phần hỏi có chủ ngữ rồi đến động từ. Khi hỏi trực tiếp thì was vẫn đứng trước chủ ngữ: Where was his mother? Vì vậy lý do nằm ở chỗ câu được kể lại.',
          ),
        ],
      },
      practice: [
        ask(
          '“How old are you?” → She asked me how old ___.',
          'I was',
          ['was I', 'am I', 'I be'],
          'Câu hỏi được kể lại dùng trật tự chủ ngữ rồi động từ, và are lùi thành was: how old I was. “Was I” và “am I” còn là trật tự câu hỏi. Be phải chia theo chủ ngữ.',
        ),
        ask(
          '“Are you married?” → He asked ___ I was married.',
          'if',
          ['that', 'what', 'do'],
          'Lời gốc là câu hỏi có/không nên dùng if hoặc whether. That chỉ kể lại lời nói. What cần cho câu hỏi về sự vật. Do là trợ động từ, không nối câu.',
        ),
        ask(
          'Câu nào đúng?',
          'He asked me where I lived.',
          ['He asked me where did I live.', 'He asked to me where I lived.', 'He asked me where lived I.'],
          'Bỏ do, giữ trật tự I lived và lùi thì. “Where did I live” vẫn còn hình thức câu hỏi. Ask không có to trước người nghe. Động từ không đứng trước chủ ngữ trong câu kể lại.',
        ),
        ask(
          '“Can I sit here?” → She asked if she ___ sit there.',
          'could',
          ['can to', 'could to', 'did'],
          'Can lùi thành could, và sau could là động từ nguyên dạng không có to. Here đổi thành there vì không còn ở chỗ đó. Did sit không diễn tả khả năng hay xin phép.',
        ),
        ask(
          'Phần nào sai trong câu: “Mai asked me what did I want for lunch.”',
          'did I want',
          ['asked me', 'what', 'for lunch'],
          'Trong câu hỏi kể lại phải bỏ did và chia động từ chính: what I wanted for lunch. Asked me đúng vì không có to, và what vẫn được giữ làm từ nối.',
        ),
        ask(
          '“Why are you laughing?” → The teacher asked us why ___.',
          'we were laughing',
          ['were we laughing', 'we was laughing', 'did we laughing'],
          'You chỉ nhóm người kể nên đổi thành we, đứng trước were laughing. Were we laughing là trật tự câu hỏi. Was không đi với we. Did không ghép với V-ing.',
        ),
        ask(
          'Dịch câu: “Tôi tự hỏi cô ấy có ở nhà không.”',
          'I wondered if she was at home.',
          [
            'I wondered that she was at home.',
            'I wondered was she at home.',
            'I wondered if was she at home.',
          ],
          '“Có ... không” là câu hỏi có/không nên dùng if, theo sau là trật tự câu kể she was. That không diễn tả sự nghi vấn. Đảo was lên trước là giữ hình thức câu hỏi.',
        ),
        ask(
          '“Who lives here?” → He asked ___.',
          'who lived there',
          ['who did lived there', 'who there lived did', 'whom lived there'],
          'Who là chủ ngữ nên trật tự giữ nguyên, lives lùi thành lived và here thành there. Không thêm did. Whom chỉ làm tân ngữ nên không đứng trước lived.',
        ),
        ask(
          '“When did the train leave?” Câu kể lại nào đúng?',
          'She asked when the train had left.',
          [
            'She asked when had the train left.',
            'She asked when did the train leave.',
            'She asked when the train had leave.',
          ],
          'Bỏ did, đặt the train trước động từ và lùi quá khứ đơn thành had left. Hai câu có had hoặc did đứng trước chủ ngữ vẫn là trật tự hỏi. Sau had cần V3 left.',
        ),
        ask(
          'Câu hỏi gốc của “He asked if I would help him” là gì?',
          '“Will you help me?”',
          ['“Did you help me?”', '“If you will help me?”', '“Will I help him?”'],
          'Would là bước lùi của will, I trở lại thành you và him trở lại thành me. Did you help me sẽ cho had helped. If chỉ xuất hiện khi kể lại, không mở đầu câu hỏi.',
        ),
        ask(
          '“Did you see the show?” → Tom asked me if I ___ the show.',
          'had seen',
          ['did saw', 'had saw', 'have saw'],
          'Did biến mất và quá khứ đơn lùi thành had seen, với V3 là seen. Saw là V2 nên không đi sau had hay have. “Did saw” còn đánh dấu quá khứ hai lần.',
        ),
        ask(
          'Câu nào kết thúc đúng dấu câu?',
          'She asked me what time it was.',
          [
            'She asked me what time it was?',
            'She asked me, what time was it.',
            'She asked me what time was it?',
          ],
          'Cả câu là lời kể “cô ấy đã hỏi”, nên kết thúc bằng dấu chấm và giữ trật tự it was. Dấu hỏi chỉ dùng cho câu hỏi trực tiếp, kể cả khi nội dung là một câu hỏi.',
        ),
        ask(
          'Có thể thay if bằng từ nào trong “He asked if it was raining”?',
          'whether',
          ['that', 'when', 'what'],
          'Whether và if đều nghĩa là “có ... không” trong câu hỏi kể lại. When sẽ đổi thành hỏi thời gian. That dùng để kể lời khẳng định, còn what cần chỗ trống cho sự vật.',
        ),
        ask(
          '“What does this word mean?” → I asked what ___.',
          'that word meant',
          ['did that word mean', 'that word did meant', 'meant that word'],
          'Bỏ does, đặt that word trước và lùi mean thành meant. “Did that word mean” là trật tự câu hỏi. Did không đi với meant. Động từ cũng không đứng trước chủ ngữ ở đây.',
        ),
      ],
      tip: 'Hỏi có do, kể thì bỏ do: She asked where I lived.',
    },
    {
      id: 'reported-commands',
      title: 'Kể lại lời nhờ, lời bảo',
      english: 'Reported commands, requests',
      goal: 'Bạn kể lại mệnh lệnh, lời nhờ và lời khuyên bằng tell, ask, advise + to V.',
      cards: [
        {
          title: 'Bảo ai làm gì',
          text: `Câu mệnh lệnh không có thì để lùi. Ta đổi động từ thành <b>to V</b>.
= S + told + người + to V
> “Sit down!” | “Ngồi xuống!”
> He told me to sit down. | Anh ấy bảo tôi ngồi xuống.
Tiếng Việt không có từ nối: “bảo tôi ngồi”. Tiếng Anh phải có <b>to</b>.
! He told me sit down. | Thiếu to.
! He told to sit down. | Thiếu người nghe. Sửa: told me to.`,
          check: ask(
            '“Open your books,” the teacher said. → The teacher told us ___ our books.',
            'to open',
            ['open', 'opened', 'that open'],
            'Mệnh lệnh kể lại theo mẫu told + người + to V: told us to open. “Open” thiếu to do dịch thẳng từ “bảo chúng tôi mở”. Opened cũng sai vì mệnh lệnh không lùi thì.',
          ),
        },
        {
          title: 'Bảo ai đừng làm gì',
          text: `<b>Don’t</b> đổi thành <b>not to</b>.
= S + told + người + not to V
> “Don’t touch it!” | “Đừng chạm vào nó!”
> She told him not to touch it. | Cô ấy bảo cậu ấy đừng chạm vào nó.
! She told him don’t touch it. | Don’t chỉ dùng trong lời trực tiếp.
- Đừng nhầm: She <b>didn’t tell</b> him to touch it nghĩa là cô ấy không hề bảo cậu ấy chạm.`,
          check: ask(
            '“Don’t worry,” said Mum. → Mum told me ___.',
            'not to worry',
            ['don’t worry', 'to don’t worry', 'not worrying'],
            'Don’t đổi thành not to khi kể lại: told me not to worry. “To don’t” ghép hai mẫu với nhau. Tell cần to V, nên V-ing không đứng ở đây.',
          ),
        },
        {
          title: 'Lời nhờ lịch sự: ask',
          text: `Lời gốc có <b>please, can you, could you</b> là lời nhờ, nên dùng <b>ask</b> thay cho tell.
= S + asked + người + (not) to V
> “Could you help me, please?” | “Bạn giúp tôi được không?”
> She asked me to help her. | Cô ấy nhờ tôi giúp.
- Please biến mất khi kể lại.
! She asked if I to help her. | Lời nhờ dùng ask + người + to V.
- Hỏi thông tin thì vẫn dùng if: She asked if I was free.`,
          check: ask(
            '“Please close the door,” Tom said to me. Câu kể lại nào đúng?',
            'Tom asked me to close the door.',
            [
              'Tom asked me close the door.',
              'Tom asked to me to close the door.',
              'Tom asked me please closed the door.',
            ],
            'Please cho biết đây là lời nhờ, nên dùng asked + me + to close. Bỏ to là sai mẫu. Ask không có to trước người. Please bị bỏ và động từ không chia quá khứ.',
          ),
        },
        {
          title: 'Chọn động từ đúng sắc thái',
          text: `# Động từ + người + to V | Nghĩa
# tell, order | bảo, ra lệnh
# ask, beg | nhờ, van xin
# advise | khuyên
# warn | cảnh báo
# remind | nhắc
# invite | mời
> He warned us not to swim there. | Anh ấy cảnh báo chúng tôi đừng bơi ở đó.
> Mum reminded me to lock the door. | Mẹ nhắc tôi khóa cửa.`,
          check: ask(
            '“Don’t forget to buy milk,” she said to me. → She ___ me to buy milk.',
            'reminded',
            ['remembered', 'said', 'invited'],
            '“Don’t forget” là lời nhắc, nên dùng remind + người + to V. Remember là tự mình nhớ, không có người đứng sau với nghĩa này. Say không đi thẳng với me. Invite là mời.',
          ),
        },
        {
          title: 'Đổi đại từ và từ chỉ nơi',
          text: `Đại từ, thời gian và nơi chốn vẫn đổi như lời kể.
> “Give me your ticket.” | “Đưa vé của bạn cho tôi.”
> He told me to give him my ticket. | Ông ấy bảo tôi đưa vé cho ông ấy.
> “Wait here.” | “Đợi ở đây.”
> She told us to wait there. | Cô ấy bảo chúng tôi đợi ở đó.
Khi việc nhắc tới <b>không phải mệnh lệnh</b>, dùng lại mẫu that:
> He told me that he was waiting. | Anh ấy nói với tôi là đang đợi.`,
          check: ask(
            'Bà nói với tôi: “Call me when you get home.” → Grandma told me ___.',
            'to call her when I got home',
            ['to call me when you get home', 'call her when I got home', 'to call her when got I home'],
            'Me chỉ bà nên thành her, còn you chỉ tôi nên thành I. Mệnh lệnh đổi thành to call. Giữ me và you sẽ sai người, bỏ to thì sai mẫu, và sau when vẫn là trật tự câu kể.',
          ),
        },
      ],
      story: {
        title: 'Quy định ở đường đua',
        lines: [
          [
            'The man at the race track <b>told us to wear</b> helmets.',
            'Người ở đường đua bảo chúng tôi đội mũ bảo hiểm.',
          ],
          [
            'He <b>warned us not to stand</b> up in the cars.',
            'Ông ấy cảnh báo chúng tôi không đứng dậy trong xe.',
          ],
          ['Nam <b>asked me to hold</b> his phone.', 'Nam nhờ mình giữ điện thoại.'],
          ['His sister <b>begged him not to drive</b> fast.', 'Em gái năn nỉ cậu ấy đừng lái nhanh.'],
          [
            'After the race he <b>invited us to have</b> ice cream.',
            'Sau cuộc đua cậu ấy mời chúng tôi ăn kem.',
          ],
          ['I <b>reminded him to take</b> his phone back.', 'Mình nhắc cậu ấy lấy lại điện thoại.'],
        ],
        checks: [
          ask(
            'Lời gốc của câu 2 có thể là gì?',
            '“Don’t stand up in the cars!”',
            [
              '“Do you stand up in the cars?”',
              '“You didn’t stand up in the cars.”',
              '“Not to stand up in the cars!”',
            ],
            'Not to V trong câu kể lại đến từ Don’t trong mệnh lệnh trực tiếp. Lời cảnh báo không phải câu hỏi hay lời kể về quá khứ. Mệnh lệnh trực tiếp không bắt đầu bằng not to.',
          ),
          ask(
            'Vì sao câu 3 dùng asked, còn câu 1 dùng told?',
            'Nam nhờ, còn người đàn ông yêu cầu.',
            [
              'Nam là bạn, còn người kia là người lạ.',
              'Câu 3 là câu hỏi lấy thông tin.',
              'Asked dùng cho số ít, told cho số nhiều.',
            ],
            'Ask + người + to V kể lại lời nhờ, còn tell kể lại yêu cầu, chỉ dẫn. Hỏi thông tin thì phải có if hoặc từ hỏi, câu 3 không có. Số ít hay số nhiều không liên quan.',
          ),
        ],
      },
      practice: [
        ask(
          '“Come in!” she said. → She told us ___.',
          'to come in',
          ['come in', 'came in', 'coming in'],
          'Mệnh lệnh kể lại bằng told + người + to V. Tiếng Việt nói “bảo chúng tôi vào” nên dễ quên to. Came in sai vì mệnh lệnh không lùi thì, còn tell không đi với V-ing.',
        ),
        ask(
          'The nurse asked ___ to wait outside.',
          'me',
          ['to me', 'I', 'that me'],
          'Sau ask là người nghe ở dạng tân ngữ, không có giới từ: asked me to wait. I là đại từ chủ ngữ. That chỉ dùng khi có cả một câu theo sau, không đi với to V ở đây.',
        ),
        ask(
          '“Don’t run!” → The guard told the boys ___.',
          'not to run',
          ['don’t run', 'to not running', 'didn’t run'],
          'Don’t thành not to khi kể lại. Don’t chỉ đúng trong ngoặc kép. Didn’t run sẽ thành lời kể rằng họ đã không chạy. Sau to phải là động từ nguyên dạng run.',
        ),
        ask(
          'Câu nào đúng?',
          'He asked me to lend him some money.',
          [
            'He asked me lend him some money.',
            'He asked me to lend me some money.',
            'He asked to me lend him some money.',
          ],
          'Mẫu ask + người + to V: asked me to lend him. Người cần tiền là he nên phải là him, không phải me lần nữa. Thiếu to trước lend hoặc thêm to trước me đều sai.',
        ),
        ask(
          'Phần nào sai trong câu: “My boss told to finish the report by Friday.”',
          'told to finish',
          ['My boss', 'the report', 'by Friday'],
          'Tell cần người nghe ngay sau: told me to finish. Thiếu người thì câu chưa hoàn chỉnh ở dạng chủ động. By Friday đúng vì nói hạn cuối, các phần khác không có lỗi.',
        ),
        ask(
          '“You should see a doctor,” Lan said to me. → Lan ___ me to see a doctor.',
          'advised',
          ['suggested', 'said', 'warned not'],
          'You should là lời khuyên, và advise đi với người + to V. Suggest không theo mẫu này, còn say không đi thẳng với me. Warn dùng cho điều nguy hiểm và ở đây không có ý ngăn cản.',
        ),
        ask(
          'Dịch câu: “Bác sĩ khuyên ba tôi đừng hút thuốc.”',
          'The doctor advised my dad not to smoke.',
          [
            'The doctor advised my dad don’t smoke.',
            'The doctor didn’t advise my dad to smoke.',
            'The doctor advised to my dad not smoke.',
          ],
          '“Đừng” trong câu kể lại là not to V. “Didn’t advise” nghĩa là bác sĩ không khuyên ba hút, khác ý. Advise không cần to trước người nghe.',
        ),
        ask(
          '“Would you like to come to my party?” Minh said to Mai. → Minh ___.',
          'invited Mai to come to his party',
          [
            'invited Mai come to his party',
            'invited to Mai come to my party',
            'invited Mai coming to his party',
          ],
          'Would you like to là lời mời, dùng invite + người + to V, và my đổi thành his. Thiếu to trước come là sai mẫu. Invite không đi với V-ing và không có to trước Mai.',
        ),
        ask(
          '“Please don’t tell anyone,” she said to me. Câu kể lại nào đúng?',
          'She asked me not to tell anyone.',
          [
            'She asked me to not told anyone.',
            'She asked me don’t tell anyone.',
            'She didn’t ask me to tell anyone.',
          ],
          'Please don’t là lời nhờ phủ định: asked me not to tell. Sau to là động từ nguyên dạng nên không có told. “Didn’t ask me” phủ định việc nhờ, không phải việc kể.',
        ),
        ask(
          'Lời gốc của “He told me to give him my number” là gì?',
          '“Give me your number.”',
          ['“Give him my number.”', '“I gave you my number.”', '“Do you give me a number?”'],
          'To give đến từ mệnh lệnh Give. Him trở lại thành me và my trở lại thành your vì người nói đang nói với tôi. Lời kể I gave và câu hỏi Do you give không dùng mẫu to V.',
        ),
        ask(
          'Câu nào kể lại một câu hỏi lấy thông tin, KHÔNG phải lời nhờ?',
          'She asked me if I had a car.',
          [
            'She asked me to drive her home.',
            'She asked me not to be late.',
            'She asked me to park the car.',
          ],
          'If theo sau asked cho biết lời gốc là câu hỏi “Do you have a car?”. Ba câu kia có to V hoặc not to V nên là lời nhờ. Cùng động từ ask nhưng phần theo sau đổi nghĩa.',
        ),
        ask(
          '“Be careful! The floor is wet,” he said. → He ___ us to be careful.',
          'warned',
          ['said', 'invited', 'explained'],
          'Sàn ướt là điều nguy hiểm nên động từ đúng là warn: warned us to be careful. Invite là mời. Say và explain không có mẫu + người + to V, explain còn cần to trước người.',
        ),
        ask(
          '“Wait here,” Dad said to us. Vài ngày sau bạn kể ở nơi khác: Dad told us ___.',
          'to wait there',
          ['to wait here', 'waited there', 'wait there'],
          'Mệnh lệnh đổi thành to wait, và here đổi thành there vì bạn đang kể ở nơi khác. Waited và wait đều thiếu to nên sai mẫu của told us.',
        ),
        ask(
          '“Mum didn’t tell me to cook” nghĩa là gì?',
          'Mẹ không hề bảo tôi nấu.',
          ['Mẹ bảo tôi đừng nấu.', 'Mẹ bảo tôi là mẹ không nấu.', 'Mẹ đã bảo tôi nấu nhưng tôi quên.'],
          'Didn’t phủ định tell, nên chuyện bảo không xảy ra. Muốn nói “bảo đừng nấu” phải đặt not trước to: Mum told me not to cook. Vị trí của not làm đổi hẳn nghĩa.',
        ),
      ],
      tip: 'Do it! thành to do it, Don’t do it! thành not to do it.',
    },
    {
      id: 'reporting-verbs',
      title: 'Promise, suggest, admit...',
      english: 'Reporting verbs',
      goal: 'Bạn thay said bằng động từ rõ nghĩa hơn và dùng đúng mẫu theo sau.',
      cards: [
        {
          title: 'Một động từ thay cả câu nói',
          text: `Thay vì lặp lại từng chữ, ta dùng một động từ nêu <b>mục đích</b> của lời nói. Mỗi động từ có mẫu riêng.
> “I’ll pay you back, I promise.” | “Tôi hứa sẽ trả lại tiền.”
> He promised to pay me back. | Anh ấy hứa trả lại tiền cho tôi.
= promise, offer, agree, refuse, threaten + to V
- Offer: đề nghị giúp. Refuse: từ chối.
! He refused help me. | Thiếu to. Sửa: refused to help me.`,
          check: ask(
            '“I’ll carry your bag,” Tom said. → Tom ___ my bag.',
            'offered to carry',
            ['offered carrying', 'offered me carry', 'offered carry'],
            'Tự đề nghị làm giúp ai là offer to V: offered to carry. Offer không đi với V-ing. Thiếu to trước carry là lỗi hay gặp vì tiếng Việt nói liền “đề nghị mang”.',
          ),
        },
        {
          title: 'Động từ + V-ing',
          text: `Một nhóm khác đi với <b>V-ing</b>.
= admit, deny, suggest, recommend + V-ing
- Admit: thừa nhận. Deny: chối. Suggest: gợi ý.
> She admitted breaking the cup. | Cô ấy thừa nhận làm vỡ cái cốc.
> He denied taking the money. | Anh ấy chối là không lấy tiền.
! He denied not taking the money. | Deny đã có nghĩa phủ định, thêm not là ngược ý.
- Việc đã xong có thể dùng having + V3: denied having taken it.`,
          check: ask(
            '“I didn’t steal it,” he said. → He ___ it.',
            'denied stealing',
            ['denied to steal', 'denied not stealing', 'refused stealing'],
            'Chối một việc là deny + V-ing. Deny đã mang nghĩa “nói là không”, nên thêm not sẽ thành thừa nhận. Refuse là từ chối làm việc gì, và đi với to V.',
          ),
        },
        {
          title: 'Suggest: mẫu dễ sai nhất',
          text: `Suggest <b>không</b> đi với người + to V.
= suggest + V-ing (cùng làm)
= suggest (that) + S + V nguyên dạng/should V
> She suggested going by bus. | Cô ấy gợi ý đi bằng xe buýt.
> He suggested that I should rest. | Anh ấy gợi ý tôi nên nghỉ.
! She suggested me to go. | Sửa: She suggested that I should go.
! She suggested to go. | Sửa: suggested going.`,
          check: ask(
            '“Let’s eat out,” said Mai. → Mai suggested ___.',
            'eating out',
            ['to eat out', 'us to eat out', 'eat out'],
            'Let’s là lời rủ cùng làm, kể lại bằng suggest + V-ing. Suggest không đi với to V và cũng không có người + to V. “Suggested eat out” thiếu dạng đúng của động từ.',
          ),
        },
        {
          title: 'Có giới từ + V-ing',
          text: `Nhiều động từ cần <b>giới từ</b> rồi đến V-ing.
# Mẫu | Nghĩa
# apologise for V-ing | xin lỗi vì
# insist on V-ing | khăng khăng
# accuse sb of V-ing | buộc tội
# thank/blame sb for V-ing | cảm ơn/đổ lỗi
> He apologised for being late. | Anh ấy xin lỗi vì đến muộn.
! He apologised me. | Người nghe cần to: apologised to me.`,
          check: ask(
            'Mai thanked me ___ her with the homework.',
            'for helping',
            ['to help', 'for help', 'of helping'],
            'Cảm ơn ai vì đã làm gì là thank sb for V-ing. Sau giới từ for động từ phải thêm -ing. “For help” không nối được với tân ngữ her. Of đi với accuse, không đi với thank.',
          ),
        },
        {
          title: 'Động từ + that',
          text: `Khi muốn nêu cả một câu, dùng <b>that</b> và lùi thì như thường.
= admit, explain, promise, agree, complain + that + S + V
> She explained that the shop was closed. | Cô ấy giải thích là cửa hàng đóng.
> He promised that he would call. | Anh ấy hứa sẽ gọi.
Riêng promise, tell, warn có thể kèm người:
> He promised me that he would call. | Anh ấy hứa với tôi sẽ gọi.
! She explained me that... | Sửa: explained to me that.`,
          check: ask(
            'The guest complained that the room ___ cold.',
            'was',
            ['be', 'being', 'to be'],
            'Sau that là một câu đủ chủ ngữ và động từ đã chia, nên cần was, lùi từ is. Being và to be không làm động từ chính được. Be nguyên dạng không đi với complain that.',
          ),
        },
      ],
      story: {
        title: 'Ai ăn hết bánh?',
        lines: [
          [
            'Someone ate Mai’s cake at the funfair. She <b>accused</b> Nam <b>of eating</b> it.',
            'Ai đó đã ăn bánh của Mai ở công viên. Cô ấy buộc tội Nam ăn.',
          ],
          ['Nam <b>denied touching</b> the cake.', 'Nam chối là không chạm vào bánh.'],
          ['Then Tom <b>admitted that</b> he was the one.', 'Rồi Tom thừa nhận chính là mình.'],
          ['He <b>apologised for not asking</b> first.', 'Cậu ấy xin lỗi vì không hỏi trước.'],
          ['He <b>offered to buy</b> her a new cake.', 'Cậu ấy đề nghị mua cho cô ấy cái bánh mới.'],
          [
            'Lan <b>suggested sharing</b> it, and everyone <b>agreed to help</b>!',
            'Lan gợi ý chia nhau, và ai cũng đồng ý giúp!',
          ],
        ],
        checks: [
          ask(
            'Lời gốc của Nam trong câu 2 là gì?',
            '“I didn’t touch the cake.”',
            ['“I touched the cake.”', '“I won’t touch the cake.”', '“Don’t touch the cake.”'],
            'Deny nghĩa là nói mình không làm, nên lời gốc là câu phủ định ở quá khứ. Nếu Nam nói I touched thì phải dùng admitted. I won’t là từ chối, ứng với refused to touch.',
          ),
          ask(
            'Vì sao câu 4 dùng “not asking” chứ không phải “not to ask”?',
            'Vì đứng sau giới từ for.',
            ['Vì apologised ở quá khứ.', 'Vì ask không có dạng to V.', 'Vì câu phủ định luôn dùng V-ing.'],
            'Apologise đi với for, và sau giới từ là V-ing, dạng phủ định là not + V-ing. Ở mẫu khác vẫn có not to ask, như told him not to ask. Thì quá khứ không quyết định điều này.',
          ),
        ],
      },
      practice: [
        ask(
          'She promised ___ me every day.',
          'to call',
          ['calling', 'call', 'to calling'],
          'Promise đi với to V: promised to call. Promise không có mẫu V-ing. Bỏ to là lỗi dịch từ “hứa gọi”. Sau to phải là động từ nguyên dạng nên “to calling” sai.',
        ),
        ask(
          'He admitted ___ the window.',
          'breaking',
          ['to break', 'break', 'broke'],
          'Admit đi với V-ing khi nói thừa nhận đã làm gì. To break sai mẫu. Break và broke đứng ngay sau admitted thì hai động từ không có từ nối hay chủ ngữ mới.',
        ),
        ask(
          'Câu nào đúng?',
          'Lan suggested taking a taxi.',
          [
            'Lan suggested to take a taxi.',
            'Lan suggested us to take a taxi.',
            'Lan suggested us taking to a taxi.',
          ],
          'Suggest + V-ing để rủ cùng làm: suggested taking. Suggest không đi với to V, cũng không có mẫu người + to V. Muốn nêu người thì dùng that we should take a taxi.',
        ),
        ask(
          'Tom apologised ___ my birthday.',
          'for forgetting',
          ['to forget', 'for forget', 'forgetting'],
          'Xin lỗi vì việc gì là apologise for, và sau for dùng V-ing. “For forget” chưa thêm -ing. Thiếu for thì forgetting không nối được với apologised.',
        ),
        ask(
          '“No, I won’t go!” said the boy. → The boy ___.',
          'refused to go',
          ['denied going', 'refused going', 'refused not to go'],
          'Won’t ở đây là không chịu đi, nên dùng refuse to V. Deny going là chối rằng mình đã đi, khác nghĩa. Refuse không đi với V-ing, và thêm not sẽ làm nghĩa đảo ngược.',
        ),
        ask(
          'Phần nào sai trong câu: “My friend suggested me to join the club.”',
          'me to join',
          ['My friend', 'suggested', 'the club'],
          'Sau suggest không dùng người + to V. Cần viết suggested that I should join the club. Các động từ như advise, invite mới đi với me to join. Phần còn lại của câu đúng.',
        ),
        ask(
          'They accused him ___ the money.',
          'of taking',
          ['for taking', 'to take', 'that taking'],
          'Buộc tội ai làm gì là accuse sb of V-ing. For đi với blame, thank và apologise, nên rất dễ lẫn. Accuse không có mẫu to V, và that phải mở đầu cả một câu.',
        ),
        ask(
          '“It’s raining. Shall we stay at home?” said Mai. Câu kể lại nào đúng?',
          'Mai suggested staying at home.',
          [
            'Mai offered me stay at home.',
            'Mai denied staying at home.',
            'Mai suggested we to stay at home.',
          ],
          'Shall we là lời gợi ý cùng làm, nên dùng suggested staying. Offer nói về việc mình làm giúp người khác. Deny là chối. Sau suggested we phải là stay hoặc should stay, không có to.',
        ),
        ask(
          'She insisted ___ for dinner.',
          'on paying',
          ['to pay', 'paying', 'on pay'],
          'Khăng khăng làm gì là insist on V-ing. Thiếu on thì paying không nối được. Sau on phải thêm -ing. Insist không đi với to V, khác với offer to pay.',
        ),
        ask(
          'Dịch câu: “Anh ấy chối là không gặp cô ấy.”',
          'He denied meeting her.',
          ['He denied not meeting her.', 'He refused to meet her.', 'He denied to meet her.'],
          'Deny đã có nghĩa “nói là không”, nên chỉ cần denied meeting. Thêm not thành chối việc không gặp, ngược ý. Refused to meet là từ chối gặp. Deny không đi với to V.',
        ),
        ask(
          'He explained ___ the machine was broken.',
          'to us that',
          ['us that', 'us', 'that to us'],
          'Explain cần to trước người nghe, rồi mới đến that và cả câu: explained to us that. “Explained us” là lỗi quen thuộc do bắt chước told us. To us không đứng giữa that và chủ ngữ.',
        ),
        ask(
          'Nhóm động từ nào đều đi với to V?',
          'agree, refuse, offer',
          ['admit, deny, offer', 'suggest, agree, refuse', 'promise, admit, agree'],
          'Agree, refuse, offer và promise đi với to V. Admit, deny, suggest đi với V-ing, nên mỗi nhóm còn lại đều lẫn một hoặc hai từ khác mẫu. Học động từ kèm mẫu sẽ dễ nhớ hơn.',
        ),
        ask(
          '“Thanks for coming,” said Lan. → Lan ___.',
          'thanked us for coming',
          ['thanked to us for coming', 'thanked us to come', 'thanked us for come'],
          'Thank có người đứng ngay sau, không có to, rồi đến for + V-ing. “Thanked us to come” sai mẫu và sai ý. Come phải thêm -ing vì đứng sau giới từ for.',
        ),
        ask(
          'Câu nào có nghĩa là Minh nhận lỗi?',
          'Minh admitted losing the key.',
          [
            'Minh denied losing the key.',
            'Minh refused to lose the key.',
            'Minh accused me of losing the key.',
          ],
          'Admit là thừa nhận, nên Minh nhận mình làm mất chìa khóa. Deny là chối. Refuse là từ chối làm việc gì. Accused me là đổ lỗi cho người nói, không phải nhận lỗi.',
        ),
      ],
      tip: 'Promise to do, suggest doing, apologise for doing: học mỗi động từ với đuôi của nó.',
    },
  ],
});
