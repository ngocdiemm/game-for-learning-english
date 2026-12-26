/* A.VI: Đại từ */
defineChapter('foundations', {
  id: 'pronouns',
  title: 'Đại từ',
  blurb: 'Những từ thay cho danh từ để khỏi lặp lại.',
  lessons: [
    {
      id: 'subject-object-pronouns',
      title: 'I hay me, he hay him?',
      english: 'Subject and object pronouns',
      goal: 'Bạn chọn đúng dạng đại từ khi nó làm chủ ngữ và khi nó làm tân ngữ.',
      cards: [
        {
          title: 'Đại từ đổi dạng theo vị trí',
          text: `Đại từ là từ thay cho danh từ. Tiếng Việt nói “tôi gọi anh ấy, anh ấy gọi tôi”, chữ không đổi. Tiếng Anh thì <b>đổi</b>.
= S (I, he, she…) + V + O (me, him, her…)
> I help him. | Tôi giúp anh ấy.
> He helps me. | Anh ấy giúp tôi.
Chủ ngữ (S) là người làm việc đó, đứng trước động từ. Tân ngữ (O) là người nhận, đứng sau động từ.`,
          check: ask(
            'Look at the baby! I love ___.',
            'her',
            ['she', 'hers', 'they'],
            'Chỗ trống đứng sau động từ love, là người được yêu, nên cần dạng tân ngữ her. She và they chỉ đứng trước động từ. Hers nghĩa là “cái của cô ấy”, không chỉ người.',
          ),
        },
        {
          title: 'Bảng đại từ',
          text: `# Chủ ngữ | Tân ngữ | Nghĩa
# I / we | me / us | tôi / chúng tôi
# you | you | bạn, các bạn
# he / she | him / her | anh ấy / cô ấy
# it | it | nó (vật, con vật)
# they | them | họ, chúng
You và it giữ nguyên ở cả hai vị trí. <b>They</b> và <b>them</b> dùng cho cả người lẫn đồ vật số nhiều.`,
          check: ask(
            'These shoes are old, but I like ___.',
            'them',
            ['they', 'it', 'him'],
            'Shoes là số nhiều và chỗ trống đứng sau động từ like, nên dùng them. They là dạng chủ ngữ. It chỉ thay cho một vật, dù tiếng Việt hay gọi đôi giày là “nó”.',
          ),
        },
        {
          title: 'Sau giới từ dùng tân ngữ',
          text: `Giới từ là các từ như for, to, with, at, about. Sau chúng luôn là dạng <b>tân ngữ</b>.
= for / to / with / at / about + me, him, us…
> This gift is for you and me. | Món quà này dành cho bạn và mình.
> Come with us! | Đi với bọn mình đi!
! Listen to he. | Sau to dùng him: Listen to him.`,
          check: ask(
            'My parents are over there. Let’s sit with ___.',
            'them',
            ['they', 'their', 'theirs'],
            'With là giới từ nên theo sau phải là dạng tân ngữ them. They chỉ làm chủ ngữ. Their cần danh từ theo sau, ví dụ their friends, còn theirs nghĩa là cái của họ.',
          ),
        },
        {
          title: 'Hai người: Nam and I hay me?',
          text: `Khi có thêm một người khác, quy tắc không đổi. Mẹo: <b>bỏ người kia đi</b> rồi nghe lại.
> Nam and I are friends. | Nam và tôi là bạn. (I am…)
> She knows Nam and me. | Cô ấy quen Nam và tôi. (She knows me)
Lịch sự thì để mình đứng sau: Nam and I.
! This is for Nam and I. | Bỏ Nam đi còn “for I”, nên phải là for Nam and me.`,
          check: ask(
            'Can you help Lan and ___?',
            'me',
            ['I', 'my', 'mine'],
            'Bỏ Lan đi, câu còn “Can you help me?”, vì chỗ trống là tân ngữ của help. I chỉ đứng trước động từ. My phải có danh từ theo sau, còn mine nghĩa là cái của tôi.',
          ),
        },
        {
          title: 'Lỗi hay gặp',
          text: `- Không bỏ chủ ngữ: Is cold today. → <b>It</b> is cold today.
- Không bỏ tân ngữ: I like. → I like <b>it</b>.
- Không nói chủ ngữ hai lần:
! My brother he is tall. | Chọn một: My brother is tall, hoặc He is tall.
Sau be, khi nói chuyện, người ta dùng dạng tân ngữ:
> Who is it? It’s me. | Ai đấy? Mình đây.
<b>They</b> cũng chỉ một người khi chưa rõ nam hay nữ: Someone is at the door. What do they want?`,
          check: ask(
            'Câu nào đúng?',
            'My teacher is very kind.',
            ['My teacher she is very kind.', 'My teacher very kind.', 'Her is my very kind teacher.'],
            'Mỗi câu chỉ cần một chủ ngữ, nên đã có my teacher thì không thêm she. Câu không có is thì thiếu động từ. Her là dạng tân ngữ, không đứng đầu câu làm chủ ngữ.',
          ),
        },
      ],
      story: {
        title: 'Lạc nhau ở công viên',
        lines: [
          ['Tom: Where is Anna? I can’t see <b>her</b>.', 'Tom: Anna đâu rồi? Mình không thấy bạn ấy.'],
          ['Lan: <b>She</b> is with Minh and Nam.', 'Lan: Bạn ấy đang ở với Minh và Nam.'],
          ['Tom: Can you call <b>them</b>?', 'Tom: Bạn gọi cho họ được không?'],
          [
            'Lan: Yes. Hello, Minh? Tom and <b>I</b> are at the gate.',
            'Lan: Được. A lô, Minh à? Tom và mình đang ở cổng.',
          ],
          ['Lan: Please wait for Tom and <b>me</b>!', 'Lan: Đợi Tom và mình với nhé!'],
          ['Tom: Look! <b>They</b> are behind <b>us</b>!', 'Tom: Nhìn kìa! Họ ở ngay sau lưng bọn mình!'],
        ],
        checks: [
          ask(
            'Vì sao Lan nói “Tom and I are” nhưng lại nói “wait for Tom and me”?',
            'Vì câu đầu là chủ ngữ, câu sau đứng sau giới từ for.',
            [
              'Vì câu đầu lịch sự, câu sau thân mật.',
              'Vì I đi với một người, me đi với hai người.',
              'Vì me luôn đứng ở cuối câu.',
            ],
            'Trong câu đầu, Tom and I đứng trước are nên dùng dạng chủ ngữ. Trong câu sau, cụm này đứng sau for nên dùng dạng tân ngữ. Bỏ Tom đi sẽ thấy rõ: I am, wait for me.',
          ),
          ask(
            'Trong câu “They are behind us”, nếu đảo vị trí hai nhóm người, câu nào đúng?',
            'We are behind them.',
            ['Us are behind they.', 'We are behind they.', 'Us are behind them.'],
            'Khi đổi chỗ, us lên làm chủ ngữ nên thành we, còn they xuống sau giới từ behind nên thành them. Giữ nguyên chữ khi đổi vị trí là thói quen từ tiếng Việt.',
          ),
        ],
      },
      practice: [
        ask(
          '___ is my best friend.',
          'She',
          ['Her', 'Him', 'Hers'],
          'Chỗ trống đứng trước is, làm chủ ngữ, nên dùng she. Her và him là dạng tân ngữ, đứng sau động từ hoặc giới từ. Hers nghĩa là cái của cô ấy.',
        ),
        ask(
          'My brother is over there. Can you see ___?',
          'him',
          ['he', 'his', 'her'],
          'Chỗ trống đứng sau động từ see nên cần dạng tân ngữ. My brother là he, vậy tân ngữ là him. He chỉ đứng trước động từ, còn his chỉ sự sở hữu, ví dụ his bag.',
        ),
        ask(
          'This cake is good. I like ___.',
          'it',
          ['its', 'them', 'they'],
          'Cake là một vật nên thay bằng it, và it giữ nguyên khi làm tân ngữ. Them dành cho số nhiều. Bỏ trống như tiếng Việt “tôi thích” cũng không được, vì like cần tân ngữ.',
        ),
        ask(
          'Please listen to ___.',
          'us',
          ['we', 'our', 'ours'],
          'Sau giới từ to dùng dạng tân ngữ us. We là dạng chủ ngữ. Our phải có danh từ theo sau như our teacher, còn ours nghĩa là cái của chúng tôi.',
        ),
        ask(
          'Phần nào sai trong câu: “My sister and me are at home.” (theo văn viết chuẩn)',
          'me',
          ['My sister', 'are', 'at home'],
          'Cụm trước are là chủ ngữ. Bỏ my sister đi, câu còn “I am at home”, nên phải dùng I: My sister and I are at home. Me là dạng tân ngữ. Are đúng vì chủ ngữ gồm hai người.',
        ),
        ask(
          'Where are my keys? I can’t find ___.',
          'them',
          ['it', 'they', 'their'],
          'Keys là số nhiều, lại đứng sau động từ find, nên dùng them. It chỉ thay cho một vật. They là dạng chủ ngữ, không đứng sau động từ này.',
        ),
        ask(
          'This photo is of my father and ___.',
          'me',
          ['I', 'my', 'mine'],
          'Bỏ my father đi, câu còn “of me”, vì sau giới từ of dùng dạng tân ngữ. Nhiều người chọn I vì thấy “my father and I” quen tai, nhưng cụm đó chỉ dùng làm chủ ngữ.',
        ),
        ask(
          'Câu nào đúng?',
          'My parents are teachers.',
          ['My parents they are teachers.', 'My parents teachers.', 'Them are teachers.'],
          'My parents đã là chủ ngữ, thêm they là nói hai lần. “My parents teachers” thiếu are. Them là dạng tân ngữ nên không đứng trước are.',
        ),
        ask(
          'Thay danh từ bằng đại từ: “Lan loves her dogs.”',
          'She loves them.',
          ['Her loves them.', 'She loves they.', 'She loves it.'],
          'Lan đứng trước động từ nên là she. Her dogs đứng sau động từ và ở số nhiều nên là them. It chỉ dùng khi có một con chó.',
        ),
        ask(
          'Nam and ___ are in the same class.',
          'I',
          ['me', 'my', 'us'],
          'Bỏ Nam đi, câu còn “I am in the class”, vì chỗ trống thuộc phần chủ ngữ trước are. Me và us là dạng tân ngữ. My cần có danh từ theo sau.',
        ),
        ask(
          'Câu nào dịch đúng: “Cô ấy ngồi giữa anh ấy và tôi.”',
          'She sits between him and me.',
          ['She sits between he and I.', 'Her sits between him and me.', 'She sits between he and me.'],
          'Between là giới từ, nên cả hai người sau nó đều ở dạng tân ngữ: him and me. Người ngồi là chủ ngữ, đứng trước động từ, nên phải là she, không phải her.',
        ),
        ask(
          '___ is hot today.',
          'It',
          ['Today', 'The', 'There'],
          'Câu tiếng Anh cần chủ ngữ, và khi nói về thời tiết ta dùng it. Tiếng Việt nói “hôm nay nóng” nên dễ bỏ chủ ngữ. There is phải có danh từ theo sau.',
        ),
        ask(
          'Someone is on the phone for you. ___ want to speak to you.',
          'They',
          ['Them', 'He', 'It'],
          'Chưa biết người gọi là nam hay nữ nên dùng they, và động từ want không có -s cũng khớp với they. He phải đi với wants. Them không làm chủ ngữ.',
        ),
        ask(
          'Trong câu “Anna helps us”, vì sao dùng us mà không dùng we?',
          'Vì từ này là tân ngữ của helps.',
          ['Vì us lịch sự hơn we.', 'Vì we chỉ dùng cho hai người.', 'Vì câu có chủ ngữ là tên riêng.'],
          'Us đứng sau động từ helps và là người được giúp, nên phải ở dạng tân ngữ. We và us cùng chỉ một nhóm người, chỉ khác vị trí trong câu, không khác mức lịch sự.',
        ),
      ],
      tip: 'Trước động từ là I, he, they; sau động từ và giới từ là me, him, them.',
    },
    {
      id: 'possessive-pronouns',
      title: 'My hay mine?',
      english: 'Possessives',
      goal: 'Bạn nói được “của tôi, của bạn” và phân biệt my với mine, its với it’s.',
      cards: [
        {
          title: 'My + danh từ',
          text: `Tiếng Việt nói “nhà của tôi”, tiếng Anh đặt từ sở hữu <b>trước</b> danh từ. Đây là tính từ sở hữu.
= my / your / his / her / its / our / their + danh từ
> This is my house. | Đây là nhà của tôi.
> Their children are tall. | Các con của họ cao.
Từ này không đổi khi danh từ số nhiều, và không đi cùng a, the.
! the my bag | Chỉ nói my bag.`,
          check: ask(
            'Mai and Nam are at home with ___ children.',
            'their',
            ['theirs', 'they', 'them'],
            'Có danh từ children ngay sau nên cần their. Theirs đứng một mình, không có danh từ theo sau. They và them chỉ người, không diễn tả nghĩa “của họ”.',
          ),
        },
        {
          title: 'Mine đứng một mình',
          text: `Khi không muốn lặp lại danh từ, dùng <b>đại từ sở hữu</b>.
# Trước danh từ | Đứng một mình
# my / your | mine / yours
# his / her | his / hers
# our / their | ours / theirs
= my book = mine
> This bag is mine. | Cái túi này là của tôi.
! This is mine bag. | Có danh từ thì dùng my: This is my bag.`,
          check: ask(
            'That is not my umbrella. ___ is blue.',
            'Mine',
            ['My', 'Me', 'The mine'],
            'Sau chỗ trống là động từ is, không có danh từ, nên dùng mine, thay cho my umbrella. My phải có danh từ theo sau. Mine cũng không đi với the.',
          ),
        },
        {
          title: 'Hỏi “của ai?”',
          text: `Dùng <b>whose</b> để hỏi chủ của đồ vật. Có hai cách, nghĩa như nhau.
= Whose + danh từ + is this?
= Whose is this + danh từ?
> Whose phone is this? | Điện thoại này của ai?
> It’s Lan’s. / It’s hers. | Của Lan. / Của cô ấy.
! Who’s phone is this? | Who’s là who is. Nghĩa “của ai” viết là whose.`,
          check: ask(
            '___ jacket is this? It’s Tom’s.',
            'Whose',
            ['Who’s', 'Who', 'Whom'],
            'Câu trả lời “It’s Tom’s” cho biết câu hỏi về chủ của chiếc áo, nên dùng whose. Who’s đọc giống hệt nhưng là viết tắt của who is, không đứng trước danh từ jacket được.',
          ),
        },
        {
          title: 'Its và it’s',
          text: `Hai từ đọc giống nhau nhưng khác hẳn nghĩa.
- <b>its</b>: của nó. The dog is in its bed.
- <b>it’s</b> = it is. It’s a big dog.
Mẹo: thử đọc thành “it is”. Nếu câu vẫn đúng thì có dấu ’.
> The park is famous for its lights. | Công viên nổi tiếng nhờ ánh đèn của nó.
! The cat loves it’s toy. | “It is toy” vô nghĩa, nên viết its toy.
Tương tự: their (của họ) và they’re (they are).`,
          check: ask(
            'The bird is in ___ nest.',
            'its',
            ['it’s', 'it', 'it is'],
            'Tổ của con chim nên cần từ sở hữu its, không có dấu ’. It’s là viết tắt của it is, mà “in it is nest” thì vô nghĩa. It chỉ con vật chứ không nói “của nó”.',
          ),
        },
        {
          title: 'A friend of mine và lỗi hay gặp',
          text: `“Một người bạn của tôi” có mẫu riêng:
= a / some / this + danh từ + of + mine, yours, his…
> He is a friend of mine. | Anh ấy là một người bạn của tôi.
! a friend of me | Sau of ở mẫu này dùng mine.
Với bộ phận cơ thể và quần áo, tiếng Anh vẫn nói rõ của ai:
> Wash your hands. | Rửa tay đi.
<b>His</b> hay <b>her</b> tùy vào <b>người chủ</b>: Nam và chị gái là Nam and his sister.`,
          check: ask(
            'Anna is a good friend of ___.',
            'ours',
            ['our', 'us', 'we'],
            'Mẫu “a friend of” đi với đại từ sở hữu, nên dùng ours. Our phải có danh từ ngay sau. Us nghe giống cách nói “bạn của chúng tôi” trong tiếng Việt nhưng không đúng ở mẫu này.',
          ),
        },
      ],
      story: {
        title: 'Chiếc ô bị bỏ quên',
        lines: [
          [
            'Minh: <b>Whose</b> umbrella is this? Is it <b>yours</b>, Anna?',
            'Minh: Ô này của ai? Của bạn à, Anna?',
          ],
          ['Anna: No, <b>mine</b> is green. Is it Nam’s?', 'Anna: Không, ô của mình màu xanh lá. Của Nam à?'],
          ['Minh: No, <b>his</b> umbrella is at home.', 'Minh: Không, ô của bạn ấy ở nhà.'],
          ['Anna: Look, there is a name on <b>its</b> handle.', 'Anna: Nhìn này, có tên trên cán của nó.'],
          [
            'Minh: “Mrs. Hoa”. She is a neighbor of <b>ours</b>!',
            'Minh: “Bà Hoa”. Bà ấy là hàng xóm nhà mình!',
          ],
          [
            'Anna: Great, <b>it’s</b> <b>hers</b>. Let’s take it to <b>her</b> house.',
            'Anna: Hay quá, vậy là của bà ấy. Mình mang sang nhà bà đi.',
          ],
        ],
        checks: [
          ask(
            'Trong câu “mine is green”, mine thay cho cụm nào?',
            'my umbrella',
            ['my friend', 'my house', 'my name'],
            'Minh hỏi về chiếc ô, nên Anna dùng mine để khỏi lặp lại my umbrella. Đại từ sở hữu luôn thay cho “của ai” cộng danh từ đã nhắc đến trước đó.',
          ),
          ask(
            'Vì sao câu cuối viết “it’s hers” nhưng lại viết “her house”?',
            'Vì hers đứng một mình, còn her có danh từ theo sau.',
            [
              'Vì hers dùng cho đồ vật, her dùng cho nơi chốn.',
              'Vì hers là số nhiều của her.',
              'Vì sau it’s luôn thêm -s vào từ tiếp theo.',
            ],
            'Hers thay cho cả cụm her umbrella nên không cần danh từ nữa. Trước danh từ house thì dùng her. Chữ s trong hers không phải dấu hiệu số nhiều.',
          ),
        ],
      },
      practice: [
        ask(
          'This is ___ room. I love it.',
          'my',
          ['mine', 'me', 'I'],
          'Ngay sau chỗ trống là danh từ room, nên dùng my. Mine chỉ đứng một mình, ví dụ This room is mine. Me và I chỉ người, không có nghĩa “của tôi”.',
        ),
        ask(
          'Is this pen ___?',
          'yours',
          ['your', 'you', 'the your'],
          'Sau chỗ trống không còn danh từ nên dùng yours, thay cho your pen. Your bắt buộc có danh từ theo sau. Is this pen you nghe như hỏi cây bút có phải là bạn không.',
        ),
        ask(
          'Nam là con trai và rất yêu mẹ mình: “Nam loves ___ mother.”',
          'his',
          ['her', 'he', 'him'],
          'Người chủ là Nam (he), nên dùng his. Her theo giới tính của mẹ, mà tiếng Anh chọn từ theo người chủ. He và him không đứng trước danh từ mother được.',
        ),
        ask(
          'The cat is under ___ blanket.',
          'its',
          ['it’s', 'it', 'its’'],
          'Chiếc chăn của con mèo nên dùng its, không có dấu ’. Thử đọc “under it is blanket” sẽ thấy it’s không hợp. Dạng its’ không tồn tại trong tiếng Anh.',
        ),
        ask(
          'Phần nào sai trong câu: “This big house is their.”',
          'their',
          ['This', 'big', 'is'],
          'Sau their không có danh từ, nên phải đổi thành theirs: This big house is theirs. Muốn giữ their thì nói This is their big house.',
        ),
        ask(
          '___ shoes are these?',
          'Whose',
          ['Who', 'Who’s', 'Who are'],
          'Câu hỏi về chủ của đôi giày nên dùng whose trước danh từ shoes. Who’s nghĩa là who is, thử thay vào sẽ thành “who is shoes”, không có nghĩa.',
        ),
        ask(
          'Your car is new, but ___ is very old.',
          'ours',
          ['our', 'us', 'our’s'],
          'Ngay sau chỗ trống là is, không có danh từ, nên dùng ours thay cho our car. Our phải có danh từ theo sau. Đại từ sở hữu không bao giờ có dấu ’ nên our’s sai.',
        ),
        ask(
          'Câu nào dịch đúng: “Cô ấy là một người bạn của tôi.”',
          'She is a friend of mine.',
          ['She is a friend of me.', 'She is a my friend.', 'She is a friend of my.'],
          'Mẫu đúng là a friend of mine. “Of me” dịch từng chữ từ “của tôi”. A và my không đứng cạnh nhau, còn my thì phải có danh từ theo sau.',
        ),
        ask(
          'Câu nào đúng?',
          'It’s a nice town, and its people are friendly.',
          [
            'Its a nice town, and it’s people are friendly.',
            'It’s a nice town, and it’s people are friendly.',
            'Its a nice town, and its people are friendly.',
          ],
          'Phần đầu là it is a nice town nên viết it’s. Phần sau là người dân của thị trấn nên viết its. Thử đọc thành “it is” ở từng chỗ là phân biệt được ngay.',
        ),
        ask(
          'Viết lại câu “This is her phone” với phone làm chủ ngữ.',
          'This phone is hers.',
          ['This phone is her.', 'This phone is she.', 'This phone is her’s.'],
          'Khi danh từ phone lên trước, sau is không còn danh từ nữa, nên her đổi thành hers. Hers không có dấu ’, khác với cách viết tên riêng như Lan’s.',
        ),
        ask(
          'Before dinner, please wash ___.',
          'your hands',
          ['hands', 'yours hands', 'the your hands'],
          'Với bộ phận cơ thể, tiếng Anh nói rõ của ai: your hands. Tiếng Việt chỉ nói “rửa tay” nên dễ bỏ your. Yours không đứng trước danh từ, và the không đi cùng your.',
        ),
        ask(
          'Tom and Anna are here, but ___ car is at home.',
          'their',
          ['they’re', 'theirs', 'there'],
          'Xe của Tom và Anna nên dùng their trước danh từ car. They’re là they are, there là “ở đó”, ba từ đọc gần giống nhau nhưng khác nghĩa. Theirs phải đứng một mình.',
        ),
        ask(
          'My room is small. ___ is big. (phòng của anh ấy)',
          'His',
          ['He', 'Him', 'He’s'],
          'His dùng được cả trước danh từ lẫn khi đứng một mình, ở đây thay cho his room. He is big lại có nghĩa là anh ấy to lớn. He’s is thì có hai động từ is.',
        ),
        ask(
          'Vì sao câu “This is mine book” sai?',
          'Vì trước danh từ book phải dùng my.',
          ['Vì mine chỉ dùng cho số nhiều.', 'Vì phải thêm a trước mine.', 'Vì this không đi với book.'],
          'Mine đã gồm cả ý “của tôi” và danh từ, nên không đứng trước danh từ nữa. Bạn chọn This is my book hoặc This book is mine, cả hai cùng nghĩa.',
        ),
      ],
      tip: 'Có danh từ theo sau thì my, đứng một mình thì mine.',
    },
    {
      id: 'reflexive-pronouns',
      title: 'Myself, yourself',
      english: 'Reflexive pronouns',
      goal: 'Bạn nói được “tự mình, chính mình, một mình” và phân biệt với each other.',
      cards: [
        {
          title: 'Khi người làm cũng là người nhận',
          text: `Đại từ phản thân dùng khi chủ ngữ và tân ngữ là <b>cùng một người</b>. Tiếng Việt thường nói “mình”.
= S + V + myself, himself, themselves…
> I can see myself in the mirror. | Tôi thấy mình trong gương.
> He can see him. | Anh ấy thấy anh kia. (hai người khác nhau)
! I can see me in the mirror. | Cùng một người thì dùng myself.`,
          check: ask(
            'Nam is in front of the mirror. He can see ___.',
            'himself',
            ['him', 'he', 'his'],
            'Người nhìn và người trong gương đều là Nam, nên dùng himself. Nếu nói him, người nghe hiểu Nam thấy một người đàn ông khác. He không đứng sau động từ.',
          ),
        },
        {
          title: 'Tám dạng cần thuộc',
          text: `# Số ít | Số nhiều
# I → myself | we → ourselves
# you → yourself | you → yourselves
# he → himself, she → herself, it → itself | they → themselves
Số ít kết thúc bằng <b>-self</b>, số nhiều bằng <b>-selves</b>. You có hai dạng, tùy nói với một hay nhiều người.
! hisself, theirselves | Dạng đúng là himself, themselves.`,
          check: ask(
            'Kids, please be careful with the knife. Don’t cut ___!',
            'yourselves',
            ['yourself', 'themselves', 'yourselfs'],
            'Người nói đang dặn nhiều đứa trẻ (kids), nên you ở số nhiều: yourselves. Yourself chỉ nói với một người. Số nhiều đổi f thành ves, không viết yourselfs.',
          ),
        },
        {
          title: 'Nhấn mạnh và “một mình”',
          text: `Hai cách dùng nữa:
- <b>Nhấn mạnh</b>: chính ai đó, tự ai đó làm. Bỏ đi câu vẫn đúng.
> I make this bread myself. | Tôi tự làm bánh mì này.
- <b>By + -self</b>: một mình, không ai giúp hoặc đi cùng.
= by myself = on my own = alone
> She lives by herself. | Cô ấy sống một mình.
! by my own | Nói by myself hoặc on my own.`,
          check: ask(
            'My grandfather lives ___. There is no one else in the house.',
            'by himself',
            ['himself', 'by him', 'by his own'],
            'Câu sau cho biết trong nhà không còn ai khác, tức là sống một mình: by himself. Thiếu by thì không ra nghĩa này. Với own, mẫu đúng là on his own.',
          ),
        },
        {
          title: 'Khi không dùng -self',
          text: `Một số việc hằng ngày tiếng Anh <b>không</b> cần -self: wash (tắm rửa), get dressed (mặc đồ), relax (thư giãn), feel (cảm thấy).
> I feel tired. | Tôi cảm thấy mệt.
! I feel myself tired. | Bỏ myself: I feel tired.
Sau giới từ chỉ nơi chốn hoặc with (mang theo), dùng me, him…
> I have some money with me. | Tôi có mang theo ít tiền.
Cụm cố định có -self: <b>enjoy yourself</b> (vui nhé), <b>help yourself</b> (cứ tự nhiên).`,
          check: ask(
            'After work, I ___ at home.',
            'relax',
            ['relax myself', 'relax me', 'am relax myself'],
            'Relax tự nó đã có nghĩa “thư giãn”, không cần tân ngữ hay myself. Tiếng Việt nói “tôi thư giãn” cũng không có “mình”, nên bạn chỉ cần chủ ngữ và động từ.',
          ),
        },
        {
          title: 'Themselves và each other',
          text: `Tiếng Việt “nhau” là <b>each other</b>, không phải -selves.
= A → B và B → A: each other
= A → A và B → B: themselves
> Lan and Mai help each other. | Lan và Mai giúp nhau.
> They look at themselves in the mirror. | Họ nhìn mình trong gương.
! We love ourselves. (ý “yêu nhau”) | Nói We love each other.
<b>One another</b> cùng nghĩa với each other.`,
          check: ask(
            'Tom and Anna are good friends. They often call ___.',
            'each other',
            ['themselves', 'them', 'theirselves'],
            'Tom gọi Anna và Anna gọi Tom, tức là gọi cho nhau, nên dùng each other. Themselves nghĩa là mỗi người tự gọi cho chính mình. Theirselves không phải từ đúng.',
          ),
        },
      ],
      story: {
        title: 'Nhà gương',
        lines: [
          [
            'Welcome to the mirror house! Please enjoy <b>yourselves</b>, everyone.',
            'Chào mừng đến nhà gương! Mời mọi người vui chơi thoải mái.',
          ],
          [
            'Lan looks at <b>herself</b> in a mirror. She is very short and round!',
            'Lan nhìn mình trong gương. Cô ấy lùn và tròn xoe!',
          ],
          ['Tom and Nam look at <b>each other</b> and laugh.', 'Tom và Nam nhìn nhau rồi cười.'],
          ['One small boy is <b>by himself</b> near the door.', 'Một cậu bé đứng một mình gần cửa.'],
          [
            '“Are you OK? Is your mother with <b>you</b>?” asks Lan.',
            '“Em ổn không? Mẹ có đi cùng em không?” Lan hỏi.',
          ],
          [
            '“Yes, she is behind that mirror. I am not afraid of the dark <b>myself</b>!”',
            '“Có ạ, mẹ ở sau tấm gương kia. Chính em thì em không sợ bóng tối đâu!”',
          ],
        ],
        checks: [
          ask(
            'Nếu câu thứ ba là “Tom and Nam look at themselves”, nghĩa sẽ thành gì?',
            'Mỗi người tự nhìn mình.',
            ['Hai người nhìn nhau.', 'Hai người nhìn Lan.', 'Hai người nhìn cậu bé.'],
            'Themselves quay lại chính chủ ngữ, nên Tom nhìn Tom và Nam nhìn Nam. Each other mới diễn tả Tom nhìn Nam, Nam nhìn Tom, tức là “nhau” trong tiếng Việt.',
          ),
          ask(
            'Vì sao Lan hỏi “with you” chứ không phải “with yourself”?',
            'Vì chủ ngữ là your mother, khác với you.',
            ['Vì with không bao giờ đi với -self.', 'Vì cậu bé chỉ có một mình.', 'Vì đây là câu hỏi.'],
            'Dạng -self chỉ dùng khi trùng với chủ ngữ. Chủ ngữ ở đây là mẹ, còn you là cậu bé, hai người khác nhau. Câu hỏi hay câu kể không ảnh hưởng đến lựa chọn này.',
          ),
        ],
      },
      practice: [
        ask(
          'I can see ___ in this photo. I’m next to Lan.',
          'myself',
          ['me self', 'I', 'my'],
          'Người nhìn và người trong ảnh đều là I, nên dùng myself, viết liền một từ. I chỉ đứng trước động từ, còn my phải có danh từ theo sau.',
        ),
        ask(
          'Dạng phản thân của they là gì?',
          'themselves',
          ['theirselves', 'themself’s', 'theyselves'],
          'They có dạng tân ngữ them, ghép với -selves vì là số nhiều: themselves. Theirselves là lỗi do ghép theo kiểu myself, yourself, vốn dùng my và your.',
        ),
        ask(
          'Mai is only five, but she can dress ___.',
          'herself',
          ['hers', 'she', 'himself'],
          'Mai được nhắc bằng she, và cô bé tự mặc đồ cho chính mình, nên dùng herself. Himself đi với he. Hers là cái của cô ấy, không chỉ người.',
        ),
        ask(
          'Phần nào sai trong câu: “My brother can cook dinner hisself.”',
          'hisself',
          ['My brother', 'can cook', 'dinner'],
          'Dạng đúng của he là himself, ghép từ him, không phải từ his. Câu có nghĩa anh ấy tự nấu bữa tối. Can cook đúng vì sau can là động từ nguyên dạng.',
        ),
        ask(
          'There is a lot of food, everyone. Please help ___!',
          'yourselves',
          ['yourself', 'yours', 'you'],
          'Help yourself là cụm “cứ tự nhiên lấy đồ ăn”. Người nói mời nhiều người (everyone), nên dùng số nhiều yourselves. Yourself chỉ mời một người.',
        ),
        ask(
          'She is at the cinema ___. Her friends are all busy.',
          'by herself',
          ['by her', 'by her own', 'herself by'],
          'Bạn bè đều bận nên cô ấy đi một mình: by herself. By her own trộn hai mẫu, đúng phải là on her own. By her nghĩa là ở cạnh cô ấy hoặc do cô ấy.',
        ),
        ask(
          'Lan and I are sisters. We love ___.',
          'each other',
          ['each others', 'each the other', 'other'],
          'Hai chị em yêu nhau, tức là người này yêu người kia và ngược lại, nên dùng each other. Cụm này cố định, không thêm -s và không chèn the.',
        ),
        ask(
          'Câu nào đúng?',
          'I feel happy today.',
          ['I feel myself happy today.', 'I feel me happy today.', 'I am feel happy today.'],
          'Feel đi thẳng với tính từ, không cần myself. Người học hay thêm myself vì tiếng Việt nói “tôi cảm thấy mình vui”. Câu có am feel thì thừa am.',
        ),
        ask(
          'Hoa has her bag with ___.',
          'her',
          ['herself', 'she', 'hers'],
          'With ở đây nghĩa là mang theo bên người, và sau giới từ kiểu này dùng dạng tân ngữ her, không dùng -self. She không đứng sau giới từ.',
        ),
        ask(
          'Câu nào dịch đúng: “Họ giúp nhau.”',
          'They help each other.',
          ['They help themselves.', 'They help them.', 'They each help other.'],
          '“Nhau” là each other, đứng sau động từ. Help themselves nghĩa là tự phục vụ hoặc tự giúp mình. Help them lại là họ giúp những người khác.',
        ),
        ask(
          'This door opens by ___.',
          'itself',
          ['it', 'its', 'himself'],
          'Door là một vật nên đi với it, dạng phản thân là itself. By itself nghĩa là tự nó, không ai mở. Its cần danh từ theo sau, còn himself chỉ người nam.',
        ),
        ask(
          'Trong câu “The manager herself opens the shop”, herself có vai trò gì?',
          'Nhấn mạnh rằng chính người quản lý mở cửa.',
          [
            'Cho biết người quản lý sống một mình.',
            'Cho biết cửa hàng là của người quản lý.',
            'Làm tân ngữ của opens.',
          ],
          'Herself đứng ngay sau danh từ để nhấn mạnh “chính”, bỏ đi câu vẫn đủ nghĩa. Tân ngữ của opens là the shop. Muốn nói “một mình” phải có by herself.',
        ),
        ask(
          'Viết lại câu “I live alone” mà không đổi nghĩa.',
          'I live by myself.',
          ['I live myself.', 'I live by me.', 'I live by my own.'],
          'Alone bằng by myself hoặc on my own. Thiếu by thì myself không mang nghĩa “một mình”. By my own là lỗi do trộn hai cụm với nhau.',
        ),
        ask(
          'Tình huống nào cần dùng himself?',
          'Nam tự nhìn Nam trong gương.',
          ['Nam nhìn Tom trong gương.', 'Tom nhìn Nam trong gương.', 'Nam và Tom nhìn nhau.'],
          'Himself chỉ dùng khi người làm và người nhận là một. Nam nhìn Tom thì nói Nam looks at him. Hai người nhìn nhau thì dùng each other.',
        ),
      ],
      tip: 'Cùng một người thì -self, “nhau” thì each other.',
    },
    {
      id: 'indefinite-pronouns',
      title: 'Someone, anything, nowhere',
      english: 'Indefinite pronouns',
      goal: 'Bạn nói được “ai đó, cái gì đó, không ở đâu, mọi người” với động từ đúng.',
      cards: [
        {
          title: 'Ghép hai mảnh',
          text: `Đại từ bất định chỉ người, vật, nơi chốn mà ta không nói rõ. Ghép some, any, no, every với ba đuôi:
# Từ | Người | Vật | Nơi chốn
# some | someone | something | somewhere
# any | anyone | anything | anywhere
# no | no one | nothing | nowhere
# every | everyone | everything | everywhere
Đuôi -body giống hệt -one: somebody = someone. Riêng <b>no one</b> viết rời.`,
          check: ask(
            'I’m thirsty. I want ___ cold.',
            'something',
            ['someone', 'somewhere', 'some'],
            'Khát thì muốn một thứ gì đó để uống, nên dùng đuôi -thing: something. Someone chỉ người, somewhere chỉ nơi chốn. Some đứng trước cold mà thiếu danh từ.',
          ),
        },
        {
          title: 'Some-, any-, no-',
          text: `Quy tắc giống some, any, no trước danh từ.
= Khẳng định: someone, something
= Có not hoặc câu hỏi: anyone, anything
> There is someone at the door. | Có ai đó ở cửa.
> I don’t know anyone here. | Tôi không quen ai ở đây.
> There is nothing in the box. | Trong hộp không có gì.
! I don’t know nothing. | Phủ định hai lần. Nói I don’t know anything, hoặc I know nothing.`,
          check: ask(
            'There isn’t ___ in the fridge. Let’s go to the market.',
            'anything',
            ['nothing', 'everyone', 'no one'],
            'Câu đã có isn’t nên dùng anything: không có gì cả. Nothing đi với isn’t là phủ định hai lần, muốn dùng nó phải nói There is nothing. Everyone và no one chỉ người.',
          ),
        },
        {
          title: 'Luôn đi với động từ số ít',
          text: `Everyone nghĩa là “mọi người” nhưng ngữ pháp là <b>số ít</b>.
= everyone / someone / nothing… + is / has / V-s
> Everyone is here. | Mọi người đều ở đây.
> Nobody likes this song. | Không ai thích bài này.
! Everyone are happy. | Dùng is: Everyone is happy.
Khi nhắc lại người đó, tiếng Anh thường dùng <b>they, their</b>:
> Someone has their phone on the table. | Ai đó để điện thoại trên bàn.`,
          check: ask(
            'Everybody ___ ready for the show.',
            'is',
            ['are', 'be', 'have'],
            'Everybody luôn là số ít trong ngữ pháp, dù nói về nhiều người, nên dùng is. Are là lỗi hay gặp vì nghĩ theo nghĩa “mọi người”. Muốn dùng are, bạn phải đổi sang all the people.',
          ),
        },
        {
          title: 'Tính từ và else đứng sau',
          text: `Bình thường tính từ đứng trước danh từ, nhưng với nhóm từ này thì đứng <b>sau</b>.
= something / anyone / nowhere + tính từ
> There is something strange here. | Có gì đó lạ ở đây.
! I want new something. | Đổi chỗ: I want something new.
<b>Else</b> (khác, nữa) cũng đứng sau:
> Ask someone else. | Hỏi người khác đi.
> Anything else? | Còn gì nữa không?`,
          check: ask(
            'Is there ___ on TV tonight?',
            'anything interesting',
            ['interesting anything', 'interesting thing any', 'anything interest'],
            'Tính từ interesting phải đứng sau anything. Đặt trước như với danh từ thường là sai. Interest là danh từ hoặc động từ, không phải tính từ mô tả “thú vị”.',
          ),
        },
        {
          title: 'Anyone “bất kỳ ai” và mời, xin',
          text: `Trong câu khẳng định, any- nghĩa là <b>bất kỳ</b>:
> Anyone can play this game. | Ai cũng chơi được trò này.
Khi mời hoặc xin, vẫn dùng <b>some-</b>:
> Would you like something to drink? | Bạn uống gì nhé?
Any- có not không làm chủ ngữ. Dùng <b>no-</b>:
! Anyone isn’t at home. | Nói No one is at home.
Phân biệt <b>every one</b> of (từng cái, từng người trong nhóm) với <b>everyone</b> (mọi người).`,
          check: ask(
            'Câu nào dịch đúng: “Không ai ở nhà cả.”',
            'No one is at home.',
            ['Anyone isn’t at home.', 'No one isn’t at home.', 'No one are at home.'],
            'Khi “không ai” làm chủ ngữ, tiếng Anh dùng no one với động từ khẳng định số ít is. Anyone không đứng đầu câu phủ định. No one isn’t phủ định hai lần.',
          ),
        },
      ],
      story: {
        title: 'Đêm mất điện',
        lines: [
          [
            'It is dark. There is <b>no one</b> near the big wheel.',
            'Trời tối. Không có ai gần vòng quay lớn.',
          ],
          ['Mai: Is there <b>anyone</b> here?', 'Mai: Có ai ở đây không?'],
          ['Nam: I can hear <b>something strange</b>.', 'Nam: Mình nghe thấy tiếng gì đó lạ lắm.'],
          [
            'Mai: I can’t see <b>anything</b>. Is <b>everything</b> OK?',
            'Mai: Mình không thấy gì cả. Mọi thứ ổn chứ?',
          ],
          ['Suddenly, there are lights <b>everywhere</b>!', 'Bỗng nhiên, khắp nơi đều có đèn!'],
          [
            '<b>Everyone is</b> behind the gate with a cake for Mai.',
            'Mọi người đang ở sau cánh cổng với chiếc bánh cho Mai.',
          ],
        ],
        checks: [
          ask(
            'Vì sao dùng “I can’t see anything” mà không dùng “nothing”?',
            'Vì can’t đã mang nghĩa phủ định.',
            [
              'Vì nothing chỉ dùng cho người.',
              'Vì trời tối nên không chắc chắn.',
              'Vì nothing không đứng sau động từ.',
            ],
            'Tiếng Anh chuẩn chỉ phủ định một lần trong một mệnh đề. Đã có can’t thì chọn anything. Nothing vẫn đứng sau động từ được khi câu không có not: I can see nothing.',
          ),
          ask(
            'Trong câu cuối, nếu đổi everyone thành “all my friends”, động từ đổi thế nào?',
            'is đổi thành are',
            ['is giữ nguyên', 'is đổi thành am', 'is đổi thành be'],
            'Everyone là số ít về ngữ pháp nên đi với is. All my friends là danh từ số nhiều nên phải dùng are, dù cả hai cùng chỉ một nhóm người.',
          ),
        ],
      },
      practice: [
        ask(
          'There is ___ at the door. Can you open it?',
          'someone',
          ['no one', 'anywhere', 'somewhere'],
          'Mở cửa cho ai đó, nên cần từ chỉ người: someone. No one cũng chỉ người nhưng nghĩa là không có ai, vậy thì không cần mở cửa. Somewhere và anywhere chỉ nơi chốn.',
        ),
        ask(
          'I can’t find my glasses ___.',
          'anywhere',
          ['nowhere', 'somewhere', 'anyone'],
          'Can’t đã phủ định nên dùng anywhere: không tìm thấy ở đâu cả. Nowhere sẽ thành phủ định hai lần. Anyone chỉ người, không chỉ nơi chốn.',
        ),
        ask(
          'Everyone ___ this song.',
          'loves',
          ['love', 'are love', 'loving'],
          'Everyone đi với động từ số ít nên love thêm -s. Dù nghĩa là “mọi người”, ngữ pháp vẫn coi là một. Loving đứng một mình không làm động từ chính được.',
        ),
        ask(
          'Is there ___ in the classroom? (hỏi về người)',
          'anyone',
          ['anything', 'everyone', 'anywhere'],
          'Câu hỏi bình thường về người dùng anyone. Anything hỏi về vật, anywhere hỏi về nơi chốn. Everyone nghĩa là mọi người, không đi sau is there.',
        ),
        ask(
          'Phần nào sai trong câu: “Everything in this shop are cheap.”',
          'are',
          ['Everything', 'in this shop', 'cheap'],
          'Everything là số ít nên động từ phải là is. Người học dễ nhầm vì nghĩa “mọi thứ” nghe như số nhiều. Cụm in this shop chỉ bổ sung nơi chốn, không ảnh hưởng đến động từ.',
        ),
        ask(
          'I’m bored. Let’s do ___.',
          'something new',
          ['new something', 'something newly', 'new thing some'],
          'Với something, tính từ đứng phía sau: something new. Trật tự new something theo thói quen đặt tính từ trước danh từ là sai. Newly là trạng từ, không mô tả something.',
        ),
        ask(
          'The box is empty. There is ___ in it.',
          'nothing',
          ['anything', 'no one', 'nowhere'],
          'Hộp rỗng nên không có gì, và động từ is ở dạng khẳng định, vì vậy dùng nothing. Anything cần isn’t. No one chỉ người.',
        ),
        ask(
          'Viết lại “There is nobody in the garden” mà không đổi nghĩa.',
          'There isn’t anybody in the garden.',
          [
            'There isn’t nobody in the garden.',
            'There is anybody in the garden.',
            'There isn’t somebody in the garden.',
          ],
          'Nobody bằng not anybody. Khi thêm not vào động từ, nobody phải đổi thành anybody. Isn’t nobody phủ định hai lần, còn is anybody thiếu not nên mất nghĩa phủ định.',
        ),
        ask(
          'This restaurant is full. Let’s eat ___.',
          'somewhere else',
          ['else somewhere', 'other somewhere', 'somewhere other'],
          'Else nghĩa là “khác” và luôn đứng sau somewhere. Other phải đứng trước một danh từ, ví dụ another place, nên không ghép với somewhere ở đây.',
        ),
        ask(
          'This game is very easy. ___ can play it.',
          'Anyone',
          ['No one', 'Someone', 'Nothing'],
          'Trò rất dễ nên bất kỳ ai cũng chơi được: anyone trong câu khẳng định. No one thì trái nghĩa. Someone chỉ nói có một người nào đó, không diễn tả ý “ai cũng”.',
        ),
        ask(
          'Câu nào đúng?',
          'Nobody knows the answer.',
          ['Nobody doesn’t know the answer.', 'Nobody know the answer.', 'Anybody doesn’t know the answer.'],
          'Nobody đã phủ định nên động từ giữ dạng khẳng định và chia số ít: knows. Thêm doesn’t là phủ định hai lần. Anybody không làm chủ ngữ của câu phủ định.',
        ),
        ask(
          'Khách đến nhà bạn. Bạn mời: “Would you like ___ to eat?”',
          'something',
          ['nothing', 'someone', 'everywhere'],
          'Khi mời, ta dùng something dù đó là câu hỏi, vì mong khách nhận lời. Nothing không hợp với lời mời. Someone chỉ người, còn everywhere chỉ nơi chốn.',
        ),
        ask(
          'Câu nào dịch đúng: “Mọi người trong lớp tôi đều thân thiện.”',
          'Everyone in my class is friendly.',
          [
            'Everyone in my class are friendly.',
            'Every people in my class is friendly.',
            'Everyone in my class friendly.',
          ],
          'Everyone đi với is. Every không ghép với people vì sau every phải là danh từ số ít, ví dụ every person. Bỏ is như tiếng Việt thì câu thiếu động từ.',
        ),
        ask(
          'Someone is on the phone. What do ___ want?',
          'they',
          ['someone', 'them', 'its'],
          'Khi nhắc lại someone mà chưa biết là nam hay nữ, tiếng Anh dùng they. Do cũng khớp với they. Them là dạng tân ngữ nên không đứng trước want làm chủ ngữ.',
        ),
      ],
      tip: 'Everyone là mọi người, nhưng động từ vẫn là số ít.',
    },
    {
      id: 'it-there-one',
      title: 'It, there và one',
      english: 'It, there, one, ones',
      goal: 'Bạn dùng đúng it và there làm chủ ngữ giả, dùng one, ones để khỏi lặp danh từ.',
      cards: [
        {
          title: 'It: chủ ngữ giả',
          text: `Câu tiếng Anh luôn cần chủ ngữ. Khi nói về thời tiết, giờ, ngày, khoảng cách, ta dùng <b>it</b>, dù nó không chỉ vật nào.
= It is + thời tiết / giờ / ngày / khoảng cách
> It is cold today. | Hôm nay trời lạnh.
> It’s ten o’clock. | Mười giờ rồi.
> It’s two kilometers to the park. | Đến công viên là hai cây số.
! Today is raining. | Nói It’s raining today.`,
          check: ask(
            '___ is very late. Let’s go home.',
            'It',
            ['There', 'This time', 'Now'],
            'Nói về giờ giấc thì chủ ngữ là it: It is very late. There is dùng để nói có cái gì đó. Now là trạng từ, dịch từ “bây giờ muộn rồi”, không làm chủ ngữ ở đây.',
          ),
        },
        {
          title: 'There is hay it is?',
          text: `<b>There is</b> giới thiệu: có cái gì ở đâu. <b>It is</b> nói rõ hơn về thứ đã nhắc đến.
= There is + danh từ mới → It is + thông tin thêm
> There is a café here. It is very small. | Ở đây có một quán cà phê. Quán rất nhỏ.
Số nhiều: There are… They are…
! It is a bank near here. (ý “có ngân hàng”) | Nói There is a bank near here.`,
          check: ask(
            '___ a new shop on our street. It is very big.',
            'There is',
            ['It is', 'It has', 'Has'],
            'Câu đầu giới thiệu cửa hàng lần đầu tiên, nghĩa là “có”, nên dùng there is. Câu sau mới dùng it để nói thêm. “It has” và “has” dịch từng chữ từ “có”, thiếu chủ ngữ đúng.',
          ),
        },
        {
          title: 'It is + tính từ + to V',
          text: `Khi muốn nói “làm việc gì đó thì dễ, khó, vui…”, tiếng Anh cho <b>it</b> đứng đầu, việc thật nằm phía sau.
= It is + tính từ + (for + người) + to + động từ
> It is easy to make this cake. | Làm bánh này dễ.
> It is hard for me to get up early. | Tôi khó dậy sớm.
! Is important to sleep well. | Thiếu it: It is important to sleep well.`,
          check: ask(
            'Câu nào dịch đúng: “Học tiếng Anh thì vui.”',
            'It is fun to learn English.',
            ['Is fun to learn English.', 'It is fun learn English.', 'There is fun to learn English.'],
            'Mẫu câu là it is, tính từ hoặc từ mô tả, rồi to và động từ. Bỏ it thì câu thiếu chủ ngữ, bỏ to thì learn không nối được với phần trước. There is chỉ dùng để nói “có”.',
          ),
        },
        {
          title: 'One và ones',
          text: `Dùng <b>one</b> (số ít) hoặc <b>ones</b> (số nhiều) để khỏi lặp lại danh từ <b>đếm được</b>.
= a / the / this + (tính từ) + one | tính từ + ones
> I want a red balloon and a blue one. | Tôi muốn một quả bóng đỏ và một quả xanh.
> The big shoes are his. The small ones are mine. | Giày to là của anh ấy. Giày nhỏ là của tôi.
! I don’t like cold milk. I like hot one. | Milk không đếm được, phải lặp lại: hot milk.`,
          check: ask(
            'These apples are bad. Can I have those green ___?',
            'ones',
            ['one', 'them', 'it'],
            'Thay cho apples, số nhiều, và có those đứng trước, nên dùng ones. One chỉ thay cho một quả. Them và it không đứng sau tính từ green được.',
          ),
        },
        {
          title: 'One hay it? Another, the other',
          text: `<b>It</b> là đúng vật đó. <b>One</b> là một cái cùng loại.
> I have a pen. It is blue. | Tôi có một cây bút. Nó màu xanh.
> I don’t have a pen. Do you have one? | Tôi không có bút. Bạn có cái nào không?
# Từ | Nghĩa
# another (one) | một cái khác, thêm một cái
# the other (one) | cái còn lại trong hai
# the others | những cái còn lại
! an another one | Another đã có an bên trong, không thêm nữa.`,
          check: ask(
            'I need an umbrella. Do you have ___?',
            'one',
            ['it', 'ones', 'them'],
            'Bạn cần một cái ô bất kỳ, chưa nói đến cái nào cụ thể, nên dùng one. It chỉ đúng khi cả hai đã biết chiếc ô đó. Ones và them là số nhiều.',
          ),
        },
      ],
      story: {
        title: 'Hai quả bóng bay',
        lines: [
          ['<b>It</b> is nine o’clock, and <b>it</b> is warm.', 'Chín giờ tối, và trời ấm.'],
          [
            '<b>There</b> is a balloon stall near the gate. <b>It</b> is very colorful.',
            'Có một quầy bóng bay gần cổng. Quầy rất nhiều màu.',
          ],
          [
            'Tom: I want a balloon. How much is the red <b>one</b>?',
            'Tom: Cháu muốn một quả bóng. Quả đỏ bao nhiêu tiền ạ?',
          ],
          [
            'Lan: Two dollars. The big <b>ones</b> are four dollars.',
            'Lan: Hai đô. Những quả to thì bốn đô.',
          ],
          [
            'Tom: <b>It</b> is hard to choose! OK, the red <b>one</b>, please.',
            'Tom: Khó chọn quá! Được rồi, cho cháu quả đỏ.',
          ],
          [
            'Lan: Oh no! <b>It</b> is up in the sky! Here is <b>another one</b>.',
            'Lan: Ôi không! Nó bay lên trời rồi! Đây là quả khác.',
          ],
        ],
        checks: [
          ask(
            'Trong câu “It is hard to choose”, it chỉ điều gì?',
            'Không chỉ vật nào, việc thật là “to choose”.',
            ['Quả bóng màu đỏ.', 'Quầy bóng bay.', 'Giá của quả bóng.'],
            'Đây là chủ ngữ giả đứng giữ chỗ, vì câu tiếng Anh phải có chủ ngữ. Điều khó là việc chọn, nằm ở phần to choose phía sau. Mẫu câu: It is, tính từ, to và động từ.',
          ),
          ask(
            'Vì sao Lan nói “the big ones” chứ không phải “the big one”?',
            'Vì Lan nói về nhiều quả bóng to.',
            ['Vì big luôn đi với ones.', 'Vì quả bóng có giá bốn đô.', 'Vì balloon không đếm được.'],
            'Ones thay cho danh từ số nhiều balloons, và động từ are cũng cho thấy điều đó. Tom chỉ hỏi một quả đỏ nên dùng one. Balloon đếm được nên mới dùng one, ones.',
          ),
        ],
      },
      practice: [
        ask(
          '___ is Monday today.',
          'It',
          ['There', 'Now', 'That day'],
          'Nói thứ, ngày thì dùng it làm chủ ngữ giả. There is chỉ dùng khi nói có người hoặc vật nào đó. Now là trạng từ nên không thay được chủ ngữ.',
        ),
        ask(
          '___ a lot of people at the park tonight.',
          'There are',
          ['It is', 'They are', 'Have'],
          'Câu nói “có nhiều người” nên dùng there are, vì people là số nhiều. They are nghĩa là họ là. Have đứng đầu câu dịch từng chữ từ “có”, thiếu chủ ngữ.',
        ),
        ask(
          'My phone is old. I want a new ___.',
          'one',
          ['it', 'ones', 'phones'],
          'One thay cho phone, danh từ đếm được số ít, và đứng được sau a new. It không đi sau a hoặc tính từ. Ones và phones là số nhiều nên không hợp với a.',
        ),
        ask(
          'Where is my bag? ___ is under the table.',
          'It',
          ['There', 'One', 'They'],
          'Người trả lời nói về đúng chiếc túi vừa nhắc đến nên dùng it. One là một cái túi bất kỳ. There is dùng để giới thiệu vật mới. They dành cho số nhiều.',
        ),
        ask(
          'Phần nào sai trong câu: “In my room has a big window.”',
          'has',
          ['In my room', 'a big', 'window'],
          'Muốn nói “ở đâu có cái gì”, tiếng Anh dùng there is: In my room there is a big window. In my room là cụm chỉ nơi chốn, không làm chủ ngữ cho has được.',
        ),
        ask(
          'It is important ___ enough water.',
          'to drink',
          ['drink', 'drinks', 'for drink'],
          'Mẫu câu là it is, tính từ, rồi to và động từ nguyên dạng, nên cần to drink. Thiếu to thì hai phần không nối được với nhau. For chỉ dùng trước người: for you to drink.',
        ),
        ask(
          'I don’t like these black shoes. I like the brown ___.',
          'ones',
          ['one', 'them', 'it'],
          'Shoes là số nhiều nên thay bằng ones. One chỉ thay cho danh từ số ít. Them và it không đứng sau the brown, vì chúng thay cho cả cụm danh từ.',
        ),
        ask(
          'Câu nào đúng?',
          'It’s three kilometers from here to the beach.',
          [
            'There three kilometers from here to the beach.',
            'From here to the beach is have three kilometers.',
            'Is three kilometers from here to the beach.',
          ],
          'Nói khoảng cách thì dùng chủ ngữ giả it. Bỏ it như tiếng Việt thì câu không có chủ ngữ. “Is have” ghép hai động từ với nhau, sai mẫu câu.',
        ),
        ask(
          'Hot tea or cold ___?',
          'tea',
          ['one', 'ones', 'it'],
          'Tea ở đây không đếm được nên không thay bằng one hoặc ones, phải lặp lại tea. It không đứng sau tính từ cold. One chỉ thay cho danh từ đếm được.',
        ),
        ask(
          'I have two sisters. One is a nurse, and ___ is a student.',
          'the other',
          ['another', 'other', 'the others'],
          'Có đúng hai người, đã nói một, nên người còn lại là the other. Another là một người khác trong nhóm chưa rõ số lượng. The others là số nhiều, không đi với is.',
        ),
        ask(
          'This cup is dirty. Can I have ___ one, please?',
          'another',
          ['an another', 'the others', 'others'],
          'Xin một cái cốc khác bất kỳ thì dùng another one. Another vốn là an ghép với other, nên thêm an nữa là thừa. Others đã là đại từ số nhiều, không đi với one.',
        ),
        ask(
          'Câu nào dịch đúng: “Trời nhiều gió.”',
          'It is windy.',
          ['The sky is windy.', 'There is windy.', 'Is windy.'],
          'Thời tiết dùng it, không dịch chữ “trời” thành the sky. There is cần danh từ, ví dụ there is a lot of wind, còn windy là tính từ. Câu không có it thì thiếu chủ ngữ.',
        ),
        ask(
          'Tom has a bike. ___ is new and very fast.',
          'It',
          ['One', 'There', 'Ones'],
          'Đại từ cần chỉ đúng chiếc xe của Tom vừa được nhắc đến, nên dùng it. One chỉ một chiếc xe bất kỳ cùng loại. There is mở đầu câu giới thiệu vật mới.',
        ),
        ask(
          'Vì sao câu “Is difficult to find a taxi” sai?',
          'Vì câu thiếu chủ ngữ it.',
          [
            'Vì phải bỏ to trước find.',
            'Vì phải dùng there thay cho it.',
            'Vì difficult phải đứng cuối câu.',
          ],
          'Tiếng Việt nói “khó tìm taxi” không cần chủ ngữ, nhưng câu tiếng Anh thì cần: It is difficult to find a taxi. Phần to find đúng, vì đó là việc thật được nhắc đến.',
        ),
      ],
      tip: 'Đúng vật đó thì it, một cái cùng loại thì one, có gì ở đâu thì there is.',
    },
  ],
});
