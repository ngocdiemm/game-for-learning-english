/* B.I: Hiện tại đơn */
defineChapter('tenses', {
  id: 'present',
  title: 'Hiện tại đơn',
  blurb: 'Thói quen, sự thật và đuôi s, es.',
  lessons: [
    {
      id: 'present-simple',
      title: 'Hiện tại đơn',
      english: 'Present simple',
      goal: 'Bạn nói được thói quen, sự thật và thêm -s đúng cho he, she, it.',
      cards: [
        {
          title: 'Dùng khi nào?',
          text: `Thì là cách động từ đổi dạng để báo thời gian. Tiếng Việt giữ nguyên động từ, tiếng Anh thì không. <b>Hiện tại đơn</b> nói về:
- thói quen, việc lặp lại: I get up at six.
- sự thật luôn đúng: Water boils at 100 degrees.
- tình trạng lâu dài: She lives in Hue.
> We eat rice every day. | Ngày nào chúng tôi cũng ăn cơm.
Nó <b>không</b> dùng để tả việc đang làm ngay lúc này.`,
          check: ask(
            'Câu nào nói về một thói quen?',
            'Nam plays football on Saturdays.',
            ['Look! Nam is in the garden.', 'Nam is ten years old.', 'Nam is happy with his new ball.'],
            'On Saturdays nghĩa là các thứ Bảy, tức là việc lặp lại, và động từ plays ở hiện tại đơn diễn tả thói quen đó. Ba câu còn lại tả nơi chốn, tuổi và cảm giác, không phải việc lặp lại.',
          ),
        },
        {
          title: 'He, she, it thì thêm -s',
          text: `= I / you / we / they + V
= he / she / it + V-s
> I work in a bank. | Tôi làm ở ngân hàng.
> She works in a bank. | Cô ấy làm ở ngân hàng.
Một người, một vật hoặc danh từ không đếm được đều tính như he, she, it: my father, the bus, water.
! He work here. | Thiếu -s: He works here.
! I am work here. | Không thêm be: I work here.`,
          check: ask(
            'My father ___ coffee every morning.',
            'drinks',
            ['drink', 'is drink', 'drinking'],
            'My father là một người, tương đương he, nên động từ thêm -s. Drink không có -s là lỗi do tiếng Việt không chia động từ. Is không đứng trước động từ nguyên dạng, còn drinking thiếu be.',
          ),
        },
        {
          title: 'Cách viết -s, -es, -ies',
          text: `# Đuôi động từ | Cách thêm | Ví dụ
# phần lớn | -s | reads, plays
# s, sh, ch, x, z, o | -es | watches, goes
# phụ âm + y | y → ies | study → studies
# đặc biệt | thuộc lòng | have → has
Nguyên âm + y thì chỉ thêm -s: buy → buys, play → plays.
! She studys, he plaies | Đúng là studies, plays.`,
          check: ask(
            'Từ nào viết đúng?',
            'watches',
            ['watchs', 'studys', 'plaies'],
            'Watch kết thúc bằng ch nên thêm -es. Study có phụ âm d trước y nên thành studies. Play có nguyên âm a trước y nên chỉ thêm -s thành plays.',
          ),
        },
        {
          title: 'Dấu hiệu nhận biết',
          text: `Hiện tại đơn hay đi với:
- always, usually, often, sometimes, never
- every day, every week, on Mondays
- once a week, twice a month
= S + always / often + V-(s)
> He often goes to the park. | Anh ấy hay đi công viên.
> The shop opens at eight every day. | Cửa hàng mở lúc tám giờ hằng ngày.
Trạng từ xen giữa <b>không</b> làm mất -s: he always go<b>es</b>.`,
          check: ask(
            'Lan never ___ late.',
            'arrives',
            ['arrive', 'is arrive', 'arriving'],
            'Chủ ngữ là Lan, một người, nên động từ vẫn thêm -s dù có never đứng xen vào. Never đã mang nghĩa phủ định nhưng không thay đổi cách chia động từ.',
          ),
        },
        {
          title: 'Những chủ ngữ dễ nhầm',
          text: `- <b>Everyone, someone, nobody</b>: số ít, thêm -s. Everyone knows him.
- <b>People, children, the police</b>: số nhiều, không thêm -s. People like music.
- <b>A and B</b>: số nhiều. Tom and Lan live here.
- Cụm dài: nhìn danh từ chính.
= The girl with two dogs + lives…
> My friends from school play here. | Bạn cùng trường của tôi chơi ở đây.
! My parents works hard. | -s của danh từ không phải -s của động từ: My parents work hard.`,
          check: ask(
            'The man with three children ___ next door.',
            'lives',
            ['live', 'living', 'are live'],
            'Danh từ chính là the man, một người, còn with three children chỉ bổ sung thông tin. Vì vậy động từ là lives. Chọn live là bị chữ children đứng sát chỗ trống đánh lừa.',
          ),
        },
      ],
      story: {
        title: 'Một ngày của Mai',
        lines: [
          [
            'Mai <b>works</b> at the park, so her day <b>starts</b> late.',
            'Mai làm ở công viên nên ngày của cô ấy bắt đầu muộn.',
          ],
          [
            'She <b>gets</b> up at ten and <b>has</b> a big breakfast.',
            'Cô ấy dậy lúc mười giờ và ăn sáng thật no.',
          ],
          ['In the afternoon, she <b>studies</b> English.', 'Buổi chiều cô ấy học tiếng Anh.'],
          ['Her brothers <b>go</b> to work with her at six.', 'Sáu giờ, các em trai đi làm cùng cô ấy.'],
          ['The big wheel <b>opens</b> at seven every night.', 'Vòng quay lớn mở lúc bảy giờ mỗi tối.'],
          [
            'Everyone <b>loves</b> it because the city <b>looks</b> beautiful from the top.',
            'Ai cũng thích nó vì từ trên đỉnh, thành phố trông rất đẹp.',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “Mai works” nhưng “her brothers go” không có -es?',
            'Vì her brothers là số nhiều, tương đương they.',
            [
              'Vì go không bao giờ thêm -es.',
              'Vì brothers đã có -s nên go phải thêm -es.',
              'Vì câu đó có giờ cụ thể.',
            ],
            'Đuôi -s, -es của động từ chỉ dùng với he, she, it. Mai là she nên có works. Her brothers là they nên go giữ nguyên. Nếu chỉ có một em trai thì viết her brother goes.',
          ),
          ask(
            'Nếu kể về mình (I), câu “She gets up at ten and has a big breakfast” đổi thế nào?',
            'I get up at ten and have a big breakfast.',
            [
              'I gets up at ten and has a big breakfast.',
              'I get up at ten and has a big breakfast.',
              'I am get up at ten and have a big breakfast.',
            ],
            'Với I, cả hai động từ đều bỏ dạng ngôi ba: gets thành get, has thành have. Dễ quên động từ thứ hai sau and. Am không đi với động từ nguyên dạng.',
          ),
        ],
      },
      practice: [
        ask(
          'She ___ English at a school in Hanoi.',
          'teaches',
          ['teach', 'teachs', 'is teach'],
          'She cần động từ có đuôi ngôi ba. Teach kết thúc bằng ch nên thêm -es, không phải -s. Is không đứng trước động từ nguyên dạng.',
        ),
        ask(
          'My friends ___ near the river.',
          'live',
          ['lives', 'are live', 'living'],
          'My friends là số nhiều, tương đương they, nên động từ giữ nguyên. Đuôi -s ở friends là của danh từ, không kéo theo -s ở động từ. Living một mình thì thiếu be.',
        ),
        ask(
          'Dạng he, she, it của carry là gì?',
          'carries',
          ['carrys', 'carryes', 'carrie'],
          'Trước y là phụ âm r nên đổi y thành i rồi thêm -es. Giữ nguyên y chỉ đúng khi trước nó là nguyên âm, như plays, buys.',
        ),
        ask(
          'Tom ___ two sisters.',
          'has',
          ['haves', 'have', 'is have'],
          'Tom là một người nên have đổi thành dạng đặc biệt has. Haves không phải dạng động từ này. Is và have không đứng cạnh nhau.',
        ),
        ask(
          'Phần nào sai trong câu: “The bus leave at six every morning.”',
          'leave',
          ['The bus', 'at six', 'every morning'],
          'The bus là một vật, tương đương it, nên phải là leaves. Every morning cho biết đây là việc lặp lại, hợp với hiện tại đơn, nên phần thời gian không sai.',
        ),
        ask(
          'Water ___ at 100 degrees.',
          'boils',
          ['boil', 'is boil', 'boiling'],
          'Đây là sự thật luôn đúng nên dùng hiện tại đơn. Water không đếm được, tính như it, vì vậy động từ thêm -s. Boiling đứng một mình không làm động từ chính.',
        ),
        ask(
          'Everyone in my family ___ fish.',
          'likes',
          ['like', 'are like', 'liking'],
          'Everyone là số ít về ngữ pháp nên động từ thêm -s, dù nghĩa là mọi người. Cụm in my family không ảnh hưởng đến cách chia. Are không đứng trước like khi like là động từ “thích”.',
        ),
        ask(
          'Câu nào đúng?',
          'He always goes to bed early.',
          ['He always go to bed early.', 'He is always go to bed early.', 'He goes always to bed early.'],
          'Always đứng trước động từ thường, và động từ vẫn chia theo he: goes. Bỏ -es sau always là lỗi hay gặp. Is không đi với động từ nguyên dạng go.',
        ),
        ask(
          'Anna and Minh ___ to school together.',
          'walk',
          ['walks', 'walking', 'is walk'],
          'Hai người nối bằng and là số nhiều, tương đương they, nên walk giữ nguyên. Walks chỉ đúng nếu chủ ngữ là một mình Minh hoặc Anna.',
        ),
        ask(
          'Đổi chủ ngữ “I” thành “my sister”: “I watch TV and do my homework.”',
          'My sister watches TV and does her homework.',
          [
            'My sister watches TV and do her homework.',
            'My sister watchs TV and dos her homework.',
            'My sister watch TV and does her homework.',
          ],
          'Cả hai động từ đều có chủ ngữ my sister nên đều phải chia: watches và does. Watch kết thúc bằng ch, do kết thúc bằng o, vì vậy cùng thêm -es.',
        ),
        ask(
          'Câu nào dịch đúng: “Bố mẹ tôi làm việc ở bệnh viện.”',
          'My parents work at a hospital.',
          [
            'My parents works at a hospital.',
            'My parents are work at a hospital.',
            'My parents they work at a hospital.',
          ],
          'My parents là hai người nên động từ giữ nguyên work. Thêm are trước động từ thường là sai, và không cần nhắc lại chủ ngữ bằng they.',
        ),
        ask(
          'The girl with the red shoes ___ very well.',
          'dances',
          ['dance', 'are dancing', 'dancies'],
          'Chủ ngữ chính là the girl, một người, nên động từ thêm -s. Shoes chỉ nằm trong cụm bổ sung, đừng chia theo nó. Dance kết thúc bằng e nên chỉ cần thêm -s.',
        ),
        ask(
          'Vì sao dùng hiện tại đơn trong câu “The sun rises in the east”?',
          'Vì đó là sự thật luôn đúng.',
          [
            'Vì mặt trời đang mọc lúc này.',
            'Vì sun là danh từ số nhiều.',
            'Vì đó là thói quen của người nói.',
          ],
          'Mặt trời mọc ở hướng đông ngày nào cũng vậy, là sự thật chung, nên dùng hiện tại đơn. Câu này không tả cảnh đang diễn ra. Rises có -s vì the sun tính như it.',
        ),
        ask(
          'Câu nào SAI?',
          'The children plays in the garden after school.',
          [
            'The child plays in the garden after school.',
            'The children play in the garden after school.',
            'People play in the garden after school.',
          ],
          'Children là số nhiều của child dù không có -s, nên động từ phải là play. Child là một đứa trẻ nên plays đúng. People cũng là số nhiều và đi với play.',
        ),
      ],
      tip: 'He, she, it thì động từ thêm -s, kể cả khi có always đứng giữa.',
    },
    {
      id: 'present-simple-negative-questions',
      title: 'Don’t, doesn’t, do, does',
      english: 'Present simple: negatives and questions',
      goal: 'Bạn đặt được câu phủ định, câu hỏi và trả lời ngắn ở hiện tại đơn.',
      cards: [
        {
          title: 'Vì sao cần do?',
          text: `Tiếng Việt chỉ thêm “không”. Tiếng Anh phải mượn một <b>trợ động từ</b> (từ giúp động từ chính) là do hoặc does.
= I / you / we / they + don’t + V
= he / she / it + doesn’t + V
> I don’t eat meat. | Tôi không ăn thịt.
> She doesn’t eat meat. | Cô ấy không ăn thịt.
! I not eat meat. | Thiếu do: I don’t eat meat.`,
          check: ask(
            'We ___ on Sundays.',
            'don’t work',
            ['not work', 'aren’t work', 'doesn’t work'],
            'We đi với don’t, sau đó là động từ nguyên dạng work. Not đứng một mình là dịch từng chữ từ “không”. Aren’t không đi với động từ nguyên dạng, còn doesn’t dành cho he, she, it.',
          ),
        },
        {
          title: 'Does đã lấy mất -s',
          text: `Đuôi -s chỉ xuất hiện <b>một lần</b>. Khi có does hoặc doesn’t, động từ chính trở về nguyên dạng.
= He works → He doesn’t work → Does he work?
> Tom doesn’t like milk. | Tom không thích sữa.
> Does Tom like milk? | Tom có thích sữa không?
! She doesn’t likes milk. | Bỏ -s: She doesn’t like milk.
! Does he has a car? | Has trở về have: Does he have a car?`,
          check: ask(
            'Mai doesn’t ___ a car.',
            'have',
            ['has', 'having', 'to have'],
            'Doesn’t đã mang dấu hiệu ngôi ba nên động từ chính trở về nguyên dạng have. Has chỉ dùng trong câu khẳng định: Mai has a car. Sau doesn’t cũng không có to.',
          ),
        },
        {
          title: 'Câu hỏi có hoặc không',
          text: `= Do + I / you / we / they + V?
= Does + he / she / it + V?
> Do you live here? | Bạn sống ở đây à?
> Does the bus stop here? | Xe buýt có dừng ở đây không?
Trả lời ngắn lặp lại do hoặc does, không lặp lại động từ:
> Yes, I do. | Có.
> No, it doesn’t. | Không.
! Yes, I live. | Nói Yes, I do.`,
          check: ask(
            'Does your sister speak English? Yes, she ___.',
            'does',
            ['do', 'speak', 'is'],
            'Câu hỏi bắt đầu bằng does nên câu trả lời ngắn cũng dùng does. Do không đi với she. Is chỉ dùng khi câu hỏi bắt đầu bằng is.',
          ),
        },
        {
          title: 'Câu hỏi có từ để hỏi',
          text: `Từ để hỏi đứng đầu, phần sau giữ trật tự câu hỏi.
= What / Where / When / Why / How + do / does + S + V?
> Where do you work? | Bạn làm việc ở đâu?
> What time does the park open? | Công viên mở lúc mấy giờ?
! Where you work? | Thiếu do: Where do you work?
! What does he does? | Does thứ hai về nguyên dạng: What does he do?`,
          check: ask(
            'Bạn muốn biết Nam sống ở đâu. Câu nào đúng?',
            'Where does Nam live?',
            ['Where Nam lives?', 'Where does Nam lives?', 'Where is Nam live?'],
            'Sau where cần trợ động từ does trước chủ ngữ, rồi động từ nguyên dạng live. “Where Nam lives” thiếu does. Giữ -s sau does là chia hai lần, còn is không đi với live.',
          ),
        },
        {
          title: 'Do hay be?',
          text: `Nhìn <b>vị ngữ</b> để chọn, một câu chỉ dùng một loại.
# Sau chủ ngữ là | Dùng | Ví dụ
# động từ thường | do, does | Do you know?
# tính từ, danh từ, nơi chốn | am, is, are | Are you tired?
! Do you tired? | Tired là tính từ: Are you tired?
! Are you like tea? | Like là động từ: Do you like tea?
Do còn là động từ thường “làm”:
> I don’t do my homework at night. | Tôi không làm bài vào ban đêm.`,
          check: ask(
            '___ you hungry?',
            'Are',
            ['Do', 'Does', 'Is'],
            'Hungry là tính từ nên câu cần be, và you đi với are. Do chỉ dùng khi sau you là động từ thường, ví dụ Do you want some food? Is không đi với you.',
          ),
        },
      ],
      story: {
        title: 'Phỏng vấn xin việc',
        lines: [
          [
            'Mr. Long: <b>Do</b> you <b>live</b> near the park, Minh?',
            'Ông Long: Cháu có sống gần công viên không, Minh?',
          ],
          [
            'Minh: Yes, I <b>do</b>, but my parents <b>don’t live</b> here.',
            'Minh: Có ạ, nhưng bố mẹ cháu không sống ở đây.',
          ],
          ['Mr. Long: <b>Are</b> you afraid of the dark?', 'Ông Long: Cháu có sợ bóng tối không?'],
          [
            'Minh: No, I’m not. What time <b>does</b> the park <b>close</b>?',
            'Minh: Không ạ. Công viên đóng cửa lúc mấy giờ ạ?',
          ],
          [
            'Mr. Long: At eleven. It <b>doesn’t open</b> on Mondays.',
            'Ông Long: Mười một giờ. Thứ Hai không mở cửa.',
          ],
          ['Minh: Great! When <b>do</b> I <b>start</b>?', 'Minh: Tuyệt! Khi nào cháu bắt đầu ạ?'],
        ],
        checks: [
          ask(
            'Vì sao ông Long hỏi “Do you live” nhưng lại hỏi “Are you afraid”?',
            'Vì live là động từ thường, afraid là tính từ.',
            [
              'Vì câu đầu hỏi nơi chốn, câu sau hỏi thời gian.',
              'Vì câu sau lịch sự hơn.',
              'Vì afraid là động từ đặc biệt.',
            ],
            'Động từ thường cần trợ động từ do để đặt câu hỏi. Tính từ afraid đi với be nên chỉ cần đưa are lên trước you. Tiếng Việt hỏi “có… không” cho cả hai nên dễ lẫn.',
          ),
          ask(
            'Đổi “It doesn’t open on Mondays” sang câu khẳng định. Câu nào đúng?',
            'It opens on Mondays.',
            ['It open on Mondays.', 'It does opens on Mondays.', 'It does open not on Mondays.'],
            'Khi bỏ doesn’t, dấu hiệu ngôi ba quay về động từ chính, nên open thành opens. Does và đuôi -s không cùng xuất hiện trong một động từ.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ coffee. I drink tea.',
          'don’t like',
          ['not like', 'am not like', 'doesn’t like'],
          'I đi với don’t, theo sau là động từ nguyên dạng. Not like thiếu trợ động từ. Am not đi với tính từ hoặc danh từ, không đi với động từ like nghĩa là “thích”.',
        ),
        ask(
          'My brother ___ meat.',
          'doesn’t eat',
          ['don’t eat', 'doesn’t eats', 'isn’t eat'],
          'My brother tương đương he nên dùng doesn’t, và động từ sau đó giữ nguyên dạng. Doesn’t eats mang đuôi -s hai lần. Isn’t không đi với động từ nguyên dạng.',
        ),
        ask(
          '___ your parents speak English?',
          'Do',
          ['Does', 'Are', 'Is'],
          'Your parents là số nhiều, tương đương they, và speak là động từ thường, nên dùng do. Does chỉ đi với một người. Are và is không đứng cùng động từ nguyên dạng.',
        ),
        ask(
          'Do you know Anna? No, I ___.',
          'don’t',
          ['not', 'am not', 'don’t know her not'],
          'Câu hỏi bắt đầu bằng do nên câu trả lời ngắn là No, I don’t. Am not chỉ trả lời cho câu hỏi có are. Not không đứng một mình sau chủ ngữ.',
        ),
        ask(
          'Phần nào sai trong câu: “Does Lan goes to school by bus?”',
          'goes',
          ['Does', 'to school', 'by bus'],
          'Does đã cho biết ngôi ba, nên động từ chính phải là go: Does Lan go to school by bus? Does đúng vì Lan là một người. By bus là cách nói đúng về phương tiện.',
        ),
        ask(
          'Đổi sang câu phủ định: “She has a dog.”',
          'She doesn’t have a dog.',
          ['She doesn’t has a dog.', 'She don’t have a dog.', 'She not have a dog.'],
          'She cần doesn’t, và has trở về nguyên dạng have. Giữ has là quên quy tắc chỉ chia một lần. Don’t không đi với she trong tiếng Anh chuẩn.',
        ),
        ask(
          'What time ___ the film start?',
          'does',
          ['do', 'is', 'has'],
          'The film là một vật, tương đương it, và start là động từ nguyên dạng, nên trợ động từ là does. Is cần đi với tính từ, danh từ hoặc V-ing.',
        ),
        ask(
          'Câu nào đúng?',
          'Why do you get up so early?',
          ['Why you get up so early?', 'Why are you get up so early?', 'Why does you get up so early?'],
          'Sau why cần do đứng trước you rồi mới đến động từ. “Why you get up” giữ trật tự câu tiếng Việt “sao bạn dậy…”. Does không đi với you.',
        ),
        ask(
          '___ your new teacher nice?',
          'Is',
          ['Does', 'Do', 'Are'],
          'Nice là tính từ nên câu hỏi dùng be, và your new teacher là một người nên chọn is. Does cần một động từ thường theo sau, ví dụ Does your teacher speak Vietnamese?',
        ),
        ask(
          'Đặt câu hỏi cho phần in đậm: “Tom works <b>at a hotel</b>.”',
          'Where does Tom work?',
          ['Where does Tom works?', 'Where Tom works?', 'What does Tom work?'],
          'At a hotel chỉ nơi chốn nên hỏi bằng where. Sau đó là does, chủ ngữ và động từ nguyên dạng work. What hỏi về sự vật, không hỏi về nơi chốn.',
        ),
        ask(
          'Lan ___ her homework in the morning.',
          'doesn’t do',
          ['doesn’t', 'don’t do', 'doesn’t does'],
          'Ở đây do là động từ chính “làm”, còn doesn’t là trợ động từ, nên cần cả hai. Chỉ viết doesn’t thì câu thiếu động từ chính. Sau doesn’t phải là do, không phải does.',
        ),
        ask(
          'Câu nào dịch đúng: “Cửa hàng này có bán vé không?”',
          'Does this shop sell tickets?',
          ['Is this shop sell tickets?', 'Does this shop sells tickets?', 'This shop have sell tickets no?'],
          'Sell là động từ thường, this shop là it, nên dùng does và sell nguyên dạng. Tiếng Anh không dịch từng chữ “có… không” thành have và no.',
        ),
        ask(
          'Vì sao câu “Do you tired?” sai?',
          'Vì tired là tính từ nên phải dùng are.',
          ['Vì you phải đi với does.', 'Vì thiếu từ để hỏi ở đầu câu.', 'Vì tired phải thêm -s.'],
          'Do chỉ giúp động từ thường. Tính từ đi với be nên câu đúng là Are you tired? Câu hỏi có hoặc không thì không cần từ để hỏi ở đầu.',
        ),
        ask(
          'Nobody ___ the answer.',
          'knows',
          ['doesn’t know', 'know', 'don’t know'],
          'Nobody đã mang nghĩa phủ định nên động từ ở dạng khẳng định, và chia số ít: knows. Thêm doesn’t hoặc don’t là phủ định hai lần.',
        ),
      ],
      tip: 'Có does thì động từ mất -s; có tính từ thì dùng be, không dùng do.',
    },
    {
      id: 's-es-pronunciation',
      title: 'Phát âm đuôi s, es',
      english: 'Pronouncing -s and -es',
      goal: 'Bạn đọc đúng đuôi -s, -es theo âm cuối của động từ: /s/, /z/ hoặc /ɪz/.',
      cards: [
        {
          title: 'Một chữ, ba cách đọc',
          text: `Đuôi -s, -es có ba cách đọc. Cách đọc phụ thuộc vào <b>âm cuối</b> của động từ, không phụ thuộc vào chữ cái cuối.
= âm cuối của V → /s/, /z/ hoặc /ɪz/
# Đọc là | Ví dụ
# /s/ | works, stops
# /z/ | plays, runs
# /ɪz/ | washes, closes
Muốn chắc âm cuối là gì, hãy xem <b>phiên âm</b> trong từ điển.`,
          check: ask(
            'Cách đọc đuôi -s, -es phụ thuộc vào điều gì?',
            'Âm cuối của động từ',
            ['Chữ cái cuối của động từ', 'Độ dài của động từ', 'Chủ ngữ đứng trước'],
            'Ta nghe âm cuối rồi mới chọn /s/, /z/ hay /ɪz/. Chữ viết dễ gây nhầm: laugh viết gh cuối nhưng đọc là /f/. Chủ ngữ chỉ quyết định có thêm -s hay không.',
          ),
        },
        {
          title: 'Đọc /s/ sau âm không rung',
          text: `Đặt tay lên cổ họng. Âm nào <b>không làm cổ rung</b> là âm vô thanh. Sau các âm vô thanh dưới đây, -s đọc là /s/.
= /p/, /t/, /k/, /f/, /θ/ + s → /s/
# Âm cuối | Ví dụ
# /p/ | stops, helps
# /t/ | eats, visits
# /k/ | works, likes
# /f/ | laughs`,
          check: ask(
            'Từ nào có đuôi -s đọc là /s/?',
            'stops',
            ['runs', 'plays', 'opens'],
            'Stop kết thúc bằng /p/, một âm không rung cổ họng, nên -s đọc là /s/. Run và open kết thúc bằng /n/, play kết thúc bằng nguyên âm, đều là âm rung nên đọc /z/.',
          ),
        },
        {
          title: 'Đọc /ɪz/ sau âm xì',
          text: `Sau các âm nghe như tiếng xì, ta phải thêm một âm tiết mới đọc được. Đuôi lúc này là /ɪz/.
= /s/, /z/, /ʃ/, /tʃ/, /ʒ/, /dʒ/ + (e)s → /ɪz/
# Âm cuối | Ví dụ
# /s/, /z/ | misses, closes
# /ʃ/, /tʃ/ | washes, watches
# /dʒ/ | changes
- Wash có 1 âm tiết, washes có 2 âm tiết.`,
          check: ask(
            'Từ nào có đuôi đọc là /ɪz/?',
            'watches',
            ['goes', 'makes', 'cleans'],
            'Watch kết thúc bằng /tʃ/, một âm xì, nên đuôi đọc thành /ɪz/. Goes cũng viết -es nhưng âm cuối của go là nguyên âm, nên chỉ đọc /z/.',
          ),
        },
        {
          title: 'Đọc /z/ với phần còn lại',
          text: `Tất cả nguyên âm và các phụ âm rung còn lại đi với /z/.
= nguyên âm, /b/, /d/, /g/, /l/, /m/, /n/, /ŋ/, /v/ + s → /z/
# Âm cuối | Ví dụ
# nguyên âm | plays, goes, studies
# /d/, /g/ | needs, hugs
# /l/, /n/ | calls, learns
# /v/ | lives, gives`,
          check: ask(
            'Đuôi của studies đọc là gì?',
            '/z/',
            ['/s/', '/ɪz/', 'Không đọc'],
            'Study kết thúc bằng nguyên âm /i/, một âm rung, nên đuôi đọc là /z/. Chữ viết là -ies nhưng không thêm âm tiết nào, vì vậy /ɪz/ không đúng.',
          ),
        },
        {
          title: 'Những từ dễ nhầm',
          text: `Đừng nhìn chữ viết mà đoán.
- Likes, makes có chữ e cuối nhưng âm cuối là /k/: đọc /s/.
- Closes, loses có âm cuối /z/: đọc /ɪz/.
- <b>Does</b> đọc /dʌz/, <b>says</b> đọc /sez/: nguyên âm cũng đổi.
> She likes tea. | Cô ấy thích trà.
> He says yes. | Anh ấy nói có.
Người Việt hay bỏ hẳn âm cuối. Hãy đọc rõ, vì nó là dấu hiệu ngữ pháp.`,
          check: ask(
            'Vì sao đuôi của makes đọc là /s/, không phải /ɪz/?',
            'Vì âm cuối của make là /k/',
            ['Vì make có chữ e ở cuối', 'Vì make có hai âm tiết', 'Vì make kết thúc bằng nguyên âm'],
            'Chữ e trong make không được đọc, âm cuối thật sự là /k/, một âm không rung. Sau /k/ thì -s đọc là /s/. Chỉ âm xì mới cần /ɪz/.',
          ),
        },
      ],
      story: {
        title: 'Người giữ đèn',
        lines: [
          ['Mr Ba <b>works</b> at the funfair.', 'Ông Ba làm việc ở hội chợ.'],
          ['He <b>opens</b> the gate and <b>turns</b> on the lights.', 'Ông mở cổng và bật đèn.'],
          ['His wife <b>washes</b> the cups and <b>makes</b> the tea.', 'Vợ ông rửa cốc và pha trà.'],
          ['Their son <b>sells</b> the tickets.', 'Con trai họ bán vé.'],
          ['He <b>watches</b> the big wheel when it <b>stops</b>.', 'Cậu trông vòng quay lớn khi nó dừng.'],
          [
            'At eleven, Mr Ba <b>closes</b> the gate and <b>goes</b> home.',
            'Mười một giờ, ông Ba đóng cổng và về nhà.',
          ],
        ],
        checks: [
          ask(
            'Trong bài, nhóm nào gồm ba từ đều đọc /ɪz/?',
            'washes, watches, closes',
            ['washes, goes, closes', 'works, makes, stops', 'opens, turns, sells'],
            'Âm cuối của wash, watch, close là /ʃ/, /tʃ/, /z/, đều là âm xì. Goes viết -es nhưng đọc /z/. Works, makes, stops đọc /s/, còn opens, turns, sells đọc /z/.',
          ),
          ask(
            'Closes và goes đều có -oes hoặc -es. Vì sao đọc khác nhau?',
            'Vì close kết thúc bằng âm /z/, còn go kết thúc bằng nguyên âm',
            [
              'Vì close dài hơn go',
              'Vì goes là từ bất quy tắc nên không đọc đuôi',
              'Vì close đi với một vật',
            ],
            'Sau /z/ phải thêm một âm tiết /ɪz/ mới nghe rõ đuôi. Sau nguyên âm của go chỉ cần thêm /z/. Độ dài của từ và tân ngữ không ảnh hưởng đến cách đọc.',
          ),
        ],
      },
      practice: [
        ask(
          'Đuôi của helps đọc là gì?',
          '/s/',
          ['/z/', '/ɪz/', 'Không đọc'],
          'Help kết thúc bằng /p/, âm không làm cổ họng rung, nên -s đọc là /s/. /ɪz/ chỉ dùng sau âm xì, còn bỏ âm cuối là lỗi thường gặp của người Việt.',
        ),
        ask(
          'Đuôi của learns đọc là gì?',
          '/z/',
          ['/s/', '/ɪz/', 'Không đọc'],
          'Learn kết thúc bằng /n/, một âm rung, nên đuôi đọc là /z/. Đọc thành /s/ là lỗi do nhìn chữ s rồi đoán. /n/ không phải âm xì nên không có /ɪz/.',
        ),
        ask(
          'Đuôi của misses đọc là gì?',
          '/ɪz/',
          ['/s/', '/z/', 'Không đọc'],
          'Miss kết thúc bằng /s/. Nếu chỉ thêm /s/ thì không ai nghe ra, nên ta thêm cả âm tiết /ɪz/. Vì vậy misses có hai âm tiết.',
        ),
        ask(
          'Từ nào có đuôi đọc KHÁC ba từ còn lại?',
          'reads',
          ['eats', 'cooks', 'laughs'],
          'Read kết thúc bằng /d/, âm rung, nên reads có /z/. Eat, cook, laugh kết thúc bằng /t/, /k/, /f/, đều không rung, nên đuôi của chúng là /s/.',
        ),
        ask(
          'Từ nào có đuôi đọc KHÁC ba từ còn lại? (washes, changes, dances, lives)',
          'lives',
          ['washes', 'changes', 'dances'],
          'Live kết thúc bằng /v/ nên lives chỉ thêm /z/. Wash, change, dance kết thúc bằng /ʃ/, /dʒ/, /s/, là các âm xì, nên đuôi của chúng là /ɪz/.',
        ),
        ask(
          'Laughs có đuôi đọc là /s/. Vì sao?',
          'Vì gh trong laugh đọc là /f/',
          ['Vì laugh kết thúc bằng chữ h', 'Vì laugh kết thúc bằng âm xì', 'Vì laugh là động từ bất quy tắc'],
          'Âm cuối thật sự của laugh là /f/, một âm không rung, nên -s đọc là /s/. Đây là lý do phải nhìn phiên âm, không nhìn chữ viết.',
        ),
        ask(
          'Từ nào có thêm một âm tiết khi thêm đuôi?',
          'finish → finishes',
          ['play → plays', 'go → goes', 'like → likes'],
          'Finish kết thúc bằng âm xì /ʃ/ nên đuôi là /ɪz/, thêm một âm tiết. Goes và likes tuy có chữ es nhưng số âm tiết vẫn giữ nguyên là một.',
        ),
        ask(
          'Says đọc thế nào?',
          '/sez/',
          ['/seɪs/', '/seɪɪz/', '/ses/'],
          'Says là trường hợp đặc biệt: nguyên âm của say đổi từ /eɪ/ thành /e/, và đuôi đọc /z/ vì đứng sau nguyên âm. Hãy học thuộc cùng với does /dʌz/.',
        ),
        ask(
          'Ba từ nào đều có đuôi đọc /z/?',
          'calls, gives, plays',
          ['calls, gives, stops', 'gives, plays, makes', 'plays, calls, teaches'],
          'Call, give, play kết thúc bằng /l/, /v/ và nguyên âm, đều là âm rung. Stops và makes đọc /s/, còn teaches đọc /ɪz/ vì có âm xì /tʃ/.',
        ),
        ask(
          'Ba từ nào đều có đuôi đọc /s/?',
          'visits, asks, sleeps',
          ['visits, asks, needs', 'asks, sleeps, uses', 'sleeps, visits, knows'],
          'Visit, ask, sleep kết thúc bằng /t/, /k/, /p/, đều không rung. Needs và knows có âm cuối rung nên đọc /z/, còn uses có âm cuối /z/ nên đọc /ɪz/.',
        ),
        ask(
          'Fix kết thúc bằng âm /ks/. Fixes đọc đuôi là gì?',
          '/ɪz/',
          ['/s/', '/z/', '/ks/'],
          'Chữ x đọc là /ks/, nên âm cuối cùng là /s/, một âm xì. Sau âm xì, đuôi phải là /ɪz/, và fixes có hai âm tiết.',
        ),
        ask(
          'My sister ___ TV after dinner. (Chọn dạng viết đúng và cách đọc đuôi đúng)',
          'watches, đọc /ɪz/',
          ['watchs, đọc /s/', 'watches, đọc /z/', 'watch, không có đuôi'],
          'My sister là một người nên động từ thêm đuôi. Watch kết thúc bằng ch nên viết -es, và âm /tʃ/ là âm xì nên đọc /ɪz/.',
        ),
        ask(
          'Câu nào SAI về cách đọc đuôi?',
          'Mọi động từ viết -es đều đọc /ɪz/.',
          ['Sau /p/, /t/, /k/ đọc /s/.', 'Sau nguyên âm đọc /z/.', 'Sau /ʃ/ và /tʃ/ đọc /ɪz/.'],
          'Goes và does viết -es nhưng đọc /z/, vì trước đuôi là nguyên âm. Chỉ âm xì mới tạo ra /ɪz/. Ba câu còn lại đều là quy tắc đúng.',
        ),
        ask(
          'Từ nào có đuôi đọc giống closes?',
          'uses',
          ['goes', 'likes', 'moves'],
          'Close và use đều có âm cuối /z/, nên đuôi đọc /ɪz/. Goes và moves đọc /z/, còn likes đọc /s/ vì âm cuối là /k/.',
        ),
      ],
      tip: 'Âm xì đọc /ɪz/, âm không rung đọc /s/, còn lại đọc /z/.',
    },
  ],
});
