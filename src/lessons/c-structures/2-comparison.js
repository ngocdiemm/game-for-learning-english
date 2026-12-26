/* C.II: So sánh */
defineChapter('structures', {
  id: 'comparison',
  title: 'So sánh',
  blurb: 'Hơn, nhất, bằng, càng ngày càng và như.',
  lessons: [
    {
      id: 'comparatives',
      title: 'So sánh hơn',
      english: 'Comparatives',
      goal: 'Bạn so sánh hai người, hai vật bằng -er hoặc more và viết đúng chính tả.',
      cards: [
        {
          title: 'Hơn: một dạng riêng của tính từ',
          text: `Tiếng Việt thêm “hơn” sau tính từ. Tiếng Anh <b>đổi tính từ</b> và dùng <b>than</b> trước vật được so sánh.
= S + be + tính từ so sánh hơn + than + O
> My bag is heavier than yours. | Túi của tôi nặng hơn túi của bạn.
> This film is more interesting than that one. | Phim này hay hơn phim kia.
! My bag is heavy than yours. | Tính từ chưa đổi dạng: heavier than.
! My bag heavier than yours. | Thiếu be: My bag is heavier.`,
          check: ask(
            'Tom is ___ than his father.',
            'taller',
            ['tall', 'more tall', 'tallest'],
            'Than cho biết đây là so sánh hơn giữa hai người. Tall có một âm tiết nên thêm -er: taller. More chỉ đi với tính từ dài, còn tall và tallest không đi với than.',
          ),
        },
        {
          title: 'Từ ngắn thêm -er',
          text: `Tính từ <b>một âm tiết</b>, và hai âm tiết tận cùng bằng <b>-y</b>, thêm -er.
# Quy tắc | Ví dụ
# thường: + er | old, older
# tận cùng e: + r | large, larger
# phụ âm + y: đổi thành ier | happy, happier
# một nguyên âm + một phụ âm: gấp đôi | big, bigger
> Today is hotter than yesterday. | Hôm nay nóng hơn hôm qua.
! hoter, happyer | Viết đúng: hotter, happier.`,
          check: ask(
            'Từ nào viết đúng?',
            'thinner',
            ['thiner', 'more thin', 'thinier'],
            'Thin tận cùng bằng một nguyên âm và một phụ âm, nên gấp đôi n rồi thêm -er: thinner. Đuôi -ier chỉ dành cho từ tận cùng bằng -y như happy. Thin là từ ngắn nên không cần more.',
          ),
        },
        {
          title: 'Từ dài dùng more, less',
          text: `Tính từ <b>từ hai âm tiết trở lên</b> (không tận cùng -y) thường dùng more. <b>Less</b> nghĩa là “kém hơn, ít hơn”, dùng cho mọi độ dài của từ.
= more / less + tính từ + than
> Gold is more expensive than silver. | Vàng đắt hơn bạc.
> This ride is less dangerous than that one. | Trò này ít nguy hiểm hơn trò kia.
! more cheaper | Chỉ chọn một: cheaper.
- Vài từ hai âm tiết dùng cả hai: quieter / more quiet, simpler / more simple.`,
          check: ask(
            'English is ___ than I thought.',
            'more difficult',
            ['difficulter', 'more difficulter', 'difficult'],
            'Difficult có ba âm tiết nên dùng more ở trước và giữ nguyên tính từ. Đuôi -er không thêm vào từ dài, và không bao giờ dùng more cùng -er. Difficult đứng một mình thì không đi với than.',
          ),
        },
        {
          title: 'Bất quy tắc và trạng từ',
          text: `# good, well | bad, badly | far
# better | worse | farther / further
- much, many đổi thành <b>more</b>; little đổi thành <b>less</b>.
= V + trạng từ so sánh hơn + than
> She sings better than me. | Cô ấy hát hay hơn tôi.
- Trạng từ ngắn thêm -er: run faster. Trạng từ đuôi -ly dùng more: drive more slowly.
! gooder, more bad | Phải là better, worse.`,
          check: ask(
            'My cold is ___ today than yesterday. I need a doctor.',
            'worse',
            ['badder', 'more bad', 'better'],
            '“I need a doctor” cho biết bệnh nặng hơn. Bad có dạng so sánh bất quy tắc là worse, không thêm -er hay more. Better là dạng của good, nghĩa là đỡ hơn, trái với câu sau.',
          ),
        },
        {
          title: 'Nhấn mạnh và so sánh đủ vế',
          text: `Muốn nói “hơn nhiều, hơn một chút”, đặt từ sau <b>trước</b> dạng so sánh.
= much / a lot / far + so sánh hơn
= a bit / a little + so sánh hơn
> It’s much cheaper here. | Ở đây rẻ hơn nhiều.
! It’s very cheaper here. | Very không đi với so sánh hơn.
- Sau than: <b>than me</b> hoặc <b>than I am</b>.
! My room is bigger than you. | So phòng với phòng: than yours.
- Chọn một trong hai: <b>the taller of the two</b>.`,
          check: ask(
            'This hotel is ___ better than the last one.',
            'much',
            ['very', 'more', 'too'],
            'Better đã là so sánh hơn, muốn nhấn “hơn nhiều” thì dùng much. Very chỉ đi với tính từ gốc như very good. More better là so sánh hai lần, còn too không đứng trước dạng so sánh hơn.',
          ),
        },
      ],
      story: {
        title: 'Chọn trò chơi',
        lines: [
          ['The big wheel is <b>slower than</b> the roller coaster.', 'Vòng quay lớn chậm hơn tàu lượn.'],
          [
            'But the view from the wheel is <b>much better</b>.',
            'Nhưng cảnh nhìn từ vòng quay đẹp hơn nhiều.',
          ],
          [
            'The ghost house is <b>cheaper</b>, and the line is <b>shorter</b>.',
            'Nhà ma rẻ hơn, và hàng cũng ngắn hơn.',
          ],
          [
            'My sister is <b>braver than</b> me, so she wants the coaster.',
            'Em gái tôi gan hơn tôi, nên em muốn đi tàu lượn.',
          ],
          ['I think the carousel is <b>more relaxing</b>.', 'Tôi nghĩ vòng ngựa gỗ thư giãn hơn.'],
          [
            'It is also <b>less expensive</b>, so we go there first.',
            'Trò đó cũng ít tốn tiền hơn, nên chúng tôi đến đó trước.',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “more relaxing” mà không viết “relaxinger”?',
            'Vì relaxing là tính từ dài',
            ['Vì relaxing là bất quy tắc', 'Vì câu không có than', 'Vì carousel là danh từ dài'],
            'Relaxing có ba âm tiết, nên thêm more ở trước và giữ nguyên tính từ. Than có thể bỏ khi người nghe đã biết đang so với cái gì, việc đó không ảnh hưởng đến cách chọn -er hay more.',
          ),
          ask(
            'Trong “much better”, có thể thay much bằng từ nào mà nghĩa gần như không đổi?',
            'a lot',
            ['very', 'more', 'a bit'],
            'A lot better cũng nghĩa là tốt hơn nhiều. Very không đứng trước dạng so sánh hơn, more better là so sánh hai lần. A bit better viết đúng nhưng nghĩa là chỉ hơn một chút.',
          ),
        ],
      },
      practice: [
        ask(
          'An elephant is ___ than a horse.',
          'bigger',
          ['biger', 'big', 'more big'],
          'Big tận cùng bằng một nguyên âm và một phụ âm nên gấp đôi g rồi thêm -er. Biger thiếu một chữ g. Big không đi với than, còn more không dùng cho từ một âm tiết này.',
        ),
        ask(
          'This question is ___ than the last one.',
          'easier',
          ['easyer', 'more easier', 'easy'],
          'Easy tận cùng bằng phụ âm + y nên đổi y thành i rồi thêm -er: easier. Easyer quên đổi y. More easier so sánh hai lần, còn easy là dạng gốc nên không đi với than.',
        ),
        ask(
          'Phần nào sai trong câu: “My new phone is more cheaper than my old one”?',
          'more cheaper',
          ['My new phone', 'is', 'than my old one'],
          'Cheap là từ ngắn nên chỉ cần cheaper. Thêm more vào nữa là so sánh hai lần. Phần than my old one đúng, vì one thay cho phone để khỏi lặp lại.',
        ),
        ask(
          'Health is ___ than money.',
          'more important',
          ['importanter', 'important', 'most important'],
          'Important có ba âm tiết nên dùng more + tính từ. Không thêm -er vào từ dài. Most important là dạng so sánh nhất, không đi với than, còn important là dạng gốc.',
        ),
        ask(
          'Your English is ___ than mine. You never make mistakes.',
          'better',
          ['gooder', 'more good', 'worse'],
          '“You never make mistakes” là lời khen nên cần dạng so sánh hơn của good, và đó là better. Gooder và more good không tồn tại trong tiếng Anh chuẩn. Worse nghĩa là tệ hơn, trái với câu sau.',
        ),
        ask(
          'Câu nào đúng?',
          'Lan’s hair is longer than Mai’s.',
          [
            'Lan’s hair is longer than Mai.',
            'Lan’s hair is more long than Mai’s.',
            'Lan’s hair longer than Mai’s.',
          ],
          'Phải so tóc với tóc, nên dùng Mai’s, viết gọn của Mai’s hair. “Than Mai” là so tóc với cả người. More long sai vì long là từ ngắn, còn “Lan’s hair longer” thiếu be.',
        ),
        ask(
          'He drives ___ than his brother. He never has accidents.',
          'more carefully',
          ['more careful', 'carefuller', 'carefully'],
          'Từ cần điền bổ nghĩa cho động từ drives nên phải là trạng từ: carefully, và từ dài thì thêm more. More careful là tính từ, dùng sau be. Carefully đứng một mình không đi với than.',
        ),
        ask(
          'It’s ___ colder today than it was yesterday. You need a thick coat.',
          'a lot',
          ['very', 'more', 'so'],
          'Trước dạng so sánh hơn colder, muốn nhấn mạnh thì dùng much, a lot, far. Very và so chỉ đi với dạng gốc: very cold, so cold. More colder là so sánh hai lần.',
        ),
        ask(
          'Dịch câu: “Phòng này ít ồn hơn phòng kia.”',
          'This room is less noisy than that one.',
          [
            'This room is less noisier than that one.',
            'This room is little noisy than that one.',
            'This room is more noisy less than that one.',
          ],
          '“Ít... hơn” là less + tính từ gốc + than, nên dùng less noisy. Noisier đã là so sánh hơn, ghép thêm less thành hai lần so sánh. Little không tạo được dạng so sánh trước tính từ.',
        ),
        ask(
          'Minh runs ___ than me.',
          'faster',
          ['more fast', 'fastlier', 'fast'],
          'Fast vừa là tính từ vừa là trạng từ, từ ngắn nên thêm -er: faster. Fastlier không tồn tại vì fast không có dạng -ly. Fast là dạng gốc nên không đi được với than.',
        ),
        ask(
          'My flat is smaller than ___.',
          'yours',
          ['you', 'your', 'you are'],
          'So căn hộ với căn hộ, nên dùng yours, tức your flat. Than you và than you are so căn hộ với một người. Your phải có danh từ theo sau nên không đứng cuối câu được.',
        ),
        ask(
          'Nam and Tom are both tall, but Tom is ___ of the two.',
          'the taller',
          ['taller', 'the more tall', 'the tall'],
          'Có “of the two” thì chỉ so hai người, và cần the trước dạng so sánh hơn: the taller of the two. Taller thiếu the. Tall là từ ngắn nên không dùng more, và dạng gốc không diễn tả sự so sánh.',
        ),
        ask(
          'The hospital is ___ from here than the school.',
          'farther',
          ['farer', 'more far', 'far'],
          'Far là bất quy tắc: farther hoặc further. Farer không tồn tại, more far không dùng trong tiếng Anh chuẩn. Far là dạng gốc nên không đi với than.',
        ),
        ask(
          'Vì sao câu “She is very older than me” sai?',
          'Vì very không đứng trước dạng so sánh hơn',
          ['Vì old phải dùng more', 'Vì sau than phải là my', 'Vì older không đi với người'],
          'Muốn nói “lớn tuổi hơn nhiều” thì dùng much older hoặc a lot older. Very chỉ đi với dạng gốc: very old. Old là từ ngắn nên older đúng, và than me là cách nói thông thường.',
        ),
      ],
      tip: 'Từ ngắn thêm -er, từ dài thêm more, không dùng cả hai.',
    },
    {
      id: 'superlatives',
      title: 'So sánh nhất',
      english: 'Superlatives',
      goal: 'Bạn nói được “nhất” bằng the -est, the most, the least và chọn đúng in hoặc of.',
      cards: [
        {
          title: 'Nhất trong một nhóm',
          text: `So sánh nhất chọn ra <b>một trong nhóm từ ba trở lên</b>. Tiếng Việt thêm “nhất”, tiếng Anh cần <b>the</b> và đổi tính từ.
= the + tính từ ngắn + -est
= the + most + tính từ dài
> Nam is the tallest boy in the class. | Nam là bạn trai cao nhất lớp.
> This is the most beautiful light. | Đây là ngọn đèn đẹp nhất.
! Nam is tallest boy in the class. | Thiếu the.
! the most tall boy | Tall là từ ngắn: the tallest.`,
          check: ask(
            'This is ___ street in the city.',
            'the oldest',
            ['oldest', 'the most old', 'the older'],
            'Con đường được chọn ra từ mọi con đường trong thành phố, nên dùng so sánh nhất với the. Oldest thiếu the. Old là từ ngắn nên thêm -est, còn the older chỉ dùng khi so hai vật.',
          ),
        },
        {
          title: 'Chính tả của -est',
          text: `Quy tắc giống -er.
# Quy tắc | Ví dụ
# thường: + est | cold, the coldest
# tận cùng e: + st | nice, the nicest
# phụ âm + y: đổi thành iest | busy, the busiest
# một nguyên âm + một phụ âm: gấp đôi | hot, the hottest
> Saturday is the busiest night. | Thứ Bảy là tối đông nhất.
! the busyest, the hotest | Viết đúng: the busiest, the hottest.`,
          check: ask(
            'Which day was ___ of the week?',
            'the hottest',
            ['the hotest', 'the most hot', 'hotter'],
            'Hot tận cùng bằng một nguyên âm và một phụ âm nên gấp đôi t: hottest, và cần the. The hotest thiếu một chữ t. Hotter là so sánh hơn, không đi với cả tuần có bảy ngày.',
          ),
        },
        {
          title: 'Bất quy tắc và the least',
          text: `# Gốc | Hơn | Nhất
# good | better | the best
# bad | worse | the worst
# far | farther | the farthest
# little | less | the least
= the least + tính từ: ít... nhất
> We chose the least expensive room. | Chúng tôi chọn phòng ít đắt nhất.
! the goodest, the most bad | Phải là the best, the worst.`,
          check: ask(
            'Everyone loves her noodles. She is ___ cook in town.',
            'the best',
            ['the goodest', 'the better', 'the worst'],
            '“Everyone loves her noodles” là lời khen nên cần dạng nhất của good: the best. Goodest không tồn tại. The better chỉ dùng khi so hai người, còn the worst nghĩa là tệ nhất.',
          ),
        },
        {
          title: 'In hay of? Và ever',
          text: `- <b>in</b> + nơi chốn, tập thể: in the world, in my family.
- <b>of</b> + nhóm số nhiều, khoảng thời gian: of the three, of the year.
= the + so sánh nhất + S + have/has ever + V3
> She is the youngest of the three sisters. | Cô ấy là em út trong ba chị em.
> It’s the best film I’ve ever seen. | Đó là phim hay nhất tôi từng xem.
! the tallest of the class | Tập thể dùng in: in the class.`,
          check: ask(
            'It’s the longest river ___ the country.',
            'in',
            ['of', 'on', 'than'],
            'The country là nơi chốn nên sau so sánh nhất dùng in. Of đi với một nhóm số nhiều như of the three rivers. Tiếng Việt nói “của đất nước” nên dễ chọn of. Than chỉ đi với so sánh hơn.',
          ),
        },
        {
          title: 'Bỏ the, one of, và trạng từ',
          text: `- Có my, his, Tom’s thì <b>không</b> thêm the: my best friend.
- Trạng từ: She works the hardest.
= one of the + so sánh nhất + danh từ số nhiều
> It is one of the busiest parks in Asia. | Đó là một trong những công viên đông nhất châu Á.
! one of the busiest park | Sau one of là số nhiều: parks.
! my the best friend | My đã thay the: my best friend.
- Nhấn mạnh: <b>by far</b> the best (hơn hẳn).`,
          check: ask(
            'She is one of ___ in our school.',
            'the kindest teachers',
            ['the kindest teacher', 'kindest teachers', 'the kinder teacher'],
            'One of nghĩa là một trong nhiều người, nên danh từ phải ở số nhiều và so sánh nhất vẫn cần the. The kindest teacher ở số ít thì mâu thuẫn với one of. Kindest teachers thiếu the.',
          ),
        },
      ],
      story: {
        title: 'Bảng kỷ lục',
        lines: [
          ['This is <b>the highest</b> wheel in the city.', 'Đây là vòng quay cao nhất thành phố.'],
          ['Saturday is <b>the busiest</b> night of the week.', 'Thứ Bảy là tối đông nhất trong tuần.'],
          [
            'The carousel is <b>the least scary</b> ride, so small children love it.',
            'Vòng ngựa gỗ là trò ít đáng sợ nhất, nên các em nhỏ rất thích.',
          ],
          [
            'Uncle Ba makes <b>the best</b> corn I’ve ever eaten.',
            'Bác Ba nướng bắp ngon nhất mà tôi từng ăn.',
          ],
          [
            'He is also one of <b>the oldest workers</b> here.',
            'Bác cũng là một trong những người lớn tuổi nhất làm ở đây.',
          ],
          ['His <b>youngest</b> son sells the tickets.', 'Con trai út của bác bán vé.'],
        ],
        checks: [
          ask(
            'Vì sao câu “His youngest son sells the tickets” không có the trước youngest?',
            'Vì his đã đứng ở chỗ của the',
            ['Vì youngest là so sánh hơn', 'Vì ông ấy chỉ có hai con trai', 'Vì son là danh từ số ít'],
            'His, my, Tom’s xác định danh từ rồi nên không dùng thêm the. Youngest vẫn là so sánh nhất. Danh từ số ít bình thường vẫn cần the, như the youngest son of the family.',
          ),
          ask(
            'Vì sao viết “one of the oldest workers” với workers số nhiều?',
            'Vì đó là một người trong một nhóm nhiều người',
            ['Vì có hai người bằng tuổi', 'Vì oldest luôn đi với số nhiều', 'Vì here là nơi chốn'],
            'One of chọn một từ nhiều, nên danh từ theo sau phải số nhiều. So sánh nhất vẫn đi được với số ít khi chỉ có một: the oldest worker. Here chỉ nơi chốn, không ảnh hưởng đến danh từ.',
          ),
        ],
      },
      practice: [
        ask(
          'Mount Everest is ___ mountain in the world.',
          'the highest',
          ['highest', 'the most high', 'the higher'],
          'So với mọi ngọn núi trên thế giới nên dùng the + high + -est. Highest thiếu the. High là từ ngắn nên không dùng most, còn the higher chỉ dành cho so sánh hai ngọn núi.',
        ),
        ask(
          'It was ___ exam of the year. Nobody finished it.',
          'the most difficult',
          ['the difficultest', 'most difficult', 'the more difficult'],
          'Difficult là từ dài nên dùng the most + tính từ. Đuôi -est không thêm vào từ dài. Most difficult thiếu the, còn the more difficult chỉ dùng khi so sánh hai vật.',
        ),
        ask(
          'Phần nào sai trong câu: “She is the happiest girl of the world”?',
          'of the world',
          ['She', 'is', 'the happiest'],
          'The world là nơi chốn nên sau so sánh nhất dùng in the world. Of dành cho nhóm số nhiều hoặc khoảng thời gian. Lỗi này đến từ cách nói “của thế giới” trong tiếng Việt.',
        ),
        ask(
          'Which is ___ month of the year in your town?',
          'the wettest',
          ['the wetest', 'the wetter', 'wettest'],
          'Wet tận cùng bằng một nguyên âm và một phụ âm nên gấp đôi t: the wettest. The wetest thiếu một chữ t. The wetter chỉ so hai vật, còn một năm có mười hai tháng.',
        ),
        ask(
          'That was ___ meal I’ve ever had. I was ill all night.',
          'the worst',
          ['the baddest', 'the best', 'worst'],
          '“I was ill all night” cho biết bữa ăn rất tệ, nên dùng dạng nhất của bad là the worst. Baddest không dùng theo nghĩa này trong tiếng Anh chuẩn. The best trái nghĩa, worst thiếu the.',
        ),
        ask(
          'Lan is the youngest ___ the four children.',
          'of',
          ['in', 'than', 'from'],
          'The four children là một nhóm số nhiều nên dùng of. In đi với nơi chốn hay tập thể như in the family. Than thuộc so sánh hơn: younger than her brothers.',
        ),
        ask(
          'Câu nào đúng?',
          'Tom is my best friend.',
          ['Tom is my the best friend.', 'Tom is the my best friend.', 'Tom is my goodest friend.'],
          'My đã xác định danh từ nên không thêm the trước hay sau nó. Best là dạng nhất của good, còn goodest không tồn tại. Với danh từ không có my, his thì the lại bắt buộc: the best student.',
        ),
        ask(
          'Hanoi is one of the oldest ___ in Asia.',
          'cities',
          ['city', 'citys', 'the city'],
          'Sau one of the + so sánh nhất là danh từ số nhiều, vì ta chọn một trong nhiều. City đổi y thành i rồi thêm -es: cities. Citys sai chính tả, còn city là số ít.',
        ),
        ask(
          'We have little money, so we need ___ hotel in town.',
          'the least expensive',
          ['the less expensive', 'the most expensive', 'the least expensivest'],
          'Ít tiền thì chọn khách sạn ít đắt nhất: the least + tính từ gốc. The less là dạng so sánh hai vật, không hợp với cả thị trấn. The most expensive trái ý. Không thêm -est sau least.',
        ),
        ask(
          'Dịch câu: “Đây là bộ phim hay nhất tôi từng xem.”',
          'This is the best film I’ve ever seen.',
          [
            'This is the best film I’ve never seen.',
            'This is best film I ever see.',
            'This is the better film I’ve ever seen.',
          ],
          'Khung là the + so sánh nhất + S + have ever + V3. Never đổi nghĩa thành chưa bao giờ xem. “Best film” thiếu the. The better chỉ so hai phim, không đi với ever ở câu này.',
        ),
        ask(
          'Of all the players, Mai trains ___.',
          'the hardest',
          ['the hardliest', 'the most hard', 'harder than'],
          '“Of all the players” cho biết đang so cả nhóm. Hard là trạng từ cùng dạng với tính từ, từ ngắn nên thêm -est. Hardliest không tồn tại, còn harder than phải có người được so phía sau.',
        ),
        ask(
          'There are three routes. The coast road is ___ far the most beautiful.',
          'by',
          ['too', 'very', 'as'],
          'By far đứng trước so sánh nhất để nhấn mạnh “hơn hẳn”. Too far và very far chỉ nói khoảng cách xa. As far phải có thêm một chữ as phía sau, như as far as the lake.',
        ),
        ask(
          'Có hai chiếc áo. Câu nào đúng?',
          'The blue shirt is the cheaper of the two.',
          [
            'The blue shirt is the cheapest of the two shirt.',
            'The blue shirt is cheap of the two.',
            'The blue shirt is the most cheap of the two.',
          ],
          'Chỉ có hai vật nên dùng the + so sánh hơn: the cheaper of the two. Dạng nhất dành cho nhóm từ ba trở lên. Ngoài ra cheap là từ ngắn, không dùng most, và shirt sau two phải là shirts.',
        ),
        ask(
          'Vì sao câu “He is the smartest than all his friends” sai?',
          'Vì than không đi với so sánh nhất',
          ['Vì smart phải dùng most', 'Vì phải bỏ the ở mọi so sánh', 'Vì friends phải ở số ít'],
          'Than chỉ đi với so sánh hơn: He is smarter than all his friends. So sánh nhất thì dùng of: the smartest of his friends. Smart là từ ngắn nên -est đúng, và so sánh nhất vẫn cần the.',
        ),
      ],
      tip: 'Hơn thì có than, nhất thì có the.',
    },
    {
      id: 'as-as',
      title: 'So sánh bằng: as... as',
      english: 'As ... as',
      goal: 'Bạn nói được bằng, không bằng, gấp mấy lần và giống nhau với as... as, the same as.',
      cards: [
        {
          title: 'Bằng nhau',
          text: `Khi hai bên <b>ngang nhau</b>, kẹp tính từ hoặc trạng từ <b>dạng gốc</b> giữa hai chữ as.
= as + tính từ / trạng từ gốc + as
> Mai is as tall as her mother. | Mai cao bằng mẹ.
> He runs as fast as me. | Anh ấy chạy nhanh bằng tôi.
! Mai is as taller as her mother. | Giữa hai as là dạng gốc: tall.
! Mai is tall as her mother. | Thiếu as thứ nhất.
- Sau as thứ hai: <b>as me</b> hoặc <b>as I am</b>.`,
          check: ask(
            'This chair is as ___ as that one.',
            'comfortable',
            ['more comfortable', 'comfortably', 'most comfortable'],
            'Giữa hai chữ as là dạng gốc, và sau is cần tính từ: comfortable. More và most thuộc về so sánh hơn và nhất nên không vào khung này. Comfortably là trạng từ, dùng với động từ như sit.',
          ),
        },
        {
          title: 'Không bằng',
          text: `Thêm not trước as để nói “không bằng”. Nghĩa giống less... than nhưng tự nhiên hơn khi nói.
= not as + tính từ gốc + as
= not so + tính từ gốc + as (trang trọng hơn)
> My room isn’t as big as yours. | Phòng tôi không to bằng phòng bạn.
> She doesn’t cook as well as you. | Cô ấy nấu không ngon bằng bạn.
! My room isn’t as big than yours. | As đi với as: as big as yours.
- Not as big as yours nghĩa là phòng bạn to hơn.`,
          check: ask(
            '“Tom isn’t as old as Nam.” Ai lớn tuổi hơn?',
            'Nam',
            ['Tom', 'Hai người bằng tuổi', 'Không biết được'],
            'Not as old as nghĩa là Tom không lớn bằng Nam, tức Nam lớn tuổi hơn. Nếu bằng tuổi thì câu là Tom is as old as Nam, không có not.',
          ),
        },
        {
          title: 'As much, as many',
          text: `So sánh <b>số lượng</b> thì đặt danh từ ngay sau much hoặc many, vẫn nằm giữa hai as.
= as many + danh từ số nhiều + as
= as much + danh từ không đếm được + as
> I have as many books as you. | Tôi có nhiều sách bằng bạn.
> He doesn’t drink as much coffee as before. | Anh ấy không uống nhiều cà phê như trước.
! I have as many as books you. | Danh từ đứng trước as thứ hai: as many books as you.`,
          check: ask(
            'I don’t have as ___ free time as my sister.',
            'much',
            ['many', 'more', 'lot'],
            'Time theo nghĩa thời gian không đếm được nên dùng as much. Many đi với danh từ số nhiều như as many hours. More là so sánh hơn, không kẹp giữa hai as, còn lot phải có a và of.',
          ),
        },
        {
          title: 'Gấp mấy lần, gần bằng',
          text: `Đặt số lần hoặc mức độ <b>trước</b> as thứ nhất.
= twice / three times / half + as... as
= just / almost / nearly + as... as
> This bag is twice as heavy as mine. | Túi này nặng gấp đôi túi tôi.
> Lan is almost as tall as Minh. | Lan cao gần bằng Minh.
! two times heavy as mine | Thiếu as: twice as heavy as mine.
- <b>As soon as possible</b>: càng sớm càng tốt. <b>As... as I can</b>: hết mức tôi có thể.`,
          check: ask(
            'Tea costs $2, and coffee costs $4. Coffee is ___ tea.',
            'twice as expensive as',
            ['as twice expensive as', 'as expensive as', 'twice expensive than'],
            'Bốn đô gấp đôi hai đô, nên twice đứng trước cả khung as... as. As twice đặt sai chỗ. As expensive as nghĩa là bằng giá. Twice expensive than thiếu as và ghép nhầm với than.',
          ),
        },
        {
          title: 'The same as, different from',
          text: `= the same + (danh từ) + as
= as + tính từ + as
> Your shoes are the same as mine. | Giày của bạn giống giày của tôi.
> She is the same age as me. | Cô ấy bằng tuổi tôi.
! She is the same old as me. | The same đi với danh từ: the same age, hoặc as old as.
! the same with mine | “Giống với” là the same as.
- Đổi tính từ thành danh từ: tall, height; heavy, weight; big, size; old, age.
- Trái nghĩa: different from.`,
          check: ask(
            'Tom is the same ___ as his brother. They are both 1.75 m.',
            'height',
            ['tall', 'high', 'taller'],
            'The same cần một danh từ theo sau, và 1.75 m là chiều cao nên dùng height. Tall và taller là tính từ, hợp với as tall as. High cũng là tính từ, mà thường không dùng cho người.',
          ),
        },
      ],
      story: {
        title: 'Hai cây kẹo bông',
        lines: [
          ['Is your cotton candy <b>as big as</b> mine?', 'Kẹo bông của bạn có to bằng của mình không?'],
          ['No, yours is almost <b>twice as big as</b> mine!', 'Không, của bạn to gần gấp đôi của mình!'],
          ['But we paid <b>the same price</b>.', 'Nhưng chúng mình trả cùng một giá mà.'],
          ['Yes, and I waited <b>as long as</b> you.', 'Ừ, và mình cũng đợi lâu bằng bạn.'],
          ['Is it <b>as sweet as</b> the pink one?', 'Nó có ngọt bằng cây màu hồng không?'],
          [
            'It is<b>n’t as sweet as</b> that one, but I like it more.',
            'Nó không ngọt bằng cây kia, nhưng mình thích hơn.',
          ],
        ],
        checks: [
          ask(
            '“My candy isn’t as sweet as the pink one.” Cây kẹo nào ngọt hơn?',
            'Cây màu hồng',
            ['Cây của người nói', 'Hai cây ngọt như nhau', 'Cả hai đều không ngọt'],
            '“Isn’t as sweet as the pink one” nghĩa là không ngọt bằng cây màu hồng, vậy cây màu hồng ngọt hơn. Nếu bằng nhau thì câu không có not.',
          ),
          ask(
            'Vì sao viết “the same price” mà không viết “the same expensive”?',
            'Vì the same đi với danh từ',
            ['Vì kẹo bông không đắt', 'Vì expensive là từ dài', 'Vì price là tính từ ngắn'],
            'The same đứng trước danh từ: the same price, the same age. Muốn dùng tính từ expensive thì phải nói as expensive as. Price là danh từ, độ dài của từ không liên quan.',
          ),
        ],
      },
      practice: [
        ask(
          'My bike is as ___ as yours.',
          'old',
          ['older', 'oldest', 'more old'],
          'Giữa hai chữ as luôn là dạng gốc của tính từ: old. Older đi với than, oldest đi với the. Thêm more vào từ ngắn như old thì sai cả ở so sánh hơn.',
        ),
        ask(
          'Phần nào sai trong câu: “Tom is not as strong than his brother”?',
          'than',
          ['is not', 'strong', 'his brother'],
          'Khung so sánh bằng cần đủ hai chữ as: not as strong as his brother. Than chỉ đi với stronger. Strong ở dạng gốc là đúng, và not đứng trước as cũng đúng.',
        ),
        ask(
          'Lan sings as ___ as a real singer.',
          'beautifully',
          ['beautiful', 'more beautiful', 'more beautifully'],
          'Từ cần điền bổ nghĩa cho động từ sings nên phải là trạng từ: beautifully. Beautiful là tính từ, dùng sau be. Dạng có more không kẹp được giữa hai chữ as.',
        ),
        ask(
          'Viết lại câu “Nam is taller than Minh” mà giữ nguyên nghĩa.',
          'Minh isn’t as tall as Nam.',
          ['Nam isn’t as tall as Minh.', 'Minh is as tall as Nam.', 'Minh isn’t as taller as Nam.'],
          'Nam cao hơn nghĩa là Minh không cao bằng Nam. Đổi vị trí hai người rồi thêm not. “Nam isn’t as tall as Minh” ngược nghĩa, bản không có not nghĩa là bằng nhau, còn taller không nằm giữa hai as.',
        ),
        ask(
          'There aren’t as ___ people tonight as last night.',
          'many',
          ['much', 'more', 'lots'],
          'People là danh từ đếm được số nhiều nên dùng as many. Much đi với danh từ không đếm được như as much noise. More thuộc khung more... than, còn lots cần of và không đứng sau as.',
        ),
        ask(
          'You’re carrying 10 kilos, and I’m carrying 5. Your bag is ___ mine.',
          'twice as heavy as',
          ['as heavy as', 'half as heavy as', 'twice heavy as'],
          'Mười gấp đôi năm nên dùng twice as heavy as. As heavy as nghĩa là nặng bằng nhau, half as heavy as nghĩa là chỉ bằng một nửa. Twice heavy as thiếu chữ as đầu tiên.',
        ),
        ask(
          'Câu nào đúng?',
          'My jacket is the same as yours.',
          [
            'My jacket is the same with yours.',
            'My jacket is same as yours.',
            'My jacket is the same like yours.',
          ],
          'Cụm chuẩn là the same as, có the và as. With đến từ chữ “với” của tiếng Việt, like đến từ chữ “như”, cả hai đều không đi với the same trong tiếng Anh chuẩn. Bỏ the cũng là lỗi.',
        ),
        ask(
          'Anna is the same ___ as me. We were both born in 2005.',
          'age',
          ['old', 'older', 'year old'],
          'The same cần danh từ, và cùng năm sinh nghĩa là cùng tuổi: the same age. Old là tính từ nên phải dùng khung as old as. Year old không đứng một mình mà cần con số phía trước.',
        ),
        ask(
          'Please call me back as soon as ___. It’s urgent.',
          'possible',
          ['possibly', 'you possible', 'more possible'],
          'As soon as possible là cụm cố định nghĩa là càng sớm càng tốt. Cũng có thể nói as soon as you can. Possibly là trạng từ nghĩa là có lẽ, còn “you possible” thiếu động từ.',
        ),
        ask(
          'Dịch câu: “Tôi không có nhiều tiền bằng anh trai tôi.”',
          'I don’t have as much money as my brother.',
          [
            'I don’t have as many money as my brother.',
            'I don’t have as much as money my brother.',
            'I don’t have much money than my brother.',
          ],
          'Money không đếm được nên dùng as much, và danh từ đứng ngay sau much, trước as thứ hai. As many cần danh từ số nhiều. Than chỉ đi với so sánh hơn như less money than.',
        ),
        ask(
          'The new phone isn’t as expensive as the old one. Câu này nghĩa là gì?',
          'Điện thoại mới rẻ hơn.',
          ['Điện thoại mới đắt hơn.', 'Hai điện thoại cùng giá.', 'Điện thoại cũ rẻ hơn.'],
          'Not as expensive as nghĩa là không đắt bằng, vậy điện thoại mới rẻ hơn điện thoại cũ. Chỉ khi bỏ not đi, câu mới có nghĩa hai chiếc cùng giá.',
        ),
        ask(
          'She is ___ as tall as her dad. She is only one centimetre shorter.',
          'almost',
          ['twice', 'more', 'very'],
          'Kém một phân nghĩa là gần bằng, nên đặt almost trước as... as. Twice là gấp đôi, không khớp với một phân. More và very không đứng trước khung as... as.',
        ),
        ask(
          'I ran as fast as I ___, but I missed the bus.',
          'could',
          ['can', 'did can', 'was'],
          'Câu kể chuyện đã qua với ran và missed, nên can lùi thành could: as fast as I could, nghĩa là nhanh hết mức có thể. Can không khớp thì. Did không đi với can, was không thay cho khả năng.',
        ),
        ask(
          'Vì sao câu “Today is as hotter as yesterday” sai?',
          'Vì giữa hai chữ as phải là dạng gốc hot',
          ['Vì phải viết hoter', 'Vì yesterday không so sánh được', 'Vì thiếu the trước hotter'],
          'As... as nói hai bên bằng nhau nên tính từ không đổi: as hot as yesterday. Hotter viết đúng chính tả nhưng thuộc khung hotter than. The chỉ cần ở so sánh nhất.',
        ),
      ],
      tip: 'As + dạng gốc + as. Than chỉ dành cho so sánh hơn.',
    },
    {
      id: 'double-comparatives',
      title: 'Càng... càng...',
      english: 'Double comparatives',
      goal: 'Bạn nói được “càng ngày càng” và “càng... càng...” bằng hai khung so sánh kép.',
      cards: [
        {
          title: 'Càng ngày càng: từ ngắn',
          text: `Tiếng Việt nói “càng ngày càng”. Tiếng Anh <b>lặp lại dạng so sánh hơn</b>, nối bằng and.
= từ ngắn-er + and + từ ngắn-er
> It’s getting colder and colder. | Trời càng ngày càng lạnh.
> The line is getting longer and longer. | Hàng người ngày càng dài.
! It’s getting cold and cold. | Phải lặp dạng so sánh hơn: colder and colder.
- Hay đi với get, become, grow ở thì tiếp diễn.
- Bất quy tắc: better and better, worse and worse.`,
          check: ask(
            'My grandfather is getting ___.',
            'older and older',
            ['old and old', 'more old and old', 'oldest and oldest'],
            'Diễn tả thay đổi dần dần thì lặp lại dạng so sánh hơn: older and older. Lặp dạng gốc không cho thấy sự thay đổi. Old là từ ngắn nên không cần more, dạng nhất thì không lặp như vậy.',
          ),
        },
        {
          title: 'Càng ngày càng: từ dài',
          text: `Với từ dài, chỉ lặp chữ <b>more</b>, tính từ nói một lần ở cuối.
= more and more + tính từ / trạng từ dài
= more and more + danh từ: ngày càng nhiều
= less and less + tính từ: ngày càng ít
> Houses are becoming more and more expensive. | Nhà ngày càng đắt.
> More and more people visit us. | Ngày càng nhiều người đến thăm chúng tôi.
! more expensive and more expensive | Rút gọn: more and more expensive.`,
          check: ask(
            'The story became ___.',
            'more and more interesting',
            ['more interesting and interesting', 'interesting and more', 'interestinger and interestinger'],
            'Interesting là từ dài nên lặp chữ more, còn tính từ chỉ nói một lần ở cuối. Không thêm -er vào từ dài. Hai cụm đặt and sai chỗ không tạo thành khung “ngày càng”.',
          ),
        },
        {
          title: 'Càng... càng...',
          text: `Hai việc thay đổi cùng nhau: mỗi vế mở đầu bằng <b>the + so sánh hơn</b>, giữa hai vế có dấu phẩy.
= The + so sánh hơn + S + V, the + so sánh hơn + S + V
> The older he gets, the kinder he is. | Càng lớn tuổi, ông càng hiền.
> The more you practise, the better you speak. | Bạn càng luyện nhiều, bạn càng nói hay.
! More you practise, better you speak. | Thiếu the ở cả hai vế.`,
          check: ask(
            'The harder you work, ___ you learn.',
            'the more',
            ['more', 'the most', 'the much'],
            'Khung càng... càng cần the + so sánh hơn ở cả hai vế, nên vế sau là the more. More thiếu the. The most là dạng nhất, còn much phải đổi sang dạng so sánh hơn là more.',
          ),
        },
        {
          title: 'Thứ tự từ trong mỗi vế',
          text: `Tính từ, trạng từ hoặc danh từ phải đi <b>ngay sau</b> the more, rồi mới đến chủ ngữ và động từ.
= the more + tính từ dài + S + V
= the more + danh từ + S + V
> The more dangerous the ride is, the more Tom likes it. | Trò càng nguy hiểm, Tom càng thích.
> The more money he has, the more he wants. | Càng có nhiều tiền, anh ta càng muốn thêm.
! The more the ride is dangerous | Đưa tính từ lên: The more dangerous the ride is.`,
          check: ask(
            'Chọn vế đúng: “___, the more nervous I felt.”',
            'The closer the exam got',
            ['The exam got closer', 'The closer got the exam', 'Closer the exam got the'],
            'Mỗi vế mở đầu bằng the + so sánh hơn, rồi đến chủ ngữ the exam và động từ got. “The exam got closer” là câu kể bình thường, còn “the closer got the exam” đảo sai chủ ngữ và động từ.',
          ),
        },
        {
          title: 'Dạng rút gọn và lỗi hay gặp',
          text: `Khi nghĩa đã rõ, có thể bỏ chủ ngữ và động từ.
= The + so sánh hơn, the better
> The sooner, the better. | Càng sớm càng tốt.
> The more, the merrier. | Càng đông càng vui.
- <b>Less, fewer</b>: The less you sleep, the worse you feel.
! The more hot it is, the more I drink. | Hot là từ ngắn: The hotter it is.
! The more you eat, you get fatter. | Vế sau cũng cần the: the fatter you get.`,
          check: ask(
            '“When do you want the report?” “The ___, the better.”',
            'sooner',
            ['soon', 'soonest', 'more soon'],
            'Cụm rút gọn giữ the + so sánh hơn ở cả hai bên: The sooner, the better. Soon là dạng gốc, soonest là dạng nhất. Soon là từ ngắn nên thêm -er chứ không dùng more.',
          ),
        },
      ],
      story: {
        title: 'Đêm càng khuya càng vui',
        lines: [
          [
            'It is getting <b>darker and darker</b>, and the lights look wonderful.',
            'Trời càng lúc càng tối, và đèn trông thật tuyệt.',
          ],
          [
            '<b>More and more</b> people are coming through the gate.',
            'Ngày càng nhiều người đi qua cổng vào.',
          ],
          ['<b>The longer</b> the line is, <b>the hungrier</b> I get.', 'Hàng càng dài, tôi càng đói.'],
          ['The music is getting <b>louder and louder</b>.', 'Nhạc càng lúc càng to.'],
          [
            '<b>The faster</b> the wheel turns, <b>the louder</b> my sister laughs.',
            'Vòng quay quay càng nhanh, em gái tôi cười càng to.',
          ],
          [
            'Should we call our cousins? <b>The more, the merrier</b>!',
            'Mình gọi thêm anh chị em họ nhé? Càng đông càng vui!',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “darker and darker” mà không viết “more and more dark”?',
            'Vì dark là từ ngắn nên thêm -er rồi lặp lại',
            ['Vì dark là bất quy tắc', 'Vì trời đã tối hẳn', 'Vì câu có hai chủ ngữ'],
            'Từ ngắn lặp lại dạng -er: darker and darker. More and more dành cho từ dài như beautiful. “Getting” cho biết trời đang tối dần, chưa phải đã tối hẳn. Dark theo đúng quy tắc.',
          ),
          ask(
            'Trong “The longer the line is, the hungrier I get”, hai vế liên hệ thế nào?',
            'Hàng dài thêm thì cơn đói cũng tăng thêm',
            [
              'Hàng dài nhưng tôi không đói',
              'Tôi đói hơn mọi người trong hàng',
              'Hàng dài nhất nên tôi đói nhất',
            ],
            'Khung the + so sánh hơn, the + so sánh hơn nói hai việc thay đổi cùng nhau. Không có than nên không so với người khác. Longer và hungrier là so sánh hơn, không phải nhất.',
          ),
        ],
      },
      practice: [
        ask(
          'Your English is getting ___.',
          'better and better',
          ['good and good', 'gooder and gooder', 'more and more good'],
          'Good có dạng so sánh hơn bất quy tắc là better, nên lặp lại thành better and better. Gooder không tồn tại. More and more chỉ đi với từ dài, và lặp dạng gốc không diễn tả sự tiến bộ.',
        ),
        ask(
          'The traffic is getting ___ every year. I hate it.',
          'worse and worse',
          ['bad and bad', 'badder and badder', 'worst and worst'],
          'Bad đổi thành worse, và lặp lại dạng so sánh hơn để nói càng ngày càng tệ. Worst là dạng nhất nên không lặp như vậy. Badder không phải dạng chuẩn của bad.',
        ),
        ask(
          'Phones are becoming ___ useful.',
          'more and more',
          ['more and', 'most and most', 'much and much'],
          'Useful dùng more để so sánh, nên lặp chữ more rồi mới nói tính từ một lần: more and more useful. Most là dạng nhất, much là dạng gốc, đều không dùng trong khung “ngày càng”.',
        ),
        ask(
          'Phần nào sai trong câu: “The balloon got more big and more big”?',
          'more big and more big',
          ['The', 'balloon', 'got'],
          'Big là từ ngắn, nên phải viết bigger and bigger, có gấp đôi chữ g. More chỉ dùng cho từ dài. Got là quá khứ của get, rất hay đi với khung “ngày càng” này.',
        ),
        ask(
          '___ students are learning online these days.',
          'More and more',
          ['Many and many', 'Much and more', 'The more'],
          'More and more + danh từ nghĩa là ngày càng nhiều. Many and many là dịch từng chữ, không có trong tiếng Anh. The more cần một vế thứ hai cũng bắt đầu bằng the, mà câu này chỉ có một vế.',
        ),
        ask(
          'The ___ you drive, the more dangerous it is.',
          'faster',
          ['fast', 'fastest', 'more fast'],
          'Sau the ở mỗi vế là dạng so sánh hơn, fast là từ ngắn nên thành faster. Fast là dạng gốc, fastest là dạng nhất. Vế sau dùng more vì dangerous là từ dài.',
        ),
        ask(
          'Câu nào đúng?',
          'The more I read, the more I understand.',
          [
            'More I read, more I understand.',
            'The more I read, I understand more.',
            'The most I read, the most I understand.',
          ],
          'Cả hai vế đều phải bắt đầu bằng the + so sánh hơn. Câu không có the là dịch thẳng từ “càng... càng”. Câu có “I understand more” chỉ đúng ở vế đầu, còn the most là dạng nhất.',
        ),
        ask(
          'The more expensive ___, the better it should be.',
          'the hotel is',
          ['is the hotel', 'the hotel it', 'hotel is the'],
          'Sau the more + tính từ là chủ ngữ rồi đến động từ: the hotel is. Đây không phải câu hỏi nên không đảo is lên trước. “The hotel it” có hai chủ ngữ mà không có động từ, còn the phải đứng trước hotel.',
        ),
        ask(
          'Dịch câu: “Trời càng nóng, tôi càng uống nhiều nước.”',
          'The hotter it is, the more water I drink.',
          [
            'The more hot it is, the more water I drink.',
            'The hotter it is, the more I drink water much.',
            'The hotter is it, more water I drink.',
          ],
          'Hot là từ ngắn nên dùng the hotter, và danh từ water đi ngay sau the more. Bản có “the more hot” sai dạng so sánh. “The hotter is it” đảo is lên trước it, trong khi đây không phải câu hỏi.',
        ),
        ask(
          'The less you sleep, ___ you feel the next day.',
          'the worse',
          ['worse', 'the bad', 'the worst'],
          'Vế sau cần the + so sánh hơn, và bad đổi thành worse. Worse một mình thiếu the. The bad là dạng gốc, the worst là dạng nhất, đều không vào khung càng... càng.',
        ),
        ask(
          'Nối ý: “He gets rich. He becomes unhappy at the same time.”',
          'The richer he gets, the unhappier he becomes.',
          [
            'The rich he gets, the unhappy he becomes.',
            'He gets the richer, he becomes the unhappier.',
            'The richer he gets, he becomes unhappy more.',
          ],
          'Hai thay đổi đi cùng nhau thì dùng the + so sánh hơn ở đầu mỗi vế. Dạng gốc rich, unhappy không dùng được. The richer phải lên đầu vế, không đứng sau động từ gets.',
        ),
        ask(
          'Yesterday the wind got stronger and ___.',
          'stronger',
          ['strong', 'strongest', 'more strong'],
          'Khung “ngày càng” lặp lại đúng một từ ở dạng so sánh hơn hai bên chữ and: stronger and stronger. Strong là dạng gốc, strongest là dạng nhất. Strong là từ ngắn nên không cần more.',
        ),
        ask(
          'The more vegetables you eat, ___.',
          'the healthier you will be',
          ['you will be healthier the', 'healthier you will be', 'the healthy you will be'],
          'Vế sau phải bắt đầu bằng the + so sánh hơn, rồi tới S + V: the healthier you will be. Healthier không có the là thiếu nửa khung. Healthy là dạng gốc nên không đi với khung này.',
        ),
        ask(
          'Vì sao câu “The more careful you are, the fewer mistakes you make” dùng fewer?',
          'Vì mistakes đếm được và số lỗi giảm đi',
          ['Vì mistakes không đếm được', 'Vì số lỗi tăng lên', 'Vì careful là từ dài'],
          'Fewer là so sánh hơn của few, đi với danh từ đếm được số nhiều. Cẩn thận hơn thì số lỗi ít đi. Danh từ không đếm được thì dùng less, như the less time you need.',
        ),
      ],
      tip: 'Càng ngày càng: -er and -er. Càng... càng: the -er, the -er.',
    },
    {
      id: 'like-as',
      title: 'Like và as',
      english: 'Like and as',
      goal: 'Bạn phân biệt like và as khi nói “như”, và dùng đúng look like, as if, such as.',
      cards: [
        {
          title: 'Like: giống như',
          text: `“Như” trong tiếng Việt có nhiều nghĩa. Khi nói <b>giống</b> ai, giống cái gì, dùng giới từ <b>like</b> + danh từ hoặc đại từ.
= V + like + danh từ / đại từ
> She swims like a fish. | Cô ấy bơi như cá.
> He is like his father. | Anh ấy giống bố.
! She swims as a fish. | As a fish nghĩa là cô ấy là con cá. Giống thì dùng like.
- Đừng nhầm với động từ like (thích): He <b>is like</b> his father khác He <b>likes</b> his father.`,
          check: ask(
            'My little brother eats ___ a horse, but he is very thin.',
            'like',
            ['as', 'likes', 'as like'],
            'Em trai không phải là ngựa, chỉ ăn nhiều giống ngựa, nên dùng giới từ like. As sẽ mang nghĩa em ấy là một con ngựa. Likes là động từ “thích”, còn as like không phải cụm đúng.',
          ),
        },
        {
          title: 'As: với vai trò là',
          text: `<b>As</b> + danh từ nói <b>công việc, vai trò, công dụng thật</b>.
= work as + a/an + nghề
= use + O + as + danh từ
> She works as a nurse. | Cô ấy làm y tá.
> We used the box as a table. | Chúng tôi dùng cái hộp làm bàn.
> He talks like a teacher. | Anh ấy nói như giáo viên. (thật ra không phải)
! She works like a nurse. | Nếu là y tá thật: as a nurse.`,
          check: ask(
            'Tom has a job at the park. He works ___ a guide.',
            'as',
            ['like', 'such as', 'same as'],
            '“Has a job” cho biết làm hướng dẫn viên là nghề thật của Tom, nên dùng as. Like a guide nghĩa là làm giống hướng dẫn viên mà không phải. Such as dùng để nêu ví dụ, same as cần the.',
          ),
        },
        {
          title: 'As + mệnh đề',
          text: `Khi sau “như” có <b>chủ ngữ và động từ</b>, tiếng Anh chuẩn dùng as.
= S + V + as + S + V
> Do as I say. | Hãy làm như tôi nói.
> As you know, we close at ten. | Như bạn biết, chúng tôi đóng cửa lúc mười giờ.
- Khi nói chuyện, nhiều người dùng <b>like</b> ở đây (like I say). Trong bài viết và bài thi, dùng as.
- As + cụm giới từ cũng được: as in the photo.
! As I said you | Say cần to: As I said to you.`,
          check: ask(
            'Trong bài thi viết, câu nào đúng chuẩn?',
            'As we expected, the train was late.',
            [
              'Like expected we, the train was late.',
              'As expected we, the train was late.',
              'Such as we expected, the train was late.',
            ],
            'Sau từ nối có đủ chủ ngữ we và động từ expected, nên dùng as theo thứ tự S + V. Hai câu có “expected we” đảo sai thứ tự. Such as chỉ dùng để nêu ví dụ, không nối mệnh đề.',
          ),
        },
        {
          title: 'Look like, as if, as though',
          text: `Sau look, sound, smell, taste, feel:
= look + tính từ
= look like + danh từ
= look as if / as though + S + V
> That cloud looks like a rabbit. | Đám mây kia trông giống con thỏ.
> It looks as if it’s going to rain. | Trông như trời sắp mưa.
! You look like tired. | Trước tính từ không có like.
! It looks a rabbit. | Trước danh từ cần like.`,
          check: ask(
            'This soup smells ___.',
            'delicious',
            ['like delicious', 'as delicious', 'deliciously'],
            'Delicious là tính từ nên đi thẳng sau smells, không cần like hay as. Like chỉ đứng trước danh từ: smells like chicken. Deliciously là trạng từ, mà smell ở nghĩa “có mùi” cần tính từ.',
          ),
        },
        {
          title: 'Such as, the same as, as usual',
          text: `- Nêu ví dụ: <b>such as</b> hoặc <b>like</b> + danh từ.
- So sánh bằng: <b>as... as</b>, <b>the same as</b>.
- Cụm cố định: <b>as usual</b> (như thường lệ), <b>like this</b> (như thế này).
= danh từ chung + such as + ví dụ
> I love sports such as tennis and football. | Tôi thích các môn như quần vợt và bóng đá.
> Tom was late, as usual. | Tom đến muộn, như thường lệ.
! Do it as this. | Sửa: Do it like this.
! as usually | Sửa: as usual.`,
          check: ask(
            'Mai was the first to arrive, ___. She is never late.',
            'as usual',
            ['like usually', 'as usually', 'such as usual'],
            'Cụm cố định nghĩa “như thường lệ” là as usual, dùng tính từ usual. Usually là trạng từ, không đứng sau as hay like ở đây. Such as chỉ dùng để đưa ra ví dụ.',
          ),
        },
      ],
      story: {
        title: 'Người làm bóng bay',
        lines: [
          [
            'Mr. Hai works <b>as</b> a balloon artist at the park.',
            'Chú Hải làm nghệ sĩ bóng bay ở công viên.',
          ],
          [
            'He can make animals <b>such as</b> dogs, birds and rabbits.',
            'Chú làm được các con vật như chó, chim và thỏ.',
          ],
          ['This one looks <b>like</b> a real rabbit!', 'Con này trông giống thỏ thật!'],
          ['He uses an old suitcase <b>as</b> a chair.', 'Chú dùng một chiếc va li cũ làm ghế.'],
          ['“Hold it <b>like</b> this,” he told me.', 'Chú bảo tôi: “Cầm như thế này này.”'],
          [
            'I did <b>as</b> he said, but my dog looked <b>as if</b> it had five legs.',
            'Tôi làm như chú nói, nhưng con chó của tôi trông như có năm chân.',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “uses an old suitcase as a chair” mà không dùng like?',
            'Vì chiếc va li thật sự được dùng làm ghế',
            ['Vì chiếc va li trông giống ghế', 'Vì chair là danh từ số ít', 'Vì uses là hiện tại đơn'],
            'As nói công dụng thật: chiếc va li giữ vai trò cái ghế. Nếu chỉ nói về hình dáng giống ghế thì dùng looks like a chair. Số ít hay thì của động từ không quyết định việc chọn as.',
          ),
          ask(
            'Vì sao viết “I did as he said”?',
            'Vì sau “như” là một mệnh đề có chủ ngữ và động từ',
            ['Vì he là một nghệ sĩ thật', 'Vì said là quá khứ', 'Vì đây là một ví dụ'],
            '“He said” có đủ S + V, nên tiếng Anh chuẩn nối bằng as. As chỉ nghề nghiệp thì theo sau là danh từ như as an artist. Nêu ví dụ thì dùng such as.',
          ),
        ],
      },
      practice: [
        ask(
          'Your sister looks just ___ you!',
          'like',
          ['as', 'alike', 'the same'],
          'Nói ai trông giống ai thì dùng look like + đại từ. As không đi với look khi nói giống nhau. Alike đứng cuối câu, không có tân ngữ: You look alike. The same phải có as.',
        ),
        ask(
          'My aunt has a new job. She works ___ a chef in a big hotel.',
          'as',
          ['like', 'such', 'as like'],
          'Đầu bếp là nghề thật của cô, nên dùng work as. Like a chef chỉ nghĩa là làm giống đầu bếp. Such phải đi với as để nêu ví dụ, còn as like không phải cụm đúng.',
        ),
        ask(
          'Phần nào sai trong câu: “You look like tired today”?',
          'like',
          ['You', 'look', 'today'],
          'Tired là tính từ nên đi thẳng sau look: You look tired. Like chỉ đứng trước danh từ, như You look like your mother. Tiếng Việt “trông như mệt” khiến nhiều người thêm like.',
        ),
        ask(
          'The baby is crying. It sounds ___ a cat.',
          'like',
          ['as', 'as if', 'such as'],
          'Tiếng khóc giống tiếng mèo, và a cat là danh từ, nên dùng sound like. As if phải có chủ ngữ và động từ theo sau. As nói vai trò thật, such as để nêu ví dụ.',
        ),
        ask(
          'I like fruit ___ mangoes and bananas.',
          'such as',
          ['as', 'the same as', 'as if'],
          'Xoài và chuối là ví dụ của fruit nên dùng such as. As một mình không nêu ví dụ mà nói vai trò. The same as nghĩa là giống hệt, còn as if cần một mệnh đề.',
        ),
        ask(
          'It looks ___ they are not at home. All the lights are off.',
          'as if',
          ['as', 'such as', 'like as'],
          'Sau chỗ trống có cả chủ ngữ they và động từ are, nên cần as if, nghĩa là “trông như thể”. As một mình không đi với look theo nghĩa này. Such as nêu ví dụ, còn like as không phải cụm đúng.',
        ),
        ask(
          'Câu nào nghĩa là “Anh ấy là bác sĩ và đang nói với tư cách đó”?',
          'He is speaking as a doctor.',
          ['He is speaking like a doctor.', 'He speaks to a doctor.', 'He looks like a doctor.'],
          'As a doctor nói vai trò thật, tức anh ấy đúng là bác sĩ. Like a doctor là nói giống bác sĩ, thường là không phải. Speak to là nói với bác sĩ, còn look like chỉ nói vẻ ngoài.',
        ),
        ask(
          'Hold the pen ___ this. Watch my hand.',
          'like',
          ['as', 'as if', 'such'],
          'Cụm “như thế này” là like this, vì this là đại từ và like đứng trước đại từ. As this là lỗi dịch từng chữ. As if cần một mệnh đề, còn such không đứng trước this.',
        ),
        ask(
          'Dịch câu: “Chúng tôi dùng phòng này làm văn phòng.”',
          'We use this room as an office.',
          [
            'We use this room like office.',
            'We use this room for as office.',
            'We use as this room an office.',
          ],
          'Công dụng thật của căn phòng dùng khung use + O + as + danh từ. Office đếm được nên cần an. Like không diễn tả vai trò thật, và as phải đứng sau tân ngữ this room.',
        ),
        ask(
          '___ you know, tomorrow is a holiday.',
          'As',
          ['Such as', 'Alike', 'As if'],
          '“You know” là mệnh đề, và cả cụm nghĩa là “như bạn biết”: As you know. As if nghĩa là “như thể”, sẽ thành ý khác và câu không trọn. Such as để nêu ví dụ, alike nghĩa là giống nhau.',
        ),
        ask(
          'What does your new teacher look like? Câu trả lời nào hợp?',
          'She’s tall with short hair.',
          ['She likes music.', 'She’s fine, thank you.', 'She looks at the board.'],
          'What does... look like hỏi ngoại hình, nên câu trả lời tả vóc dáng, mái tóc. “She likes music” dùng like với nghĩa thích. “She’s fine” trả lời cho câu hỏi thăm sức khỏe.',
        ),
        ask(
          'Câu nào đúng?',
          'This perfume smells like roses.',
          [
            'This perfume smells as roses.',
            'This perfume smells roses.',
            'This perfume smells like sweetly.',
          ],
          'Roses là danh từ nên sau smells cần like. As không dùng để nói mùi giống mùi gì. Bỏ like thì câu thành “nước hoa ngửi hoa hồng”. Sweetly là trạng từ, không đứng sau like.',
        ),
        ask(
          'The two brothers look ___. I can never tell who is who.',
          'alike',
          ['like', 'as', 'like each'],
          'Alike nghĩa là giống nhau, đứng cuối và không cần danh từ theo sau. Like phải có danh từ hoặc đại từ: look like each other. “Like each” còn thiếu other, còn as không đứng cuối câu như vậy.',
        ),
        ask(
          'Vì sao “She works like a machine” dùng like, còn “She works as a waitress” dùng as?',
          'Vì câu đầu là so sánh, câu sau là nghề thật',
          [
            'Vì câu đầu là nghề thật, câu sau là so sánh',
            'Vì machine là số ít, waitress là số nhiều',
            'Vì like lịch sự hơn as',
          ],
          '“Like a machine” chỉ ví von rằng cô ấy làm việc không nghỉ như cái máy, còn “as a waitress” cho biết cô ấy là nhân viên phục vụ thật. Cả hai danh từ đều số ít. As và like khác nhau ở nghĩa, không ở độ lịch sự.',
        ),
      ],
      tip: 'Like: giống như. As: thật sự là, hoặc như + S + V.',
    },
  ],
});
