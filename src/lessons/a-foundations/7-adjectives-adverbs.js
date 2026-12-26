/* A.VII: Tính từ, trạng từ */
defineChapter('foundations', {
  id: 'adjectives-adverbs',
  title: 'Tính từ, trạng từ',
  blurb: 'Tả người, tả vật và tả cách làm.',
  lessons: [
    {
      id: 'adjective-order',
      title: 'Vị trí của tính từ',
      english: 'Adjectives and their order',
      goal: 'Bạn đặt tính từ đúng chỗ và xếp nhiều tính từ đúng thứ tự.',
      cards: [
        {
          title: 'Trước danh từ, không phải sau',
          text: `Tính từ là từ tả đặc điểm: big, new, happy. Tiếng Việt nói “áo đỏ”, tiếng Anh đảo lại.
= (a / the / my) + tính từ + danh từ
> a red shirt | một cái áo đỏ
> my new school | trường mới của tôi
! a shirt red | Đưa tính từ lên trước: a red shirt.
Tính từ <b>không thêm -s</b> khi danh từ ở số nhiều.
! two reds shirts | Đúng là two red shirts.`,
          check: ask(
            'Câu nào đúng?',
            'They have two black cats.',
            ['They have two cats black.', 'They have two blacks cats.', 'They have black two cats.'],
            'Tính từ black đứng ngay trước danh từ cats và không bao giờ thêm -s. Số đếm two đứng trước tính từ. “Cats black” giữ trật tự “mèo đen” của tiếng Việt.',
          ),
        },
        {
          title: 'Sau be và động từ chỉ giác quan',
          text: `Tính từ còn đứng sau be và một số <b>động từ nối</b>: look (trông), feel, sound (nghe), smell, taste, seem (có vẻ), get, become (trở nên).
= S + be / look / feel / smell… + tính từ
> She looks tired. | Cô ấy trông mệt.
> This soup tastes good. | Món canh này ngon.
! She beautiful. | Thiếu be: She is beautiful.`,
          check: ask(
            'Your new song sounds ___.',
            'great',
            ['greatly', 'is great', 'a great'],
            'Sound là động từ nối nên theo sau là tính từ great, tả bài hát. Greatly là trạng từ. “Sounds is” có hai động từ liền nhau, còn a great thiếu danh từ.',
          ),
        },
        {
          title: 'Thứ tự khi có nhiều tính từ',
          text: `Tiếng Anh xếp theo thứ tự cố định, ý kiến riêng đứng đầu.
= ý kiến + cỡ + tuổi + hình dáng + màu + xuất xứ + chất liệu + danh từ
> a lovely small old house | một ngôi nhà cổ nhỏ xinh
> a big round red balloon | một quả bóng bay đỏ to tròn
> an old Italian leather bag | một cái túi da Ý cũ
Bình thường chỉ nên dùng hai hoặc ba tính từ.`,
          check: ask(
            'She has a ___ bag.',
            'beautiful small blue',
            ['blue small beautiful', 'small blue beautiful', 'blue beautiful small'],
            'Ý kiến (beautiful) đứng đầu, rồi đến cỡ (small), cuối cùng là màu (blue). Các trật tự khác đưa màu hoặc cỡ lên trước ý kiến nên nghe rất lạ với người bản ngữ.',
          ),
        },
        {
          title: 'Dấu phẩy và and',
          text: `- Trước danh từ, các tính từ khác nhóm thường <b>không cần and</b>: a big old tree.
- Hai màu thì nối bằng and: a black and white cat.
- Sau be, luôn có <b>and</b> trước tính từ cuối cùng.
= S + be + tính từ, tính từ + and + tính từ
> The room is small, dark and cold. | Căn phòng nhỏ, tối và lạnh.
! The room is small cold. | Sau be phải có and: small and cold.`,
          check: ask(
            'My grandmother is ___.',
            'old and kind',
            ['old kind', 'kind and', 'an old and kind'],
            'Sau be, hai tính từ phải nối bằng and. “Old kind” chỉ đặt liền nhau được khi có danh từ theo sau. Đã có an thì cũng cần danh từ, ví dụ an old and kind woman.',
          ),
        },
        {
          title: 'Trường hợp đặc biệt',
          text: `- Danh từ tả danh từ, để số ít: a shoe shop, a five-year-old boy (cậu bé năm tuổi).
! a ten-minutes walk | Trước danh từ, bỏ -s: a ten-minute walk.
- Alone, asleep, awake, afraid, alive chỉ đứng <b>sau be</b>.
> The baby is asleep. | Em bé đang ngủ.
! an asleep baby | Nói a sleeping baby.
- <b>The + tính từ</b> chỉ cả nhóm người: the rich, the old.
= the + tính từ + động từ số nhiều`,
          check: ask(
            'They have a ___ daughter.',
            'six-year-old',
            ['six-years-old', 'six years old', 'six-year-olds'],
            'Khi đứng trước danh từ daughter, cụm này hoạt động như một tính từ nên có gạch nối và year không thêm -s. Sau be thì khác: She is six years old.',
          ),
        },
      ],
      story: {
        title: 'Con gấu bông',
        lines: [
          [
            'There is a <b>beautiful old</b> toy stall at the park.',
            'Ở công viên có một quầy đồ chơi cũ rất đẹp.',
          ],
          [
            'Lan can see a <b>big brown</b> bear and a <b>small white</b> rabbit.',
            'Lan thấy một con gấu nâu to và một con thỏ trắng nhỏ.',
          ],
          ['The bear looks <b>soft and friendly</b>.', 'Con gấu trông mềm mại và thân thiện.'],
          [
            '“This is for my <b>five-year-old</b> brother,” she says.',
            '“Cái này cho em trai năm tuổi của mình,” cô ấy nói.',
          ],
          ['Her brother is <b>asleep</b> in a chair.', 'Em trai cô ấy đang ngủ trên ghế.'],
          ['What a <b>lovely</b> night!', 'Một đêm thật đáng yêu!'],
        ],
        checks: [
          ask(
            'Vì sao viết “a big brown bear” mà không viết “a brown big bear”?',
            'Vì cỡ đứng trước màu.',
            ['Vì từ ngắn đứng trước từ dài.', 'Vì brown là danh từ.', 'Vì màu luôn đứng đầu.'],
            'Trật tự cố định là ý kiến, cỡ, tuổi, hình dáng, màu, xuất xứ, chất liệu. Big là cỡ nên đứng trước màu brown. Độ dài của từ không quyết định vị trí.',
          ),
          ask(
            'Câu “Her brother is five” nếu nói đủ là gì?',
            'Her brother is five years old.',
            [
              'Her brother is five-year-old.',
              'Her brother is five year old.',
              'Her brother has five years old.',
            ],
            'Sau be, năm tuổi là five years old, có -s và không có gạch nối. Dạng five-year-old chỉ đứng trước danh từ như trong bài. Tuổi trong tiếng Anh đi với be, không đi với have.',
          ),
        ],
      },
      practice: [
        ask(
          'Lan has a ___.',
          'white dress',
          ['dress white', 'whites dress', 'dress is white'],
          'Tính từ chỉ màu đứng trước danh từ: white dress. “Dress white” theo trật tự “váy trắng” của tiếng Việt. Tính từ cũng không bao giờ thêm -s.',
        ),
        ask(
          'These are very ___ questions.',
          'difficult',
          ['difficults', 'difficulty', 'difficultly'],
          'Tính từ giữ nguyên dạng dù danh từ questions ở số nhiều. Difficulty là danh từ “sự khó khăn”, không đứng sau very để tả questions được.',
        ),
        ask(
          'You look ___ today. Are you OK?',
          'sad',
          ['sadly', 'sadness', 'are sad'],
          'Look nghĩa là “trông có vẻ” là động từ nối, theo sau là tính từ sad. Sadly là trạng từ, sadness là danh từ. Thêm are thì câu thừa một động từ.',
        ),
        ask(
          'Phần nào sai trong câu: “My brother very tall.”',
          'thiếu is trước very',
          ['thừa very', 'My phải là Mine', 'tall phải là talls'],
          'Tính từ tiếng Anh không tự làm vị ngữ như tiếng Việt “anh tôi rất cao”, nó cần be: My brother is very tall. Tall không thêm -s và very đứng đúng chỗ.',
        ),
        ask(
          'It is a ___ table.',
          'big round',
          ['round big', 'big and round a', 'rounds big'],
          'Cỡ đứng trước hình dáng nên là big round table. Round big đảo thứ tự nên không tự nhiên. Tính từ không thêm -s, và mạo từ a chỉ có một, ở đầu cụm.',
        ),
        ask(
          'He has a ___ car.',
          'new Japanese',
          ['Japanese new', 'Japan new', 'new Japan'],
          'Tuổi (new) đứng trước xuất xứ (Japanese). Japan là tên nước, còn khi tả chiếc xe ta cần tính từ Japanese. Đổi thứ tự thành Japanese new là sai quy tắc.',
        ),
        ask(
          'Tính từ nào đứng đầu khi ghép old, nice, wooden với danh từ box?',
          'nice',
          ['old', 'wooden', 'từ nào cũng được'],
          'Ý kiến riêng luôn đứng đầu, nên cụm đúng là a nice old wooden box: ý kiến, tuổi, chất liệu. Wooden chỉ chất liệu nên đứng sát danh từ nhất.',
        ),
        ask(
          'The street is ___.',
          'long and dark',
          ['long dark', 'a long and dark', 'long, dark,'],
          'Sau be, hai tính từ phải có and ở giữa. Đặt liền nhau chỉ đúng khi có danh từ phía sau: a long dark street. Có mạo từ a thì cũng phải có danh từ.',
        ),
        ask(
          'It’s a ___ walk to the station.',
          'ten-minute',
          ['ten-minutes', 'ten minutes', 'tens-minute'],
          'Cụm số và danh từ đứng trước walk đóng vai tính từ, nên minute không thêm -s và có gạch nối. Đứng một mình thì mới nói The walk is ten minutes.',
        ),
        ask(
          'Be quiet! The children are ___.',
          'asleep',
          ['sleep', 'asleeps', 'a sleep'],
          'Asleep là tính từ chỉ đứng sau be, nghĩa là đang ngủ. Sleep là động từ hoặc danh từ nên không đi ngay sau are. Tính từ không thêm -s.',
        ),
        ask(
          'Câu nào đúng?',
          'I like your lovely long red scarf.',
          [
            'I like your red long lovely scarf.',
            'I like your long lovely red scarf.',
            'I like your scarf lovely long red.',
          ],
          'Thứ tự đúng là ý kiến (lovely), cỡ và độ dài (long), rồi màu (red). Tất cả đứng giữa your và scarf, không đứng sau danh từ như tiếng Việt.',
        ),
        ask(
          'Câu nào dịch đúng: “Cô ấy có đôi mắt nâu to.”',
          'She has big brown eyes.',
          ['She has eyes big brown.', 'She has brown big eyes.', 'She has bigs brown eyes.'],
          'Cỡ đứng trước màu, và cả hai đứng trước danh từ eyes. Trật tự tiếng Việt đặt danh từ lên đầu nên rất dễ dịch sai. Tính từ giữ nguyên dù eyes là số nhiều.',
        ),
        ask(
          'Câu nào SAI?',
          'We can see an afraid dog.',
          ['The dog is afraid.', 'We can see a small dog.', 'The dog looks afraid.'],
          'Afraid thuộc nhóm tính từ chỉ đứng sau be hoặc động từ nối như look, không đứng trước danh từ. Muốn đặt trước dog, bạn dùng từ khác, ví dụ a frightened dog.',
        ),
        ask(
          'This hospital is for ___.',
          'the old',
          ['old', 'the olds', 'olds'],
          'The cộng tính từ chỉ cả một nhóm người: the old là những người già. Thiếu the thì old không thể đứng một mình như danh từ. Dạng này cũng không thêm -s.',
        ),
      ],
      tip: 'Ý kiến đi đầu, chất liệu đứng cuối, danh từ đứng sau tất cả.',
    },
    {
      id: 'ed-ing-adjectives',
      title: 'Bored hay boring?',
      english: '-ed and -ing adjectives',
      goal: 'Bạn phân biệt tính từ -ed tả cảm giác với tính từ -ing tả thứ gây ra cảm giác.',
      cards: [
        {
          title: 'Cảm giác và nguyên nhân',
          text: `Nhiều tính từ có hai dạng cùng gốc nhưng khác vai.
= -ed: cảm thấy thế nào | -ing: gây ra cảm giác đó
> I am bored. | Tôi thấy chán.
> This film is boring. | Bộ phim này chán.
Tiếng Việt dùng cùng một chữ “chán” cho cả hai, nên bạn cần tự hỏi: ai cảm thấy, cái gì gây ra?
! I am boring. (ý “tôi thấy chán”) | Câu này nghĩa là “tôi là người tẻ nhạt”.`,
          check: ask(
            'The film is two hours too long. It’s very ___.',
            'boring',
            ['bored', 'bore', 'boringly'],
            'Bộ phim là thứ gây ra cảm giác chán nên dùng boring. Bored tả người đang thấy chán, mà phim thì không có cảm giác. Boringly là trạng từ, không đứng sau is ở đây.',
          ),
        },
        {
          title: 'Các cặp hay gặp',
          text: `# -ed (cảm thấy) | -ing (gây ra)
# excited | exciting: hào hứng
# interested | interesting: thú vị
# tired | tiring: mệt
# surprised | surprising: ngạc nhiên
# confused | confusing: bối rối
Còn có amazed/amazing, frightened/frightening, relaxed/relaxing, disappointed/disappointing, embarrassed/embarrassing.`,
          check: ask(
            'Tom is ___ because the roller coaster is very fast.',
            'excited',
            ['exciting', 'excite', 'excitedly'],
            'Tom là người có cảm giác hào hứng nên dùng excited. Tàu lượn gây ra cảm giác đó thì mới là exciting. Excite là động từ, còn excitedly là trạng từ.',
          ),
        },
        {
          title: 'Mẹo người và vật',
          text: `Vật, sự việc không có cảm giác nên đi với <b>-ing</b>. Người thường đi với <b>-ed</b>.
= người / con vật + be / feel + -ed
= vật / sự việc + be + -ing
> The lesson is confusing, so we are confused. | Bài khó hiểu nên chúng tôi rối.
Nhưng người cũng có thể là -ing khi họ <b>gây ra</b> cảm giác cho người khác:
> Our teacher is very interesting. | Cô giáo tôi rất thú vị.`,
          check: ask(
            'Everyone sleeps when he talks. He is a ___ speaker.',
            'boring',
            ['bored', 'bore', 'boredom'],
            'Người này làm người khác chán đến ngủ gật, tức là gây ra cảm giác, nên dùng boring. Bored speaker là người nói đang thấy chán. Bore là động từ, boredom là danh từ.',
          ),
        },
        {
          title: 'Giới từ đi kèm -ed',
          text: `Tính từ -ed thường đi với giới từ cố định, nên học cả cụm.
= interested in | excited about | bored with
= tired of | surprised at / by | frightened of
> I’m interested in music. | Tôi quan tâm đến âm nhạc.
> She is tired of this job. | Cô ấy chán công việc này.
! I’m interesting in music. | Người quan tâm thì dùng -ed: interested in.`,
          check: ask(
            'My son is interested ___ animals.',
            'in',
            ['about', 'with', 'of'],
            'Interested đi với in, một cụm cố định cần thuộc. Tiếng Việt nói “quan tâm về, đến” nên dễ chọn about, nhưng about lại đi với excited: excited about the trip.',
          ),
        },
        {
          title: 'Lỗi hay gặp',
          text: `- Đừng quên be, đây là lỗi rất phổ biến:
! I very tired. | Thiếu am: I am very tired.
- Phần -ed là tính từ, không phải động từ quá khứ. She is bored nói về hiện tại.
- Không phải tính từ nào cũng có cặp: chỉ có <b>delighted</b> (vui mừng), không có delighting. Scared (sợ) đi với <b>scary</b>.
= I’m scared. | It’s scary.
> This ride is scary. | Trò này đáng sợ.`,
          check: ask(
            'That dark house is very ___. The children are scared.',
            'scary',
            ['scared', 'scare', 'scaredly'],
            'Ngôi nhà gây ra nỗi sợ nên dùng scary, dạng đi cặp với scared. Scared tả người đang sợ, tức là bọn trẻ ở câu sau. Scare là động từ “làm cho sợ”.',
          ),
        },
      ],
      story: {
        title: 'Một đêm nhiều cảm xúc',
        lines: [
          [
            'Anna: I’m so <b>excited</b>! The big wheel is <b>amazing</b>!',
            'Anna: Mình háo hức quá! Vòng quay lớn thật tuyệt vời!',
          ],
          ['Minh: I’m a little <b>frightened</b>. It’s very high.', 'Minh: Mình hơi sợ. Nó cao lắm.'],
          ['Anna: Don’t worry. It’s slow and <b>relaxing</b>.', 'Anna: Đừng lo. Nó chậm và thư giãn lắm.'],
          ['Minh: Is the ghost house <b>interesting</b>?', 'Minh: Nhà ma có thú vị không?'],
          [
            'Anna: No, it’s <b>disappointing</b>. The ghosts look <b>bored</b>!',
            'Anna: Không, đáng thất vọng lắm. Mấy con ma trông chán đời!',
          ],
          [
            'Minh: Ha ha! OK, I’m not <b>interested</b> in that.',
            'Minh: Ha ha! Vậy mình không hứng thú với chỗ đó.',
          ],
        ],
        checks: [
          ask(
            'Vì sao Anna nói các con ma trông “bored” chứ không phải “boring”?',
            'Vì mấy con ma có vẻ đang cảm thấy chán.',
            ['Vì sau look luôn dùng -ed.', 'Vì ma là danh từ số nhiều.', 'Vì ngôi nhà ma làm Anna chán.'],
            'Bored tả cảm giác của chính chủ ngữ, ở đây là người đóng vai ma. Sau look vẫn dùng -ing được khi tả thứ gây cảm giác, ví dụ The book looks interesting.',
          ),
          ask(
            'Nếu Minh nói “The big wheel is ___” để diễn tả nó làm Minh sợ, từ nào đúng?',
            'frightening',
            ['frightened', 'fright', 'frighten'],
            'Vòng quay gây ra nỗi sợ nên cần dạng -ing. Trong bài, Minh dùng frightened vì đang nói cảm giác của mình. Fright là danh từ, frighten là động từ.',
          ),
        ],
      },
      practice: [
        ask(
          'I’m ___. There is nothing to do here.',
          'bored',
          ['boring', 'bore', 'boredom'],
          'Không có gì làm nên người nói cảm thấy chán: bored. “I’m boring” nghĩa là tôi là người tẻ nhạt. Boredom là danh từ “sự buồn chán”.',
        ),
        ask(
          'This book is very ___. I can’t stop reading.',
          'interesting',
          ['interested', 'interest', 'interests'],
          'Cuốn sách là vật, gây ra sự thú vị, nên dùng -ing. Interested tả người có hứng thú. Interest là danh từ hoặc động từ, không đứng sau very để tả sách.',
        ),
        ask(
          'It’s ten at night and Mom is very ___.',
          'tired',
          ['tiring', 'tire', 'tiredness'],
          'Mẹ là người cảm thấy mệt vào buổi tối nên dùng tired. Tiring tả công việc, chuyến đi làm người ta mệt. Tiredness là danh từ, không đứng sau very.',
        ),
        ask(
          'Phần nào sai trong câu: “I am interesting in history.”',
          'interesting',
          ['am', 'in', 'history'],
          'Người nói có hứng thú với lịch sử nên phải là interested: I am interested in history. Giới từ in đi đúng với từ này, và am khớp với chủ ngữ I.',
        ),
        ask(
          'The news is ___. Everyone is surprised.',
          'surprising',
          ['surprised', 'surprise', 'surprises'],
          'Tin tức gây ra sự ngạc nhiên nên dùng surprising. Everyone là người cảm thấy nên ở câu sau dùng surprised. Hai dạng này thường xuất hiện thành cặp như vậy.',
        ),
        ask(
          'I don’t understand this map. It is ___.',
          'confusing',
          ['confused', 'confuse', 'confusion'],
          'Tấm bản đồ làm người đọc rối nên dùng confusing. Người đọc thì confused. Confuse là động từ, confusion là danh từ, đều không hợp để tả tấm bản đồ ở đây.',
        ),
        ask(
          'The children are excited ___ the trip.',
          'about',
          ['in', 'of', 'with it'],
          'Excited đi với about trước sự việc sắp tới. In đi với interested, còn of đi với tired hoặc frightened. Mỗi tính từ có giới từ riêng nên hãy học cả cụm.',
        ),
        ask(
          'A hot bath is very ___ after work.',
          'relaxing',
          ['relaxed', 'relax', 'relaxes'],
          'Bồn tắm nước nóng làm ta thư giãn, nó là nguyên nhân, nên dùng relaxing. Người tắm xong thì cảm thấy relaxed. Relax là động từ nên không đứng sau is very.',
        ),
        ask(
          'Câu nào có nghĩa “Thầy ấy là người tẻ nhạt”?',
          'He is boring.',
          ['He is bored.', 'He bores.', 'He is bore.'],
          'Người gây chán cho người khác thì là boring. He is bored nghĩa là thầy ấy đang thấy chán. Vậy -ing vẫn dùng cho người khi người đó là nguyên nhân.',
        ),
        ask(
          'Câu nào dịch đúng: “Tôi thất vọng về món quà.”',
          'I am disappointed with the gift.',
          ['I am disappointing with the gift.', 'I disappointed with the gift.', 'The gift is disappointed.'],
          'Tôi là người cảm thấy nên dùng disappointed, và cần am vì đây là tính từ. Món quà không có cảm giác, muốn tả nó phải nói The gift is disappointing.',
        ),
        ask(
          'Work is ___ and I am ___.',
          'tiring / tired',
          ['tired / tiring', 'tiring / tiring', 'tired / tired'],
          'Công việc gây mệt nên là tiring, còn tôi cảm thấy mệt nên là tired. Đảo hai từ lại sẽ thành công việc biết mệt, còn tôi làm người khác mệt.',
        ),
        ask(
          'Hoa’s face is red. She feels ___.',
          'embarrassed',
          ['embarrassing', 'embarrass', 'embarrassment is'],
          'Sau feel, ta tả cảm giác của Hoa nên dùng embarrassed: xấu hổ. Embarrassing tả tình huống gây xấu hổ. Embarrass là động từ nên không đi ngay sau feels.',
        ),
        ask(
          'Vì sao câu “The game is excited” sai?',
          'Vì trò chơi không có cảm giác, phải dùng exciting.',
          ['Vì thiếu giới từ about.', 'Vì phải bỏ is.', 'Vì excited chỉ dùng ở quá khứ.'],
          'Dạng -ed tả cảm giác của người hoặc con vật. Trò chơi là thứ gây hào hứng nên dùng exciting. Excited là tính từ, dùng được ở mọi thời điểm, không riêng quá khứ.',
        ),
        ask(
          'Lan is frightened ___ dogs.',
          'of',
          ['in', 'to', 'about at'],
          'Frightened đi với of, giống như afraid of. Dạng -ed đúng vì Lan là người cảm thấy sợ. Những con chó làm Lan sợ thì là frightening dogs.',
        ),
      ],
      tip: 'Người cảm thấy thì -ed, thứ gây ra thì -ing.',
    },
    {
      id: 'adverbs-manner',
      title: 'Làm như thế nào?',
      english: 'Adverbs of manner',
      goal: 'Bạn tả được cách làm một việc và không nhầm tính từ với trạng từ.',
      cards: [
        {
          title: 'Tính từ tả danh từ, trạng từ tả động từ',
          text: `Trạng từ chỉ cách thức trả lời câu hỏi “làm <b>như thế nào</b>?”.
= tính từ + danh từ | động từ + trạng từ
> She is a careful driver. | Cô ấy là người lái xe cẩn thận.
> She drives carefully. | Cô ấy lái xe cẩn thận.
Tiếng Việt dùng một chữ “cẩn thận” cho cả hai câu, tiếng Anh thì đổi dạng.
! She drives careful. | Tả động từ drives nên dùng carefully.`,
          check: ask(
            'Please speak ___. The baby is asleep.',
            'quietly',
            ['quiet', 'quietness', 'be quiet'],
            'Từ cần điền tả cách nói (speak) nên phải là trạng từ quietly. Quiet là tính từ, đi với danh từ hoặc sau be: Be quiet. Quietness là danh từ “sự yên lặng”.',
          ),
        },
        {
          title: 'Thêm -ly thế nào?',
          text: `= tính từ + -ly
# Đuôi | Cách đổi | Ví dụ
# thường | + ly | slow → slowly
# phụ âm + y | y → ily | easy → easily
# -le | bỏ e, + y | gentle → gently
# -ic | + ally | basic → basically
Đuôi -ful thêm bình thường nên có hai chữ l: careful → carefully.
Ngoại lệ: true → truly, public → publicly.`,
          check: ask(
            'Trạng từ của happy viết thế nào?',
            'happily',
            ['happyly', 'happly', 'happiely'],
            'Happy kết thúc bằng phụ âm p và y, nên đổi y thành i rồi thêm -ly: happily. Giữ nguyên y là lỗi chính tả hay gặp. Quy tắc này giống easy thành easily.',
          ),
        },
        {
          title: 'Good → well và nhóm không đổi',
          text: `<b>Good</b> là tính từ, trạng từ của nó là <b>well</b>.
> He is a good cook. He cooks well. | Anh ấy nấu ăn giỏi.
Các từ sau <b>không đổi dạng</b>: fast, hard, early, late.
= work hard, run fast, get up early, come late
! He runs fastly. | Không có fastly: He runs fast.
Cẩn thận: <b>hardly</b> nghĩa là “hầu như không”, <b>lately</b> là “dạo gần đây”.`,
          check: ask(
            'My sister speaks English very ___.',
            'well',
            ['good', 'goodly', 'nice'],
            'Từ cần điền tả cách nói tiếng Anh nên dùng trạng từ well. Good và nice là tính từ, đi với danh từ: She speaks good English. Goodly không phải trạng từ của good.',
          ),
        },
        {
          title: 'Đứng ở đâu?',
          text: `Trạng từ cách thức thường đứng <b>sau động từ</b>, hoặc sau tân ngữ nếu có.
= S + V + (O) + trạng từ
> He drives slowly. | Anh ấy lái chậm.
> She closes the door quietly. | Cô ấy đóng cửa nhẹ nhàng.
! She closes quietly the door. | Không chen giữa động từ và tân ngữ.
Very, really, so đứng trước trạng từ: very slowly.`,
          check: ask(
            'Câu nào đúng?',
            'Nam plays the guitar beautifully.',
            [
              'Nam plays beautifully the guitar.',
              'Nam plays the guitar beautiful.',
              'Nam beautiful plays the guitar.',
            ],
            'Trạng từ đứng sau tân ngữ the guitar, không chen giữa plays và tân ngữ. Beautiful là tính từ nên không tả được động từ plays, dù tiếng Việt dùng cùng một chữ “hay”.',
          ),
        },
        {
          title: 'Đuôi -ly mà không phải trạng từ',
          text: `Friendly, lovely, lonely, silly, ugly là <b>tính từ</b>. Muốn tả cách làm, dùng cụm:
= in a friendly way
> He talks to us in a friendly way. | Ông ấy nói chuyện với chúng tôi một cách thân thiện.
Sau <b>be, look, feel, smell, taste, sound</b> dùng tính từ, không dùng trạng từ:
! This flower smells sweetly. | Tả bông hoa, không tả cách ngửi: smells sweet.
> I feel well. | Tôi thấy khỏe. (well ở đây là tính từ “khỏe”)`,
          check: ask(
            'The pizza smells ___.',
            'delicious',
            ['deliciously', 'well is', 'delicious way'],
            'Smell ở đây là động từ nối, từ theo sau tả cái bánh nên dùng tính từ delicious. Trạng từ deliciously sẽ tả cách ngửi, mà cái bánh thì không ngửi gì cả.',
          ),
        },
      ],
      story: {
        title: 'Người lái vòng quay',
        lines: [
          [
            'Mr. Hai is a <b>careful</b> worker. He starts the wheel <b>slowly</b>.',
            'Ông Hải là người làm việc cẩn thận. Ông cho vòng quay chạy chậm rãi.',
          ],
          ['He works <b>hard</b> every night.', 'Tối nào ông cũng làm việc chăm chỉ.'],
          ['He knows every machine very <b>well</b>.', 'Ông biết rất rõ từng chiếc máy.'],
          ['The children wait <b>quietly</b> in line.', 'Bọn trẻ xếp hàng chờ trật tự.'],
          [
            'Mr. Hai talks to them <b>in a friendly way</b>.',
            'Ông Hải nói chuyện với chúng một cách thân thiện.',
          ],
          [
            '“Hold on <b>tight</b>!” he says, and they all laugh <b>happily</b>.',
            '“Bám chắc nhé!” ông nói, và cả bọn cười vui vẻ.',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “a careful worker” nhưng lại viết “starts the wheel slowly”?',
            'Vì careful tả danh từ worker, slowly tả động từ starts.',
            [
              'Vì careful không có dạng -ly.',
              'Vì slowly đứng ở cuối câu nào cũng được.',
              'Vì worker là người, wheel là vật.',
            ],
            'Tính từ đi với danh từ, trạng từ đi với động từ. Careful có dạng trạng từ là carefully, dùng khi nói He works carefully. Chuyện người hay vật không liên quan.',
          ),
          ask(
            'Nếu đổi “He works hard” thành “He hardly works”, nghĩa thay đổi thế nào?',
            'Thành “ông hầu như không làm việc”.',
            ['Nghĩa không đổi.', 'Thành “ông làm việc rất chăm”.', 'Thành “công việc của ông rất khó”.'],
            'Hard vừa là tính từ vừa là trạng từ “chăm chỉ”. Hardly tuy có -ly nhưng mang nghĩa khác hẳn: “hầu như không”, và đứng trước động từ thường.',
          ),
        ],
      },
      practice: [
        ask(
          'He walks very ___.',
          'slowly',
          ['slow is', 'slowness', 'slowlier'],
          'Từ cần điền tả cách đi nên dùng trạng từ slowly, và very đứng trước nó. Slowness là danh từ. Slowly thêm -er không phải dạng đúng trong tiếng Anh.',
        ),
        ask(
          'Trạng từ của easy là gì?',
          'easily',
          ['easyly', 'easly', 'easy way'],
          'Easy kết thúc bằng phụ âm và y, nên y đổi thành i rồi thêm -ly. Viết easyly là quên đổi y, còn easly là bỏ mất một nguyên âm.',
        ),
        ask(
          'Tom is a ___ singer.',
          'good',
          ['well', 'goodly', 'beautifully'],
          'Từ cần điền đứng trước danh từ singer nên phải là tính từ good. Well và beautifully là trạng từ, dùng để tả động từ: Tom sings well.',
        ),
        ask(
          'My father drives ___.',
          'carefully',
          ['careful', 'care', 'carefuly'],
          'Drives là động từ nên cần trạng từ carefully. Careful là tính từ, dùng khi nói a careful driver. Tính từ đã có một chữ l, thêm -ly thành hai, nên viết carefuly là thiếu.',
        ),
        ask(
          'Phần nào sai trong câu: “She can run very fastly.”',
          'fastly',
          ['can', 'run', 'very'],
          'Fast vừa là tính từ vừa là trạng từ, không có dạng fastly. Câu đúng: She can run very fast. Very đứng trước trạng từ là đúng chỗ, và sau can là động từ nguyên dạng.',
        ),
        ask(
          'You look ___ in that dress.',
          'beautiful',
          ['beautifully', 'beauty', 'well beautiful'],
          'Look ở đây nghĩa là “trông”, là động từ nối, nên theo sau là tính từ tả you. Beautifully tả cách làm một việc, ví dụ sing beautifully. Beauty là danh từ.',
        ),
        ask(
          'Câu nào đúng?',
          'He opens the box slowly.',
          ['He opens slowly the box.', 'He opens the box slow way.', 'He slow opens the box.'],
          'Trạng từ cách thức đứng sau tân ngữ the box. Tiếng Anh không cho nó chen vào giữa động từ và tân ngữ. Slow là tính từ nên không đứng trước opens.',
        ),
        ask(
          'I can ___ hear you. Please speak loudly.',
          'hardly',
          ['hard', 'very hard', 'hardness'],
          'Người nói gần như không nghe được, nên dùng hardly, nghĩa là “hầu như không”, đứng trước động từ hear. Hard nghĩa là chăm chỉ, mạnh, và đứng sau động từ.',
        ),
        ask(
          'Our neighbor is very ___.',
          'friendly',
          ['friendlily way', 'friend', 'in a friendly way'],
          'Friendly tuy có đuôi -ly nhưng là tính từ, đứng được sau be. In a friendly way chỉ dùng để tả cách làm một việc. Friend là danh từ nên không đi với very.',
        ),
        ask(
          'Viết lại: “Mai is a fast swimmer.”',
          'Mai swims fast.',
          ['Mai swims fastly.', 'Mai fast swims.', 'Mai is swim fast.'],
          'Khi đổi danh từ swimmer thành động từ swims, từ tả cũng thành trạng từ, nhưng fast giữ nguyên dạng và đứng sau động từ. Is và swim không đứng cạnh nhau như vậy.',
        ),
        ask(
          'Câu nào dịch đúng: “Anh ấy làm việc chăm chỉ.”',
          'He works hard.',
          ['He works hardly.', 'He hardly works.', 'He is work hard.'],
          'Hard giữ nguyên khi làm trạng từ. Hardly works lại nghĩa là hầu như không làm việc, trái hẳn ý muốn nói. Câu có is work ghép hai động từ, không đúng.',
        ),
        ask(
          'This coffee tastes ___.',
          'bad',
          ['badly', 'badness', 'is bad'],
          'Taste là động từ nối, từ theo sau tả cà phê nên dùng tính từ bad. Badly tả cách làm một việc, ví dụ He sings badly. Thêm is thì thừa một động từ.',
        ),
        ask(
          'The bus often comes ___, so we wait a long time.',
          'late',
          ['lately', 'latest of', 'lateness'],
          'Late vừa là tính từ vừa là trạng từ, nghĩa là muộn. Lately có -ly nhưng nghĩa là “dạo gần đây”, không diễn tả xe đến muộn. Lateness là danh từ.',
        ),
        ask(
          'Nhóm nào chỉ gồm tính từ?',
          'friendly, lonely, silly',
          ['slowly, quickly, happily', 'well, friendly, slowly', 'quietly, lovely, easily'],
          'Friendly, lonely và silly có đuôi -ly nhưng tả người, vật, đứng trước danh từ hoặc sau be. Slowly, quickly, happily, quietly, easily đều là trạng từ tả cách làm.',
        ),
      ],
      tip: 'Tả danh từ dùng tính từ, tả động từ dùng trạng từ.',
    },
    {
      id: 'adverb-position',
      title: 'Always đứng ở đâu?',
      english: 'Adverbs of frequency and position',
      goal: 'Bạn nói được mức độ thường xuyên và đặt trạng từ đúng chỗ trong câu.',
      cards: [
        {
          title: 'Từ luôn luôn đến không bao giờ',
          text: `Trạng từ tần suất trả lời câu hỏi “<b>How often?</b>” (bao lâu một lần?).
# Từ | Mức độ
# always | luôn luôn, 100%
# usually / often | thường / hay
# sometimes | thỉnh thoảng
# rarely, seldom | hiếm khi
# never | không bao giờ, 0%
> I always have breakfast. | Tôi luôn ăn sáng.`,
          check: ask(
            'I don’t like coffee, so I ___ drink it.',
            'never',
            ['always', 'usually', 'often'],
            'Không thích cà phê nên không uống, vì vậy dùng never, mức 0%. Always, usually và often đều cho biết việc xảy ra nhiều, trái với lý do ở vế trước.',
          ),
        },
        {
          title: 'Trước động từ thường, sau be',
          text: `= S + always / often / never + động từ thường
= S + am / is / are + always / often / never
> She often walks to school. | Cô ấy hay đi bộ đến trường.
> She is often late. | Cô ấy hay muộn.
Có trợ động từ (can, don’t…), trạng từ đứng <b>sau trợ động từ</b>, trước động từ chính:
> You can always call me. | Bạn luôn có thể gọi cho tôi.
! He is late always. | Đặt sau be: He is always late.`,
          check: ask(
            'Câu nào đúng?',
            'My brother is always hungry.',
            ['My brother always is hungry.', 'My brother is hungry always.', 'Always my brother is hungry.'],
            'Động từ là is nên always đứng ngay sau nó. Đặt trước is là nhầm với quy tắc của động từ thường, như always eats. Always cũng không mở đầu câu kể bình thường.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `<b>Never, rarely, seldom</b> đã phủ định sẵn, không thêm not.
! I don’t never eat meat. | Nói I never eat meat.
Trong câu hỏi, trạng từ đứng sau chủ ngữ:
= Do / Does + S + often + V? | Are / Is + S + often …?
> Do you usually get up early? | Bạn có thường dậy sớm không?
Hỏi “có bao giờ” thì dùng <b>ever</b>:
> Do you ever cook? | Bạn có bao giờ nấu ăn không?`,
          check: ask(
            'Do you ___ go to the park at night?',
            'ever',
            ['never not', 'rarely not', 'every'],
            'Câu hỏi “có bao giờ” dùng ever, đứng sau chủ ngữ you và trước động từ go. Never và rarely đã mang nghĩa phủ định nên không thêm not. Every phải đi với danh từ, như every night.',
          ),
        },
        {
          title: 'Cụm dài thì đứng cuối câu',
          text: `Every day, once a week, on Mondays đứng <b>cuối câu</b>, đôi khi ở đầu câu.
= once / twice / three times + a day / week / month
> I go swimming twice a week. | Tôi đi bơi hai lần một tuần.
! I every day go to work. | Nói I go to work every day.
Sometimes, usually, often linh hoạt hơn. Sometimes hay đứng đầu câu:
> Sometimes I walk home. | Đôi khi tôi đi bộ về nhà.`,
          check: ask(
            'Câu nào đúng?',
            'Lan visits her grandparents every weekend.',
            [
              'Lan every weekend visits her grandparents.',
              'Lan visits every weekend her grandparents.',
              'Lan always every weekend visits her grandparents.',
            ],
            'Every weekend là cụm dài nên đứng cuối câu, sau tân ngữ. Đặt trước động từ là theo trật tự tiếng Việt “Lan cuối tuần nào cũng…”. Nó cũng không chen giữa động từ và tân ngữ.',
          ),
        },
        {
          title: 'Thứ tự ở cuối câu',
          text: `Khi cuối câu có nhiều trạng từ:
= cách thức + nơi chốn + thời gian
> He works hard at school every day. | Ngày nào nó cũng học chăm ở trường.
! I go every day to school. | Nơi chốn trước, thời gian sau: I go to school every day.
Tiếng Việt hay đặt thời gian lên đầu. Tiếng Anh cũng cho phép:
> On Sundays, we eat at home. | Chủ nhật chúng tôi ăn ở nhà.
Trạng từ mức độ như very, really, quite đứng trước tính từ.`,
          check: ask(
            'She sings ___.',
            'beautifully at church on Sundays',
            [
              'on Sundays beautifully at church',
              'at church on Sundays beautifully',
              'on Sundays at church beautifully',
            ],
            'Thứ tự thông thường ở cuối câu là cách thức (beautifully), nơi chốn (at church), rồi thời gian (on Sundays). Thời gian chen lên đầu cụm này nghe không tự nhiên.',
          ),
        },
      ],
      story: {
        title: 'Thói quen của Nam',
        lines: [
          ['Nam <b>usually</b> works at the park at night.', 'Nam thường làm việc ở công viên vào ban đêm.'],
          [
            'He is <b>never</b> late, but he is <b>often</b> tired.',
            'Cậu không bao giờ đi muộn, nhưng hay mệt.',
          ],
          ['<b>Sometimes</b> he sleeps on the bus.', 'Thỉnh thoảng cậu ngủ trên xe buýt.'],
          ['Tom: Do you <b>ever</b> ride the roller coaster?', 'Tom: Bạn có bao giờ đi tàu lượn không?'],
          [
            'Nam: Yes, <b>once a week</b>, but I <b>always</b> close my eyes!',
            'Nam: Có, mỗi tuần một lần, nhưng mình luôn nhắm mắt!',
          ],
          ['Nam: I can <b>never</b> look down.', 'Nam: Mình không bao giờ dám nhìn xuống.'],
        ],
        checks: [
          ask(
            'Vì sao viết “Nam usually works” nhưng lại viết “he is often tired”?',
            'Vì trạng từ đứng trước động từ thường nhưng sau be.',
            [
              'Vì usually đứng trước, often đứng sau mọi động từ.',
              'Vì tired là tính từ dài.',
              'Vì câu đầu nói về nơi chốn.',
            ],
            'Works là động từ thường nên usually đứng trước nó. Is là be nên often đứng sau. Nếu đổi hai trạng từ cho nhau, vị trí vẫn theo động từ, không theo từng từ.',
          ),
          ask(
            'Nếu đổi “once a week” thành “mỗi tháng ba lần”, cụm nào đúng?',
            'three times a month',
            ['three time a month', 'third a month', 'three times of month'],
            'Từ ba lần trở lên dùng số cộng times, có -s, rồi a month. Một lần và hai lần có từ riêng là once, twice. Giữa times và a month không có of.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ go to bed at ten.',
          'usually',
          ['am usually', 'every day', 'usual'],
          'Go là động từ thường nên usually đứng ngay trước nó, không cần am. Every day phải đứng cuối câu. Usual là tính từ, chỉ đi với danh từ.',
        ),
        ask(
          'Câu nào đúng?',
          'Anna is never late.',
          ['Anna never is late.', 'Anna isn’t never late.', 'Anna is late never.'],
          'Với be, trạng từ tần suất đứng ngay sau: is never late. Never đã mang nghĩa phủ định nên không đi với isn’t. Đặt never ở cuối câu không đúng trật tự.',
        ),
        ask(
          'It rains a lot in this town, so I ___ carry an umbrella.',
          'always',
          ['never', 'rarely', 'am always'],
          'Mưa nhiều nên lúc nào cũng mang ô: always, mức 100%. Never và rarely trái với lý do. Am không đứng trước động từ thường carry.',
        ),
        ask(
          'We go to the cinema ___.',
          'twice a month',
          ['two times of month', 'twice month', 'two a month'],
          'Hai lần là twice, rồi đến a month với nghĩa “mỗi tháng”. Thiếu a hoặc thay bằng of đều sai mẫu. Cụm này đứng ở cuối câu.',
        ),
        ask(
          'Phần nào sai trong câu: “He doesn’t never eat fish.”',
          'doesn’t never',
          ['He', 'eat', 'fish'],
          'Doesn’t và never đều phủ định, tiếng Anh chuẩn chỉ dùng một: He never eats fish hoặc He doesn’t ever eat fish. Khi bỏ doesn’t, nhớ thêm -s vào eat.',
        ),
        ask(
          'Đặt often vào câu: “You can see stars here.”',
          'You can often see stars here.',
          [
            'You often can stars see here.',
            'You can see often stars here.',
            'You can see stars often here is.',
          ],
          'Có trợ động từ can thì often đứng sau can và trước động từ chính see. Trạng từ không chen giữa động từ và tân ngữ, nên see often stars là sai.',
        ),
        ask(
          '___ do you visit your parents? Once a month.',
          'How often',
          ['How long', 'How many', 'How much'],
          'Câu trả lời once a month cho biết mức thường xuyên, nên hỏi bằng how often. How long hỏi kéo dài bao lâu. How many cần danh từ đếm được theo sau.',
        ),
        ask(
          'Câu nào đúng?',
          'I drink milk every morning.',
          ['I every morning drink milk.', 'I drink every morning milk.', 'I am drink milk every morning.'],
          'Every morning đứng cuối câu, sau tân ngữ milk. Đặt trước động từ là theo thói quen tiếng Việt. Am không đi cùng động từ thường drink ở dạng này.',
        ),
        ask(
          'Are you ___ at home in the evening?',
          'usually',
          ['usual', 'do usually', 'every'],
          'Trong câu hỏi với be, trạng từ đứng sau chủ ngữ you: Are you usually at home? Usual là tính từ. Do không xuất hiện khi câu đã có are.',
        ),
        ask(
          'My parents ___ eat out. Maybe once a year.',
          'rarely',
          ['always', 'usually', 'don’t rarely'],
          'Mỗi năm một lần là rất ít, nên dùng rarely (hiếm khi). Từ này đã mang nghĩa gần như phủ định, vì vậy không thêm don’t. Always và usually trái nghĩa.',
        ),
        ask(
          'Câu nào có trật tự tự nhiên nhất?',
          'She works at a school every day.',
          [
            'She works every day at a school hard.',
            'She every day works at a school.',
            'She at a school works every day.',
          ],
          'Ở cuối câu, nơi chốn (at a school) đứng trước thời gian (every day). Cả hai cụm không đứng giữa chủ ngữ và động từ. Trật tự “ngày nào cũng làm” là của tiếng Việt.',
        ),
        ask(
          'Câu nào dịch đúng: “Bạn có bao giờ đi làm muộn không?”',
          'Are you ever late for work?',
          ['Are you never late for work not?', 'Do you ever late for work?', 'Ever you are late for work?'],
          'Late là tính từ nên câu hỏi dùng are, và ever đứng sau you. “Do you ever late” thiếu động từ. Trong câu hỏi, are phải đứng trước chủ ngữ.',
        ),
        ask(
          '___ I walk to work, but usually I take the bus.',
          'Sometimes',
          ['Always', 'Never', 'Every'],
          'Sometimes đứng đầu câu được và hợp nghĩa: thỉnh thoảng đi bộ, thường thì đi xe buýt. Always và never không mở đầu câu kể như vậy. Every cần danh từ theo sau.',
        ),
        ask(
          'Vì sao câu “I always am tired” không đúng trật tự thông thường?',
          'Vì always phải đứng sau am.',
          ['Vì always phải đứng cuối câu.', 'Vì always không đi với tính từ.', 'Vì phải bỏ am.'],
          'Với am, is, are, trạng từ tần suất đứng ngay sau: I am always tired. Vị trí trước động từ chỉ dành cho động từ thường, ví dụ I always feel tired.',
        ),
      ],
      tip: 'Trước động từ thường, sau be, còn every day thì xuống cuối.',
    },
    {
      id: 'too-enough-so-such',
      title: 'Too, enough, so, such',
      english: 'Too, enough, so, such',
      goal: 'Bạn nói được “quá, đủ, đến nỗi” và đặt đúng vị trí của từng từ.',
      cards: [
        {
          title: 'Too khác very',
          text: `<b>Very</b> là “rất”. <b>Too</b> là “quá”, tức là vượt mức và gây ra vấn đề.
= too + tính từ / trạng từ
> The tea is very hot. | Trà rất nóng. (vẫn uống được)
> The tea is too hot. | Trà nóng quá. (không uống được)
Tiếng Việt khen “đẹp quá!” nhưng tiếng Anh không dùng too để khen.
! You are too beautiful! (lời khen) | Nói You are so beautiful!`,
          check: ask(
            'These shoes are ___ small. I can’t wear them.',
            'too',
            ['too much', 'enough', 'too many'],
            'Không đi được giày nghĩa là nhỏ quá mức, nên dùng too trước tính từ small. Too much và too many chỉ đứng trước danh từ. Enough phải đứng sau tính từ.',
          ),
        },
        {
          title: 'Enough đứng đâu?',
          text: `<b>Enough</b> (đủ) đổi chỗ tùy từ loại.
= tính từ / trạng từ + enough
= enough + danh từ
> She is old enough. | Cô ấy đủ tuổi.
> We have enough chairs. | Chúng tôi có đủ ghế.
! enough old | Tính từ đứng trước: old enough.
Phủ định: The room isn’t big enough. (phòng không đủ rộng)`,
          check: ask(
            'This bag isn’t ___ for my books.',
            'big enough',
            ['enough big', 'enough bigger', 'big too'],
            'Big là tính từ nên enough đứng sau: big enough. Tiếng Việt nói “đủ to” nên dễ đảo thành enough big. Enough chỉ đứng trước khi đi với danh từ, như enough space.',
          ),
        },
        {
          title: 'Too … to và enough … to',
          text: `Nói rõ “để làm gì” bằng <b>to + động từ</b>, “đối với ai” bằng for.
= too + tính từ + (for ai) + to V (quá… nên không thể)
= tính từ + enough + (for ai) + to V (đủ… để)
> He is too young to drive. | Nó còn quá nhỏ để lái xe.
> The box is light enough for me to carry. | Cái hộp đủ nhẹ để tôi mang.
! The tea is too hot to drink it. | Bỏ it, vì tea đã là chủ ngữ.`,
          check: ask(
            'Câu “I’m too tired to cook” nghĩa là gì?',
            'Tôi mệt đến mức không nấu ăn được.',
            ['Tôi mệt nhưng vẫn nấu ăn.', 'Tôi mệt vì nấu ăn.', 'Tôi rất mệt khi nấu ăn.'],
            'Mẫu too, tính từ rồi to và động từ luôn hàm ý “không làm được”, dù câu không có not. Vì mệt vượt mức nên việc nấu ăn không xảy ra.',
          ),
        },
        {
          title: 'So và such',
          text: `Cả hai đều nhấn mạnh “thật là, đến thế”, khác nhau ở từ theo sau.
= so + tính từ / trạng từ
= such + (a / an) + tính từ + danh từ
> The lights are so beautiful! | Đèn đẹp quá!
> It is such a beautiful park! | Công viên đẹp thật!
Danh từ số nhiều hoặc không đếm được thì không có a: such nice people, such good food.
! so a beautiful park | Có danh từ thì dùng such.`,
          check: ask(
            'Mai is ___ kind girl.',
            'such a',
            ['so', 'so a', 'such'],
            'Sau chỗ trống là tính từ kind cộng danh từ girl, nên dùng such. Girl đếm được, số ít, vì vậy phải có a. So chỉ đi với tính từ đứng một mình: Mai is so kind.',
          ),
        },
        {
          title: 'So … that, such … that',
          text: `Thêm <b>that</b> để nói kết quả: “đến nỗi”. Khi nói, có thể bỏ that.
= so + tính từ + that + câu
= such + (a) + tính từ + danh từ + that + câu
> It is so dark that I can’t see. | Tối đến nỗi tôi không thấy gì.
> It is such a big cake that we can’t finish it. | Cái bánh to đến nỗi ăn không hết.
Ngoại lệ: trước many, much, few, little dùng <b>so</b>: so many people, so much food. Nhưng: such a lot of people.`,
          check: ask(
            'There are ___ people that we can’t find a seat.',
            'so many',
            ['such many', 'so much', 'too many of'],
            'Trước many luôn dùng so, dù sau đó có danh từ people. People đếm được nên không dùng much. Câu có that chỉ kết quả nên cần so, đi thành cặp so và that.',
          ),
        },
      ],
      story: {
        title: 'Cậu bé và tàu lượn',
        lines: [
          [
            'The roller coaster is <b>so</b> fast! It’s <b>such an</b> exciting ride!',
            'Tàu lượn nhanh quá! Trò này thật là thích!',
          ],
          ['Tom: Can I ride it? I’m seven.', 'Tom: Cháu đi được không ạ? Cháu bảy tuổi.'],
          [
            'Lan: Sorry, you aren’t tall <b>enough</b>, and you are <b>too</b> young.',
            'Lan: Xin lỗi, cháu chưa đủ cao, và còn nhỏ quá.',
          ],
          ['Tom is <b>so</b> sad <b>that</b> he can’t speak.', 'Tom buồn đến nỗi không nói được gì.'],
          [
            'Lan: But you are old <b>enough to</b> ride the carousel.',
            'Lan: Nhưng cháu đủ tuổi đi vòng ngựa gỗ đấy.',
          ],
          [
            'Tom: Do I have <b>enough</b> tickets? Yes! Let’s go!',
            'Tom: Cháu có đủ vé không nhỉ? Có! Đi thôi!',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “tall enough” nhưng lại viết “enough tickets”?',
            'Vì enough đứng sau tính từ nhưng đứng trước danh từ.',
            ['Vì tickets là số nhiều nên đứng cuối.', 'Vì câu đầu là phủ định.', 'Vì tall ngắn hơn tickets.'],
            'Tall là tính từ nên enough theo sau. Tickets là danh từ nên enough đứng trước. Câu phủ định hay khẳng định đều giữ nguyên quy tắc này, ví dụ You are tall enough.',
          ),
          ask(
            'Nếu bỏ danh từ ride khỏi câu “It’s such an exciting ride”, câu nào đúng?',
            'It’s so exciting!',
            ['It’s such exciting!', 'It’s such an exciting!', 'It’s so an exciting!'],
            'Khi chỉ còn tính từ exciting, ta đổi such thành so và bỏ an, vì mạo từ cần danh từ. Such chỉ dùng khi sau tính từ còn có danh từ.',
          ),
        ],
      },
      practice: [
        ask(
          'I can’t drink this coffee. It’s ___ hot.',
          'too',
          ['enough', 'too much', 'such'],
          'Không uống được nghĩa là nóng vượt mức, nên dùng too trước tính từ hot. Too much chỉ đứng trước danh từ. Such cần có danh từ, còn enough đứng sau tính từ.',
        ),
        ask(
          'We don’t have ___ for the taxi.',
          'enough money',
          ['money too', 'enough of money', 'enough moneys'],
          'Enough đứng ngay trước danh từ và không có of khi danh từ không đi với the, my. Money không đếm được nên không thêm -s. Too đi với tính từ, không đi với danh từ như vậy.',
        ),
        ask(
          'She is ___ to go to school alone.',
          'old enough',
          ['enough old', 'old too', 'enough of old'],
          'Old là tính từ nên enough đứng sau, rồi đến to và động từ: đủ lớn để. Enough old là dịch từng chữ từ “đủ lớn”, trật tự này không có trong tiếng Anh.',
        ),
        ask(
          'It’s ___ beautiful day!',
          'such a',
          ['so', 'such', 'so a'],
          'Có danh từ day đếm được số ít nên cần such a. So chỉ đi với tính từ đứng một mình: The day is so beautiful. Thiếu a thì danh từ day không đủ mạo từ.',
        ),
        ask(
          'Phần nào sai trong câu: “They are so nice people.”',
          'so',
          ['They', 'are', 'people'],
          'Sau tính từ nice còn có danh từ people nên phải dùng such: They are such nice people. People là số nhiều, vì vậy không thêm a. Muốn giữ so thì bỏ people đi.',
        ),
        ask(
          'The soup is very hot. Câu này khác “The soup is too hot” ở điểm nào?',
          'Very chỉ nói rất nóng, too nói nóng quá mức nên có vấn đề.',
          ['Very nóng hơn too.', 'Hai câu cùng nghĩa.', 'Very chỉ dùng trong câu khen.'],
          'Too cho biết mức nóng vượt giới hạn, chẳng hạn chưa ăn được. Very chỉ nhấn mạnh mức độ. Vì tiếng Việt hay dùng “quá” cho cả hai ý, người học dễ lẫn.',
        ),
        ask(
          'He is too short ___ the top shelf.',
          'to reach',
          ['reach', 'for reach', 'that reach'],
          'Mẫu câu là too, tính từ rồi to và động từ nguyên dạng: quá thấp nên không với tới. For chỉ đứng trước người, ví dụ for him to reach. That thuộc mẫu đi với so.',
        ),
        ask(
          'This question is easy enough ___ to answer.',
          'for me',
          ['to me', 'with me', 'of me'],
          'Trong mẫu enough, người thực hiện được giới thiệu bằng for, đứng trước to và động từ: đủ dễ để tôi trả lời. Tiếng Việt nói “đối với tôi” nên dễ chọn to me.',
        ),
        ask(
          'I’m ___ hungry that I can eat two pizzas.',
          'so',
          ['such', 'too', 'very'],
          'Có that chỉ kết quả nên cần so đứng trước tính từ hungry. Such phải có danh từ phía sau. Too và very không đi với that để nói “đến nỗi”.',
        ),
        ask(
          'It is ___ that we can’t sleep.',
          'such a hot night',
          ['so hot night', 'such hot night', 'too hot a night'],
          'Night là danh từ đếm được số ít, nên cần such a trước tính từ. So không đi với cụm có danh từ kiểu này. Too không kết hợp với that chỉ kết quả.',
        ),
        ask(
          'Viết lại bằng too: “The box is so heavy that I can’t carry it.”',
          'The box is too heavy for me to carry.',
          [
            'The box is too heavy for me to carry it.',
            'The box is too heavy that I carry.',
            'The box is too heavy for me carry.',
          ],
          'Mẫu đúng là too, tính từ, for và người, to và động từ. Cuối câu không có it vì the box đã là chủ ngữ và cũng là vật được mang. To không được bỏ.',
        ),
        ask(
          'There is ___ food on the table!',
          'so much',
          ['such much', 'so many', 'such a'],
          'Trước much dùng so, và food ở đây không đếm được nên là so much. So many cần danh từ số nhiều. Such a cần danh từ đếm được số ít.',
        ),
        ask(
          'Câu nào dịch đúng: “Nước không đủ ấm để bơi.”',
          'The water isn’t warm enough to swim in.',
          [
            'The water isn’t enough warm to swim in.',
            'The water isn’t warm enough for swim.',
            'The water is too warm to swim in.',
          ],
          'Warm là tính từ nên đứng trước enough, sau đó là to và động từ. Too warm nghĩa là ấm quá mức, trái ý. Sau for không dùng động từ nguyên dạng swim.',
        ),
        ask(
          'Bạn muốn khen ngôi nhà của Lan. Câu nào hợp nhất?',
          'Your house is so lovely!',
          ['Your house is too much lovely!', 'Your house is such lovely!', 'Your house is lovely enough!'],
          'Khen thì dùng so trước tính từ. Such cần danh từ: such a lovely house. Lovely enough nghe như “cũng tạm được”, còn too much không đứng trước tính từ.',
        ),
      ],
      tip: 'Too trước tính từ, enough sau tính từ; such cần danh từ, so thì không.',
    },
  ],
});
