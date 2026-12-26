/* A.I: Từ loại và câu */
defineChapter('foundations', {
  id: 'sentence',
  title: 'Từ loại và câu',
  blurb: 'Những viên gạch đầu tiên để xây một câu đúng.',
  lessons: [
    {
      id: 'word-classes',
      title: 'Tám từ loại',
      english: 'Parts of speech',
      goal: 'Bạn nhận ra tám từ loại và biết mỗi loại làm việc gì trong câu.',
      cards: [
        {
          title: 'Từ loại là gì?',
          text: `<b>Từ loại</b> là nhóm từ có cùng nhiệm vụ trong câu. Tiếng Việt cũng có từ loại, nhưng từ không đổi hình dạng. Tiếng Anh thì hay đổi:
# Tiếng Việt | Tiếng Anh | Từ loại
# đẹp | beautiful | tính từ
# vẻ đẹp | beauty | danh từ
# một cách đẹp đẽ | beautifully | trạng từ
Biết từ loại, bạn sẽ biết đặt từ vào đâu và chọn dạng nào.`,
          check: ask(
            'Vì sao cần biết từ loại của một từ tiếng Anh?',
            'Để biết đặt từ vào đâu và dùng dạng nào',
            ['Để biết từ đó dài hay ngắn', 'Để biết từ đó lịch sự hay không', 'Để biết từ đó cũ hay mới'],
            'Từ loại cho biết nhiệm vụ của từ trong câu. Nhờ đó bạn biết vị trí của từ và chọn đúng dạng, ví dụ beauty (vẻ đẹp) hay beautiful (đẹp). Độ dài hay độ lịch sự không liên quan đến từ loại.',
          ),
        },
        {
          title: 'Danh từ và đại từ',
          text: `<b>Danh từ</b> (noun) gọi tên người, vật, nơi chốn, ý tưởng: teacher, ticket, school, love.
<b>Đại từ</b> (pronoun) đứng thay cho danh từ để khỏi lặp lại: I, you, he, she, it, we, they.
> Mai is a student. She is young. | Mai là sinh viên. Cô ấy còn trẻ.
Ở đây she thay cho Mai.
Trước danh từ thường có một từ nhỏ như a, the, my, this. Nhóm này gọi là <b>từ hạn định</b>, nhiều sách xếp chung với tính từ.`,
          check: ask(
            'Trong câu “Tom is my friend. He is funny.”, từ nào là đại từ thay cho Tom?',
            'He',
            ['friend', 'funny', 'is'],
            'Đại từ đứng thay cho danh từ đã nhắc đến. Câu sau dùng he để khỏi lặp lại tên Tom. Friend là danh từ gọi tên một người, còn funny là tính từ tả người đó.',
          ),
        },
        {
          title: 'Động từ, tính từ, trạng từ',
          text: `<b>Động từ</b> (verb) chỉ hành động hoặc trạng thái: run, eat, like, be.
<b>Tính từ</b> (adjective) tả danh từ: big, happy, red.
<b>Trạng từ</b> (adverb) bổ nghĩa cho động từ, tính từ, trạng từ khác hoặc cả câu: slowly, very, often, here.
= tính từ + danh từ
= động từ + trạng từ
> The slow train stops here. | Chiếc tàu chậm dừng ở đây.
> The train moves slowly. | Đoàn tàu di chuyển chậm.`,
          check: ask(
            'Trong câu “She sings beautifully.”, từ beautifully là từ loại gì?',
            'Trạng từ',
            ['Tính từ', 'Danh từ', 'Động từ'],
            'Beautifully cho biết cô ấy hát như thế nào, tức là bổ nghĩa cho động từ sings. Từ bổ nghĩa cho động từ là trạng từ. Tính từ beautiful chỉ dùng để tả danh từ, như a beautiful song.',
          ),
        },
        {
          title: 'Giới từ, liên từ, thán từ',
          text: `<b>Giới từ</b> (preposition) đứng trước danh từ, chỉ nơi chốn, thời gian, quan hệ: in, on, at, with, for.
= giới từ + danh từ
> The keys are on the table. | Chìa khóa ở trên bàn.
<b>Liên từ</b> (conjunction) nối từ hoặc nối câu: and, but, or, because.
> I am tired but happy. | Mình mệt nhưng vui.
<b>Thán từ</b> (interjection) bật ra cảm xúc: Oh! Wow! Ouch!
> Wow! The lights are beautiful. | Ồ! Đèn đẹp quá.`,
          check: ask(
            'Trong câu “I like tea, but my sister likes coffee.”, từ nào là liên từ?',
            'but',
            ['like', 'my', 'coffee'],
            'But nối hai vế “tôi thích trà” và “chị tôi thích cà phê”, nên nó là liên từ. Like là động từ, my đứng trước danh từ để chỉ sở hữu, còn coffee là danh từ.',
          ),
        },
        {
          title: 'Một từ, nhiều từ loại',
          text: `Nhiều từ tiếng Anh giữ nguyên hình dạng nhưng đổi từ loại. Hãy nhìn <b>vị trí</b> và <b>nhiệm vụ</b> của từ.
> I drink water. | Mình uống nước. (động từ)
> This is a cold drink. | Đây là một thức uống lạnh. (danh từ)
Đuôi từ cũng gợi ý từ loại:
- Danh từ: -tion, -ness, -ment (station, happiness)
- Tính từ: -ful, -ous, -y (useful, famous, rainy)
- Trạng từ: thường là -ly (quickly)
! She is a friendly. | Friendly có đuôi -ly nhưng là tính từ: She is friendly.`,
          check: ask(
            'Trong câu nào từ <b>work</b> là danh từ?',
            'My work is difficult.',
            ['I work in a shop.', 'They work every day.', 'We work with Anna.'],
            'Sau my phải là một danh từ, nên trong “My work is difficult.” từ work nghĩa là “công việc”. Ở ba câu còn lại, work đứng ngay sau I, they, we và chỉ hành động “làm việc”, tức là động từ.',
          ),
        },
      ],
      story: {
        title: 'Buổi tối đầu tiên ở công viên',
        lines: [
          ['<b>Mai</b> and Nam are at the park.', 'Mai và Nam đang ở công viên.'],
          ['<b>They</b> are happy.', 'Họ rất vui.'],
          ['The <b>big</b> wheel turns <b>slowly</b>.', 'Chiếc vòng quay lớn quay chậm rãi.'],
          [
            'Nam likes the wheel, <b>but</b> Mai likes the train.',
            'Nam thích vòng quay, nhưng Mai thích tàu lửa.',
          ],
          ['They sit <b>on</b> a bench and eat popcorn.', 'Họ ngồi trên ghế dài và ăn bắp rang.'],
          ['<b>Wow!</b> The lights are beautiful.', 'Ồ! Những ngọn đèn đẹp quá.'],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng <b>they</b>?',
            'Vì they thay cho Mai and Nam đã nhắc ở câu trước',
            [
              'Vì they là tên của một người khác',
              'Vì they nối hai câu với nhau',
              'Vì they tả Mai và Nam vui vẻ',
            ],
            'They là đại từ, dùng để thay cho danh từ đã nhắc đến. Câu đầu nói về Mai and Nam, tức là hai người, nên câu sau thay bằng they. Từ tả cảm xúc trong câu là happy.',
          ),
          ask(
            'Trong câu “The big wheel turns slowly.”, vì sao viết <b>slowly</b> mà không viết slow?',
            'Vì từ này tả cách quay, tức là bổ nghĩa cho động từ turns',
            [
              'Vì từ này tả danh từ wheel',
              'Vì từ này đứng cuối câu nên luôn phải có -ly',
              'Vì từ này là danh từ chỉ tốc độ',
            ],
            'Slowly trả lời câu hỏi “quay như thế nào?”, nên nó đi với động từ turns và phải là trạng từ. Muốn tả danh từ wheel thì dùng tính từ, như big. Đứng cuối câu không bắt buộc phải có -ly.',
          ),
        ],
      },
      practice: [
        ask(
          'Từ nào là danh từ?',
          'ticket',
          ['happy', 'slowly', 'eat'],
          'Danh từ gọi tên người, vật hoặc nơi chốn. Ticket nghĩa là “tấm vé”, là tên một đồ vật. Happy tả cảm xúc nên là tính từ, slowly là trạng từ, eat là động từ.',
        ),
        ask(
          'Từ nào là động từ?',
          'buy',
          ['bread', 'cheap', 'money'],
          'Động từ chỉ hành động hoặc trạng thái. Buy là hành động “mua”. Money (tiền) và bread (bánh mì) gọi tên đồ vật nên là danh từ. Cheap nghĩa là “rẻ”, là tính từ.',
        ),
        ask(
          'Trong câu “My father has a new car.”, từ nào là tính từ tả chiếc xe?',
          'new',
          ['car', 'has', 'father'],
          'Tính từ tả danh từ và thường đứng ngay trước nó. New đứng trước car và cho biết chiếc xe mới. Car và father là danh từ, còn has là động từ nghĩa là “có”.',
        ),
        ask(
          'Trong câu “Lan is at school.”, từ <b>at</b> là từ loại gì?',
          'Giới từ',
          ['Liên từ', 'Động từ', 'Đại từ'],
          'At đứng trước danh từ school để chỉ nơi chốn, đó là việc của giới từ. Động từ trong câu là is. Liên từ thì phải nối hai từ hoặc hai vế, như and, but.',
        ),
        ask(
          'Điền từ: “Anna is my friend. ___ is from London.”',
          'She',
          ['And', 'Friend', 'Very'],
          'Chỗ trống đứng trước is và nhắc lại Anna, nên cần một đại từ thay cho tên người: she. And là liên từ, very là trạng từ, cả hai không thể làm chủ thể của câu. Friend đứng một mình thì thiếu từ hạn định.',
        ),
        ask(
          'Từ nào là liên từ?',
          'because',
          ['with', 'often', 'they'],
          'Because nghĩa là “bởi vì”, dùng để nối hai vế câu, nên là liên từ. With là giới từ vì nó đứng trước danh từ (with Tom). Often là trạng từ, they là đại từ.',
        ),
        ask(
          'Trong câu “Ouch! The soup is very hot.”, từ nào là thán từ?',
          'Ouch',
          ['very', 'hot', 'soup'],
          'Thán từ bật ra để bày tỏ cảm xúc và thường đứng riêng với dấu chấm than. Ouch là tiếng kêu khi bị đau. Very là trạng từ, hot là tính từ và soup là danh từ.',
        ),
        ask(
          'Điền từ: “He drives very ___.”',
          'carefully',
          ['careful', 'care', 'the careful'],
          'Chỗ trống cho biết anh ấy lái xe như thế nào, tức là bổ nghĩa cho động từ drives, nên cần trạng từ carefully. Careful là tính từ, chỉ tả danh từ, như a careful driver. Care là danh từ hoặc động từ.',
        ),
        ask(
          'Phần nào sai trong câu: “My sister is a very happily girl.”',
          'happily',
          ['My sister', 'is', 'girl'],
          'Từ đứng trước danh từ girl để tả cô gái phải là tính từ: a very happy girl. Happily là trạng từ, chỉ đi với động từ, như “She sings happily”. Các phần còn lại đều đúng.',
        ),
        ask(
          'Trong câu nào từ <b>water</b> là động từ?',
          'I water the flowers every day.',
          ['The water is cold.', 'She drinks water.', 'I want some water.'],
          'Trong “I water the flowers every day.”, water đứng sau I và chỉ hành động “tưới”, nên là động từ. Ở ba câu kia, water là tên của nước, tức là danh từ. Vị trí giúp bạn nhận ra từ loại.',
        ),
        ask(
          'Từ nào có đuôi -ly nhưng là <b>tính từ</b>?',
          'friendly',
          ['quickly', 'slowly', 'carefully'],
          'Friendly nghĩa là “thân thiện”, dùng để tả người: a friendly teacher. Ba từ còn lại là trạng từ, trả lời câu hỏi “làm như thế nào”. Vì vậy đuôi -ly chỉ là gợi ý, không phải luôn đúng.',
        ),
        ask(
          'Chọn câu dịch đúng: “Cô ấy là một giáo viên giỏi.”',
          'She is a good teacher.',
          ['She is a teacher good.', 'She is a goodly teacher.', 'She a good teacher.'],
          'Tính từ tiếng Anh đứng trước danh từ, ngược với tiếng Việt: good teacher. Viết teacher good là dịch từng chữ. Câu cũng cần động từ is, nên “She a good teacher.” bị thiếu.',
        ),
        ask(
          'Trong câu “The children play in the garden.”, các từ <b>children, play, in</b> lần lượt là gì?',
          'Danh từ, động từ, giới từ',
          ['Danh từ, giới từ, động từ', 'Đại từ, động từ, liên từ', 'Tính từ, danh từ, giới từ'],
          'Children gọi tên người nên là danh từ. Play chỉ hành động nên là động từ. In đứng trước the garden để chỉ nơi chốn nên là giới từ, không phải liên từ vì nó không nối hai vế.',
        ),
        ask(
          'Vì sao câu “I like music and films.” dùng <b>and</b>?',
          'Để nối hai danh từ music và films',
          ['Để tả danh từ films', 'Để thay cho danh từ music', 'Để chỉ nơi chốn của films'],
          'And là liên từ, nhiệm vụ của nó là nối những phần ngang nhau. Ở đây nó nối hai danh từ. Tả danh từ là việc của tính từ, thay danh từ là việc của đại từ, chỉ nơi chốn là việc của giới từ.',
        ),
      ],
      tip: 'Muốn biết từ loại, hãy hỏi: từ này đang làm việc gì trong câu?',
    },
    {
      id: 'subject-verb',
      title: 'Chủ ngữ và động từ',
      english: 'Subject and verb',
      goal: 'Bạn tìm được chủ ngữ và động từ của mọi câu, và không bỏ sót phần nào.',
      cards: [
        {
          title: 'Bộ khung của mọi câu',
          text: `<b>Chủ ngữ</b> (subject, viết tắt S) là người hay vật mà câu nói đến. <b>Động từ</b> (verb, viết tắt V) cho biết chủ ngữ làm gì hoặc thế nào.
= S + V
> Birds sing. | Chim hót.
> My brother works. | Anh trai mình làm việc.
Câu kể tiếng Anh cần đủ cả hai. Tiếng Việt hay bỏ bớt, tiếng Anh thì không:
! Is raining. | Thiếu chủ ngữ. Viết đúng: It is raining. (Trời đang mưa.)`,
          check: ask(
            'Chủ ngữ của câu “The baby sleeps.” là gì?',
            'The baby',
            ['sleeps', 'The', 'baby sleeps'],
            'Hỏi “ai ngủ?”, bạn sẽ tìm thấy chủ ngữ: the baby. Sleeps là động từ, cho biết em bé làm gì. Chữ the đi kèm baby nên không tách riêng ra làm chủ ngữ.',
          ),
        },
        {
          title: 'Cái gì làm được chủ ngữ?',
          text: `Chủ ngữ có thể là một từ hoặc cả một cụm từ:
- Danh từ hay cụm danh từ: Lan, my old school
- Đại từ: I, you, he, she, it, we, they
- Hai người, hai vật nối bằng and: Tom and Anna
> My English teacher lives here. | Giáo viên tiếng Anh của mình sống ở đây.
> Tom and Anna like music. | Tom và Anna thích âm nhạc.
Mẹo: đặt câu hỏi “ai?” hoặc “cái gì?” trước động từ, câu trả lời chính là chủ ngữ.`,
          check: ask(
            'Chủ ngữ của câu “The girl in the red hat sells tickets.” là gì?',
            'The girl in the red hat',
            ['the red hat', 'tickets', 'sells tickets'],
            'Hỏi “ai bán vé?”, câu trả lời là cả cụm the girl in the red hat (cô gái đội mũ đỏ). Cái mũ không bán vé, nên the red hat chỉ là một phần nhỏ. Tickets là thứ được bán.',
          ),
        },
        {
          title: 'Động từ đổi theo chủ ngữ',
          text: `Khi nói về hiện tại, động từ thường thêm <b>-s</b> nếu chủ ngữ là he, she, it hoặc một người, một vật.
= I / you / we / they + V
= he / she / it + V-s
> I work at night. | Mình làm việc buổi tối.
> She works at night. | Cô ấy làm việc buổi tối.
! He work in a bank. | Chủ ngữ he, động từ cần -s: He works in a bank.
Phần B sẽ học kỹ điều này. Bây giờ bạn chỉ cần nhìn chủ ngữ trước khi viết động từ.`,
          check: ask(
            'Điền từ: “My mother ___ coffee every morning.”',
            'drinks',
            ['drink', 'drinking', 'is drink'],
            'My mother là một người, tương đương she, nên động từ hiện tại thêm -s: drinks. Drink chỉ đi với I, you, we, they. Drinking đứng một mình thì câu chưa có động từ hoàn chỉnh.',
          ),
        },
        {
          title: 'Mỗi vế có một động từ chính',
          text: `Câu đơn chỉ có một động từ chính. Đừng đặt be cạnh một động từ thường để nói thói quen:
! I am live in Hue. | Bỏ am: I live in Hue.
! She is like cats. | Bỏ is: She likes cats.
Nhưng câu có tính từ thì phải có be, vì tính từ không phải là động từ:
> I am hungry. | Mình đói.
! I hungry. | Câu này chưa có động từ.
Hãy tự hỏi: câu này đã có động từ chưa, và có thừa không?`,
          check: ask(
            'Câu nào đúng?',
            'They live near the park.',
            ['They are live near the park.', 'They near the park live.', 'They is live near the park.'],
            'Live (sống) đã là động từ chính, nên không thêm are hay is phía trước. Thứ tự cũng phải là chủ ngữ rồi đến động từ: they live. Đưa động từ ra cuối câu là sai trật tự.',
          ),
        },
        {
          title: 'Lỗi: hai chủ ngữ, chủ ngữ giả it',
          text: `Tiếng Việt nói “Mẹ tôi bà ấy rất hiền”. Tiếng Anh chỉ cần <b>một</b> chủ ngữ:
! My mother she is kind. | Bỏ she: My mother is kind.
Khi nói về thời tiết, giờ giấc, ngày tháng, khoảng cách, tiếng Anh dùng <b>it</b> làm chủ ngữ dù it không chỉ vật nào.
> It is cold today. | Hôm nay lạnh.
> It is nine o’clock. | Chín giờ rồi.
Loại chủ ngữ này gọi là <b>chủ ngữ giả</b>.`,
          check: ask(
            'Phần nào thừa trong câu: “My brother he plays football.”',
            'he',
            ['My', 'plays', 'football'],
            'My brother đã là chủ ngữ, nên thêm he là lặp chủ ngữ. Câu đúng là “My brother plays football.” Bỏ plays thì câu mất động từ, còn bỏ my thì brother thiếu từ hạn định.',
          ),
        },
      ],
      story: {
        title: 'Người soát vé',
        lines: [
          ['<b>Minh works</b> at the park.', 'Minh làm việc ở công viên.'],
          ['<b>He checks</b> tickets at the gate.', 'Anh ấy soát vé ở cổng.'],
          ['<b>It is</b> cold tonight.', 'Tối nay trời lạnh.'],
          ['<b>Two children wait</b> at the gate.', 'Hai đứa trẻ đợi ở cổng.'],
          ['<b>Their mother has</b> three tickets.', 'Mẹ của chúng có ba tấm vé.'],
          ['<b>Everything is</b> ready.', 'Mọi thứ đã sẵn sàng.'],
        ],
        checks: [
          ask(
            'Vì sao câu “It is cold tonight.” cần từ <b>it</b>?',
            'Vì câu cần có chủ ngữ, và thời tiết dùng chủ ngữ giả it',
            ['Vì it thay cho Minh ở câu trước', 'Vì it thay cho cái cổng', 'Vì it có nghĩa là “tối nay”'],
            'Câu kể tiếng Anh phải có chủ ngữ. Khi nói về thời tiết, không có người hay vật nào làm chủ ngữ, nên dùng it. Người ta không dùng it để thay cho Minh, còn “tối nay” là tonight.',
          ),
          ask(
            'Vì sao viết “He check<b>s</b>” nhưng “Two children wait” không có -s?',
            'Vì he là một người, còn two children là nhiều người',
            [
              'Vì check là việc làm, còn wait thì không',
              'Vì câu có he luôn nói về quá khứ',
              'Vì two children đã đứng đầu câu',
            ],
            'Ở hiện tại, động từ thêm -s khi chủ ngữ là he, she, it hoặc một người. Two children tương đương they, nên giữ nguyên wait. Cả check và wait đều là động từ bình thường.',
          ),
        ],
      },
      practice: [
        ask(
          'Động từ của câu “My friends play games after school.” là gì?',
          'play',
          ['friends', 'games', 'after'],
          'Động từ cho biết chủ ngữ làm gì. Bạn bè mình làm gì? Họ chơi: play. Friends là chủ ngữ, games là thứ được chơi, còn after là giới từ chỉ thời gian.',
        ),
        ask(
          'Chủ ngữ của câu “Nam and his sister cook dinner.” là gì?',
          'Nam and his sister',
          ['Nam', 'his sister', 'dinner'],
          'Hỏi “ai nấu bữa tối?”, câu trả lời gồm cả hai người nối bằng and. Chỉ chọn Nam hoặc his sister là thiếu một nửa chủ ngữ. Dinner là thứ được nấu.',
        ),
        ask(
          'Điền từ: “___ is ten o’clock.”',
          'It',
          ['He', 'They', 'Now'],
          'Câu nói về giờ giấc, nên dùng chủ ngữ giả it. He chỉ người, they đi với are. Now là trạng từ nghĩa là “bây giờ”, không làm chủ ngữ ở đây được.',
        ),
        ask(
          'Câu nào có đủ chủ ngữ và động từ?',
          'The shop opens at eight.',
          ['Opens at eight.', 'The shop at eight.', 'At eight the shop.'],
          'Câu đủ phải có cả S và V: the shop là chủ ngữ, opens là động từ. “Opens at eight.” thiếu chủ ngữ, còn hai câu kia không có động từ nào.',
        ),
        ask(
          'Điền từ: “Lan ___ near the station.”',
          'lives',
          ['live', 'is live', 'living'],
          'Lan là một người, giống she, nên động từ hiện tại cần -s: lives. “Is live” đặt thừa be trước động từ thường. Living đứng một mình chưa đủ làm động từ của câu.',
        ),
        ask(
          'Phần nào sai trong câu: “My parents they work in a hospital.”',
          'they',
          ['My parents', 'work', 'in a hospital'],
          'My parents đã là chủ ngữ rồi, nên they bị thừa. Câu đúng là “My parents work in a hospital.” Work không thêm -s là đúng, vì cha mẹ là hai người.',
        ),
        ask(
          'Chọn câu dịch đúng: “Trời nóng.”',
          'It is hot.',
          ['Is hot.', 'Hot.', 'The sky hot.'],
          'Câu về thời tiết dùng chủ ngữ giả it và động từ is: “It is hot.” Tiếng Việt nói “trời”, nhưng dịch từng chữ thành the sky là không tự nhiên và câu còn thiếu động từ.',
        ),
        ask(
          'Câu nào đúng?',
          'I agree with you.',
          ['I am agree with you.', 'I agrees with you.', 'Am agree with you.'],
          'Agree (đồng ý) đã là động từ, nên không thêm am. Chủ ngữ I đi với động từ nguyên dạng, vì vậy agrees cũng sai. Câu bắt đầu bằng am thì thiếu mất chủ ngữ.',
        ),
        ask(
          'Chủ ngữ của câu “The lights on the big wheel are blue.” là gì?',
          'The lights on the big wheel',
          ['the big wheel', 'blue', 'are blue'],
          'Hỏi “cái gì màu xanh?”, câu trả lời là những ngọn đèn trên vòng quay. The big wheel chỉ cho biết đèn ở đâu. Động từ are cũng cho thấy chủ ngữ là lights, tức là nhiều vật.',
        ),
        ask(
          'Điền từ: “The boy ___ very tired.”',
          'is',
          ['has', 'does', 'be'],
          'Tired là tính từ, không phải động từ, nên câu cần be. The boy là một người nên dùng is. Tiếng Anh không nói has tired. Be nguyên dạng thì không đứng ngay sau chủ ngữ trong câu kể.',
        ),
        ask(
          'Vì sao câu “She very friendly.” sai?',
          'Vì câu không có động từ',
          ['Vì câu không có chủ ngữ', 'Vì friendly là trạng từ', 'Vì very phải đứng cuối câu'],
          'Friendly là tính từ nên câu cần thêm is: “She is very friendly.” Chủ ngữ she đã có rồi. Vị trí của very trước tính từ cũng đúng, vì vậy lỗi duy nhất là thiếu động từ.',
        ),
        ask(
          'Muốn nói “Bạn tôi thích bài hát này”, phần nào sai trong câu: “My friend is like this song.”',
          'is like',
          ['My friend', 'this', 'song'],
          'Người nói muốn nói bạn mình thích bài hát này, nên động từ chính là like. Không đặt is trước nó, và vì my friend là một người nên thêm -s: “My friend likes this song.”',
        ),
        ask(
          'Câu nào đúng?',
          'My grandmother is seventy.',
          ['My grandmother she is seventy.', 'My grandmother seventy.', 'Is my grandmother seventy years.'],
          'Câu cần đúng một chủ ngữ và một động từ: my grandmother và is. Thêm she là lặp chủ ngữ. Bỏ is thì câu không có động từ, vì seventy chỉ là con số.',
        ),
        ask(
          'Chọn câu dịch đúng: “Anh trai tôi thích bóng đá.”',
          'My brother likes football.',
          ['My brother is like football.', 'My brother he likes football.', 'My brother like football.'],
          'My brother là chủ ngữ chỉ một người, nên động từ là likes. Không thêm is trước like, cũng không nhắc lại bằng he. Thiếu -s như trong “My brother like football.” là lỗi rất hay gặp.',
        ),
      ],
      tip: 'Viết xong một câu, hãy chỉ tay vào chủ ngữ và động từ. Thiếu một cái là câu chưa xong.',
    },
    {
      id: 'objects-complements',
      title: 'Tân, bổ, trạng ngữ',
      english: 'Object, complement, adverbial',
      goal: 'Bạn phân biệt được tân ngữ, bổ ngữ và trạng ngữ đứng sau động từ.',
      cards: [
        {
          title: 'Phần đứng sau động từ',
          text: `Sau S + V, câu thường có thêm một phần nữa. Có ba loại:
# Loại | Trả lời câu hỏi | Ví dụ
# Tân ngữ (O) | V ai? V cái gì? | I eat <b>rice</b>.
# Bổ ngữ (C) | S là gì? S thế nào? | I am <b>tired</b>.
# Trạng ngữ (A) | Ở đâu? Khi nào? Cách nào? | I sleep <b>here</b>.
Tiếng Việt cũng có ba phần này, nên bạn chỉ cần học cách nhận ra chúng.`,
          check: ask(
            'Trong câu “Mai reads books.”, <b>books</b> là gì?',
            'Tân ngữ',
            ['Bổ ngữ', 'Trạng ngữ', 'Chủ ngữ'],
            'Hỏi “Mai đọc cái gì?”, câu trả lời là books, tức là thứ nhận hành động đọc. Đó là tân ngữ. Books không phải bổ ngữ vì Mai không phải là sách.',
          ),
        },
        {
          title: 'Tân ngữ: nhận hành động',
          text: `<b>Tân ngữ</b> (object, O) là người hay vật nhận hành động. Nó là danh từ hoặc đại từ.
= S + V + O
> Tom loves Anna. | Tom yêu Anna.
> Anna loves him. | Anna yêu anh ấy.
Đại từ làm tân ngữ có dạng riêng: me, you, him, her, it, us, them.
! I know he. | He làm chủ ngữ. Sau động từ dùng him: I know him.
! I very like it. | Đừng chen very vào trước động từ. Nói: I like it very much.`,
          check: ask(
            'Điền từ: “Lan is my sister. I love ___.”',
            'her',
            ['she', 'he', 'she is'],
            'Chỗ trống đứng sau động từ love nên cần đại từ làm tân ngữ. Lan là chị gái, nên dùng her. She và he chỉ dùng làm chủ ngữ, còn she is là cả một chủ ngữ với động từ.',
          ),
        },
        {
          title: 'Bổ ngữ: nói rõ chủ ngữ',
          text: `<b>Bổ ngữ</b> (complement, C) cho biết chủ ngữ là ai, là gì, ra sao. Nó đứng sau <b>động từ nối</b> như be, become, look, feel, seem.
= S + động từ nối + danh từ / tính từ
> My father is a driver. | Bố mình là tài xế.
> You look happy. | Trông bạn vui đấy.
Chủ ngữ và bổ ngữ nói về cùng một người, một vật.
! She looks beautifully. | Sau động từ nối dùng tính từ: She looks beautiful.`,
          check: ask(
            'Điền từ: “The soup smells ___.”',
            'good',
            ['well', 'goodness', 'goods'],
            'Smell ở đây là động từ nối, phần sau tả món súp nên dùng tính từ good. Well là trạng từ nên chỉ tả hành động, còn goodness và goods đều là danh từ.',
          ),
        },
        {
          title: 'Trạng ngữ: ở đâu, khi nào',
          text: `<b>Trạng ngữ</b> (adverbial, A) thêm thông tin về nơi chốn, thời gian, cách làm. Nó có thể là một từ hoặc cả cụm từ.
> We eat at home. | Chúng mình ăn ở nhà.
> She works every day. | Cô ấy làm việc mỗi ngày.
Thứ tự hay dùng ở cuối câu là cách làm, nơi chốn, thời gian:
= S + V + O + cách làm + nơi chốn + thời gian
> He plays football in the park on Sundays. | Anh ấy chơi bóng trong công viên vào Chủ nhật.`,
          check: ask(
            'Trong câu “I buy bread at the market.”, <b>at the market</b> là gì?',
            'Trạng ngữ',
            ['Tân ngữ', 'Bổ ngữ', 'Động từ'],
            'At the market trả lời câu hỏi “mua ở đâu?”, nên là trạng ngữ chỉ nơi chốn. Tân ngữ của câu là bread, vì đó là thứ được mua. Bổ ngữ thì chỉ dùng để nói rõ chủ ngữ là gì, ra sao.',
          ),
        },
        {
          title: 'Phân biệt và lỗi hay gặp',
          text: `So sánh hai câu cùng có danh từ phía sau:
> Nam is a doctor. | Nam là bác sĩ. (Nam = bác sĩ: bổ ngữ)
> Nam knows a doctor. | Nam quen một bác sĩ. (hai người: tân ngữ)
Trạng ngữ không chen vào giữa động từ và tân ngữ:
! I like very much music. | Viết: I like music very much.
! She speaks well English. | Viết: She speaks English well.
Quy tắc nhớ: động từ và tân ngữ luôn đi sát nhau.`,
          check: ask(
            'Câu nào đúng?',
            'He speaks English well.',
            ['He speaks well English.', 'He well English speaks.', 'He speaks English good.'],
            'Tân ngữ English phải đứng sát động từ speaks, trạng ngữ well đứng sau cùng. Đặt well vào giữa là sai trật tự. Good là tính từ, còn tả cách nói thì cần trạng từ well.',
          ),
        },
      ],
      story: {
        title: 'Ở quầy bắp rang',
        lines: [
          ['Anna sells <b>popcorn</b> <b>at the park</b>.', 'Anna bán bắp rang ở công viên.'],
          ['The popcorn is <b>hot</b>.', 'Bắp rang nóng hổi.'],
          ['It smells <b>good</b>.', 'Nó thơm lắm.'],
          ['Nam buys <b>two bags</b>.', 'Nam mua hai túi.'],
          ['Anna knows <b>him</b> well.', 'Anna quen cậu ấy lắm.'],
          ['He comes <b>here</b> <b>every Saturday</b>.', 'Cậu ấy đến đây mỗi thứ Bảy.'],
        ],
        checks: [
          ask(
            'Vì sao viết “Anna knows <b>him</b>” mà không viết “Anna knows he”?',
            'Vì đại từ này đứng sau động từ và làm tân ngữ',
            ['Vì đại từ này đứng trước well', 'Vì Anna là con gái', 'Vì đại từ này làm chủ ngữ của knows'],
            'Chủ ngữ của knows là Anna, còn người được quen là Nam, tức là tân ngữ. Đại từ tân ngữ của he là him. He chỉ dùng làm chủ ngữ, như trong “He comes here”.',
          ),
          ask(
            'Trong câu “It smells good.”, <b>good</b> làm gì?',
            'Là bổ ngữ, cho biết bắp rang thế nào',
            ['Là tân ngữ, nhận hành động ngửi', 'Là trạng ngữ, cho biết ngửi ở đâu', 'Là chủ ngữ của câu'],
            'Smells ở đây là động từ nối, nên phần sau nó tả lại chủ ngữ it, tức là bắp rang. Good là tính từ làm bổ ngữ. Tân ngữ phải là danh từ hay đại từ, không phải tính từ.',
          ),
        ],
      },
      practice: [
        ask(
          'Tân ngữ của câu “My sister drinks milk every morning.” là gì?',
          'milk',
          ['My sister', 'drinks', 'every morning'],
          'Hỏi “uống cái gì?”, câu trả lời là milk, nên milk là tân ngữ. My sister là người uống, tức là chủ ngữ. Every morning trả lời “khi nào”, nên là trạng ngữ.',
        ),
        ask(
          'Trong câu “Minh is a student.”, <b>a student</b> là gì?',
          'Bổ ngữ',
          ['Tân ngữ', 'Trạng ngữ', 'Chủ ngữ'],
          'Minh và a student là cùng một người, nối bằng is, nên a student là bổ ngữ. Tân ngữ thì phải là người hay vật khác nhận hành động. Trạng ngữ trả lời “ở đâu, khi nào”.',
        ),
        ask(
          'Điền từ: “Tom and Lan are here. Can you see ___?”',
          'them',
          ['they', 'their', 'we'],
          'Chỗ trống đứng sau động từ see, nên cần đại từ làm tân ngữ. Tom and Lan là hai người, vì vậy dùng them. They chỉ làm chủ ngữ, còn their phải đi trước một danh từ.',
        ),
        ask(
          'Trạng ngữ của câu “We play games at night.” là gì?',
          'at night',
          ['games', 'We', 'play'],
          'Trạng ngữ cho biết thời gian, nơi chốn hoặc cách làm. At night trả lời câu hỏi “chơi khi nào?”. Games là thứ được chơi nên là tân ngữ, còn we là chủ ngữ.',
        ),
        ask(
          'Điền từ: “You look ___ today.”',
          'tired',
          ['tiredly', 'tiredness', 'the tired'],
          'Look ở đây nghĩa là “trông có vẻ”, là động từ nối, nên sau nó là tính từ tả chủ ngữ: tired. Tiredly là trạng từ, tiredness là danh từ, cả hai không tả được “you”.',
        ),
        ask(
          'Câu nào đúng?',
          'I like this song very much.',
          ['I very like this song.', 'I like very much this song.', 'I this song like very much.'],
          'Tân ngữ this song đứng sát động từ like, còn very much đứng cuối. “I very like” là dịch từng chữ từ “tôi rất thích”. Chen very much vào giữa động từ và tân ngữ cũng sai.',
        ),
        ask(
          'Trong câu nào phần in đậm là <b>tân ngữ</b>?',
          'She has <b>a dog</b>.',
          ['She is <b>a nurse</b>.', 'She is <b>happy</b>.', 'She works <b>here</b>.'],
          'Trong “She has a dog.”, con chó là vật mà cô ấy có, khác với cô ấy, nên là tân ngữ. A nurse và happy nói rõ cô ấy là ai, ra sao, tức là bổ ngữ. Here chỉ nơi chốn.',
        ),
        ask(
          'Phần nào sai trong câu: “My teacher helps we every day.”',
          'we',
          ['My teacher', 'helps', 'every day'],
          'Sau động từ helps phải là đại từ tân ngữ us: “My teacher helps us every day.” We chỉ dùng làm chủ ngữ. Helps có -s là đúng, vì my teacher là một người.',
        ),
        ask(
          'Sắp xếp đúng: every day / English / I / at home / study',
          'I study English at home every day.',
          [
            'I study at home English every day.',
            'I every day English study at home.',
            'I study every day at home English.',
          ],
          'Thứ tự cơ bản là chủ ngữ, động từ, tân ngữ, rồi nơi chốn và thời gian. Tân ngữ English phải đứng sát study. Các câu khác đều chen trạng ngữ vào giữa hoặc đẩy động từ ra sau.',
        ),
        ask(
          'Vì sao câu “The music sounds beautifully.” sai?',
          'Vì sau động từ nối sounds phải là tính từ',
          [
            'Vì sounds cần có tân ngữ là một người',
            'Vì beautifully phải đứng đầu câu',
            'Vì music phải đi với động từ không có -s',
          ],
          'Sounds nghĩa là “nghe có vẻ”, là động từ nối, phần sau tả music nên dùng beautiful. Beautifully chỉ đi với động từ hành động, như “She sings beautifully”. Sounds có -s là đúng vì music tương đương it.',
        ),
        ask(
          'Trong câu “Mr. Hai teaches a student.”, vì sao <b>a student</b> là tân ngữ, không phải bổ ngữ?',
          'Vì thầy Hải và học sinh là hai người khác nhau',
          [
            'Vì a student đứng cuối câu',
            'Vì a student có từ a phía trước',
            'Vì a student là danh từ chỉ người',
          ],
          'Tân ngữ là người hay vật nhận hành động của chủ ngữ. Thầy Hải dạy, học sinh được dạy, vậy là hai người. Trong “He is a student.” thì hai bên là một, nên đó mới là bổ ngữ.',
        ),
        ask(
          'Câu nào đúng?',
          'She plays the piano well.',
          ['She plays well the piano.', 'She plays the piano good.', 'She well plays piano the.'],
          'Động từ và tân ngữ đi sát nhau: plays the piano. Trạng từ well đứng sau cùng để tả cách chơi. Good là tính từ nên không tả được động từ plays trong câu chuẩn.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi quen cô ấy.”',
          'I know her.',
          ['I know she.', 'I her know.', 'Me know her.'],
          'Chủ ngữ là I, động từ là know, rồi đến tân ngữ her. She không đứng sau động từ làm tân ngữ được. Me là dạng tân ngữ nên cũng không mở đầu câu làm chủ ngữ.',
        ),
        ask(
          'Các phần của câu “Lan / eats / noodles / at school.” lần lượt là gì?',
          'S, V, O, trạng ngữ',
          ['S, V, bổ ngữ, tân ngữ', 'O, V, S, trạng ngữ', 'S, trạng ngữ, V, O'],
          'Lan là người ăn (S), eats là hành động (V), noodles là món được ăn (O), at school cho biết ăn ở đâu nên là trạng ngữ. Noodles không phải bổ ngữ vì Lan không phải là mì.',
        ),
      ],
      tip: 'Động từ và tân ngữ là đôi bạn thân: đừng để từ nào chen vào giữa.',
    },
    {
      id: 'sentence-patterns',
      title: 'Năm mẫu câu cơ bản',
      english: 'Basic sentence patterns',
      goal: 'Bạn nhận ra và viết được năm mẫu câu nền tảng của tiếng Anh.',
      cards: [
        {
          title: 'Năm khung, ngàn câu',
          text: `Gần như mọi câu tiếng Anh đều xây từ năm khung. Động từ quyết định câu dùng khung nào.
= 1. S + V
= 2. S + V + O
= 3. S + V + C
= 4. S + V + O + O
= 5. S + V + O + C
S là chủ ngữ, V là động từ, O là tân ngữ, C là bổ ngữ. Trạng ngữ (ở đâu, khi nào) có thể thêm vào mẫu nào cũng được mà không làm đổi mẫu.`,
          check: ask(
            'Điều gì quyết định một câu dùng mẫu nào?',
            'Động từ của câu',
            ['Độ dài của câu', 'Trạng ngữ ở cuối câu', 'Tên của chủ ngữ'],
            'Mỗi động từ cần những phần khác nhau phía sau: sleep không cần gì, buy cần một thứ để mua. Vì vậy động từ quyết định mẫu câu. Trạng ngữ thêm vào hay bỏ đi thì mẫu vẫn giữ nguyên.',
          ),
        },
        {
          title: 'Mẫu 1 và 2: có tân ngữ không?',
          text: `<b>Nội động từ</b> không cần tân ngữ: sleep, go, arrive, laugh.
= S + V
> The baby sleeps. | Em bé ngủ.
<b>Ngoại động từ</b> cần tân ngữ: buy, like, want, need.
= S + V + O
> I want a ticket. | Mình muốn một tấm vé.
! I like. | Like cần tân ngữ. Nói đủ: I like it.
Nhiều từ dùng được cả hai cách: She sings. / She sings a song.`,
          check: ask(
            'Câu nào còn thiếu tân ngữ?',
            'My mother wants.',
            ['My mother laughs.', 'My mother sleeps.', 'My mother arrives.'],
            'Want nghĩa là “muốn”, và người nghe sẽ hỏi ngay “muốn gì?”. Động từ này cần tân ngữ, ví dụ “My mother wants tea.” Laugh, sleep, arrive đã đủ nghĩa mà không cần tân ngữ.',
          ),
        },
        {
          title: 'Mẫu 3: động từ nối',
          text: `Sau động từ nối là bổ ngữ, cho biết chủ ngữ là gì hoặc ra sao.
= S + be / become / look / feel / seem + C
> Lan is a nurse. | Lan là y tá.
> The water feels cold. | Nước lạnh.
Mẹo phân biệt: thử thay động từ bằng “=”. Lan = a nurse thì đúng, đó là mẫu 3. Trong câu “Lan helps a nurse”, Lan không phải là y tá đó, nên đây là mẫu 2.`,
          check: ask(
            'Câu nào theo mẫu S + V + C?',
            'My brother is a cook.',
            ['My brother knows a cook.', 'My brother helps a cook.', 'My brother cooks.'],
            'Trong “My brother is a cook.”, anh trai và người đầu bếp là một, nối bằng is, nên a cook là bổ ngữ. Với knows và helps, người đầu bếp là người khác, tức là tân ngữ. Câu còn lại chỉ có S + V.',
          ),
        },
        {
          title: 'Mẫu 4: hai tân ngữ',
          text: `Vài động từ như give, show, send, tell, buy có hai tân ngữ: người nhận trước, đồ vật sau.
= S + V + người + vật
> Tom gives Mai a ticket. | Tom đưa cho Mai một tấm vé.
> She tells us a story. | Cô ấy kể cho chúng mình một câu chuyện.
Tiếng Việt có chữ “cho”, tiếng Anh ở mẫu này thì không cần to.
! He gives to me a book. | Bỏ to: He gives me a book.`,
          check: ask(
            'Câu nào đúng?',
            'My father gives me money.',
            ['My father gives to me money.', 'My father gives I money.', 'My father me gives money.'],
            'Sau give là người nhận rồi đến đồ vật: gives me money. Người nhận đứng ngay sau động từ thì không có to. Người nhận là tân ngữ, nên dùng me chứ không dùng I.',
          ),
        },
        {
          title: 'Mẫu 5: tân ngữ và bổ ngữ',
          text: `Với make, call, keep, find, bổ ngữ nói rõ <b>tân ngữ</b> chứ không nói về chủ ngữ.
= S + V + O + C
> The song makes me happy. | Bài hát làm mình vui. (mình vui)
> We call him Ben. | Chúng mình gọi anh ấy là Ben.
So với mẫu 4: “She makes him a cake” (cô ấy làm bánh cho anh ấy), người và bánh là hai thứ khác nhau.
! It makes me happily. | Bổ ngữ là tính từ: It makes me happy.`,
          check: ask(
            'Trong câu “This film makes Nam sad.”, ai buồn?',
            'Nam',
            ['Bộ phim', 'Người nói', 'Không ai cả'],
            'Câu theo mẫu S + V + O + C: this film là chủ ngữ, Nam là tân ngữ, sad là bổ ngữ của tân ngữ. Vì vậy sad tả Nam, không tả bộ phim. Bộ phim chỉ là nguyên nhân.',
          ),
        },
      ],
      story: {
        title: 'Món quà của Tom',
        lines: [
          ['<b>The music stops.</b>', 'Nhạc dừng lại.'],
          ['<b>Mai is tired.</b>', 'Mai mệt.'],
          ['<b>Tom buys an ice cream.</b>', 'Tom mua một cây kem.'],
          ['<b>He gives Mai the ice cream.</b>', 'Anh ấy đưa cây kem cho Mai.'],
          ['<b>The ice cream makes her happy.</b>', 'Cây kem làm cô ấy vui.'],
          ['<b>They laugh.</b>', 'Họ cười.'],
        ],
        checks: [
          ask(
            'Vì sao “He gives Mai the ice cream” không có to trước Mai?',
            'Vì người nhận đứng ngay sau give, trước đồ vật',
            ['Vì Mai là chủ ngữ của câu', 'Vì Mai là tên riêng', 'Vì cây kem là bổ ngữ của Mai'],
            'Mẫu S + V + người + vật không dùng to: give Mai the ice cream. Tên riêng hay đại từ đều theo quy tắc này. Chủ ngữ là he, còn Mai và cây kem là hai tân ngữ khác nhau.',
          ),
          ask(
            'Câu “The ice cream makes her happy.” theo mẫu nào?',
            'S + V + O + C',
            ['S + V + O + O', 'S + V + C', 'S + V'],
            'Her là tân ngữ, còn happy là tính từ cho biết cô ấy thế nào, nên là bổ ngữ của tân ngữ. Nếu là hai tân ngữ thì phần cuối phải là một đồ vật, như a cake.',
          ),
        ],
      },
      practice: [
        ask(
          'Câu “The train arrives.” theo mẫu nào?',
          'S + V',
          ['S + V + O', 'S + V + C', 'S + V + O + O'],
          'Câu chỉ có chủ ngữ the train và động từ arrives. Arrive (đến nơi) là nội động từ, không cần tân ngữ phía sau. Không có phần nào nói thêm nên đây là mẫu ngắn nhất.',
        ),
        ask(
          'Câu “Nam needs a new phone.” theo mẫu nào?',
          'S + V + O',
          ['S + V', 'S + V + C', 'S + V + O + C'],
          'Nam cần cái gì? Cần a new phone, đó là tân ngữ. Nam không phải là chiếc điện thoại nên đây không phải bổ ngữ. New nằm trong cụm danh từ, không phải một phần riêng.',
        ),
        ask(
          'Câu “My room is small.” theo mẫu nào?',
          'S + V + C',
          ['S + V + O', 'S + V', 'S + V + O + O'],
          'Is là động từ nối, small là tính từ tả căn phòng, nên small là bổ ngữ. Tân ngữ phải là danh từ hoặc đại từ nhận hành động, còn ở đây không có hành động nào.',
        ),
        ask(
          'Điền từ: “My teacher tells ___ a story.”',
          'us',
          ['we', 'to us', 'our'],
          'Tell đi theo mẫu người trước, vật sau: tells us a story. Người nhận là tân ngữ nên dùng us, không dùng we. Khi người nhận đứng ngay sau động từ thì không có to.',
        ),
        ask(
          'Điền từ: “This music makes me ___.”',
          'happy',
          ['happily', 'happiness', 'am happy'],
          'Mẫu make + O + C cần một tính từ tả tân ngữ me: happy. Happily là trạng từ nên không làm bổ ngữ được. Cũng không chen am vào, vì động từ chính là makes.',
        ),
        ask(
          'Câu nào thiếu một phần bắt buộc?',
          'I need.',
          ['I sleep.', 'We laugh.', 'She sings.'],
          'Need là động từ cần tân ngữ, phải nói rõ cần gì, ví dụ “I need water.” Sleep và laugh là nội động từ. Sing có thể dùng một mình, nên “She sings.” vẫn đủ nghĩa.',
        ),
        ask(
          'Phần nào sai trong câu: “Anna sends to him a photo.”',
          'to him',
          ['Anna', 'sends', 'a photo'],
          'Người nhận đứng ngay sau send thì bỏ to: “Anna sends him a photo.” Chữ “cho” trong tiếng Việt khiến nhiều người thêm to vào đây. Sends có -s là đúng vì Anna là một người.',
        ),
        ask(
          'Câu nào theo mẫu S + V + O + O?',
          'She shows me her ticket.',
          ['She calls me Mimi.', 'She keeps the room clean.', 'She is my sister.'],
          'Shows có hai tân ngữ khác nhau: me là người xem, her ticket là vật được xem. Trong “She calls me Mimi.” thì me và Mimi là một người, nên Mimi là bổ ngữ của tân ngữ.',
        ),
        ask(
          'Câu “We keep the kitchen clean.” theo mẫu nào?',
          'S + V + O + C',
          ['S + V + O + O', 'S + V + O', 'S + V + C'],
          'The kitchen là tân ngữ của keep, còn clean là tính từ cho biết căn bếp thế nào. Đó là bổ ngữ của tân ngữ. Clean không phải tân ngữ thứ hai vì nó không phải là một vật.',
        ),
        ask(
          'Câu “My sister sings in the evening.” theo mẫu nào?',
          'S + V, có thêm trạng ngữ',
          ['S + V + O', 'S + V + C', 'S + V + O + C'],
          'In the evening cho biết hát khi nào, nên chỉ là trạng ngữ và không làm đổi mẫu câu. Câu không nói hát bài gì, tức là không có tân ngữ. Khung chính vẫn là S + V.',
        ),
        ask(
          'Chọn câu dịch đúng: “Mỗi năm bố mua cho tôi một chiếc xe đạp.”',
          'My father buys me a bike every year.',
          [
            'My father buys to me a bike every year.',
            'My father buys I a bike every year.',
            'My father buys a bike me every year.',
          ],
          'Mẫu hai tân ngữ đặt người trước, vật sau: buys me a bike. Không thêm to trước me. Dùng I là sai vì đây là tân ngữ, còn đặt me sau a bike thì ngược thứ tự.',
        ),
        ask(
          'Trong câu “They call their dog Lucky.”, <b>Lucky</b> là gì?',
          'Bổ ngữ của tân ngữ',
          ['Tân ngữ thứ hai', 'Bổ ngữ của chủ ngữ', 'Trạng ngữ'],
          'Con chó và Lucky là một, nên Lucky nói rõ tân ngữ their dog: đó là bổ ngữ của tân ngữ. Nếu là tân ngữ thứ hai thì phải là một vật khác. Chủ ngữ they cũng không mang tên Lucky.',
        ),
        ask(
          'Câu nào đúng?',
          'I like it.',
          ['I like.', 'I it like.', 'I am like it.'],
          'Like là ngoại động từ nên cần tân ngữ đứng ngay sau: like it. Tiếng Việt nói “Tôi thích” là đủ, tiếng Anh thì không. Thêm am trước like cũng sai, vì câu đã có động từ chính.',
        ),
        ask(
          'Hai câu “He makes her a cake.” và “He makes her angry.” khác nhau thế nào?',
          'Câu đầu có hai tân ngữ, câu sau có tân ngữ và bổ ngữ',
          [
            'Hai câu cùng một mẫu S + V + O + O',
            'Câu đầu có bổ ngữ, câu sau có hai tân ngữ',
            'Cả hai câu đều chỉ có một tân ngữ và không có gì thêm',
          ],
          'A cake là đồ vật anh ấy làm cho cô ấy, nên câu đầu có hai tân ngữ. Angry là tính từ tả cô ấy, nên là bổ ngữ của tân ngữ. Cùng động từ make mà nghĩa và mẫu câu khác nhau.',
        ),
      ],
      tip: 'Học động từ mới thì học luôn khung của nó: sleep, buy + O, give + người + vật.',
    },
    {
      id: 'sentence-types',
      title: 'Bốn loại câu và dấu câu',
      english: 'Sentence types',
      goal: 'Bạn phân biệt câu kể, câu hỏi, câu mệnh lệnh, câu cảm thán và dùng đúng dấu câu.',
      cards: [
        {
          title: 'Bốn loại câu',
          text: `Tùy mục đích, câu tiếng Anh có bốn loại:
# Loại câu | Để làm gì | Ví dụ
# Câu kể | cho thông tin | She is at home.
# Câu hỏi | hỏi thông tin | Is she at home?
# Mệnh lệnh | bảo, nhờ | Sit down, please.
# Cảm thán | bộc lộ cảm xúc | What a nice day!
Tiếng Việt thường chỉ thêm từ như “không, à, đi, quá”. Tiếng Anh đổi cả <b>trật tự từ</b> và dấu câu.`,
          check: ask(
            'Câu “Open the window, please.” thuộc loại nào?',
            'Câu mệnh lệnh',
            ['Câu kể', 'Câu hỏi', 'Câu cảm thán'],
            'Câu bắt đầu ngay bằng động từ open và dùng để nhờ ai đó làm một việc, nên là câu mệnh lệnh. Please làm lời nhờ lịch sự hơn, nhưng không biến nó thành câu hỏi.',
          ),
        },
        {
          title: 'Câu kể: khẳng định, phủ định',
          text: `Câu kể có chủ ngữ đứng trước động từ và kết thúc bằng dấu chấm.
= S + V + ... .
> The park is open. | Công viên đang mở cửa.
Câu nói “có, đúng” gọi là <b>khẳng định</b>. Câu nói “không” gọi là <b>phủ định</b>, có thêm <b>not</b>:
> The park is not open. | Công viên không mở cửa.
Cả hai đều là câu kể.
! Is open the park. | Câu kể phải để chủ ngữ trước: The park is open.`,
          check: ask(
            'Câu “I am not hungry.” là loại câu gì?',
            'Câu kể, dạng phủ định',
            ['Câu kể, dạng khẳng định', 'Câu hỏi', 'Câu mệnh lệnh'],
            'Câu có chủ ngữ I đứng trước am và cho thông tin, nên là câu kể. Từ not cho biết đây là dạng phủ định. Câu hỏi thì phải đưa am lên trước I và có dấu chấm hỏi.',
          ),
        },
        {
          title: 'Câu hỏi: đảo trật tự',
          text: `Với be, câu hỏi đưa động từ lên <b>trước</b> chủ ngữ và kết thúc bằng dấu chấm hỏi.
= Am / Is / Are + S + ... ?
> You are ready. | Bạn sẵn sàng rồi.
> Are you ready? | Bạn sẵn sàng chưa?
Có thể thêm <b>từ để hỏi</b> ở đầu: what (gì), who (ai), where (ở đâu).
> Where is the gate? | Cổng ở đâu?
! Where the gate is? | Sau từ để hỏi vẫn phải đảo: Where is the gate?`,
          check: ask(
            'Đổi thành câu hỏi: “She is a teacher.”',
            'Is she a teacher?',
            ['She a teacher is?', 'Is a teacher she?', 'Does she is a teacher?'],
            'Để hỏi, đưa is lên trước chủ ngữ she, phần còn lại giữ nguyên. Đẩy is ra cuối hay đảo luôn a teacher lên đều sai. Câu đã có be nên cũng không thêm does.',
          ),
        },
        {
          title: 'Mệnh lệnh và cảm thán',
          text: `<b>Câu mệnh lệnh</b> bắt đầu bằng động từ, chủ ngữ you được hiểu ngầm.
= V + ... .
> Close the door. | Đóng cửa lại.
<b>Câu cảm thán</b> kết thúc bằng dấu chấm than:
= What + (a/an) + tính từ + danh từ + (S + V)!
= How + tính từ / trạng từ + (S + V)!
> What a big wheel! | Vòng quay to quá!
> How beautiful she is! | Cô ấy đẹp quá!
! How a big wheel! | Có danh từ thì dùng what.`,
          check: ask(
            'Điền từ: “___ a lovely song!”',
            'What',
            ['How', 'Who', 'Where'],
            'Sau chỗ trống là a lovely song, tức là có danh từ song, nên câu cảm thán dùng what. How chỉ đi với tính từ hay trạng từ, ví dụ “How lovely!”. Who và where dùng để hỏi.',
          ),
        },
        {
          title: 'Chữ hoa và dấu câu',
          text: `# Dấu | Dùng khi
# . | hết câu kể, câu mệnh lệnh
# ? | hết câu hỏi
# ! | cảm xúc mạnh
# , | ngăn các món trong danh sách, trước but khi nối hai vế câu
Viết hoa: đầu câu, chữ <b>I</b>, tên riêng, tên thứ, tháng, tên nước và ngôn ngữ.
> On Monday, Nam and I study English. | Thứ Hai, Nam và mình học tiếng Anh.
! my friend is vietnamese. | Viết: My friend is Vietnamese.`,
          check: ask(
            'Câu nào viết đúng chữ hoa và dấu câu?',
            'My sister and I speak English.',
            [
              'My sister and i speak English.',
              'My sister and I speak english.',
              'my sister and I speak English.',
            ],
            'Đại từ I luôn viết hoa dù đứng giữa câu. Tên ngôn ngữ như English cũng viết hoa, khác với “tiếng Anh” của tiếng Việt. Chữ đầu câu cũng phải viết hoa, nên my là sai.',
          ),
        },
      ],
      story: {
        title: 'Ở cổng công viên',
        lines: [
          ['Lan: <b>Is</b> the park open<b>?</b>', 'Lan: Công viên có mở cửa không ạ?'],
          ['Tom: Yes. <b>It is</b> open tonight<b>.</b>', 'Tom: Có. Tối nay công viên mở cửa.'],
          ['Lan: <b>Where is</b> the big wheel<b>?</b>', 'Lan: Vòng quay lớn ở đâu ạ?'],
          ['Tom: It is near the lake. <b>Look</b><b>!</b>', 'Tom: Nó ở gần hồ. Nhìn kìa!'],
          ['Lan: <b>How beautiful!</b>', 'Lan: Đẹp quá!'],
          ['Tom: <b>Take</b> this map, please.', 'Tom: Bạn cầm tấm bản đồ này nhé.'],
        ],
        checks: [
          ask(
            'Vì sao Lan nói “<b>Is the park</b> open?” còn Tom nói “<b>It is</b> open”?',
            'Vì câu hỏi đưa is lên trước chủ ngữ, câu kể thì không',
            [
              'Vì Lan lịch sự hơn Tom',
              'Vì the park là số nhiều còn it là số ít',
              'Vì câu của Tom là câu mệnh lệnh',
            ],
            'Lan hỏi nên is đứng trước the park và câu có dấu chấm hỏi. Tom cho thông tin, nên chủ ngữ it đứng trước is và câu kết thúc bằng dấu chấm. The park và it đều chỉ một nơi.',
          ),
          ask(
            'Câu “Take this map, please.” không có chủ ngữ. Vì sao vẫn đúng?',
            'Vì đây là câu mệnh lệnh, chủ ngữ you được hiểu ngầm',
            [
              'Vì đây là câu cảm thán',
              'Vì this map là chủ ngữ',
              'Vì có please thì câu nào cũng bỏ được chủ ngữ',
            ],
            'Câu mệnh lệnh bắt đầu bằng động từ, người nghe tự hiểu là “bạn”. This map là vật được cầm, tức là tân ngữ. Please chỉ làm lời nói lịch sự, bỏ nó đi câu vẫn đúng.',
          ),
        ],
      },
      practice: [
        ask(
          'Câu nào là câu hỏi viết đúng?',
          'Are you tired?',
          ['Are you tired.', 'You tired are?', 'Tired you are?'],
          'Câu hỏi với be có are đứng trước you và kết thúc bằng dấu chấm hỏi. Dùng dấu chấm là sai dấu câu. Hai câu còn lại đặt tired và are sai vị trí.',
        ),
        ask(
          'Câu “The lights are red and blue.” là loại câu gì?',
          'Câu kể',
          ['Câu hỏi', 'Câu mệnh lệnh', 'Câu cảm thán'],
          'Chủ ngữ the lights đứng trước động từ are, câu cho thông tin và kết thúc bằng dấu chấm: đó là câu kể. Câu mệnh lệnh thì phải bắt đầu bằng động từ và không có chủ ngữ.',
        ),
        ask(
          'Chọn dấu câu: “Where is my phone___”',
          '?',
          ['.', '!', ','],
          'Câu có từ để hỏi where và is đứng trước chủ ngữ my phone, nên là câu hỏi và cần dấu chấm hỏi. Dấu chấm dùng cho câu kể, còn dấu phẩy không bao giờ kết thúc câu.',
        ),
        ask(
          'Từ nào trong câu phải viết hoa: “My birthday is in may.”',
          'may',
          ['birthday', 'is', 'in'],
          'Tên các tháng trong tiếng Anh luôn viết hoa: May. Tiếng Việt viết “tháng năm” không hoa nên người học hay quên. Birthday là danh từ thường nên viết chữ thường khi đứng giữa câu.',
        ),
        ask(
          'Đổi thành câu phủ định: “He is my brother.”',
          'He is not my brother.',
          ['He not is my brother.', 'Is he my brother?', 'He is my not brother.'],
          'Câu phủ định với be đặt not ngay sau is. Đặt not trước is hay sau my đều sai vị trí. “Is he my brother?” là câu hỏi, không phải phủ định.',
        ),
        ask(
          'Điền từ: “___ beautiful the lights are!”',
          'How',
          ['What', 'What a', 'Very'],
          'Ngay sau chỗ trống là tính từ beautiful, rồi đến chủ ngữ the lights, nên câu cảm thán dùng how. What phải đi với danh từ, như “What beautiful lights!”. Very không mở đầu kiểu câu này.',
        ),
        ask(
          'Câu nào là câu mệnh lệnh?',
          'Wait here.',
          ['We wait here.', 'Do they wait here?', 'She waits here.'],
          'Câu mệnh lệnh bắt đầu bằng động từ nguyên dạng và không nêu chủ ngữ: wait here. Hai câu có we, she là câu kể. Câu có do they và dấu chấm hỏi là câu hỏi.',
        ),
        ask(
          'Phần nào sai trong câu: “Where your school is?”',
          'your school is',
          ['Where', 'dấu chấm hỏi', 'Không có phần nào sai'],
          'Sau từ để hỏi where, động từ be phải đứng trước chủ ngữ: “Where is your school?”. Câu này giữ trật tự của câu kể nên sai. Từ where và dấu chấm hỏi đều dùng đúng.',
        ),
        ask(
          'Câu nào viết đúng?',
          'Anna is from Canada.',
          ['Anna is from canada.', 'anna is from Canada.', 'Anna is from Canada'],
          'Tên người và tên nước luôn viết hoa, và câu kể phải có dấu chấm ở cuối. Câu cuối cùng trông giống hệt nhưng quên dấu chấm. Viết canada hay anna đều thiếu chữ hoa.',
        ),
        ask(
          'Chọn câu dịch đúng: “Ngôi nhà to quá!”',
          'What a big house!',
          ['How a big house!', 'What big house!', 'How big house!'],
          'Có danh từ house nên dùng what, và house là một vật đếm được nên cần a: “What a big house!”. How không đi với cụm danh từ. Bỏ a là lỗi thường gặp vì tiếng Việt không có từ này.',
        ),
        ask(
          'Đổi thành câu hỏi: “Tom and Mai are at the gate.”',
          'Are Tom and Mai at the gate?',
          ['Is Tom and Mai at the gate?', 'Tom are and Mai at the gate?', 'Do Tom and Mai are at the gate?'],
          'Chủ ngữ là cả cụm Tom and Mai, nên are đứng trước cả cụm đó. Hai người thì không dùng is. Câu đã có be rồi, vì vậy không thêm do ở đầu.',
        ),
        ask(
          'Vì sao câu “Go to bed.” đúng dù không có chủ ngữ?',
          'Vì đây là câu mệnh lệnh nói với người nghe',
          ['Vì đây là câu hỏi ngắn', 'Vì bed là chủ ngữ đứng cuối', 'Vì câu kể nào cũng bỏ được chủ ngữ'],
          'Câu mệnh lệnh bảo người nghe làm gì, nên chủ ngữ you được hiểu ngầm. Câu kể thì không được bỏ chủ ngữ. Bed ở đây là nơi đến, đứng sau giới từ to.',
        ),
        ask(
          'Câu nào dùng dấu phẩy đúng?',
          'I like tea, milk and juice.',
          ['I, like tea milk and juice.', 'I like, tea milk and juice.', 'I like tea milk, and, juice.'],
          'Dấu phẩy ngăn các món trong danh sách: tea, milk and juice. Không đặt dấu phẩy giữa chủ ngữ và động từ, cũng không đặt giữa động từ like và tân ngữ của nó.',
        ),
        ask(
          'Bạn muốn khen tấm ảnh đẹp. Câu nào là câu cảm thán đúng?',
          'What a nice photo!',
          ['Is it a nice photo?', 'How nice photo!', 'What nice a photo!'],
          'Mẫu là what + a + tính từ + danh từ: “What a nice photo!”. Đặt a sau nice là sai trật tự. How chỉ đi với tính từ đứng một mình, ví dụ “How nice!”.',
        ),
      ],
      tip: 'Kể: S trước V. Hỏi: be lên trước S. Bảo: bắt đầu bằng V. Khen: What a...! hoặc How...!',
    },
  ],
});
