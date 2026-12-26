/* A.IV: Mạo từ */
defineChapter('foundations', {
  id: 'articles',
  title: 'Mạo từ',
  blurb: 'A, an, the, hay không cần gì cả.',
  lessons: [
    {
      id: 'a-an',
      title: 'A và an',
      english: 'Indefinite articles',
      goal: 'Bạn biết khi nào danh từ cần a hoặc an và chọn đúng theo âm.',
      cards: [
        {
          title: 'Mạo từ là gì?',
          text: `<b>Mạo từ</b> là từ nhỏ đứng trước danh từ (từ gọi tên người, vật). Tiếng Anh có a, an và the.
<b>A / an</b> nghĩa là “một”, dùng khi nói đến một vật bất kỳ, người nghe chưa biết là vật nào.
= a / an + danh từ đếm được số ít
> I have a dog. | Mình có một con chó.
Tiếng Việt có thể bỏ “một”, tiếng Anh thì không:
! She is teacher. | Cô ấy là giáo viên: She is a teacher.`,
          check: ask(
            'My brother is ___.',
            'a driver',
            ['driver', 'a drivers', 'an driver'],
            'Driver là danh từ đếm được, số ít, nên khi nói nghề phải có a. Tiếng Việt nói “là tài xế” không có “một” nên dễ quên. An chỉ đứng trước nguyên âm, còn drivers là số nhiều.',
          ),
        },
        {
          title: 'A hay an? Hãy nghe âm',
          text: `= a + âm phụ âm
= an + âm nguyên âm
<b>Nguyên âm</b> thường được viết bằng a, e, i, o, u.
# a | an
# a book | an apple
# a car | an egg
# a ticket | an orange
> There is an old man at the gate. | Ở cổng có một ông cụ.
Nhìn từ đứng <b>ngay sau</b> mạo từ, không nhất thiết là danh từ: an apple, nhưng a red apple.`,
          check: ask(
            'She has ___ umbrella.',
            'an',
            ['a', 'two', 'many'],
            'Umbrella bắt đầu bằng âm nguyên âm, nên dùng an để đọc nối cho dễ. A chỉ đứng trước âm phụ âm. Two và many cần danh từ số nhiều, mà umbrella không có -s.',
          ),
        },
        {
          title: 'Chữ viết đánh lừa',
          text: `Quy tắc dựa vào <b>âm đọc</b>, không dựa vào chữ viết.
# Cách viết | Lý do
# an hour, an honest man | h câm, không đọc
# a house, a hotel | h có đọc
# a university, a uniform | u đọc như “you”
# a one-way ticket | o đọc như “w”
# an umbrella, an uncle | u là nguyên âm
Với chữ viết tắt cũng nghe âm đầu: an MP3 file, vì M đọc là “em”.
! a hour | Đúng: an hour.`,
          check: ask(
            'The film is ___ hour long.',
            'an',
            ['a', 'two', 'some'],
            'Chữ h trong hour là âm câm, nên từ này bắt đầu bằng âm nguyên âm và đi với an. Nhìn chữ h rồi chọn a là lỗi hay gặp. Two cần số nhiều hours.',
          ),
        },
        {
          title: 'Dùng a / an khi nào?',
          text: `- Nghề nghiệp: He is an engineer.
- Nhắc đến lần đầu: I see a cat.
- Sau there is, have: There is a bank here.
- Cảm thán với what: What a nice day!
- “Mỗi, một”: twice a day (hai lần mỗi ngày)
- Vài con số: a hundred (một trăm), a thousand (một nghìn)
> I work six days a week. | Mình làm việc sáu ngày mỗi tuần.
! What nice day! | Day là số ít đếm được: What a nice day!`,
          check: ask(
            'Chọn câu dịch đúng: “Tôi tập thể dục ba lần một tuần.”',
            'I exercise three times a week.',
            [
              'I exercise three times week.',
              'I exercise three times an week.',
              'I exercise a three times week.',
            ],
            'A week ở đây nghĩa là “mỗi tuần”, và a đứng ngay trước week. Week bắt đầu bằng âm phụ âm nên không dùng an. Bỏ a hoặc đưa a lên trước three đều sai.',
          ),
        },
        {
          title: 'Khi nào KHÔNG dùng a / an?',
          text: `Không dùng a / an với:
- Danh từ số nhiều: dogs, tickets
- Danh từ không đếm được: water, money, advice
- Cụm đã có my, this, Tom’s
! a friends | Bỏ -s hoặc bỏ a: a friend / friends.
! I need a money. | Money không đếm được: I need money.
! He is a my friend. | Đã có my: He is my friend.
Tính từ đứng một mình sau be cũng không có a:
! She is a tall. | Đúng: She is tall.`,
          check: ask(
            'Phần nào sai trong câu: “My sister has a long hair.”',
            'a',
            ['My sister', 'has', 'long'],
            'Hair nghĩa là mái tóc nói chung, không đếm được, nên không đi với a: “My sister has long hair.” Tiếng Việt nói “một mái tóc dài” khiến người học hay thêm a. A hair chỉ một sợi tóc.',
          ),
        },
      ],
      story: {
        title: 'Quầy quà tặng',
        lines: [
          ['Anna has <b>a</b> small shop at the park.', 'Anna có một cửa hàng nhỏ ở công viên.'],
          ['She is <b>an</b> artist.', 'Cô ấy là họa sĩ.'],
          ['There is <b>an</b> old clock on the wall.', 'Trên tường có một chiếc đồng hồ cũ.'],
          ['Nam wants <b>a</b> toy and <b>an</b> ice cream.', 'Nam muốn một món đồ chơi và một cây kem.'],
          ['He has <b>an</b> hour before the show.', 'Cậu ấy có một tiếng trước buổi diễn.'],
          ['What <b>a</b> lovely shop!', 'Cửa hàng dễ thương quá!'],
        ],
        checks: [
          ask(
            'Vì sao viết “<b>an</b> old clock” dù clock bắt đầu bằng c?',
            'Vì từ đứng ngay sau mạo từ là old, bắt đầu bằng nguyên âm',
            ['Vì clock là danh từ đặc biệt', 'Vì đồng hồ này cũ', 'Vì câu có there is'],
            'A hay an phụ thuộc vào âm ngay sau nó, ở đây là old. Bỏ old đi thì phải đổi lại thành a clock. Nghĩa của tính từ hay there is không ảnh hưởng đến lựa chọn này.',
          ),
          ask(
            'Vì sao câu “She is an artist.” cần <b>an</b>?',
            'Vì nói nghề của một người phải có a hoặc an',
            ['Vì artist là số nhiều', 'Vì Anna là tên riêng', 'Vì sau is luôn phải có an'],
            'Artist đếm được, số ít, nên cần mạo từ, và vì bắt đầu bằng nguyên âm nên là an. Sau is không phải lúc nào cũng có mạo từ: “She is happy” thì không có.',
          ),
        ],
      },
      practice: [
        ask(
          'I want ___ banana.',
          'a',
          ['an', 'two', 'many'],
          'Banana bắt đầu bằng âm phụ âm b và ở số ít, nên dùng a. An dành cho từ bắt đầu bằng nguyên âm. Two và many cần số nhiều bananas.',
        ),
        ask(
          'There is ___ egg on the plate.',
          'an',
          ['a', 'three', 'eight'],
          'Egg bắt đầu bằng nguyên âm e nên đi với an. There is và danh từ không có -s cho thấy chỉ có một quả, vì vậy three và eight không hợp.',
        ),
        ask(
          'Cụm nào đúng?',
          'a uniform',
          ['an uniform', 'a uniforms', 'an uniforms'],
          'Uniform (đồng phục) viết bằng u nhưng đọc như “you”, tức là bắt đầu bằng phụ âm, nên dùng a. Uniforms là số nhiều nên không đi với cả a lẫn an.',
        ),
        ask(
          'Chọn câu dịch đúng: “Bố tôi là kỹ sư.”',
          'My father is an engineer.',
          ['My father is engineer.', 'My father is a engineer.', 'My father an engineer.'],
          'Nói nghề phải có mạo từ, và engineer bắt đầu bằng nguyên âm nên dùng an. Bỏ an là lỗi dịch từng chữ. Câu cuối có an nhưng lại thiếu động từ is.',
        ),
        ask(
          'It is ___ easy question.',
          'an',
          ['a', 'two', 'many'],
          'Từ ngay sau chỗ trống là easy, bắt đầu bằng nguyên âm, nên dùng an. Nếu bỏ easy, bạn sẽ nói a question. Hãy nhìn từ đứng sát mạo từ, không nhìn danh từ ở xa.',
        ),
        ask(
          'Phần nào sai trong câu: “I need a water, a cup and a spoon.”',
          'a water',
          ['I need', 'a cup', 'a spoon'],
          'Trong quy tắc chung, water không đếm được nên không đi với a. Có thể nói some water hoặc a glass of water. Cup và spoon đếm được từng cái nên có a là đúng.',
        ),
        ask(
          'He is ___ honest man.',
          'an',
          ['a', 'two', 'very'],
          'Chữ h trong honest không được đọc, nên từ này bắt đầu bằng âm nguyên âm và đi với an. Man là số ít nên không dùng two. Dùng very mà không có mạo từ thì cụm danh từ bị thiếu.',
        ),
        ask(
          'Câu nào đúng?',
          'She is beautiful.',
          ['She is a beautiful.', 'She is an beautiful.', 'She beautiful.'],
          'Beautiful là tính từ đứng một mình, không có danh từ phía sau, nên không có mạo từ. Nếu thêm danh từ thì mới cần a: a beautiful girl. Câu cuối thiếu is.',
        ),
        ask(
          'What ___ big wheel!',
          'a',
          ['an', 'is', 'are'],
          'Câu cảm thán theo mẫu what + a + tính từ + danh từ số ít. Từ ngay sau là big, bắt đầu bằng phụ âm, nên dùng a. Is và are không chen vào giữa what và cụm danh từ này.',
        ),
        ask(
          'Take this medicine twice ___ day.',
          'a',
          ['an', 'one of', 'every of'],
          'Twice a day nghĩa là hai lần mỗi ngày, a ở đây mang nghĩa “mỗi”. Day bắt đầu bằng phụ âm nên không dùng an. Tiếng Anh không nói every of day.',
        ),
        ask(
          'Phần nào sai trong câu: “Tom has a red car and a apple tree.”',
          'a apple tree',
          ['Tom', 'has', 'a red car'],
          'Từ ngay sau mạo từ là apple, bắt đầu bằng nguyên âm, nên phải viết an apple tree. A red car đúng vì red bắt đầu bằng phụ âm. Tom đi với has cũng đúng.',
        ),
        ask(
          'Điền hai từ: “She wants ___ university near ___ airport.”',
          'a / an',
          ['an / an', 'an / a', 'a / a'],
          'University đọc bắt đầu như “you”, một phụ âm, nên dùng a. Airport bắt đầu bằng âm nguyên âm nên dùng an. Đừng để chữ u ở đầu university đánh lừa.',
        ),
        ask(
          'Vì sao câu “They are a students.” sai?',
          'Vì students là số nhiều nên không đi với a',
          [
            'Vì phải dùng an trước students',
            'Vì students không đếm được',
            'Vì sau are không được có danh từ',
          ],
          'A nghĩa là “một” nên chỉ đi với số ít. Nói về nhiều người thì bỏ a: “They are students.” Students đếm được, và sau are vẫn có thể là danh từ.',
        ),
        ask(
          'Câu nào đúng?',
          'I have an old bike and a new car.',
          [
            'I have a old bike and a new car.',
            'I have old bike and new car.',
            'I have an old bike and an new car.',
          ],
          'Old bắt đầu bằng nguyên âm nên đi với an, new bắt đầu bằng phụ âm nên đi với a. Bike và car là số ít đếm được, vì vậy không thể bỏ mạo từ.',
        ),
      ],
      tip: 'Một vật đếm được luôn cần “áo khoác”: a, an, the, my... Đừng để nó đứng trần.',
    },
    {
      id: 'the',
      title: 'Mạo từ the',
      english: 'Definite article',
      goal: 'Bạn dùng the khi cả hai người đều biết đang nói về vật nào.',
      cards: [
        {
          title: 'The: vật đã xác định',
          text: `Dùng <b>the</b> khi người nói và người nghe đều biết đó là vật <b>nào</b>. Tiếng Việt thường nói “cái... đó” hoặc không nói gì.
# a / an | the
# một vật bất kỳ | đúng vật đó
# người nghe chưa biết | người nghe đã biết
> I want a book. | Mình muốn một quyển sách. (quyển nào cũng được)
> The book is on the table. | Quyển sách ở trên bàn. (quyển ta đã biết)`,
          check: ask(
            'Trong nhà chỉ có một nhà bếp. Mẹ nói: “Your bag is in ___ kitchen.”',
            'the',
            ['a', 'an', 'one'],
            'Cả hai mẹ con đều biết đó là nhà bếp nào, nên dùng the. A sẽ khiến người nghe hiểu là một nhà bếp nào đó không rõ. An còn sai vì kitchen bắt đầu bằng phụ âm.',
          ),
        },
        {
          title: 'Lần đầu a, lần sau the',
          text: `= lần đầu: a / an + danh từ
= từ lần hai: the + danh từ
> There is a cat in the garden. The cat is black. | Trong vườn có một con mèo. Con mèo màu đen.
The dùng được với <b>mọi</b> loại danh từ:
# Loại | Ví dụ
# số ít | the ticket
# số nhiều | the tickets
# không đếm được | the water
The không đổi dạng, dù đi với số ít hay số nhiều.`,
          check: ask(
            'I have a dog and a cat. ___ dog is brown.',
            'The',
            ['A', 'An', 'Two'],
            'Con chó đã được nhắc ở câu trước, nên lần này dùng the để chỉ đúng con đó. Dùng a sẽ nghe như một con chó khác. Two cần số nhiều dogs.',
          ),
        },
        {
          title: 'Có phần nói rõ phía sau',
          text: `Khi phần sau danh từ cho biết rõ vật nào, dùng the ngay cả ở lần đầu:
= the + danh từ + of / in / with ...
> the door of the car | cửa của chiếc xe
> The girl in the red coat is Lan. | Cô gái mặc áo khoác đỏ là Lan.
Tình huống cũng có thể làm rõ:
> Close the door, please. | Đóng cửa giúp mình. (cửa phòng này)
! Name of my school is long. | Đúng: The name of my school is long.`,
          check: ask(
            '___ capital of Vietnam is Hanoi.',
            'The',
            ['A', 'An', 'Some'],
            'Phần of Vietnam cho biết rõ là thủ đô nào, và mỗi nước chỉ có một thủ đô, nên dùng the. A sẽ có nghĩa “một trong nhiều thủ đô”. Some không hợp với danh từ số ít đếm được này.',
          ),
        },
        {
          title: 'Những vật chỉ có một',
          text: `Dùng the với những thứ duy nhất, ai cũng biết:
- the sun (mặt trời), the moon, the sky, the world, the internet
Và trước các từ chỉ thứ tự hoặc duy nhất:
- the first, the second, the last, the same, the only
- so sánh nhất: the biggest, the best (học kỹ ở phần C)
> The moon is bright tonight. | Tối nay trăng sáng.
> Lan is the first person here. | Lan là người đầu tiên ở đây.
! same colour | Đúng: the same colour.`,
          check: ask(
            'My sister and I go to ___ school.',
            'the same',
            ['same', 'a same', 'same the'],
            'Same (cùng, giống) luôn đi với the: the same school. Bỏ the là lỗi thường gặp vì tiếng Việt nói “cùng trường”. A same không tồn tại, và the phải đứng trước same.',
          ),
        },
        {
          title: 'Cả nhóm, và lỗi hay gặp',
          text: `The + tính từ chỉ cả nhóm người, động từ chia số nhiều:
> The rich are not always happy. | Người giàu không phải lúc nào cũng vui.
The + tên họ số nhiều chỉ cả gia đình: the Kellys.
Lỗi hay gặp:
! the my phone | Đã có my thì bỏ the: my phone.
! The dogs are clever animals. | Nói chung về loài thì bỏ the: Dogs are clever animals. Bài sau sẽ học kỹ.`,
          check: ask(
            'Câu nào đúng?',
            'The old need our help.',
            ['The old needs our help.', 'Old need our help.', 'The olds need our help.'],
            'The old nghĩa là “những người già”, chỉ cả nhóm nên động từ là số nhiều: need. Old là tính từ nên không thêm -s. Bỏ the thì cụm này không còn chỉ người.',
          ),
        },
      ],
      story: {
        title: 'Chiếc vòng quay cũ',
        lines: [
          ['There is <b>a</b> big wheel in <b>the</b> park.', 'Trong công viên có một chiếc vòng quay lớn.'],
          ['<b>The</b> wheel is very old.', 'Chiếc vòng quay ấy rất cũ.'],
          ['<b>The</b> lights on <b>the</b> wheel are gold.', 'Đèn trên vòng quay màu vàng kim.'],
          ['Mai and Nam are <b>the</b> first people in line.', 'Mai và Nam là những người đứng đầu hàng.'],
          ['They look at <b>the</b> moon and <b>the</b> sky.', 'Họ ngắm trăng và bầu trời.'],
          [
            'Nam has <b>a</b> camera. <b>The</b> camera is new.',
            'Nam có một chiếc máy ảnh. Máy ảnh còn mới.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu đầu dùng “<b>a</b> big wheel” nhưng câu sau dùng “<b>the</b> wheel”?',
            'Vì lần đầu mới giới thiệu, lần sau người nghe đã biết',
            ['Vì có hai vòng quay khác nhau', 'Vì câu sau không có tính từ big', 'Vì the lịch sự hơn a'],
            'Lần đầu nhắc đến một vật, ta dùng a. Sau đó người nghe biết vật nào rồi nên dùng the. Nếu câu sau vẫn dùng a, người đọc sẽ tưởng là một vòng quay khác.',
          ),
          ask(
            'Vì sao dùng “<b>the</b> moon” ngay lần đầu nhắc đến?',
            'Vì chỉ có một mặt trăng mà ai cũng biết',
            ['Vì moon là danh từ số nhiều', 'Vì trước moon có look at', 'Vì mặt trăng ở rất xa'],
            'Vật duy nhất như the sun, the moon, the sky thì người nghe luôn biết là vật nào, nên không cần giới thiệu bằng a. Moon là số ít, và look at không quyết định mạo từ.',
          ),
        ],
      },
      practice: [
        ask(
          '___ sun is very hot today.',
          'The',
          ['A', 'An', 'Two'],
          'Mặt trời là vật duy nhất mà ai cũng biết, nên đi với the. A sun nghe như một trong nhiều mặt trời. An sai cả về âm, vì sun bắt đầu bằng phụ âm.',
        ),
        ask(
          'I have a bag. ___ bag is blue.',
          'The',
          ['A', 'An', 'One of'],
          'Chiếc túi đã nhắc ở câu trước, nên lần hai dùng the. A bag sẽ khiến người nghe nghĩ đến chiếc túi khác. One of phải đi với một nhóm nhiều vật.',
        ),
        ask(
          'Bạn đang ở trong phòng có một cửa sổ. “It’s cold. Please close ___ window.”',
          'the',
          ['a', 'an', 'two'],
          'Người nghe biết ngay đó là cửa sổ của phòng này, nên dùng the. A window có nghĩa là cửa sổ nào cũng được, không hợp vì phòng chỉ có một. Two cần số nhiều.',
        ),
        ask(
          'Bạn vào tiệm, chưa chọn quyển vở nào. “I want ___ notebook, please.”',
          'a',
          ['the', 'an', 'many'],
          'Bạn cần một quyển bất kỳ và người bán chưa biết quyển nào, nên dùng a. The chỉ hợp khi cả hai cùng biết một quyển cụ thể. Notebook bắt đầu bằng phụ âm nên không dùng an.',
        ),
        ask(
          'Phần nào sai trong câu: “Name of this song is beautiful.”',
          'Name',
          ['of this song', 'is', 'beautiful'],
          'Of this song cho biết rõ là tên nào, nên phải viết “The name of this song”. Name đếm được, số ít, nên cũng không thể đứng trần. Is và beautiful dùng đúng.',
        ),
        ask(
          'Tom and I live on ___ street.',
          'the same',
          ['same', 'a same', 'same the'],
          'Trước same luôn có the: the same street. Tiếng Việt nói “cùng một con đường” nên nhiều người viết a same hoặc bỏ mạo từ. Mỗi cụm cũng chỉ có một mạo từ.',
        ),
        ask(
          'Câu nào đúng?',
          'The boy in the photo is my brother.',
          [
            'Boy in the photo is my brother.',
            'An boy in the photo is my brother.',
            'The boy in the photo are my brother.',
          ],
          'In the photo cho biết rõ là cậu bé nào, nên dùng the boy. Boy là số ít đếm được nên không thể bỏ mạo từ. Chủ ngữ là một người, vì vậy động từ là is.',
        ),
        ask(
          'Today is ___ day of school. Tomorrow the holiday starts.',
          'the last',
          ['last', 'a last', 'an last'],
          'Last ở đây nghĩa là “cuối cùng”, chỉ có một ngày như vậy, nên phải có the. Bỏ the là lỗi dịch từ “ngày cuối”. A và an không hợp với một ngày duy nhất đã rõ.',
        ),
        ask(
          'Điền hai từ: “There is ___ letter for you. ___ letter is from Anna.”',
          'a / The',
          ['the / A', 'a / A', 'an / The'],
          'Lần đầu báo có một lá thư nên dùng a. Lần sau cả hai đã biết lá thư đó nên dùng the. Letter bắt đầu bằng phụ âm, vì vậy an không đúng.',
        ),
        ask(
          'Phần nào sai trong câu: “The my teacher is in the classroom.”',
          'The ở đầu câu',
          ['my', 'is', 'in the classroom'],
          'My và the đều là từ hạn định, mỗi cụm chỉ có một từ như vậy. Câu đúng là “My teacher is in the classroom.” The trước classroom thì đúng, vì đó là lớp đã biết.',
        ),
        ask(
          'The young ___ music and games.',
          'like',
          ['likes', 'is like', 'liking'],
          'The young nghĩa là “những người trẻ”, chỉ cả nhóm, nên động từ ở số nhiều và không thêm -s. Likes dành cho một người. Không đặt is trước động từ thường like.',
        ),
        ask(
          'Vì sao dùng the trong “the water in this bottle”?',
          'Vì in this bottle cho biết rõ là nước nào',
          ['Vì water là số nhiều', 'Vì danh từ không đếm được luôn cần the', 'Vì the thay cho a trước water'],
          'Phần phía sau xác định đúng phần nước trong chai này, nên cần the. Khi nói nước chung chung thì không có mạo từ: “I drink water.” Water không đếm được nên cũng không có a.',
        ),
        ask(
          'Hai câu “I need a pen.” và “I need the pen.” khác nhau thế nào?',
          'Câu đầu cần bút nào cũng được, câu sau cần đúng chiếc đã biết',
          [
            'Câu đầu cần một chiếc, câu sau cần nhiều chiếc',
            'Câu đầu lịch sự hơn câu sau',
            'Hai câu cùng một nghĩa',
          ],
          'A chỉ một vật bất kỳ, the chỉ vật mà cả hai người đều biết. Cả hai câu đều nói một chiếc bút, vì pen không có -s. Lịch sự hay không do từ khác như please.',
        ),
        ask(
          'Chọn câu dịch đúng: “Cô ấy là người duy nhất ở đây.”',
          'She is the only person here.',
          ['She is only person here.', 'She is an only person here.', 'She is only the person here.'],
          'Only với nghĩa “duy nhất” cần the đứng trước: the only person. Bỏ the thì person thiếu từ hạn định. Đặt the sau only làm câu đổi nghĩa và không tự nhiên.',
        ),
      ],
      tip: 'Hỏi “cái nào?”: người nghe trả lời được thì dùng the, chưa trả lời được thì dùng a.',
    },
    {
      id: 'zero-article',
      title: 'Khi không dùng mạo từ',
      english: 'Zero article',
      goal: 'Bạn biết khi nào để danh từ đứng một mình, không a, an, the.',
      cards: [
        {
          title: 'Nói chung thì không mạo từ',
          text: `Khi nói về <b>cả loại</b>, <b>nói chung</b>, danh từ số nhiều và danh từ không đếm được đứng một mình.
= danh từ số nhiều / không đếm được + V
> Cats like fish. | Mèo thích cá. (mèo nói chung)
> Water is important. | Nước rất quan trọng.
! The life is beautiful. | Cuộc sống nói chung: Life is beautiful.
Tiếng Việt cũng không thêm từ nào ở đây, nên bạn cứ yên tâm bỏ the.`,
          check: ask(
            'Chọn câu dịch đúng: “Trẻ con thích đồ chơi.” (nói chung)',
            'Children like toys.',
            ['The children like the toys.', 'Child like toy.', 'A children like toys.'],
            'Nói chung về mọi trẻ em và mọi đồ chơi thì dùng số nhiều, không mạo từ. Có the thì câu chỉ nói về một nhóm trẻ cụ thể. Child và toy số ít không đứng trần được.',
          ),
        },
        {
          title: 'Nói chung hay cụ thể?',
          text: `Cùng một từ, có the hay không sẽ đổi nghĩa:
# Nói chung | Cụ thể
# I like music. | The music here is loud.
# Books are useful. | The books on my desk are old.
# Coffee is hot. | The coffee you have is cold.
> I love flowers. | Mình yêu hoa. (mọi loài hoa)
> The flowers in this garden are red. | Hoa trong vườn này màu đỏ.
Hãy hỏi: tất cả, hay chỉ những cái này?`,
          check: ask(
            '___ in this glass is dirty.',
            'The water',
            ['Water', 'A water', 'Waters'],
            'In this glass cho biết rõ là phần nước nào, nên cần the. Water đứng trần là nói về nước nói chung. Water không đếm được nên không có a hay -s.',
          ),
        },
        {
          title: 'Bữa ăn, môn học, ngôn ngữ',
          text: `Không dùng mạo từ trước:
- Bữa ăn: breakfast, lunch, dinner
- Môn học, ngôn ngữ: maths, history, English
- Môn thể thao, trò chơi: football, chess
- Ngày, tháng: Monday, July
> I have breakfast at seven. | Mình ăn sáng lúc bảy giờ.
> She studies English. | Cô ấy học tiếng Anh.
! We play the football. | Bỏ the: We play football.
Nhưng có tính từ thì bữa ăn cần a: a big breakfast.`,
          check: ask(
            'They play ___ every Sunday.',
            'football',
            ['the football', 'a football', 'an football'],
            'Tên môn thể thao đứng sau play không có mạo từ. A football là “một quả bóng”, không phải môn chơi. Người học hay thêm the vì nhớ nhầm sang nhạc cụ.',
          ),
        },
        {
          title: 'Cụm cố định không có the',
          text: `= at / to / in + danh từ (không the)
- at home, at work, at school, at night
- go to school, go to work, go to bed
- by bus, by car, by train; on foot
> I go to work by bus. | Mình đi làm bằng xe buýt.
> The children are in bed. | Bọn trẻ đang nằm trên giường (để ngủ).
! I go to home. | Home đi thẳng sau go: I go home.
! I go by the bus. | Bỏ the: I go by bus.`,
          check: ask(
            'Câu nào đúng?',
            'He goes to work by train.',
            ['He goes to the work by train.', 'He goes to work by the train.', 'He goes to work by a train.'],
            'Go to work và by train đều là cụm cố định, không có mạo từ. Muốn dùng mạo từ thì phải đổi cấu trúc, ví dụ on the train. Vì vậy chỉ cần thêm the hay a là câu sai.',
          ),
        },
        {
          title: 'Bảng chọn nhanh và lỗi',
          text: `# Danh từ | Nói chung | Cụ thể
# số ít đếm được | a dog | the dog
# số nhiều | dogs | the dogs
# không đếm được | milk | the milk
Danh từ đếm được số ít <b>không bao giờ</b> đứng trần:
! I have dog. | Đúng: I have a dog.
Tên người, tên thành phố cũng không có the:
! The Mai is from the Hue. | Đúng: Mai is from Hue.
! I like the cats very much, all cats. | Nói chung: I like cats.`,
          check: ask(
            'Danh từ nào có thể đứng một mình trong câu “I need ___.”?',
            'money',
            ['ticket', 'chair', 'umbrella'],
            'Money không đếm được nên đứng một mình được: “I need money.” Ticket, chair, umbrella đều đếm được và ở số ít, nên phải có a, an, the, my hoặc từ tương tự.',
          ),
        },
      ],
      story: {
        title: 'Một ngày của Lan',
        lines: [
          ['Lan has <b>breakfast</b> at six.', 'Lan ăn sáng lúc sáu giờ.'],
          ['She goes to <b>work</b> by <b>bus</b>.', 'Cô ấy đi làm bằng xe buýt.'],
          ['She sells <b>drinks</b> at the park.', 'Cô ấy bán đồ uống ở công viên.'],
          ['<b>Children</b> love <b>juice</b>.', 'Trẻ con rất thích nước ép.'],
          ['<b>The juice</b> at her stall is fresh.', 'Nước ép ở quầy của cô ấy rất tươi.'],
          ['She is at <b>home</b> at ten.', 'Mười giờ cô ấy có mặt ở nhà.'],
        ],
        checks: [
          ask(
            'Vì sao “Children love <b>juice</b>” không có the, còn “<b>The juice</b> at her stall” thì có?',
            'Vì câu đầu nói nước ép nói chung, câu sau nói nước ép ở một quầy cụ thể',
            [
              'Vì câu đầu có động từ love',
              'Vì đứng đầu câu thì phải có the',
              'Vì juice ở câu sau là số nhiều',
            ],
            'Phần at her stall xác định rõ là nước ép nào, nên cần the. Khi nói về nước ép nói chung thì để trần. Children cũng đứng đầu câu mà không có the, nên vị trí không quyết định.',
          ),
          ask(
            'Nếu đổi “by <b>bus</b>” thành “by <b>the bus</b>”, câu sẽ thế nào?',
            'Sai, vì by + phương tiện không có mạo từ',
            ['Đúng và cùng nghĩa', 'Đúng, nhưng nói về nhiều xe buýt', 'Sai, vì phải dùng by a bus'],
            'Khi nói cách đi lại, by đi thẳng với tên phương tiện: by bus, by car, by train. Cả the và a đều không dùng ở đây. Nếu muốn có the, người ta nói on the bus.',
          ),
        ],
      },
      practice: [
        ask(
          'I have ___ at twelve o’clock every day.',
          'lunch',
          ['the lunch', 'a lunch', 'an lunch'],
          'Tên bữa ăn dùng theo nghĩa thông thường không có mạo từ: have lunch. A chỉ xuất hiện khi có tính từ, như a big lunch. The dùng khi nói về một bữa cụ thể.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi thích chó.” (mọi con chó)',
          'I like dogs.',
          ['I like the dogs.', 'I like dog.', 'I like a dogs.'],
          'Nói chung về cả loài thì dùng số nhiều không mạo từ. The dogs là những con chó cụ thể mà người nghe đã biết. Dog số ít không đứng trần, và a không đi với số nhiều.',
        ),
        ask(
          'She goes to school by ___.',
          'bike',
          ['the bike', 'a bike', 'bikes the'],
          'Sau by chỉ phương tiện, danh từ đứng một mình ở số ít: by bike, by bus, by car. Tiếng Việt nói “bằng xe đạp” cũng không có “một”, nên bạn chỉ cần dịch thẳng.',
        ),
        ask(
          'Phần nào sai trong câu: “My sister studies the history at school.”',
          'the',
          ['studies', 'at school', 'My sister'],
          'Tên môn học không có mạo từ: “My sister studies history at school.” At school cũng là cụm cố định không có the. My sister là một người nên động từ studies đúng.',
        ),
        ask(
          '___ is good for you. (nói chung)',
          'Fruit',
          ['The fruit', 'A fruit', 'Fruits is'],
          'Nói chung về trái cây thì dùng danh từ không đếm được, không mạo từ. The fruit là phần trái cây cụ thể nào đó. A fruit chỉ một loại quả, còn “Fruits is” làm câu có hai động từ.',
        ),
        ask(
          'Câu nào đúng?',
          'I go home at six.',
          ['I go to home at six.', 'I go to the home at six.', 'I go the home at six.'],
          'Home sau go là trạng từ nghĩa là “về nhà”, nên không cần to hay the. So sánh với go to work, go to school vẫn có to. Go to home là lỗi rất phổ biến.',
        ),
        ask(
          'Bạn chỉ vào một cái kệ: “___ on this shelf are new.”',
          'The books',
          ['Books', 'A books', 'Book'],
          'On this shelf cho biết rõ là những quyển sách nào, nên cần the. Books đứng trần nói về sách nói chung, không hợp với một kệ cụ thể. Are cần danh từ số nhiều.',
        ),
        ask(
          'Mai speaks ___ very well.',
          'English',
          ['the English', 'an English', 'a English'],
          'Tên ngôn ngữ đứng một mình, không mạo từ: speak English, study Chinese. The English lại có nghĩa là “người Anh”. An English phải có danh từ phía sau, như an English book.',
        ),
        ask(
          'Phần nào sai trong câu: “He is student and he likes music.”',
          'student',
          ['he likes', 'music', 'and'],
          'Student đếm được, số ít, nên phải có a: “He is a student”. Music không đếm được và nói chung nên đứng trần là đúng. Đừng nghĩ danh từ nào cũng bỏ mạo từ được.',
        ),
        ask(
          'The children are tired. They want to go to ___ and sleep.',
          'bed',
          ['the beds', 'a bed', 'the bed of'],
          'Go to bed là cụm cố định nghĩa là “đi ngủ”, không có mạo từ. A bed hay the beds chỉ nói về đồ vật là chiếc giường, không diễn đạt ý đi ngủ tự nhiên.',
        ),
        ask(
          'Điền từ: “___ is important in life.” (tình yêu nói chung)',
          'Love',
          ['The love', 'A love', 'Loves'],
          'Love là ý niệm, không đếm được, và câu nói chung nên không có mạo từ. The love cần phần nói rõ, như the love of a mother. Loves có -s không đi với is.',
        ),
        ask(
          'Hai câu “I like coffee.” và “I like the coffee here.” khác nhau thế nào?',
          'Câu đầu nói cà phê nói chung, câu sau nói cà phê ở nơi này',
          [
            'Câu đầu nói một ly, câu sau nói nhiều ly',
            'Câu đầu sai vì thiếu mạo từ',
            'Hai câu cùng một nghĩa',
          ],
          'Không có mạo từ là nói về cả loại. The cộng với here xác định đúng cà phê ở quán này. Coffee không đếm được nên câu đầu không cần mạo từ và vẫn đúng.',
        ),
        ask(
          'Câu nào dùng mạo từ đúng?',
          'We have a big dinner on Sundays.',
          [
            'We have big dinner on Sundays.',
            'We have an big dinner on Sundays.',
            'We have a dinners on Sundays.',
          ],
          'Tên bữa ăn thường không có mạo từ, nhưng khi có tính từ như big thì cần a. Big bắt đầu bằng phụ âm nên không dùng an. A cũng không đi với danh từ có -s.',
        ),
        ask(
          'Vì sao câu “The people need the water to live.” không hợp khi nói về mọi người trên đời?',
          'Vì nói chung về loài người và nước thì không dùng the',
          ['Vì people phải đi với needs', 'Vì water phải thêm -s', 'Vì phải dùng a people và a water'],
          'The people, the water chỉ một nhóm người và phần nước cụ thể. Chân lý chung thì để trần: “People need water to live.” People là số nhiều nên need đúng, water không có -s hay a.',
        ),
      ],
      tip: 'Nói chung: số nhiều hoặc không đếm được, và để trần.',
    },
    {
      id: 'articles-special',
      title: 'Mạo từ: các ca đặc biệt',
      english: 'Articles: special cases',
      goal: 'Bạn dùng đúng mạo từ với địa danh, nhạc cụ, bữa ăn, trường học, bệnh viện.',
      cards: [
        {
          title: 'Tên nước và thành phố',
          text: `Tên người, thành phố, nước, châu lục thường <b>không</b> có the: Hue, Japan, Asia.
Nước có từ <b>States, Kingdom, Republic</b> hoặc tên ở <b>số nhiều</b> thì có the:
= the + ... States / Kingdom / Republic / tên số nhiều
> She is from Vietnam. | Cô ấy đến từ Việt Nam.
> He lives in the United States. | Anh ấy sống ở Hoa Kỳ.
> They are from the Philippines. | Họ đến từ Philippines.
! the Vietnam | Bỏ the: Vietnam.`,
          check: ask(
            'My cousin lives in ___.',
            'the United Kingdom',
            ['United Kingdom', 'a United Kingdom', 'an United Kingdom'],
            'Tên nước có từ Kingdom phải đi với the: the United Kingdom. Tên nước một từ như Japan, Vietnam thì không có the. A và an không đứng trước tên một nước như thế này.',
          ),
        },
        {
          title: 'Sông, biển, núi, đường phố',
          text: `# Có the | Không the
# sông: the Mekong | hồ: Lake Baikal
# biển, đại dương: the Pacific | một ngọn núi: Mount Everest
# dãy núi: the Alps | đường phố: Green Street
# sa mạc: the Sahara | công viên: Central Park
= the + sông, biển, đại dương, dãy núi, sa mạc
Khách sạn, bảo tàng, rạp phim thường có the: the Grand Hotel.
> The Mekong is a long river. | Mê Kông là một con sông dài.`,
          check: ask(
            'Cụm nào đúng?',
            'the Pacific Ocean',
            ['Pacific Ocean the', 'the Mount Everest', 'the Lake Baikal'],
            'Tên đại dương luôn có the đứng trước: the Pacific Ocean. Tên một ngọn núi có Mount và tên hồ có Lake thì không có the. The cũng không bao giờ đứng sau tên.',
          ),
        },
        {
          title: 'Nhạc cụ, thể thao, bữa ăn',
          text: `= play the + nhạc cụ
= play + môn thể thao
> Lan plays the piano. | Lan chơi đàn piano.
> Nam plays tennis. | Nam chơi quần vợt.
Tiếng Anh Mỹ đôi khi bỏ the trước nhạc cụ, nhưng dùng the luôn đúng.
Bữa ăn không có mạo từ, trừ khi có tính từ hoặc là bữa cụ thể:
> We have dinner at seven. | Chúng mình ăn tối lúc bảy giờ.
> The dinner at Anna’s house is great. | Bữa tối ở nhà Anna rất ngon.`,
          check: ask(
            'Câu nào đúng?',
            'He plays the guitar and football.',
            [
              'He plays the guitar and the football.',
              'He plays a guitar and a football.',
              'He plays the guitar and an football.',
            ],
            'Nhạc cụ đi với the, còn môn thể thao không có mạo từ. A football là một quả bóng, không phải môn chơi. Vì vậy hai danh từ sau cùng một động từ play vẫn khác nhau.',
          ),
        },
        {
          title: 'School hay the school?',
          text: `Với <b>school, hospital, prison, church, bed</b>: không the là đến đúng mục đích của nơi đó; có the là chỉ tòa nhà hoặc đồ vật.
# Không the | Có the
# go to school: đi học | go to the school: đến ngôi trường
# go to church: đi lễ | go to the church: đến nhà thờ
> Minh is at school. | Minh đang ở trường (học).
> His mother goes to the school to meet the teacher. | Mẹ cậu ấy đến trường gặp giáo viên.`,
          check: ask(
            'Nam is nine. He goes to ___ every morning to learn.',
            'school',
            ['the school', 'a school', 'schools'],
            'Nam đến trường để học, đúng mục đích của nơi đó, nên không dùng mạo từ. The school dành cho người đến ngôi trường vì việc khác, như thợ sửa điện. A school là một trường bất kỳ.',
          ),
        },
        {
          title: 'Thời gian và nơi quen thuộc',
          text: `Buổi trong ngày có the, trừ night với at:
- in the morning, in the afternoon, in the evening
- at night, at noon
Những nơi ai cũng biết trong khu mình sống thường có the:
- the bank, the cinema, the supermarket, the station
> I go to the cinema on Fridays. | Thứ Sáu mình hay đi xem phim.
! in morning | Đúng: in the morning.
! listen the radio | Đúng: listen to the radio. Nhưng watch TV thì không có the.`,
          check: ask(
            'I drink tea in ___.',
            'the morning',
            ['morning', 'a morning', 'mornings'],
            'Các buổi trong ngày sau in luôn có the: in the morning, in the evening. Tiếng Việt nói “buổi sáng” không có từ tương ứng nên dễ quên. Riêng night thì nói at night, không có the.',
          ),
        },
      ],
      story: {
        title: 'Ban nhạc đêm',
        lines: [
          ['Tom is from <b>the</b> United States.', 'Tom đến từ Hoa Kỳ.'],
          ['He lives in Hue, near <b>the</b> Perfume River.', 'Anh ấy sống ở Huế, gần sông Hương.'],
          ['He teaches at a school in <b>the</b> morning.', 'Buổi sáng anh ấy dạy ở một ngôi trường.'],
          [
            'At night, he plays <b>the</b> guitar at the park.',
            'Buổi tối, anh ấy chơi đàn ghi-ta ở công viên.',
          ],
          ['After the show, he has <b>dinner</b> with friends.', 'Sau buổi diễn, anh ấy ăn tối với bạn bè.'],
          ['He goes to <b>bed</b> at midnight.', 'Nửa đêm anh ấy đi ngủ.'],
        ],
        checks: [
          ask(
            'Vì sao “<b>the</b> United States” có the, còn “Hue” thì không?',
            'Vì tên nước có từ States cần the, còn tên thành phố thì không',
            [
              'Vì nước lớn thì có the, nơi nhỏ thì không',
              'Vì Tom đến từ đó nên phải có the',
              'Vì Hue là tên tiếng Việt',
            ],
            'Tên có States, Kingdom, Republic hoặc ở số nhiều đi với the. Tên thành phố và đa số tên nước thì không, dù lớn hay nhỏ. Ngôn ngữ gốc của tên cũng không quan trọng.',
          ),
          ask(
            'Vì sao viết “goes to <b>bed</b>” mà không viết “goes to the bed”?',
            'Vì đây là cụm cố định nghĩa là “đi ngủ”',
            ['Vì bed không đếm được', 'Vì Tom có nhiều giường', 'Vì sau to không bao giờ có the'],
            'Go to bed nói về mục đích là ngủ nên không có mạo từ. Go to the bed chỉ là bước đến chiếc giường. Bed vẫn đếm được, và sau to vẫn có the, như to the park.',
          ),
        ],
      },
      practice: [
        ask(
          'Anna is from ___.',
          'Canada',
          ['the Canada', 'a Canada', 'an Canada'],
          'Tên nước chỉ một từ như Canada, Japan, Vietnam không có mạo từ. The chỉ dùng khi tên có States, Kingdom, Republic hoặc ở số nhiều. A và an không đứng trước tên nước.',
        ),
        ask(
          'She plays ___ very well. (đàn piano)',
          'the piano',
          ['a pianos', 'an piano', 'pianos the'],
          'Khi nói chơi nhạc cụ, tiếng Anh dùng play the: play the piano, play the guitar. An không đứng trước âm phụ âm p, a không đi với số nhiều, và the luôn đứng trước danh từ.',
        ),
        ask(
          'I read in ___ and sleep at ___.',
          'the evening / night',
          ['evening / night', 'the evening / the night', 'evening / the night'],
          'In the evening luôn có the, còn at night thì không. Đây là hai cụm cố định cần học theo cặp. Thêm the vào at night là lỗi do suy ra từ in the evening.',
        ),
        ask(
          'Phần nào sai trong câu: “Mekong is a very long river.”',
          'Mekong',
          ['is', 'very long', 'river'],
          'Tên sông phải có the: “The Mekong is a very long river.” Tiếng Việt nói thẳng “Mê Kông” nên người học hay bỏ the. River là số ít nên có a phía trước là đúng.',
        ),
        ask(
          'They are from ___.',
          'the Philippines',
          ['Philippines', 'a Philippines', 'the Philippine'],
          'Philippines là tên nước ở dạng số nhiều, chỉ một quần đảo, nên có the. The Netherlands cũng vậy. Bỏ -s thì thành tính từ, không còn là tên nước.',
        ),
        ask(
          'Câu nào đúng?',
          'We live on Green Street.',
          ['We live on the Green Street.', 'We live on a Green Street.', 'We live on Street Green.'],
          'Tên đường phố không có mạo từ: Green Street. Từ Street đứng sau tên riêng, ngược với tiếng Việt “đường Green”. A cũng không đứng trước tên riêng của một con đường.',
        ),
        ask(
          'Mount Everest is ___ mountain in Asia.',
          'a',
          ['an', 'two', 'many'],
          'Tên Mount Everest không có mạo từ, nhưng mountain ở đây là danh từ thường, số ít, nên cần a. An sai vì m là phụ âm. Two và many đòi hỏi số nhiều mountains.',
        ),
        ask(
          'Một người thợ đến trường tiểu học sửa cửa. “He goes to ___ to repair a door.”',
          'the school',
          ['school', 'schools', 'an school'],
          'Người thợ đến tòa nhà để làm việc, không phải để học, nên dùng the school. Go to school có nghĩa là đi học. An không đứng trước âm phụ âm s.',
        ),
        ask(
          'Phần nào sai trong câu: “My brother plays the tennis in the afternoon.”',
          'the trước tennis',
          ['the trước afternoon', 'plays', 'My brother'],
          'Môn thể thao không có mạo từ: play tennis. The trước afternoon thì đúng, vì các buổi trong ngày sau in luôn có the. My brother là một người nên plays có -s.',
        ),
        ask(
          'Muốn nói “nghe đài”, cụm nào đúng?',
          'listen to the radio',
          ['listen the radio', 'listen to an radio', 'hear to the radio'],
          'Cụm quen thuộc là listen to the radio, có cả to và the. Bỏ to là dịch từng chữ từ “nghe đài”. An không đứng trước âm phụ âm r, còn hear không đi với to theo nghĩa này.',
        ),
        ask(
          'Cụm nào KHÔNG cần the?',
          'Lake Baikal',
          ['Sahara Desert', 'Pacific Ocean', 'Alps'],
          'Tên hồ bắt đầu bằng Lake đứng một mình, không có the. Sa mạc, đại dương và dãy núi đều cần the: the Sahara Desert, the Pacific Ocean, the Alps.',
        ),
        ask(
          'Chọn câu dịch đúng: “Buổi sáng tôi đi học.”',
          'I go to school in the morning.',
          ['I go to school in morning.', 'I go school in the morning.', 'I go to a school in a morning.'],
          'Đi học là go to school, có to nhưng không có mạo từ. Buổi sáng là in the morning, có the. Tiếng Việt không có các từ này nên cần học nguyên cụm.',
        ),
        ask(
          'Điền hai từ: “He works in ___ United States, but his family lives in ___ Japan.” (dấu “–” là không điền gì)',
          'the / –',
          ['– / –', 'the / the', '– / the'],
          'The United States có từ States nên cần the. Japan là tên nước một từ nên không có mạo từ. Hãy xét riêng từng tên thay vì áp dụng một quy tắc cho cả hai.',
        ),
        ask(
          'Vì sao câu “The breakfast at this hotel is great.” có the, còn “I have breakfast at seven.” thì không?',
          'Vì câu đầu nói bữa sáng cụ thể của một khách sạn',
          ['Vì câu đầu có tính từ great', 'Vì breakfast đứng đầu câu', 'Vì khách sạn là nơi sang trọng'],
          'Bữa ăn nói chung không có mạo từ. Khi có phần nói rõ như at this hotel, người nghe biết là bữa nào nên cần the. Vị trí trong câu hay tính từ đứng sau is không ảnh hưởng.',
        ),
      ],
      tip: 'Sông, biển, dãy núi, nhạc cụ có the. Nước một từ, thành phố, thể thao, bữa ăn thì không.',
    },
    {
      id: 'this-that',
      title: 'This, that, these, those',
      english: 'Demonstratives',
      goal: 'Bạn chỉ đúng vật gần, vật xa, một vật, nhiều vật bằng bốn từ này.',
      cards: [
        {
          title: 'Gần hay xa?',
          text: `Bốn từ này gọi là <b>từ chỉ định</b>, vì chúng như ngón tay chỉ vào vật.
# Số | Gần (này) | Xa (kia, đó)
# một | this | that
# nhiều | these | those
> This bag is new. | Chiếc túi này mới. (cầm trong tay)
> That car is old. | Chiếc xe kia cũ. (ở bên kia đường)
Tiếng Việt chỉ cần “này, kia”. Tiếng Anh còn phải xem là <b>một</b> hay <b>nhiều</b>.`,
          check: ask(
            'Bạn chỉ một ngôi nhà ở phía xa: “___ house is beautiful.”',
            'That',
            ['This', 'These', 'Those'],
            'House là một ngôi nhà và ở xa, nên dùng that. This dành cho vật ở gần. These và those cần danh từ số nhiều houses, không đi với house.',
          ),
        },
        {
          title: 'Trước danh từ',
          text: `= this / that + danh từ số ít, không đếm được + is
= these / those + danh từ số nhiều + are
Danh từ, từ chỉ định và động từ phải cùng số:
> This ticket is for you. | Vé này dành cho bạn.
> These tickets are for you. | Những vé này dành cho bạn.
> That water is cold. | Nước kia lạnh.
! This shoes are nice. | Shoes là số nhiều: These shoes are nice.
! These book | Thiếu -s: these books.`,
          check: ask(
            '___ flowers here in my hand are for Mai.',
            'These',
            ['This', 'That', 'Those'],
            'Flowers là số nhiều nên phải dùng these hoặc those, và in my hand cho biết ở rất gần, vì vậy là these. This và that chỉ đi với một vật hoặc thứ không đếm được.',
          ),
        },
        {
          title: 'Đứng một mình',
          text: `Bốn từ này cũng đứng một mình, thay cho cụm danh từ:
= This / That + is ...
= These / Those + are ...
> This is my friend Lan. | Đây là Lan, bạn mình.
> Those are my keys. | Kia là chìa khóa của mình.
Giới thiệu người thì dùng <b>this is</b>, không dùng he is hay she is ở lần đầu.
Khi gọi điện thoại, nói tên mình cũng dùng this is:
> Hello, this is Nam. | A lô, Nam đây.`,
          check: ask(
            'Bạn giới thiệu hai người bạn đứng cạnh mình. Câu nào đúng?',
            'These are my friends, Tom and Anna.',
            [
              'This are my friends, Tom and Anna.',
              'These is my friends, Tom and Anna.',
              'These my friends, Tom and Anna.',
            ],
            'Hai người đứng gần nên dùng these, và these đi với are. This đi với is, dành cho một người. Câu cuối thiếu động từ, vì tiếng Anh không bỏ được be ở đây.',
          ),
        },
        {
          title: 'Hỏi và trả lời',
          text: `Khi trả lời, đổi this, that thành <b>it</b>, và these, those thành <b>they</b>:
= What is this / that? → It is ...
= What are these / those? → They are ...
> What is that? It’s a boat. | Kia là cái gì? Đó là một chiếc thuyền.
> Are these your shoes? No, they aren’t. | Đây có phải giày của bạn không? Không.
! Is this your bag? Yes, this is. | Thường nói: Yes, it is.
! What is those? | Đúng: What are those?`,
          check: ask(
            '“Are those your books?” “Yes, ___.”',
            'they are',
            ['they aren’t', 'it is', 'they’re'],
            'Trong câu trả lời ngắn, those đổi thành they: “Yes, they are.” It is dành cho một vật. Sau Yes không được viết tắt, nên they’re cũng sai.',
          ),
        },
        {
          title: 'Thời gian và lỗi hay gặp',
          text: `Gần và xa còn dùng cho thời gian:
- Hiện tại: this week, this morning, these days (dạo này)
- Quá khứ, việc đã xong: that day, in those days (thời đó)
That còn chỉ điều vừa được nói:
> Mai is sick. That’s sad. | Mai bị ốm. Buồn quá.
That is viết tắt thành that’s; this is thì không viết tắt.
! the this book | Bỏ the: this book.
! this my book | Muốn nói “đây là”: This is my book.`,
          check: ask(
            '“I have a new job.” “___ great!”',
            'That’s',
            ['Those are', 'These are', 'That'],
            'That chỉ cả điều người kia vừa nói, và cần động từ is trước tính từ great: that’s. That đứng một mình thì thiếu động từ. These, those chỉ nhiều vật, không hợp với một tin.',
          ),
        },
      ],
      story: {
        title: 'Ở quầy lưu niệm',
        lines: [
          ['Lan: Hello. How much is <b>this</b> hat?', 'Lan: Chào bạn. Chiếc mũ này bao nhiêu tiền?'],
          ['Ben: <b>It’s</b> five dollars.', 'Ben: Năm đô-la.'],
          ['Lan: And <b>those</b> bears on the wall?', 'Lan: Còn mấy con gấu trên tường kia?'],
          ['Ben: <b>They’re</b> ten dollars each.', 'Ben: Mười đô-la một con.'],
          [
            'Lan: <b>These</b> pens here are pretty. I want this blue one.',
            'Lan: Mấy cây bút ở đây xinh quá. Mình lấy cây xanh này.',
          ],
          ['Ben: <b>That’s</b> a good choice!', 'Ben: Lựa chọn hay đấy!'],
        ],
        checks: [
          ask(
            'Vì sao Lan nói “<b>those</b> bears” nhưng “<b>these</b> pens”?',
            'Vì gấu ở xa trên tường, còn bút ở ngay gần',
            ['Vì gấu nhiều, còn bút chỉ có một', 'Vì gấu là con vật, bút là đồ vật', 'Vì gấu đắt hơn bút'],
            'Cả bears và pens đều là số nhiều, nên khác nhau ở khoảng cách. On the wall là ở xa nên dùng those, here là ở gần nên dùng these. Loại vật hay giá tiền không quan trọng.',
          ),
          ask(
            'Nếu Lan hỏi về hai chiếc mũ đang cầm, câu đầu đổi thế nào?',
            'How much are these hats?',
            ['How much is these hats?', 'How much are this hats?', 'How much are these hat?'],
            'Hai chiếc mũ ở gần thì this đổi thành these, hat thêm -s, và is đổi thành are. Ba phần này phải đổi cùng nhau. Sót một phần là câu sai.',
          ),
        ],
      },
      practice: [
        ask(
          'Bạn cầm một cây bút: “___ is my pen.”',
          'This',
          ['These', 'Those', 'They'],
          'Một cây bút và ở ngay trong tay, nên dùng this. These, those và they đều chỉ nhiều vật và đi với are, trong khi câu có is và pen không có -s.',
        ),
        ask(
          '___ apples here are sweet.',
          'These',
          ['This', 'That', 'It'],
          'Apples là số nhiều, động từ là are, và here cho biết ở gần, nên dùng these. This và that chỉ đi với một vật. It không đứng trước danh từ.',
        ),
        ask(
          'Nhìn lên trời: “Look at ___ stars!”',
          'those',
          ['that', 'this', 'it'],
          'Stars là số nhiều và ở rất xa, nên dùng those. That cũng chỉ vật ở xa nhưng chỉ dành cho một vật. This vừa sai số, vừa sai khoảng cách.',
        ),
        ask(
          'Phần nào sai trong câu: “This shoes are too small.”',
          'This',
          ['shoes', 'are', 'small'],
          'Shoes là số nhiều và đi với are, nên từ chỉ định phải là these: “These shoes are too small.” Tiếng Việt nói “đôi giày này” không phân biệt số nên dễ dùng nhầm this.',
        ),
        ask(
          '“What is that?” “___ a big clock.”',
          'It’s',
          ['They’re', 'Those are', 'He’s'],
          'Hỏi về một vật bằng that thì trả lời bằng it: “It’s a big clock.” They’re và those are dành cho nhiều vật. He’s chỉ người nam, không chỉ đồ vật.',
        ),
        ask(
          'Bạn giới thiệu mẹ với cô giáo. Câu nào đúng?',
          'This is my mother.',
          ['These is my mother.', 'This my mother.', 'Here my mother is she.'],
          'Giới thiệu một người đứng cạnh thì dùng this is. These chỉ nhiều người và đi với are. “This my mother” thiếu động từ, do dịch “Đây là” mà quên be.',
        ),
        ask(
          'Đổi sang số nhiều: “That child is happy.”',
          'Those children are happy.',
          ['That children are happy.', 'Those childs are happy.', 'Those children is happy.'],
          'Ba phần cùng đổi: that thành those, child thành children, is thành are. Child là từ bất quy tắc nên không có childs. Để sót that hay is thì các phần không cùng số.',
        ),
        ask(
          'Phần nào sai trong câu: “I like the this song.”',
          'the',
          ['this', 'song', 'I like'],
          'This đã là từ hạn định nên không đi cùng the. Câu đúng là “I like this song.” Tiếng Việt nói “cái bài hát này” có hai từ kèm theo nên dễ thêm the.',
        ),
        ask(
          '“Are these your glasses?” “No, ___.”',
          'they aren’t',
          ['they are', 'it isn’t', 'they isn’t'],
          'Trong câu trả lời ngắn, these đổi thành they. Glasses là số nhiều dù chỉ có một chiếc kính, nên không dùng it isn’t. They luôn đi với aren’t.',
        ),
        ask(
          'Nam gọi điện cho Lan: “Hi, Lan. ___ Nam.”',
          'This is',
          ['These are', 'He is', 'That are'],
          'Khi gọi điện, người ta nói tên mình bằng this is. He is là nói về một người khác. These đi với nhiều người, còn that không đi với are.',
        ),
        ask(
          'Chọn câu dịch đúng: “Những ngôi nhà kia rất đắt.”',
          'Those houses are very expensive.',
          [
            'That houses are very expensive.',
            'These houses are very expensive.',
            'Those house are very expensive.',
          ],
          '“Kia” là ở xa và “những” là số nhiều, nên dùng those cùng với houses. These nghĩa là “những... này”, ở gần. That chỉ đi với số ít, và house phải thêm -s.',
        ),
        ask(
          '___ milk here is fresh, but ___ eggs over there are old.',
          'This / those',
          ['These / those', 'This / that', 'These / that'],
          'Milk không đếm được nên đi với this và is, dù có nhiều sữa. Eggs là số nhiều và over there là ở xa, nên dùng those. That không đi với eggs.',
        ),
        ask(
          '“Tom is in hospital.” “Oh, ___ terrible.”',
          'that’s',
          ['those are', 'these are', 'that'],
          'That chỉ cả tin vừa nghe, và cần is trước tính từ terrible nên viết that’s. That không có is thì thiếu động từ. Chỉ có một tin nên không dùng those hay these.',
        ),
        ask(
          'Vì sao câu “This is my books.” sai?',
          'Vì books là số nhiều nên phải nói These are my books',
          ['Vì my không đi được với books', 'Vì phải thêm the trước my', 'Vì this chỉ dùng cho người'],
          'This is đi với một vật: “This is my book.” Có nhiều quyển thì đổi cả hai: these are. My đi được với cả số ít và số nhiều, và không bao giờ có the phía trước.',
        ),
      ],
      tip: 'Này: this, these. Kia: that, those. Có -s ở danh từ thì chọn these hoặc those.',
    },
  ],
});
