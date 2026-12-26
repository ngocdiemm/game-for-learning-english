/* D.IV: Nối câu */
defineChapter('advanced', {
  id: 'linking',
  title: 'Nối câu',
  blurb: 'Nối ý cho mạch lạc và sửa các lỗi câu hay gặp nhất.',
  lessons: [
    {
      id: 'coordinating',
      title: 'And, but, or, so, yet, nor',
      english: 'Coordinating conjunctions',
      goal: 'Bạn nối được hai phần ngang hàng bằng đúng liên từ và đặt đúng dấu phẩy.',
      cards: [
        {
          title: 'Bảy liên từ đẳng lập',
          text: `<b>Liên từ đẳng lập</b> nối hai phần ngang hàng: từ với từ, cụm với cụm, câu với câu. Mẹo nhớ: FANBOYS.
# Liên từ | Nghĩa | Quan hệ
# and, nor | và, cũng không | thêm ý
# but, yet | nhưng, vậy mà | trái ngược
# or | hoặc, nếu không thì | lựa chọn
# so | nên | kết quả
# for | bởi vì (văn trang trọng) | lý do
> I was tired, so I went home. | Tôi mệt nên tôi về nhà.`,
          check: ask(
            'The museum was closed, ___ we went to the park instead.',
            'so',
            ['or', 'nor', 'for'],
            'Bảo tàng đóng cửa là nguyên nhân, đi công viên thay vào đó (instead) là kết quả, nên cần so. Nor cần vế trước phủ định và đảo ngữ, or nêu lựa chọn, còn for lại đứng trước lý do chứ không đứng trước kết quả.',
          ),
        },
        {
          title: 'Dấu phẩy khi nối hai câu',
          text: `Khi mỗi bên là một câu đủ chủ ngữ và động từ, đặt <b>dấu phẩy trước</b> liên từ.
= S + V, and / but / or / so + S + V
> Lan cooked dinner, and Minh washed the dishes. | Lan nấu bữa tối, còn Minh rửa bát.
Nếu chung một chủ ngữ và chỉ nối hai động từ thì thường <b>không</b> cần dấu phẩy.
> Lan cooked dinner and washed the dishes. | Lan nấu bữa tối và rửa bát.
! I was hungry but, I didn’t eat. | Dấu phẩy đứng trước but, không đứng sau.`,
          check: ask(
            'Câu nào đặt dấu phẩy đúng?',
            'I called Anna, but she didn’t answer.',
            [
              'I called Anna but, she didn’t answer.',
              'I called, Anna but she didn’t answer.',
              'I called Anna but she, didn’t answer.',
            ],
            'Hai bên but đều là câu đủ chủ ngữ và động từ: I called, she didn’t answer. Dấu phẩy vì thế đứng ngay trước but. Đặt sau but là lỗi do nghỉ hơi theo thói quen, còn đặt trước Anna thì tách động từ khỏi tân ngữ.',
          ),
        },
        {
          title: 'Nor cần đảo ngữ',
          text: `<b>Nor</b> nghĩa là “và cũng không”. Vế sau đảo trợ động từ lên trước chủ ngữ, giống câu hỏi, và <b>không</b> thêm not.
= câu phủ định, nor + trợ động từ + S + V
> He doesn’t smoke, nor does he drink. | Anh ấy không hút thuốc, cũng không uống rượu.
> I can’t swim, nor can my sister. | Tôi không biết bơi, em gái tôi cũng không.
! He doesn’t smoke, nor he drinks. | Thiếu đảo ngữ. Sửa: nor does he drink.`,
          check: ask(
            'She didn’t call, nor ___ a message.',
            'did she send',
            ['she sent', 'she didn’t send', 'did she sent'],
            'Sau nor, trợ động từ đứng trước chủ ngữ như câu hỏi, và vế đầu ở quá khứ nên dùng did she send. “She sent” thiếu đảo ngữ. Nor đã mang nghĩa phủ định nên không thêm didn’t, và sau did là động từ gốc.',
          ),
        },
        {
          title: 'But, yet và lỗi “tuy, nhưng”',
          text: `<b>Yet</b> làm liên từ có nghĩa “vậy mà”, mạnh hơn but một chút.
> He is rich, yet he lives simply. | Anh ấy giàu, vậy mà sống giản dị.
Tiếng Việt nói “tuy... nhưng”, “vì... nên”. Tiếng Anh chỉ dùng <b>một</b> từ nối cho hai vế.
! Although it rained, but we went out. | Bỏ but hoặc bỏ although.
! Because I was ill, so I stayed home. | Bỏ so hoặc bỏ because.`,
          check: ask(
            'Chọn câu đúng.',
            'It was late, so we took a taxi.',
            [
              'Because it was late, so we took a taxi.',
              'It was late, we so took a taxi.',
              'Because it was late, and we took a taxi.',
            ],
            'Hai vế chỉ cần một từ nối. “Because... so” dịch theo cặp “vì... nên” của tiếng Việt, là thừa một từ. Ghép because với and cũng sai, vì vế because không ngang hàng với vế chính. So phải đứng trước chủ ngữ we.',
          ),
        },
        {
          title: 'Or, chuỗi từ và mệnh lệnh',
          text: `Khi nối từ ba phần trở lên, chỉ đặt and / or trước phần <b>cuối</b>.
> We bought bread, milk and eggs. | Chúng tôi mua bánh mì, sữa và trứng.
Trong câu phủ định, “A và B đều không” thường là <b>or</b>.
> I don’t drink tea or coffee. | Tôi không uống trà và cà phê.
Sau câu mệnh lệnh: <b>and</b> = thì sẽ, <b>or</b> = nếu không thì.
> Hurry up, or we’ll be late. | Nhanh lên, nếu không ta sẽ muộn.`,
          check: ask(
            'Put on your coat, ___ you’ll catch a cold.',
            'or',
            ['and', 'so', 'nor'],
            'Bị cảm là hậu quả nếu không mặc áo khoác, nên cần or với nghĩa “nếu không thì”. And sẽ thành “mặc áo vào thì sẽ bị cảm”, ngược lẽ thường. Nor đòi vế trước phủ định và phải đảo ngữ.',
          ),
        },
      ],
      story: {
        title: 'Đêm mưa ở công viên',
        lines: [
          [
            'We wanted to ride the big wheel, <b>but</b> it was closed.',
            'Bọn mình muốn đi vòng quay lớn nhưng nó đóng cửa.',
          ],
          [
            'It was raining, <b>so</b> we ran to the café.',
            'Trời đang mưa nên bọn mình chạy vào quán cà phê.',
          ],
          ['Nam didn’t have an umbrella, <b>nor</b> did I.', 'Nam không có ô, mình cũng không.'],
          [
            'We were cold <b>and</b> wet, <b>yet</b> we couldn’t stop laughing.',
            'Bọn mình lạnh và ướt, vậy mà cứ cười mãi.',
          ],
          [
            '“Drink your tea, <b>or</b> it will get cold,” said Mai.',
            '“Uống trà đi, không thì nguội mất,” Mai nói.',
          ],
        ],
        checks: [
          ask(
            'Vì sao tác giả viết “nor did I” mà không viết “nor I did”?',
            'Vì sau nor phải đảo trợ động từ lên trước chủ ngữ.',
            [
              'Vì đây là câu hỏi dành cho Nam.',
              'Vì did ở đây nhấn mạnh việc đã làm.',
              'Vì chủ ngữ I luôn đứng cuối câu.',
            ],
            'Nor đứng đầu vế thứ hai nên kéo trợ động từ lên trước chủ ngữ: nor did I. Trật tự giống câu hỏi nhưng đây vẫn là câu kể, nghĩa là “tôi cũng không có ô”.',
          ),
          ask(
            'Trong câu “Drink your tea, or it will get cold”, or có nghĩa gì?',
            'nếu không thì',
            ['hoặc là, đưa ra hai món để chọn', 'vì vậy', 'mặc dù'],
            'Vế trước là câu mệnh lệnh, vế sau là hậu quả xấu khi không làm theo, nên or nghĩa là “nếu không thì”. Ở đây không có hai món để chọn. Ý “vì vậy” là việc của so.',
          ),
        ],
      },
      practice: [
        ask(
          'I like tea, ___ I don’t like coffee.',
          'but',
          ['so', 'or', 'nor'],
          'Thích trà và không thích cà phê là hai ý trái nhau, nên dùng but. So nêu kết quả, mà thích trà không phải nguyên nhân. Nor vừa cần vế trước phủ định vừa cần đảo ngữ.',
        ),
        ask(
          'Do you want to eat here ___ take the food home?',
          'or',
          ['but', 'so', 'yet'],
          'Câu hỏi đưa ra hai lựa chọn: ăn ở đây hay mang về, vì vậy dùng or. But và yet nêu sự trái ngược, còn so nêu kết quả, đều không dùng để mời chọn.',
        ),
        ask(
          'Nam missed the bus, ___ he was late for work.',
          'so',
          ['but', 'or', 'because'],
          'Lỡ xe buýt dẫn đến đi làm muộn, tức là vế sau là kết quả, cần so. Because đứng trước nguyên nhân, nên đặt ở đây sẽ thành “lỡ xe vì đi làm muộn”, đảo lộn trật tự nhân quả.',
        ),
        ask(
          'Dịch: “Tuy trời lạnh nhưng chúng tôi vẫn đi bơi.”',
          'It was cold, but we went swimming.',
          [
            'Although it was cold, but we went swimming.',
            'It was cold, so we went swimming.',
            'It was cold but, we went swimming.',
          ],
          'Tiếng Anh chỉ cần một từ nối cho hai vế, nên có but thì bỏ although. So biến trời lạnh thành lý do đi bơi. Dấu phẩy phải đứng trước but, không đứng sau.',
        ),
        ask(
          'Câu nào đúng?',
          'We bought apples, oranges and bananas.',
          [
            'We bought apples and, oranges, bananas.',
            'We bought apples, and oranges, bananas.',
            'We bought and apples, oranges, bananas.',
          ],
          'Trong một chuỗi, and chỉ đứng trước phần cuối cùng: bananas. Các phần trước ngăn cách bằng dấu phẩy. Đặt and sớm hơn làm chuỗi bị đứt và phần cuối không được nối.',
        ),
        ask(
          'She can’t drive, ___ a bike.',
          'nor can she ride',
          ['nor she can ride', 'nor can’t she ride', 'nor she rides'],
          'Nor đứng đầu vế sau nên can phải lên trước she: nor can she ride. “Nor she can” giữ trật tự câu kể. Nor đã phủ định sẵn nên can’t là phủ định hai lần.',
        ),
        ask(
          'Phần nào sai trong câu: “Because the shop was closed, so we ate at home.”',
          'so',
          ['the shop', 'was closed', 'ate at home'],
          'Câu đã mở đầu bằng Because thì vế chính không cần từ nối nữa, vì vậy so bị thừa. Giữ because và dấu phẩy là đủ. Nếu muốn dùng so thì phải bỏ because và viết hoa The.',
        ),
        ask(
          'He doesn’t eat meat ___ fish. He is a vegetarian.',
          'or',
          ['but', 'so', 'yet'],
          'Doesn’t phủ định cả hai món, và trong câu phủ định ta nối bằng or: không ăn thịt, cũng không ăn cá. But fish sẽ thành “mà ăn cá”, không hợp với chữ vegetarian và cũng thiếu cấu trúc.',
        ),
        ask(
          'The test was very hard, ___ everyone passed. The teacher was surprised.',
          'yet',
          ['so', 'or', 'nor'],
          'Bài khó mà ai cũng đỗ là điều trái mong đợi, cô giáo ngạc nhiên cũng cho thấy thế, nên dùng yet (vậy mà). So sẽ nói mọi người đỗ vì bài khó, rất vô lý.',
        ),
        ask(
          'Turn left at the bank, ___ you’ll see the school.',
          'and',
          ['or', 'nor', 'but'],
          'Sau câu chỉ đường, vế sau là kết quả tốt khi làm theo: rẽ trái thì sẽ thấy trường. And mang nghĩa đó. Or lại có nghĩa “nếu không thì”, tức là không rẽ mới thấy trường.',
        ),
        ask(
          'Câu nào dùng dấu phẩy đúng?',
          'Tom was tired, so he went to bed.',
          [
            'Tom was tired so, he went to bed.',
            'Tom, was tired so he went to bed.',
            'Tom was tired so he, went to bed.',
          ],
          'So nối hai câu đủ chủ ngữ và động từ, dấu phẩy đứng ngay trước so. Không bao giờ dùng một dấu phẩy để tách chủ ngữ Tom hoặc he khỏi động từ của nó.',
        ),
        ask(
          'Nối hai câu bằng nor: “I don’t have a car. I don’t want one.”',
          'I don’t have a car, nor do I want one.',
          [
            'I don’t have a car, nor I want one.',
            'I don’t have a car, nor don’t I want one.',
            'I don’t have a car, nor do I wanted one.',
          ],
          'Want ở hiện tại đơn nên mượn trợ động từ do và đảo lên trước I: nor do I want. Bỏ do là thiếu đảo ngữ, dùng don’t là phủ định hai lần, còn sau do phải là động từ gốc.',
        ),
        ask(
          'Vì sao câu “Mai opened the door and turned on the light” không có dấu phẩy trước and?',
          'Vì and chỉ nối hai động từ có chung chủ ngữ Mai.',
          [
            'Vì trước and không bao giờ có dấu phẩy.',
            'Vì hai hành động xảy ra trong quá khứ.',
            'Vì câu này là câu mệnh lệnh.',
          ],
          'Opened và turned on đều do Mai làm, vế sau không có chủ ngữ riêng, nên không cần dấu phẩy. Khi vế sau có chủ ngữ riêng, như “and Nam closed it”, ta mới đặt dấu phẩy trước and.',
        ),
        ask(
          'Dịch: “Cô ấy học rất chăm, nên cô ấy đã thi đỗ.”',
          'She studied hard, so she passed the exam.',
          [
            'She studied hard, but she passed the exam.',
            'She studied hard, for she passed the exam.',
            'Because she studied hard, so she passed the exam.',
          ],
          '“Nên” đứng trước kết quả, tương ứng với so. For nghĩa là “bởi vì” nên đảo ngược nguyên nhân và kết quả. “Because... so” dùng hai từ nối cho một quan hệ, tiếng Anh không chấp nhận.',
        ),
      ],
      tip: 'Hai vế, một từ nối. Dấu phẩy đứng trước liên từ.',
    },
    {
      id: 'correlative',
      title: 'Both... and, not only...',
      english: 'Correlative conjunctions',
      goal: 'Bạn dùng đúng các cặp từ nối và chia đúng động từ theo từng cặp.',
      cards: [
        {
          title: 'Những từ nối đi thành cặp',
          text: `Một số từ nối luôn đi thành đôi. Dùng từ đầu thì phải dùng đúng từ sau.
# Cặp | Nghĩa
# both... and | cả... và
# either... or | hoặc... hoặc
# neither... nor | không... cũng không
# not only... but also | không chỉ... mà còn
# whether... or | dù... hay, liệu... hay
> She speaks both English and French. | Cô ấy nói cả tiếng Anh và tiếng Pháp.
! both English or French | Both luôn đi với and.`,
          check: ask(
            'You can pay either in cash ___ by card.',
            'or',
            ['and', 'nor', 'but'],
            'Either mở đầu một lựa chọn trong hai và luôn đi với or: hoặc tiền mặt, hoặc thẻ. And là bạn của both, nor là bạn của neither, nên không ghép được với either.',
          ),
        },
        {
          title: 'Hai phần phải cùng loại',
          text: `Sau mỗi từ trong cặp là phần <b>cùng loại</b>: danh từ với danh từ, động từ với động từ.
= not only + A + but also + B (A và B cùng loại)
> He is not only kind but also funny. | Anh ấy không chỉ tốt bụng mà còn vui tính.
> She not only sings but also dances. | Cô ấy không chỉ hát mà còn nhảy.
! He not only is good at math but also music. | Sau not only là động từ, sau but also là danh từ. Sửa: He is good at not only math but also music.`,
          check: ask(
            'The food is not only cheap ___.',
            'but also delicious',
            ['but also it tastes', 'and also delicious', 'but also deliciously'],
            'Sau not only là tính từ cheap, vì vậy sau but also cũng cần tính từ: delicious. Deliciously là trạng từ nên lệch loại, và cặp này không dùng and.',
          ),
        },
        {
          title: 'Neither... nor đã là phủ định',
          text: `<b>Neither... nor</b> tự mang nghĩa phủ định, nên động từ ở dạng <b>khẳng định</b>.
> Neither Tom nor Anna came. | Cả Tom và Anna đều không đến.
> I like neither tea nor coffee. | Tôi không thích trà, cũng không thích cà phê.
Đã có not thì dùng <b>either... or</b>.
> I don’t like either tea or coffee. | Tôi không thích cả trà lẫn cà phê.
! I don’t like neither tea nor coffee. | Phủ định hai lần. Bỏ don’t hoặc dùng either... or.`,
          check: ask(
            'Dịch: “Anh ấy không uống bia, cũng không uống rượu vang.”',
            'He drinks neither beer nor wine.',
            [
              'He doesn’t drink neither beer nor wine.',
              'He drinks neither beer or wine.',
              'He drinks either beer or wine.',
            ],
            'Neither... nor đã chứa nghĩa “không”, nên động từ giữ khẳng định: drinks. Thêm doesn’t là phủ định hai lần. Neither phải đi với nor, còn either... or trong câu khẳng định nghĩa là uống một trong hai.',
          ),
        },
        {
          title: 'Chia động từ theo cặp',
          text: `Khi cặp từ nối hai chủ ngữ:
- <b>Both A and B</b>: động từ <b>số nhiều</b>.
- <b>Either... or, neither... nor, not only... but also</b>: theo chủ ngữ <b>gần động từ nhất</b>.
> Both Mai and Lan are here. | Cả Mai và Lan đều ở đây.
> Neither my parents nor my brother is home. | Bố mẹ và anh tôi đều không có nhà.
> Neither my brother nor my parents are home. | Anh tôi và bố mẹ đều không có nhà.`,
          check: ask(
            'Theo quy tắc chủ ngữ gần nhất: “Either the teachers or the principal ___ the door every day.”',
            'opens',
            ['open', 'are opening', 'have opened'],
            'Với either... or, động từ theo chủ ngữ đứng gần nó hơn, ở đây là the principal, số ít, nên thêm -s: opens. Open, are, have đều chia theo the teachers ở xa hơn.',
          ),
        },
        {
          title: 'Whether... or và Not only đầu câu',
          text: `<b>Whether... or not</b> nghĩa là “dù có hay không”.
> We’ll go whether it rains or not. | Dù mưa hay không, ta vẫn đi.
Đặt <b>Not only</b> đầu câu để nhấn mạnh thì vế đó đảo ngữ, vế sau giữ trật tự thường.
= Not only + trợ động từ + S + V, but S also + V
> Not only did he forget, but he also lied. | Anh ta không chỉ quên mà còn nói dối.
! Not only he forgot, but... | Thiếu đảo ngữ.`,
          check: ask(
            'Not only ___ the tickets, but he also paid for dinner.',
            'did he buy',
            ['he bought', 'did he bought', 'he did buy'],
            'Not only đứng đầu câu nên trợ động từ lên trước chủ ngữ: did he buy. “He bought” và “he did buy” giữ trật tự câu kể. Sau did động từ trở về dạng gốc nên bought sai.',
          ),
        },
      ],
      story: {
        title: 'Hai vé cuối cùng',
        lines: [
          [
            '<b>Both</b> Lan <b>and</b> Tom want to see the night show.',
            'Cả Lan và Tom đều muốn xem buổi diễn đêm.',
          ],
          [
            'They can sit <b>either</b> near the stage <b>or</b> by the door.',
            'Họ có thể ngồi gần sân khấu hoặc cạnh cửa.',
          ],
          [
            '<b>Neither</b> Lan <b>nor</b> her friends like loud music.',
            'Cả Lan và bạn bè cô ấy đều không thích nhạc to.',
          ],
          [
            'The seats by the door are <b>not only</b> quieter <b>but also</b> cheaper.',
            'Ghế cạnh cửa không chỉ yên tĩnh hơn mà còn rẻ hơn.',
          ],
          [
            'They will have fun <b>whether</b> the show is good <b>or</b> not.',
            'Dù buổi diễn hay hoặc không, họ vẫn sẽ vui.',
          ],
        ],
        checks: [
          ask(
            'Trong câu “Neither Lan nor her friends like loud music”, vì sao dùng like chứ không dùng likes?',
            'Vì chủ ngữ gần động từ nhất là her friends, số nhiều.',
            [
              'Vì neither luôn đi với động từ nguyên dạng.',
              'Vì Lan là tên riêng nên không thêm -s.',
              'Vì câu này nói về tương lai.',
            ],
            'Với neither... nor, động từ theo phần đứng gần nó: her friends là số nhiều nên dùng like. Nếu đổi thành “Neither her friends nor Lan”, phần gần nhất là Lan và động từ thành likes.',
          ),
          ask(
            'Nếu bỏ cặp not only... but also và dùng both, câu về ghế ngồi sẽ thế nào?',
            'The seats are both quieter and cheaper.',
            [
              'The seats are both quieter but cheaper.',
              'The seats are both quieter or cheaper.',
              'The seats both are quieter also cheaper.',
            ],
            'Both luôn đi cùng and, và hai phần sau chúng cùng là tính từ so sánh hơn: quieter, cheaper. But, or và also đều không phải bạn cặp của both.',
          ),
        ],
      },
      practice: [
        ask(
          'Both my mother ___ my father work at the hospital.',
          'and',
          ['or', 'with', 'nor'],
          'Both ở đầu báo trước cặp both... and. Or đi với either, nor đi với neither. “Both... with” là dịch theo chữ “với” của tiếng Việt, tiếng Anh không có cặp này.',
        ),
        ask(
          'Neither Nam ___ Minh knows the answer.',
          'nor',
          ['and', 'but', 'with'],
          'Neither luôn đi với nor để nói cả hai đều không. And thuộc cặp both... and. Động từ knows ở dạng khẳng định vì neither... nor đã mang nghĩa phủ định.',
        ),
        ask(
          'Both the soup and the salad ___ very good today.',
          'are',
          ['is', 'be', 'was'],
          'Both... and gộp hai món lại, chủ ngữ là số nhiều nên dùng are. Is và was chỉ dành cho số ít, có thể bạn nhìn vào the salad ở gần, nhưng quy tắc chủ ngữ gần nhất không áp dụng cho both.',
        ),
        ask(
          'Câu nào đúng?',
          'I have neither time nor money.',
          [
            'I don’t have neither time nor money.',
            'I have neither time or money.',
            'I have not neither time nor money.',
          ],
          'Neither... nor đã là phủ định nên động từ giữ khẳng định: I have. Thêm don’t hoặc not thành phủ định hai lần. Neither cũng phải ghép với nor, không ghép với or.',
        ),
        ask(
          'I don’t like ___ horror films or war films.',
          'either',
          ['neither', 'both', 'not only'],
          'Câu đã có don’t và từ sau là or, nên chọn either. Neither vừa làm câu phủ định hai lần vừa phải đi với nor. Both cần and, not only cần but also.',
        ),
        ask(
          'Phần nào sai trong câu: “She is not only a good singer and also a great dancer.”',
          'and also',
          ['is', 'a good singer', 'a great dancer'],
          'Not only đi với but also, nên and also phải đổi thành but also. Hai phần a good singer và a great dancer đều là cụm danh từ, cùng loại, nên không sai.',
        ),
        ask(
          'Theo quy tắc chủ ngữ gần nhất: “Neither the driver nor the passengers ___ hurt.”',
          'were',
          ['was', 'is', 'has been'],
          'Phần gần động từ nhất là the passengers, số nhiều, nên dùng were. Was, is và has been đều là dạng số ít, chỉ hợp khi phần sau nor là số ít, như “nor the driver”.',
        ),
        ask(
          'Chọn câu có hai phần cùng loại.',
          'He enjoys both swimming and running.',
          [
            'He enjoys both swimming and to run.',
            'He enjoys both swimming and he runs.',
            'He enjoys both to swim and running.',
          ],
          'Sau enjoy là V-ing, và hai phần của both... and phải cùng dạng: swimming, running. Trộn V-ing với to V hoặc với cả một câu làm hai vế lệch nhau.',
        ),
        ask(
          'Viết lại bằng both: “Mai is tired. Lan is tired too.”',
          'Both Mai and Lan are tired.',
          ['Both Mai and Lan is tired.', 'Both Mai or Lan are tired.', 'Neither Mai nor Lan is tired.'],
          'Hai người cùng mệt nên dùng both... and với động từ số nhiều are. Is chia sai số, both không đi với or, còn neither... nor đổi nghĩa thành cả hai đều không mệt.',
        ),
        ask(
          'Not only ___ English, but she also teaches it.',
          'does she speak',
          ['she speaks', 'does she speaks', 'she does speak'],
          'Not only mở đầu câu nên cần đảo ngữ: does she speak. “She speaks” giữ trật tự thường. Khi đã có does thì động từ về dạng gốc, vì vậy “does she speaks” thừa -s.',
        ),
        ask(
          'We will start at eight whether he is here ___.',
          'or not',
          ['and not', 'but not', 'nor'],
          'Whether đi với or: whether... or not nghĩa là dù có hay không. And not và but not không tạo thành cặp với whether, nor chỉ đi sau neither hoặc sau một câu phủ định.',
        ),
        ask(
          'Dịch: “Hoặc bạn hoặc anh trai bạn phải ở nhà.”',
          'Either you or your brother must stay home.',
          [
            'Both you and your brother must stay home.',
            'Neither you nor your brother must stay home.',
            'Either you and your brother must stay home.',
          ],
          '“Hoặc... hoặc” là either... or, chỉ cần một người. Both... and bắt cả hai người ở nhà, neither... nor thì không ai cả. Either không ghép với and.',
        ),
        ask(
          '“Neither Anna nor her sister eats meat.” Ai ăn thịt?',
          'Không ai trong hai người',
          ['Cả hai người', 'Chỉ Anna', 'Chỉ em gái của Anna'],
          'Neither... nor phủ định cả hai phần, dù động từ eats nhìn như khẳng định. Vậy Anna không ăn, em gái cũng không. Muốn nói cả hai đều ăn thì dùng both... and.',
        ),
        ask(
          'The film was both long ___.',
          'and boring',
          ['and bored me', 'and it was boring', 'but boring'],
          'Sau both là tính từ long nên sau and cũng cần tính từ: boring. “Bored me” là động từ, “it was boring” là cả câu, đều lệch loại. Both không đi với but.',
        ),
      ],
      tip: 'Both đi với and, either với or, neither với nor, not only với but also.',
    },
    {
      id: 'linking-adverbs',
      title: 'However, therefore...',
      english: 'Linking adverbs',
      goal: 'Bạn nối hai câu bằng trạng từ liên kết đúng nghĩa và đúng dấu câu.',
      cards: [
        {
          title: 'Trạng từ liên kết là gì?',
          text: `<b>Trạng từ liên kết</b> cho người đọc biết câu sau liên quan thế nào với câu trước. Nó hay gặp trong văn viết.
# Quan hệ | Từ
# trái ngược | however, nevertheless
# kết quả | therefore, as a result
# thêm ý | moreover, in addition
# nếu không | otherwise
# ví dụ | for example
> It was expensive. However, we bought it. | Nó đắt. Tuy nhiên, chúng tôi vẫn mua.`,
          check: ask(
            'The hotel was far from the beach. ___, it was very comfortable.',
            'However',
            ['Therefore', 'For example', 'As a result'],
            'Xa biển là điểm trừ, thoải mái là điểm cộng, hai ý trái nhau nên dùng however (tuy nhiên). Therefore và as a result nói khách sạn thoải mái là do xa biển, không hợp lẽ.',
          ),
        },
        {
          title: 'Dấu câu: chấm hoặc chấm phẩy',
          text: `Trạng từ liên kết <b>không phải liên từ</b>, nên không nối hai câu chỉ bằng dấu phẩy.
= Câu 1. However, câu 2.
= Câu 1; however, câu 2.
> I was ill. Therefore, I stayed home. | Tôi ốm. Vì vậy, tôi ở nhà.
> I was ill; therefore, I stayed home. | Tôi ốm; vì vậy, tôi ở nhà.
! I was ill, therefore, I stayed home. | Hai câu chỉ có dấu phẩy. Đổi thành dấu chấm hoặc chấm phẩy.`,
          check: ask(
            'Câu nào có dấu câu đúng?',
            'It was late. However, the shop was still open.',
            [
              'It was late, however, the shop was still open.',
              'It was late however, the shop was still open.',
              'It was late, However the shop was still open.',
            ],
            'However không phải liên từ, nên câu trước phải kết thúc bằng dấu chấm (hoặc chấm phẩy), sau However có dấu phẩy. Chỉ đặt dấu phẩy hoặc không có dấu gì trước however là nối câu sai.',
          ),
        },
        {
          title: 'Chỗ đứng linh hoạt',
          text: `Khác với but và so, trạng từ liên kết có thể đứng <b>đầu, giữa hoặc cuối</b> câu sau.
> However, Tom didn’t agree. | Tuy nhiên, Tom không đồng ý.
> Tom, however, didn’t agree. | Tom thì lại không đồng ý.
> Tom didn’t agree, however. | Tom không đồng ý, tuy vậy.
Ở giữa câu, however nằm giữa <b>hai</b> dấu phẩy.
! Tom but didn’t agree. | But chỉ đứng giữa hai vế, không chen vào sau chủ ngữ.`,
          check: ask(
            'My sister loves the sea. My brother, ___, prefers the mountains.',
            'however',
            ['but', 'although', 'so'],
            'Chỗ trống nằm giữa hai dấu phẩy, sau chủ ngữ, nên chỉ trạng từ liên kết however đứng được. But và so là liên từ, phải đứng đầu vế. Although phải mở đầu một mệnh đề có chủ ngữ và động từ.',
          ),
        },
        {
          title: 'Kết quả, thêm ý, nếu không',
          text: `- <b>Therefore, as a result</b>: vì vậy, kết quả là.
- <b>Moreover, in addition</b>: hơn nữa, ngoài ra (thêm ý cùng chiều).
- <b>Otherwise</b>: nếu không thì.
> The room is small. Moreover, it is dark. | Phòng nhỏ. Hơn nữa, nó tối.
> Write it down. Otherwise, you’ll forget. | Ghi lại đi. Nếu không bạn sẽ quên.
! In addition the pool, there is a gym. | Trước danh từ phải là in addition to.`,
          check: ask(
            'Book your seat today. ___, you may not get one.',
            'Otherwise',
            ['Moreover', 'Therefore', 'For example'],
            'Không có chỗ là hậu quả nếu không đặt hôm nay, nên dùng otherwise (nếu không thì). Therefore sẽ nói đặt chỗ là nguyên nhân làm bạn mất chỗ. Moreover chỉ thêm một ý cùng chiều.',
          ),
        },
        {
          title: 'So sánh ba kiểu nối',
          text: `Cùng một ý, ba loại từ có ba cách viết:
# Loại | Ví dụ
# liên từ đẳng lập | It rained, but we went.
# liên từ phụ thuộc | Although it rained, we went.
# trạng từ liên kết | It rained. However, we went.
! Although it rained. However, we went. | Vế although chưa thành câu, lại thừa however. Chọn một cách thôi.
- Lời nói hằng ngày hay dùng but, so. Bài viết trang trọng hay dùng however, therefore.`,
          check: ask(
            'Viết lại bằng however: “Although he was tired, he kept working.”',
            'He was tired. However, he kept working.',
            [
              'Although he was tired. However, he kept working.',
              'He was tired, however he kept working.',
              'However he was tired, he kept working.',
            ],
            'Dùng however thì bỏ although và tách thành hai câu đủ ý. Để lại although là hai từ nối cho một quan hệ. Giữa hai câu cần dấu chấm hoặc chấm phẩy, một dấu phẩy là chưa đủ.',
          ),
        },
      ],
      story: {
        title: 'Thư gửi khách của công viên',
        lines: [
          [
            'Our park is open every night. <b>However</b>, it will close early on Monday.',
            'Công viên mở cửa mỗi tối. Tuy nhiên, thứ Hai sẽ đóng cửa sớm.',
          ],
          [
            'The big wheel needs repairs. <b>Therefore</b>, you cannot ride it this week.',
            'Vòng quay lớn cần sửa. Vì vậy, tuần này quý khách không đi được.',
          ],
          [
            'We have ten new games. <b>In addition</b>, there is a new café.',
            'Chúng tôi có mười trò mới. Ngoài ra còn có quán cà phê mới.',
          ],
          [
            'Please keep your ticket. <b>Otherwise</b>, you cannot come back in.',
            'Xin giữ vé. Nếu không, quý khách không vào lại được.',
          ],
          [
            'Some rides are not for small children; the train, <b>however</b>, is safe for everyone.',
            'Vài trò không dành cho trẻ nhỏ; riêng tàu hỏa thì an toàn cho mọi người.',
          ],
        ],
        checks: [
          ask(
            'Nếu thay Therefore bằng so, câu về vòng quay viết thế nào cho đúng?',
            'The big wheel needs repairs, so you cannot ride it.',
            [
              'The big wheel needs repairs; so, you cannot ride it.',
              'The big wheel needs repairs, so that you cannot ride it.',
              'So the big wheel needs repairs, you cannot ride it.',
            ],
            'So là liên từ đẳng lập: chỉ cần dấu phẩy trước so, không có dấu phẩy sau. So that nghĩa là “để mà”, thành ra sửa để khách không đi được. So cũng phải đứng trước kết quả.',
          ),
          ask(
            'Vì sao trong câu cuối, however nằm giữa hai dấu phẩy?',
            'Vì nó chen vào giữa chủ ngữ và động từ của câu.',
            [
              'Vì nó nối hai danh từ với nhau.',
              'Vì nó là chủ ngữ thứ hai của câu.',
              'Vì trước however luôn chỉ có dấu phẩy.',
            ],
            'The train là chủ ngữ, is là động từ, however chen vào giữa nên được tách bằng hai dấu phẩy. Khi nó đứng đầu câu sau, trước nó phải là dấu chấm hoặc chấm phẩy.',
          ),
        ],
      },
      practice: [
        ask(
          'It rained all day. ___, the match was cancelled.',
          'As a result',
          ['However', 'Otherwise', 'For example'],
          'Mưa cả ngày là nguyên nhân, hủy trận đấu là kết quả, nên dùng as a result. However nêu điều trái mong đợi, mà mưa rồi hủy là chuyện dễ hiểu. Otherwise là “nếu không thì”.',
        ),
        ask(
          'This phone is light and easy to use. ___, it is cheap.',
          'Moreover',
          ['However', 'Otherwise', 'As a result'],
          'Nhẹ, dễ dùng và rẻ đều là ưu điểm, câu sau thêm ý cùng chiều nên dùng moreover (hơn nữa). However cần hai ý trái nhau. As a result sẽ nói máy rẻ là do nó nhẹ.',
        ),
        ask(
          'Many fruits are rich in vitamin C. ___, oranges and kiwis have a lot of it.',
          'For example',
          ['However', 'Otherwise', 'Nevertheless'],
          'Cam và kiwi là các trường hợp cụ thể của many fruits, vì vậy dùng for example (ví dụ). However và nevertheless báo ý trái ngược, còn otherwise báo hậu quả, không khớp.',
        ),
        ask(
          'Câu nào có dấu câu đúng?',
          'I was hungry; therefore, I made a sandwich.',
          [
            'I was hungry, therefore, I made a sandwich.',
            'I was hungry therefore, I made a sandwich.',
            'I was hungry, therefore; I made a sandwich.',
          ],
          'Trước therefore cần dấu chấm phẩy hoặc dấu chấm, sau nó là dấu phẩy. Therefore là trạng từ, không đủ sức nối hai câu chỉ với dấu phẩy. Đặt chấm phẩy ở sau thì therefore bị dính vào câu trước.',
        ),
        ask(
          'Lan studied for weeks. ___, she failed the test. She couldn’t believe it.',
          'Nevertheless',
          ['Therefore', 'In addition', 'As a result'],
          'Học nhiều tuần mà vẫn trượt là trái mong đợi, câu cuối cũng cho thấy sự ngạc nhiên, nên cần nevertheless (tuy vậy). Therefore và as a result biến việc học chăm thành lý do trượt.',
        ),
        ask(
          'Nam wanted to go out. Mai, ___, wanted to stay home.',
          'however',
          ['but', 'although', 'and'],
          'Vị trí giữa hai dấu phẩy, sau chủ ngữ Mai, chỉ dành cho trạng từ liên kết như however. But và and phải đứng giữa hai vế. Although phải kéo theo chủ ngữ và động từ của nó.',
        ),
        ask(
          'Phần nào sai trong câu: “Although the bag was heavy. However, she carried it herself.”',
          'Although',
          ['was heavy', 'carried', 'herself'],
          'Vế có although chưa phải một câu trọn vẹn, lại dùng thêm however nên thừa từ nối. Bỏ Although, viết “The bag was heavy. However, ...” là đúng. Các phần còn lại đúng ngữ pháp.',
        ),
        ask(
          'Wear a helmet. ___, you could hurt your head.',
          'Otherwise',
          ['Therefore', 'In addition', 'However'],
          'Bị thương ở đầu là điều có thể xảy ra nếu không đội mũ, nên dùng otherwise. Therefore sẽ biến việc đội mũ thành nguyên nhân gây thương tích. In addition chỉ thêm ý.',
        ),
        ask(
          '___ a big garden, the house has a swimming pool.',
          'In addition to',
          ['In addition', 'Moreover', 'However'],
          'Theo sau chỗ trống là danh từ a big garden, nên cần cụm có giới từ: in addition to (ngoài... ra). In addition, moreover và however là trạng từ, theo sau là một câu đủ chủ ngữ và động từ.',
        ),
        ask(
          'Viết lại bằng therefore: “The road was closed, so we took the train.”',
          'The road was closed. Therefore, we took the train.',
          [
            'The road was closed, therefore, we took the train.',
            'Therefore the road was closed, we took the train.',
            'The road was closed. Therefore, that we took the train.',
          ],
          'Therefore đứng ở câu kết quả và câu trước phải kết thúc bằng dấu chấm hoặc chấm phẩy. Đặt therefore trước the road was closed là gắn nó vào nguyên nhân, còn chỉ dùng dấu phẩy là lỗi nối câu.',
        ),
        ask(
          'Vì sao câu “It was cold, however, we swam” bị coi là sai trong văn viết?',
          'Vì however không nối được hai câu chỉ bằng dấu phẩy.',
          [
            'Vì however không được đứng giữa câu.',
            'Vì phải dùng therefore với nghĩa trái ngược.',
            'Vì sau however phải là danh từ.',
          ],
          '“It was cold” và “we swam” là hai câu đủ, mà however chỉ là trạng từ, nên giữa chúng cần dấu chấm hoặc chấm phẩy. However vẫn đứng giữa câu được khi nằm trong một câu duy nhất.',
        ),
        ask(
          'Dịch: “Phòng này rẻ. Tuy nhiên, nó khá ồn.”',
          'The room is cheap. However, it is quite noisy.',
          [
            'The room is cheap. Therefore, it is quite noisy.',
            'The room is cheap. However it, is quite noisy.',
            'Although the room is cheap. However, it is quite noisy.',
          ],
          '“Tuy nhiên” là however, đứng đầu câu sau và có dấu phẩy ngay sau nó. Therefore nghĩa là “vì vậy”. Thêm although thì câu đầu thành mệnh đề dở dang và thừa từ nối.',
        ),
        ask(
          'Chọn câu đúng.',
          'He was ill, but he went to work.',
          [
            'He was ill, he however went to work.',
            'He was ill, however he went to work.',
            'Although he was ill, however, he went to work.',
          ],
          'But là liên từ đẳng lập nên nối hai câu chỉ cần dấu phẩy phía trước. However không làm được việc đó. Dùng although cùng however là lặp hai từ nối cho một quan hệ trái ngược.',
        ),
        ask(
          'The train was full; ___, we had to stand.',
          'therefore',
          ['however', 'otherwise', 'for example'],
          'Tàu đông nên phải đứng, câu sau là kết quả tự nhiên, dùng therefore. However đòi ý trái mong đợi. Otherwise là “nếu không thì”, mà việc phải đứng ở đây đã xảy ra vì tàu đông.',
        ),
      ],
      tip: 'Trước however, therefore là dấu chấm hoặc chấm phẩy, sau là dấu phẩy.',
    },
    {
      id: 'parallel-structure',
      title: 'Cấu trúc song song',
      english: 'Parallel structure',
      goal: 'Bạn giữ các phần được nối ở cùng một dạng ngữ pháp để câu cân đối.',
      cards: [
        {
          title: 'Cùng vai thì cùng dạng',
          text: `Khi liệt kê hoặc nối bằng and, or, but, các phần phải <b>cùng dạng ngữ pháp</b>. Đó là cấu trúc song song.
= A, B and C (cả ba cùng dạng)
> She likes reading, cooking and swimming. | Cô ấy thích đọc, nấu ăn và bơi.
! She likes reading, cooking and to swim. | Hai V-ing rồi đổi sang to V. Sửa: swimming.
Tiếng Việt không đổi dạng động từ nên lỗi này rất khó nhận ra. Hãy so từng phần với phần đầu.`,
          check: ask(
            'My father enjoys fishing, gardening and ___.',
            'playing chess',
            ['to play chess', 'play chess', 'he plays chess'],
            'Hai phần đầu fishing, gardening đều là V-ing, nên phần thứ ba cũng là V-ing: playing chess. To play và play lệch dạng, “he plays chess” là cả một câu, không cùng loại.',
          ),
        },
        {
          title: 'Từ loại phải khớp',
          text: `Tính từ nối với tính từ, trạng từ với trạng từ, danh từ với danh từ.
> The room was clean, quiet and bright. | Căn phòng sạch, yên tĩnh và sáng.
> He drives slowly and carefully. | Anh ấy lái chậm và cẩn thận.
! He drives slowly and careful. | Trạng từ nối với tính từ. Sửa: carefully.
! She is smart, kind and has humor. | Đang liệt kê tính từ sau is. Sửa: smart, kind and funny.`,
          check: ask(
            'Anna answered the questions quickly and ___.',
            'politely',
            ['polite', 'politeness', 'more polite'],
            'Quickly là trạng từ bổ nghĩa cho answered, nên từ nối với nó bằng and cũng là trạng từ: politely. Polite và more polite là tính từ, politeness là danh từ, đều lệch loại với quickly.',
          ),
        },
        {
          title: 'To V: viết to thế nào?',
          text: `Khi nối nhiều to V, chọn một trong hai cách và giữ đều:
- <b>to</b> một lần ở đầu: to eat, drink and sleep
- <b>to</b> trước mọi phần: to eat, to drink and to sleep
> I want to rest and read a book. | Tôi muốn nghỉ ngơi và đọc sách.
! I want to rest and reading a book. | Sau and phải là read hoặc to read.
Sau động từ khuyết thiếu cũng vậy: can sing and <b>dance</b>.`,
          check: ask(
            'We need to clean the kitchen, wash the dishes and ___ the trash.',
            'take out',
            ['taking out', 'took out', 'takes out'],
            'To đứng một lần ở đầu và dùng chung cho cả chuỗi: clean, wash, take out đều là động từ gốc. Taking, took, takes đổi dạng giữa chừng nên không nối được với to.',
          ),
        },
        {
          title: 'Song song về thì',
          text: `Các động từ kể một chuỗi việc của cùng chủ ngữ thường giữ <b>cùng một thì</b>.
> He opened the door, looked inside and shouted. | Anh ấy mở cửa, nhìn vào và hét lên.
! He opened the door, looked inside and shouts. | Đang kể quá khứ, sửa: shouted.
Thì chỉ đổi khi thời gian đổi thật.
> She lived in Hue and now works in Hanoi. | Cô ấy từng sống ở Huế và giờ làm ở Hà Nội.`,
          check: ask(
            'Last night Tom came home, cooked dinner and ___ a film.',
            'watched',
            ['watches', 'watching', 'was watch'],
            'Last night cùng với came, cooked cho thấy chuỗi việc ở quá khứ đơn, nên động từ thứ ba cũng là watched. Watches là hiện tại, watching thiếu trợ động từ và lệch dạng.',
          ),
        },
        {
          title: 'Song song khi so sánh, từ cặp',
          text: `Hai vế của <b>than, as... as</b> và của các cặp both... and, either... or cũng phải cùng dạng.
> Swimming is easier than running. | Bơi dễ hơn chạy.
! Swimming is easier than to run. | Sửa: than running.
> You can go either by bus or by train. | Bạn có thể đi bằng xe buýt hoặc tàu.
So sánh đúng đối tượng: giá so với giá.
! The price here is lower than the market. | Giá so với chợ. Sửa: than at the market.`,
          check: ask(
            'Staying at home is cheaper than ___ out.',
            'eating',
            ['to eat', 'eat', 'ate'],
            'Vế trước than là V-ing staying, vì vậy vế sau cũng là V-ing: eating. To eat, eat và ate đều làm hai bên của phép so sánh lệch dạng nhau.',
          ),
        },
      ],
      story: {
        title: 'Một ngày làm việc ở công viên',
        lines: [
          [
            'Lan works at the funfair, and she loves <b>meeting</b> people, <b>selling</b> tickets and <b>telling</b> jokes.',
            'Lan làm ở công viên và rất thích gặp mọi người, bán vé, kể chuyện cười.',
          ],
          [
            'Every evening she <b>opens</b> the gate, <b>turns on</b> the lights and <b>welcomes</b> the guests.',
            'Mỗi tối cô ấy mở cổng, bật đèn và đón khách.',
          ],
          ['She speaks <b>clearly</b> and <b>politely</b>.', 'Cô ấy nói rõ ràng và lịch sự.'],
          [
            'Her job is <b>to help</b> visitors and <b>to keep</b> them safe.',
            'Việc của cô ấy là giúp khách và giữ an toàn cho họ.',
          ],
          [
            'She says that <b>working</b> at night is better than <b>getting up</b> early.',
            'Cô ấy bảo làm đêm thích hơn dậy sớm.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng opens, turns on, welcomes?',
            'Vì ba động từ cùng chủ ngữ she và cùng ở hiện tại đơn.',
            [
              'Vì ba động từ đều đứng sau loves.',
              'Vì mỗi động từ có một chủ ngữ khác nhau.',
              'Vì sau dấu phẩy động từ luôn thêm -s.',
            ],
            'Every evening báo thói quen nên dùng hiện tại đơn, và cả ba việc đều do she làm, nên đều có -s. Bỏ -s ở một động từ là phá sự song song, còn dấu phẩy không quyết định dạng động từ.',
          ),
          ask(
            'Nếu câu cuối bắt đầu bằng “To work at night is better than...”, phần sau than phải là gì để song song?',
            'to get up early',
            ['getting up early', 'gets up early', 'she gets up early'],
            'Hai vế của than cần cùng dạng. Đổi vế đầu thành to work thì vế sau cũng đổi thành to get up. Getting up chỉ song song với working, còn gets up là động từ đã chia.',
          ),
        ],
      },
      practice: [
        ask(
          'I like singing, dancing and ___.',
          'painting',
          ['to paint', 'paint', 'painted'],
          'Singing và dancing là V-ing, phần thứ ba nối bằng and phải cùng dạng: painting. To paint tự nó đi được sau like, nhưng không trộn với hai V-ing trong một chuỗi.',
        ),
        ask(
          'The new teacher is young, friendly and ___.',
          'patient',
          ['patience', 'patiently', 'has patience'],
          'Sau is đang liệt kê tính từ: young, friendly, nên cần tính từ patient. Patience là danh từ, patiently là trạng từ. “Has patience” thêm động từ mới, phá chuỗi tính từ.',
        ),
        ask(
          'She can speak English, write Chinese and ___ Japanese.',
          'read',
          ['reads', 'reading', 'to read'],
          'Can dùng chung cho ba động từ, và sau can là động từ gốc: speak, write, read. Thêm -s, -ing hay to đều không đi được với can và làm chuỗi mất song song.',
        ),
        ask(
          'Câu nào cân đối về cấu trúc?',
          'He is tall, strong and handsome.',
          [
            'He is tall, strong and has a handsome face.',
            'He is tall, strength and handsome.',
            'He is tall, strongly and handsome.',
          ],
          'Ba phần sau is đều là tính từ: tall, strong, handsome. “Has a handsome face” chen một cụm động từ vào chuỗi, strength là danh từ và strongly là trạng từ nên đều lệch.',
        ),
        ask(
          'Phần nào sai trong câu: “They sang songs, danced and tell stories at the party last night.”',
          'tell',
          ['sang', 'danced', 'last night'],
          'Last night và hai động từ sang, danced cho biết cả chuỗi ở quá khứ, nên tell phải là told. Vì các động từ khác đã là quá khứ, để tell ở dạng gốc vừa sai thì vừa mất song song.',
        ),
        ask(
          'Cooking at home is healthier than ___ fast food.',
          'eating',
          ['to eat', 'eat', 'you eat'],
          'Vế đầu của phép so sánh là V-ing cooking, vì vậy sau than cũng dùng V-ing: eating. To eat và eat đổi dạng giữa chừng, “you eat” là cả một mệnh đề nên không cân với cooking.',
        ),
        ask(
          'Nam promised to call me, to send the photos and ___ me on Sunday.',
          'to visit',
          ['visiting', 'visited to', 'visits'],
          'Chuỗi lặp lại to trước mỗi phần: to call, to send, nên phần cuối là to visit. Visiting và visits đổi dạng. Khi đã viết to ở hai phần đầu thì cần giữ đều đến hết.',
        ),
        ask(
          'Chọn cách sửa câu: “Mai is good at drawing, singing and she cooks.”',
          'Mai is good at drawing, singing and cooking.',
          [
            'Mai is good at drawing, singing and to cook.',
            'Mai is good at drawing, to sing and cooking.',
            'Mai is good at drawing, singing and cook.',
          ],
          'Sau giới từ at là V-ing, và cả ba kỹ năng phải cùng dạng: drawing, singing, cooking. To cook và cook không đi sau at, để to sing ở giữa cũng phá chuỗi.',
        ),
        ask(
          'The nurse spoke softly and ___.',
          'kindly',
          ['kindness', 'with kind', 'kind'],
          'Softly là trạng từ bổ nghĩa cho spoke, nên từ nối bằng and cũng là trạng từ: kindly. Kindness là danh từ, kind là tính từ, còn “with kind” sai vì sau with cần danh từ.',
        ),
        ask(
          'Câu nào so sánh đúng đối tượng?',
          'The coffee here is better than the coffee at my office.',
          [
            'The coffee here is better than my office.',
            'The coffee here is better than at my office is.',
            'The coffee here is better than my office is.',
          ],
          'Phải so cà phê với cà phê, nên sau than là the coffee at my office. Viết “than my office” là so cà phê với văn phòng, nghĩa kỳ lạ, dù người Việt nghe vẫn có thể hiểu.',
        ),
        ask(
          'You can either stay here or ___ with us.',
          'come',
          ['coming', 'to come', 'came'],
          'Sau either là động từ gốc stay (vì có can), nên sau or cũng là động từ gốc: come. Coming, to come và came không đi sau can và lệch với stay.',
        ),
        ask(
          'Dịch: “Anh ấy đứng dậy, cầm túi và rời khỏi phòng.”',
          'He stood up, took his bag and left the room.',
          [
            'He stood up, took his bag and leaves the room.',
            'He stood up, takes his bag and left the room.',
            'He stood up, took his bag and leaving the room.',
          ],
          'Ba việc nối tiếp của cùng một người cần cùng một dạng: stood, took, left đều là quá khứ đơn. Leaves và takes lẫn sang hiện tại, còn leaving là V-ing đứng sau các động từ đã chia nên lệch chuỗi.',
        ),
        ask(
          'My plan is to finish school, find a job and ___.',
          'travel abroad',
          ['traveling abroad', 'I travel abroad', 'traveled abroad'],
          'Chữ to đứng một lần trước finish và dùng chung cho find, travel. Vì thế phần cuối là động từ gốc travel. V-ing, quá khứ hay cả câu “I travel” đều không nối được với to.',
        ),
        ask(
          'Vì sao câu “She likes to swim, running and yoga” không cân đối?',
          'Vì ba phần sau likes ở ba dạng khác nhau.',
          [
            'Vì like không đi với to V.',
            'Vì yoga là danh từ không đếm được.',
            'Vì chỉ được liệt kê hai hoạt động.',
          ],
          'To swim là to V, running là V-ing, yoga là danh từ, nên chuỗi bị lệch. Cách sửa gọn là “swimming, running and doing yoga”. Like vẫn đi được với to V, đó không phải lỗi.',
        ),
      ],
      tip: 'Phần đầu dạng nào, các phần sau dạng đó.',
    },
    {
      id: 'sentence-errors',
      title: 'Sửa lỗi câu',
      english: 'Run-ons, comma splices, fragments',
      goal: 'Bạn nhận ra câu dính, câu nối bằng dấu phẩy, câu cụt và biết cách sửa.',
      cards: [
        {
          title: 'Thế nào là một câu đủ?',
          text: `Câu tiếng Anh viết đúng cần chủ ngữ, động từ đã chia, và <b>đứng một mình được</b> về ý.
= S + V đã chia + ý trọn vẹn
Có ba lỗi hay gặp:
- <b>Fragment</b> (câu cụt): thiếu một phần.
- <b>Run-on</b> (câu dính): hai câu viết liền không có gì ở giữa.
- <b>Comma splice</b>: hai câu nối chỉ bằng dấu phẩy.
> The bus was late. | Xe buýt đến muộn. (đủ câu)
! Because the bus was late. | Câu cụt: mới có lý do, chưa có vế chính.`,
          check: ask(
            'Dòng nào là một câu đủ?',
            'My sister sings.',
            ['When my sister sings.', 'My sister singing a song.', 'A beautiful song by my sister.'],
            '“My sister sings” ngắn nhưng có chủ ngữ và động từ đã chia, ý trọn vẹn. When khiến câu thành vế phụ. “Singing” thiếu is hoặc was, còn cụm “a beautiful song” không có động từ.',
          ),
        },
        {
          title: 'Câu cụt (fragment)',
          text: `Câu cụt thường do thiếu động từ, thiếu chủ ngữ, hoặc vế phụ đứng một mình.
! The girl with the red hat. | Không có động từ. Sửa: The girl with the red hat is Lan.
! Is very cold today. | Thiếu chủ ngữ. Sửa: It is very cold today.
! I stayed home. Because I was ill. | Nối vế because vào câu trước: I stayed home because I was ill.
- Trong văn nói, trả lời cụt như “Because I was ill” là bình thường.`,
          check: ask(
            'Chọn cách sửa đúng trong văn viết: “We were late. Because of the traffic.”',
            'We were late because of the traffic.',
            [
              'We were late; because of the traffic.',
              'We late because of the traffic.',
              'We were late. Because the traffic.',
            ],
            '“Because of the traffic” không có chủ ngữ và động từ nên phải gắn vào câu trước. Dấu chấm phẩy chỉ đứng giữa hai câu đủ. “We late” thiếu were, còn “Because the traffic” vẫn là câu cụt.',
          ),
        },
        {
          title: 'Câu dính và dấu phẩy sai',
          text: `Tiếng Việt cho phép viết nhiều câu cách nhau bằng dấu phẩy. Tiếng Anh thì <b>không</b>.
! It was late we went home. | Câu dính (run-on).
! It was late, we went home. | Comma splice: hai câu đủ mà chỉ có dấu phẩy.
> It was late, so we went home. | Đã muộn nên chúng tôi về nhà.
Cách thử: nếu hai bên dấu phẩy đều đứng riêng thành câu được, dấu phẩy một mình là chưa đủ.`,
          check: ask(
            'Câu nào mắc lỗi comma splice?',
            'The film was long, we fell asleep.',
            [
              'The film was long, so we fell asleep.',
              'The film was long. We fell asleep.',
              'Because the film was long, we fell asleep.',
            ],
            'Hai bên dấu phẩy đều là câu đủ mà không có từ nối, đó là comma splice. Thêm so, tách bằng dấu chấm, hoặc biến một vế thành vế phụ với because đều là cách sửa đúng.',
          ),
        },
        {
          title: 'Bốn cách sửa',
          text: `Từ lỗi: It rained, we stayed in.
# Cách | Kết quả
# dấu chấm | It rained. We stayed in.
# chấm phẩy | It rained; we stayed in.
# phẩy + liên từ | It rained, so we stayed in.
# vế phụ | Because it rained, we stayed in.
- Dấu chấm phẩy dùng khi hai câu gần nghĩa nhau.
- However, therefore cần dấu chấm hoặc chấm phẩy phía trước.
! Because it rained. We stayed in. | Vế phụ bị tách ra thành câu cụt.`,
          check: ask(
            'Chọn cách sửa đúng: “I love this song it makes me happy.”',
            'I love this song; it makes me happy.',
            [
              'I love this song, it makes me happy.',
              'I love this song it, makes me happy.',
              'I love this song. Because it makes me happy.',
            ],
            'Hai câu đủ cần dấu chấm phẩy, dấu chấm hoặc liên từ ở giữa. Chỉ thêm dấu phẩy là đổi câu dính thành comma splice. Tách riêng “Because it makes me happy” lại tạo ra câu cụt.',
          ),
        },
        {
          title: 'Thừa chủ ngữ, thừa động từ',
          text: `Mỗi mệnh đề chỉ có <b>một</b> chủ ngữ và <b>một</b> động từ chính đã chia.
! My mother she is a doctor. | Thừa she. Sửa: My mother is a doctor.
! There are many people like football. | Hai động từ are và like. Sửa: Many people like football, hoặc many people who like football.
! The man lives next door is kind. | Thiếu who. Sửa: The man who lives next door is kind.
> The man who lives next door is kind. | Người đàn ông sống cạnh nhà rất tốt bụng.`,
          check: ask(
            'Chọn câu đúng.',
            'There are many students who learn English here.',
            [
              'There are many students learn English here.',
              'Many students they learn English here.',
              'Many students are learn English here.',
            ],
            'Câu đã có động từ are, nên learn phải nằm trong mệnh đề quan hệ với who. Bỏ who thì có hai động từ chính. “Many students they” thừa chủ ngữ, “are learn” đặt be trước động từ gốc.',
          ),
        },
      ],
      story: {
        title: 'Sửa bài viết của Minh',
        lines: [
          [
            'I went to the funfair on Saturday<b>, and</b> I met Anna there.',
            'Thứ Bảy mình đi công viên và gặp Anna ở đó.',
          ],
          ['The lights were beautiful<b>;</b> the music was loud.', 'Đèn rất đẹp; nhạc thì to.'],
          [
            '<b>Because</b> we were hungry, we bought two sandwiches.',
            'Vì đói nên bọn mình mua hai cái bánh mì.',
          ],
          ['The man <b>who</b> sold them was very funny.', 'Chú bán bánh rất vui tính.'],
          [
            'We wanted to stay longer<b>. However,</b> the park closed at ten.',
            'Bọn mình muốn ở lại thêm. Tuy nhiên, mười giờ công viên đóng cửa.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng dấu chấm phẩy chứ không dùng dấu phẩy?',
            'Vì hai bên đều là câu đủ và không có liên từ.',
            [
              'Vì câu có hai tính từ.',
              'Vì phía sau là một danh từ.',
              'Vì dấu chấm phẩy luôn đứng trước the.',
            ],
            '“The lights were beautiful” và “the music was loud” đều đứng một mình được, giữa chúng lại không có and hay but. Đổi thành dấu phẩy sẽ mắc lỗi comma splice.',
          ),
          ask(
            'Nếu bỏ who trong câu “The man who sold them was very funny”, chuyện gì xảy ra?',
            'Câu có hai động từ chính là sold và was nên sai.',
            [
              'Câu vẫn đúng và nghĩa không đổi.',
              'Câu thành câu hỏi về người bán.',
              'Câu cụt vì không còn động từ nào.',
            ],
            'Who mở mệnh đề quan hệ chứa sold, còn was là động từ chính. Who ở đây làm chủ ngữ của sold nên không bỏ được. Bỏ đi thì sold và was tranh nhau làm động từ của the man.',
          ),
        ],
      },
      practice: [
        ask(
          'Dòng nào là câu cụt (fragment)?',
          'Because she was very tired.',
          ['She was very tired.', 'She went home early.', 'Was she very tired?'],
          'Because biến cả dòng thành vế phụ, người đọc còn chờ vế chính. Ba dòng kia đều có chủ ngữ, động từ đã chia và ý trọn vẹn. Câu hỏi “Was she very tired?” cũng là một câu đủ.',
        ),
        ask(
          'Dòng nào là câu đúng trong văn viết?',
          'It is hot today.',
          ['Is hot today.', 'Today very hot.', 'Today it hot.'],
          'Tiếng Anh cần chủ ngữ và động từ, nên nói về thời tiết phải có it is. “Is hot today” thiếu chủ ngữ, hai dòng còn lại dịch theo tiếng Việt nên thiếu động từ is.',
        ),
        ask(
          'Câu nào mắc lỗi câu dính (run-on)?',
          'I opened the window the room was hot.',
          [
            'I opened the window because the room was hot.',
            'I opened the window. The room was hot.',
            'The room was hot, so I opened the window.',
          ],
          'Hai câu đủ “I opened the window” và “the room was hot” đứng liền nhau, không dấu và không từ nối, đó là run-on. Ba câu còn lại đã nối bằng because, dấu chấm hoặc so.',
        ),
        ask(
          'Chọn cách sửa đúng: “Tom is hungry, he wants a pizza.”',
          'Tom is hungry, so he wants a pizza.',
          [
            'Tom is hungry he wants a pizza.',
            'Tom is hungry, wants a pizza.',
            'Tom he is hungry; wants a pizza.',
          ],
          'Hai câu đủ cần liên từ sau dấu phẩy, ở đây so hợp quan hệ nhân quả. Bỏ dấu phẩy thì thành câu dính. Bỏ he mà không có and thì hai động từ không được nối đúng.',
        ),
        ask(
          'Phần nào sai trong câu: “My best friend she lives in Da Nang.”',
          'she',
          ['My best friend', 'lives', 'in Da Nang'],
          'Chủ ngữ đã là my best friend, thêm she là hai chủ ngữ cho một động từ. Đây là lỗi dịch câu “bạn thân mình nó sống ở...”. Lives có -s là đúng vì chủ ngữ số ít.',
        ),
        ask(
          'Dấu nào đúng? “The shop was closed___ we went to another one.”',
          '; (chấm phẩy)',
          [', (phẩy)', 'không cần dấu', '? (chấm hỏi)'],
          'Hai bên đều là câu đủ và không có liên từ, nên cần dấu chấm phẩy (hoặc dấu chấm). Dấu phẩy tạo ra comma splice, không có dấu thì thành câu dính, còn đây không phải câu hỏi.',
        ),
        ask(
          'Dòng nào cần sửa vì thiếu động từ đã chia?',
          'The boy playing with the dog.',
          ['The boy is playing with the dog.', 'The boy plays with the dog.', 'The boy played with the dog.'],
          'Playing một mình không phải động từ đã chia, nên “The boy playing with the dog” chỉ là cụm danh từ “cậu bé đang chơi với con chó”. Thêm is hoặc chia plays, played thì mới thành câu.',
        ),
        ask(
          'Chọn câu đúng.',
          'When I got home, my mother was cooking.',
          [
            'When I got home. My mother was cooking.',
            'When I got home my mother, was cooking.',
            'I got home, my mother was cooking.',
          ],
          'Vế when đứng trước cần gắn với vế chính bằng dấu phẩy. Đặt dấu chấm sau home làm vế when thành câu cụt. Bỏ when mà chỉ còn dấu phẩy là comma splice.',
        ),
        ask(
          'Phần nào làm câu này sai: “There are two men are waiting outside.”',
          'are thứ hai',
          ['There', 'two men', 'outside'],
          'There are đã có động từ chính, thêm are waiting là hai động từ đã chia trong một mệnh đề. Bỏ are thứ hai: There are two men waiting outside, hoặc thêm who trước nó.',
        ),
        ask(
          'Câu nào nối hai câu đúng cách?',
          'The test was hard; however, I passed.',
          [
            'The test was hard, however, I passed.',
            'The test was hard however I passed.',
            'The test was hard, I passed however.',
          ],
          'However là trạng từ, nên vẫn cần dấu chấm phẩy hoặc dấu chấm giữa hai câu đủ. Ba cách còn lại chỉ có dấu phẩy hoặc không có dấu nào, đều là lỗi nối câu.',
        ),
        ask(
          'Dịch: “Người phụ nữ nói chuyện với bạn là cô giáo của tôi.”',
          'The woman who talked to you is my teacher.',
          [
            'The woman talked to you is my teacher.',
            'The woman she talked to you is my teacher.',
            'The woman who talked to you she is my teacher.',
          ],
          'Động từ chính là is, nên talked phải nằm trong mệnh đề có who. Thiếu who thì có hai động từ chính. Thêm she ở bất kỳ chỗ nào cũng là lặp chủ ngữ.',
        ),
        ask(
          '“I like Hue. Especially in spring.” Cách viết nào đúng trong bài viết?',
          'I like Hue, especially in spring.',
          [
            'I like Hue; especially in spring.',
            'I like Hue. Is especially in spring.',
            'I like, Hue especially in spring.',
          ],
          '“Especially in spring” không có chủ ngữ và động từ, nên phải gắn vào câu trước bằng dấu phẩy. Dấu chấm phẩy cần câu đủ ở cả hai bên. Thêm is mà thiếu chủ ngữ thì vẫn sai.',
        ),
        ask(
          'Vì sao “We were tired, we kept walking” là lỗi?',
          'Vì hai câu đủ chỉ được nối bằng dấu phẩy.',
          ['Vì hai vế có cùng chủ ngữ we.', 'Vì hai vế cùng ở quá khứ.', 'Vì sau dấu phẩy phải viết hoa.'],
          'Mỗi bên đều đứng thành câu riêng được, nên dấu phẩy cần có thêm liên từ, ví dụ but: We were tired, but we kept walking. Cùng chủ ngữ hay cùng thì đều không phải lỗi.',
        ),
        ask(
          'Chọn cách sửa đúng: “Although he is young. He is very wise.”',
          'Although he is young, he is very wise.',
          [
            'Although he is young; he is very wise.',
            'Although he is young, but he is very wise.',
            'Although he is young. But he is very wise.',
          ],
          'Vế although là vế phụ, phải gắn với vế chính bằng dấu phẩy. Chấm phẩy và dấu chấm đều để vế phụ đứng riêng. Thêm but là lỗi lặp từ nối theo cặp “tuy... nhưng”.',
        ),
      ],
      tip: 'Hai câu đủ: dùng dấu chấm, chấm phẩy, hoặc phẩy cộng liên từ.',
    },
  ],
});
