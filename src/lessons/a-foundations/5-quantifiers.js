/* A.V: Lượng từ */
defineChapter('foundations', {
  id: 'quantifiers',
  title: 'Lượng từ',
  blurb: 'Nói nhiều, ít, tất cả, không có gì.',
  lessons: [
    {
      id: 'some-any',
      title: 'Some và any',
      english: 'Some, any, no',
      goal: 'Bạn chọn đúng some, any, no trong câu kể, câu phủ định, câu hỏi và lời mời.',
      cards: [
        {
          title: 'Some: vài, một ít',
          text: `Lượng từ là từ chỉ số lượng đứng trước danh từ. <b>Some</b> chỉ một lượng không nói rõ, dùng trong câu khẳng định.
= some + danh từ số nhiều / danh từ không đếm được
> There are some chairs here. | Ở đây có vài cái ghế.
> I have some money. | Tôi có một ít tiền.
! I have some chair. | Vài cái ghế là số nhiều: some chairs.`,
          check: ask(
            'There are some ___ in the kitchen.',
            'eggs',
            ['egg', 'an egg', 'rice'],
            'Some đi với danh từ số nhiều hoặc danh từ không đếm được. Ở đây có there are nên phải là số nhiều: eggs. Rice không đếm được, muốn dùng nó thì câu phải là there is some rice.',
          ),
        },
        {
          title: 'Any trong câu phủ định',
          text: `Khi động từ có <b>not</b>, some đổi thành <b>any</b>. Not any nghĩa là “không có chút nào, không có cái nào”.
= động từ có not + any + danh từ
> We don’t have any milk. | Chúng tôi không có chút sữa nào.
> There aren’t any chairs. | Không có cái ghế nào.
! I don’t have some money. | Câu có don’t thì dùng any: I don’t have any money.`,
          check: ask(
            'There isn’t ___ butter in the fridge.',
            'any',
            ['some', 'a', 'no'],
            'Isn’t làm câu mang nghĩa phủ định nên ta dùng any: không có chút bơ nào. No cũng có nghĩa phủ định, đi thêm với isn’t thì thành phủ định hai lần. Butter không đếm được nên không đi với a.',
          ),
        },
        {
          title: 'Any trong câu hỏi và sau if',
          text: `Khi hỏi “có … nào không” và chưa biết câu trả lời, ta dùng <b>any</b>. Sau if (nếu) cũng thường dùng any.
= Is there / Are there / Do you have + any …?
> Are there any tickets? | Có còn vé nào không?
> Is there any water? | Có chút nước nào không?
> If you have any questions, ask me. | Nếu có câu hỏi nào, cứ hỏi tôi.
! Are there any ticket? | Sau any, danh từ đếm được ở số nhiều: any tickets.`,
          check: ask(
            'Bạn muốn biết trong lớp có học sinh nào không. Câu nào đúng?',
            'Are there any students in the classroom?',
            [
              'Are there any student in the classroom?',
              'Is there any students in the classroom?',
              'Have any students in the classroom?',
            ],
            'Student đếm được nên sau any là số nhiều students, và số nhiều đi với are there. Câu bắt đầu bằng have là dịch từng chữ từ “có học sinh nào”, thiếu there và are.',
          ),
        },
        {
          title: 'Mời và xin: dùng some',
          text: `Hai loại câu hỏi vẫn dùng <b>some</b>: khi <b>mời</b> và khi <b>xin</b>, vì bạn chờ câu trả lời “có”.
= Would you like some …? (mời)
= Can I have some …? (xin)
> Would you like some tea? | Bạn uống chút trà nhé?
> Can I have some water, please? | Cho tôi xin ít nước được không?`,
          check: ask(
            'Vì sao câu “Would you like some cake?” dùng some dù là câu hỏi?',
            'Vì đây là lời mời.',
            ['Vì cake là danh từ số nhiều.', 'Vì câu này mang nghĩa phủ định.', 'Vì sau you luôn dùng some.'],
            'Would you like là mẫu câu mời, người nói mong người kia nhận lời nên dùng some. Cake ở đây không đếm được, không phải số nhiều. Khi hỏi thông tin bình thường, ta vẫn dùng any.',
          ),
        },
        {
          title: 'No và any “bất kỳ”',
          text: `<b>No + danh từ</b> bằng not any, nhưng động từ để ở dạng khẳng định.
= There is no milk. = There isn’t any milk.
! There isn’t no milk. | Chỉ phủ định một lần: There is no milk.
Sau <b>without</b> (không có) cũng dùng any: without any help.
Trong câu khẳng định, <b>any</b> nghĩa là “bất kỳ”, đi với danh từ số ít:
> Any bus is fine. | Xe buýt nào cũng được.`,
          check: ask(
            'There are ___ trains at night, so we need a taxi.',
            'no',
            ['any', 'a', 'none'],
            'Vế sau nói phải đi taxi, vậy ban đêm không có tàu. Động từ are không có not nên dùng no trước danh từ. Any chỉ hợp khi có aren’t, còn none không đứng trực tiếp trước danh từ.',
          ),
        },
      ],
      story: {
        title: 'Quầy bánh ở công viên',
        lines: [
          ['Anna: Hello! Are there <b>any</b> pancakes?', 'Anna: Chào bạn! Có bánh kếp không ạ?'],
          [
            'Minh: Sorry, there aren’t <b>any</b> pancakes tonight.',
            'Minh: Xin lỗi, tối nay không có bánh kếp nào.',
          ],
          ['Minh: But we have <b>some</b> cookies.', 'Minh: Nhưng chúng tôi có vài cái bánh quy.'],
          [
            'Anna: Great! Can I have <b>some</b> cookies, please?',
            'Anna: Tuyệt! Cho tôi xin vài cái bánh quy nhé?',
          ],
          [
            'Minh: Of course. Would you like <b>some</b> milk, too?',
            'Minh: Được chứ. Bạn uống thêm chút sữa nhé?',
          ],
          [
            'Anna: No, thanks. I have <b>no</b> money for milk!',
            'Anna: Không, cảm ơn. Tôi không có tiền mua sữa!',
          ],
        ],
        checks: [
          ask(
            'Câu “there aren’t any pancakes” có thể viết lại thế nào mà nghĩa không đổi?',
            'There are no pancakes.',
            ['There are any pancakes.', 'There aren’t no pancakes.', 'There are some pancakes.'],
            'Not any bằng no, nên aren’t any đổi thành are no. Khi đã dùng no thì động từ bỏ not. “There aren’t no” phủ định hai lần, còn câu có some mang nghĩa ngược lại là có bánh.',
          ),
          ask(
            'Vì sao Anna nói “Can I have some cookies, please?” mà không theo quy tắc any trong câu hỏi?',
            'Vì Anna đang xin, mua một thứ và chờ câu trả lời “có”.',
            ['Vì cookies không đếm được.', 'Vì any không đi với số nhiều.', 'Vì câu có từ please ở cuối.'],
            'Can I have là câu xin, người nói mong được đồng ý nên dùng some. Câu đầu của Anna, “Are there any pancakes?”, chỉ hỏi thông tin nên dùng any. Từ please không quyết định cách chọn này.',
          ),
        ],
      },
      practice: [
        ask(
          'There are ___ apples on the table.',
          'some',
          ['an', 'any', 'a'],
          'Câu khẳng định, apples là số nhiều và không rõ số lượng, nên dùng some. A và an chỉ đi với một vật. Any trong nghĩa “nào” cần câu phủ định hoặc câu hỏi.',
        ),
        ask(
          'We don’t have ___ bread.',
          'any',
          ['some', 'a', 'no'],
          'Có don’t nên lượng từ đi kèm là any: không có chút bánh mì nào. “Don’t have no” là phủ định hai lần. Bread không đếm được nên không dùng a.',
        ),
        ask(
          'Are there ___ on the bus?',
          'any seats',
          ['any seat', 'a seats', 'any a seat'],
          'Are there hỏi về số nhiều, và sau any danh từ đếm được cũng ở số nhiều: any seats. Tiếng Việt nói “ghế nào” không đổi dạng danh từ nên rất dễ quên -s.',
        ),
        ask(
          'There is some ___ in the room.',
          'furniture',
          ['furnitures', 'a furniture', 'chairs'],
          'There is đi với danh từ không đếm được, và furniture (đồ đạc) thuộc nhóm này nên không thêm -s, không có a. Chairs là số nhiều, phải nói there are some chairs.',
        ),
        ask(
          'Phần nào sai trong câu: “There aren’t some tickets for tonight.”',
          'some',
          ['There', 'aren’t', 'tickets'],
          'Câu có aren’t nên some phải đổi thành any: There aren’t any tickets for tonight. Aren’t và tickets đều ở số nhiều nên khớp với nhau, phần này không sai.',
        ),
        ask(
          'Đổi sang câu phủ định: “I have some coffee.”',
          'I don’t have any coffee.',
          ['I don’t have some coffee.', 'I don’t have no coffee.', 'I have any coffee.'],
          'Khi thêm don’t vào câu có some, ta đổi some thành any. Dùng no cùng don’t là phủ định hai lần. “I have any coffee” thiếu not nên không diễn tả được ý “không có”.',
        ),
        ask(
          'Can I have ___ water, please?',
          'some',
          ['a', 'many', 'an'],
          'Can I have là lời xin nên dùng some. Water không đếm được, vì vậy không đi với a, an, và cũng không đi với many, từ chỉ dành cho danh từ số nhiều.',
        ),
        ask(
          'Câu nào dịch đúng: “Trong tủ lạnh không có quả trứng nào.”',
          'There aren’t any eggs in the fridge.',
          [
            'There isn’t any eggs in the fridge.',
            'There aren’t no eggs in the fridge.',
            'The fridge not have any eggs.',
          ],
          'Eggs là số nhiều nên dùng there aren’t, rồi đến any. Isn’t không khớp với số nhiều. “Aren’t no” phủ định hai lần, còn “not have” thiếu trợ động từ does.',
        ),
        ask(
          'There is ___ milk, so I can’t make a milkshake.',
          'no',
          ['any', 'none', 'some'],
          'Không làm được sữa lắc nghĩa là không có sữa. Động từ is ở dạng khẳng định nên dùng no trước milk. None không đứng trước danh từ, any cần isn’t, còn some thì trái nghĩa.',
        ),
        ask(
          'All the seats are good. ___ seat is fine for me.',
          'Any',
          ['Many', 'All', 'Some of'],
          'Ý câu là ghế nào cũng được, nên dùng any với nghĩa “bất kỳ”, theo sau là danh từ số ít seat. Many và all cần số nhiều seats, còn some of cần thêm the và số nhiều.',
        ),
        ask(
          'If you have ___ questions, ask the teacher.',
          'any',
          ['a', 'much', 'an'],
          'Sau if, khi chưa biết có hay không, ta dùng any với danh từ số nhiều questions. A và an chỉ đi với một câu hỏi, còn much chỉ đi với danh từ không đếm được.',
        ),
        ask(
          'Anna is at the market without ___ money.',
          'any',
          ['no', 'none', 'many'],
          'Without đã có nghĩa “không có” nên đi với any. Thêm no nữa là phủ định hai lần. Many cần danh từ số nhiều, trong khi money không đếm được.',
        ),
        ask(
          'Câu nào SAI?',
          'There are any books on my desk.',
          [
            'There are some books on my desk.',
            'There aren’t any books on my desk.',
            'There are no books on my desk.',
          ],
          'Câu khẳng định nói “có vài quyển sách” phải dùng some, không dùng any. Ba câu kia đúng: some cho câu khẳng định, any đi với aren’t, và no đi với động từ không có not.',
        ),
        ask(
          'Bạn mời khách dùng trà. Câu nào đúng?',
          'Would you like some tea?',
          ['Are you like some tea?', 'Would you like a some tea?', 'Would you like tea some?'],
          'Mẫu câu mời là Would you like, và some đứng ngay trước danh từ tea. Are không ghép với like. A và some không đi cùng nhau vì cả hai đều giữ vị trí mở đầu cụm danh từ.',
        ),
      ],
      tip: 'Có thì some, có not hay câu hỏi thì any, mời và xin vẫn là some.',
    },
    {
      id: 'much-many',
      title: 'Much, many, a lot of',
      english: 'Much, many, a lot of',
      goal: 'Bạn nói “nhiều”, “quá nhiều” và hỏi “bao nhiêu” với đúng loại danh từ.',
      cards: [
        {
          title: 'Một chữ “nhiều”, hai từ',
          text: `Tiếng Việt chỉ có một chữ “nhiều”. Tiếng Anh nhìn vào danh từ phía sau.
= many + danh từ số nhiều
= much + danh từ không đếm được
> There aren’t many cars here. | Ở đây không có nhiều xe.
> We don’t have much time. | Chúng ta không có nhiều thời gian.
! much books | Sách đếm được từng quyển: many books.`,
          check: ask(
            'There aren’t ___ people in the park today.',
            'many',
            ['much', 'any of', 'a lot'],
            'People là danh từ số nhiều (số ít là person) nên đi với many. Much chỉ dành cho danh từ không đếm được như water, time. A lot muốn đứng trước danh từ thì phải có of.',
          ),
        },
        {
          title: 'A lot of dùng cho cả hai',
          text: `<b>A lot of</b> và <b>lots of</b> đi được với cả hai loại danh từ, rất hay dùng trong câu khẳng định.
= a lot of / lots of + số nhiều / không đếm được
> She has a lot of friends. | Cô ấy có nhiều bạn.
> There is lots of food. | Có rất nhiều đồ ăn.
Trong câu khẳng định hằng ngày, much nghe không tự nhiên, nên hãy dùng a lot of.
! She has a lot friends. | Trước danh từ phải có of: a lot of friends.`,
          check: ask(
            'There is ___ snow on the road.',
            'a lot of',
            ['a lot', 'many', 'lot of'],
            'Snow không đếm được nên many không dùng được. A lot of đi được với danh từ này, và cần đủ cả ba từ: bỏ a hay bỏ of khi đứng trước danh từ đều sai.',
          ),
        },
        {
          title: 'Hỏi bao nhiêu',
          text: `Hỏi số lượng cũng phải nhìn danh từ.
= How many + danh từ số nhiều …?
= How much + danh từ không đếm được …?
> How many eggs are there? | Có mấy quả trứng?
> How much milk is there? | Có bao nhiêu sữa?
<b>How much</b> còn dùng để hỏi giá:
> How much is this bag? | Cái túi này bao nhiêu tiền?`,
          check: ask(
            '___ sugar is there in this cake?',
            'How much',
            ['How many', 'How', 'How much of'],
            'Sugar không đếm được, và câu dùng is there, nên hỏi bằng how much. How many cần danh từ số nhiều và are there. How một mình hỏi cách thức hoặc mức độ, không hỏi số lượng.',
          ),
        },
        {
          title: 'Too, so và plenty of',
          text: `Thêm một từ nhỏ để đổi sắc thái.
# Cụm từ | Nghĩa | Ví dụ
# too many / too much | quá nhiều, không tốt | too many cars
# so many / so much | nhiều đến thế | so much food
# plenty of | dư dả, thoải mái | plenty of time
> There is too much salt in this soup. | Canh này nhiều muối quá.
! too much people | People là số nhiều: too many people.`,
          check: ask(
            'I can’t sleep. There is ___ noise outside.',
            'too much',
            ['too many', 'too', 'plenty'],
            'Noise ở đây không đếm được và gây khó chịu, nên dùng too much. Too many cần danh từ số nhiều. Too một mình chỉ đứng trước tính từ, còn plenty phải có of mới đi với danh từ.',
          ),
        },
        {
          title: 'Đứng một mình và lỗi hay gặp',
          text: `Khi đã rõ đang nói về gì, bạn bỏ danh từ đi. Lúc đó <b>a lot</b> không còn of.
> Do you have many books? Yes, a lot. | Bạn có nhiều sách không? Có, nhiều lắm.
> How much rice do you want? Not much. | Bạn muốn bao nhiêu cơm? Không nhiều.
Trước the, my, them… phải có <b>of</b>:
= many of / much of + the, my, these… + danh từ
! many of students | Có of thì có the: many of the students.`,
          check: ask(
            'Do you have a lot of homework? Yes, I have ___.',
            'a lot',
            ['a lot of', 'many', 'lots of'],
            'Câu trả lời không nhắc lại homework, nên sau a lot không còn of. A lot of và lots of bắt buộc có danh từ hoặc đại từ theo sau. Many không thay được cho homework vì từ này không đếm được.',
          ),
        },
      ],
      story: {
        title: 'Đêm đông khách',
        lines: [
          ['There are <b>a lot of</b> people at the park tonight.', 'Tối nay công viên có rất nhiều người.'],
          [
            'Nam is hungry, but there are <b>too many</b> people at the food stall.',
            'Nam đói, nhưng ở quầy đồ ăn đông người quá.',
          ],
          [
            '<b>How many</b> tickets are there in his pocket? Only two.',
            'Trong túi cậu có mấy vé? Chỉ hai vé.',
          ],
          [
            'He doesn’t have <b>much</b> money, and there isn’t <b>much</b> time.',
            'Cậu không có nhiều tiền, và cũng không còn nhiều thời gian.',
          ],
          [
            'But there aren’t <b>many</b> children at the big wheel.',
            'Nhưng ở vòng quay lớn không có nhiều trẻ con.',
          ],
          ['Good! There are <b>plenty of</b> seats for Nam.', 'Hay quá! Có thừa chỗ ngồi cho Nam.'],
        ],
        checks: [
          ask(
            'Vì sao trong bài viết “much money” nhưng lại viết “many children”?',
            'Vì money không đếm được, còn children là số nhiều.',
            [
              'Vì money ít hơn children.',
              'Vì money chỉ vật, còn children chỉ người.',
              'Vì children không có -s ở cuối.',
            ],
            'Much hay many tùy vào danh từ có đếm được không. Money thuộc nhóm không đếm được, còn children là số nhiều của child nên đi với many. Chuyện người hay vật không ảnh hưởng.',
          ),
          ask(
            'Nếu đổi “too many people” sang nói về tiếng ồn (noise), cụm từ đúng là gì?',
            'too much noise',
            ['too many noise', 'too noise', 'too much of noise'],
            'Noise theo nghĩa tiếng ồn nói chung không đếm được, nên many phải đổi thành much. “Too noise” thiếu much, vì too chỉ đứng thẳng trước tính từ, ví dụ too noisy.',
          ),
        ],
      },
      practice: [
        ask(
          'We don’t have ___ milk.',
          'much',
          ['many', 'a lot', 'few'],
          'Milk là chất lỏng, không đếm được, nên đi với much. Many và few cần danh từ số nhiều. A lot thiếu of nên không đứng trước milk được.',
        ),
        ask(
          '___ students are there in your class?',
          'How many',
          ['How much', 'How', 'How many of'],
          'Students có -s, đếm được, và câu có are there nên hỏi bằng how many. How much dành cho danh từ không đếm được. How many of phải có the hoặc your đi sau.',
        ),
        ask(
          'How much ___ do you need?',
          'money',
          ['coins', 'dollar', 'tickets'],
          'How much cần một danh từ không đếm được, và money là từ như vậy. Coins và tickets đếm được từng cái nên phải hỏi how many. Dollar cũng đếm được, lại đang thiếu -s.',
        ),
        ask(
          'She has ___ friends at school.',
          'a lot of',
          ['a lot', 'much', 'lot of'],
          'Friends là số nhiều đứng ngay sau chỗ trống, nên cần đủ cụm a lot of. Thiếu a hoặc thiếu of đều sai. Much không đi với danh từ đếm được.',
        ),
        ask(
          'Phần nào sai trong câu: “There are too much cars on this street.”',
          'too much',
          ['There are', 'cars', 'on this street'],
          'Cars là danh từ số nhiều nên phải nói too many cars. There are khớp với cars, phần này đúng. Tiếng Việt chỉ có “quá nhiều” cho mọi danh từ nên lỗi này rất phổ biến.',
        ),
        ask(
          'Bạn muốn hỏi giá một chiếc mũ. Câu nào đúng?',
          'How much is this hat?',
          ['How many is this hat?', 'How much this hat?', 'How much hat is this?'],
          'Hỏi giá dùng how much, sau đó là động từ be rồi đến vật. “How much this hat?” thiếu is vì dịch từng chữ từ “mũ này bao nhiêu”. How many chỉ hỏi số lượng đếm được.',
        ),
        ask(
          'Câu nào đúng?',
          'There isn’t much information on this page.',
          [
            'There aren’t many informations on this page.',
            'There isn’t many information on this page.',
            'There isn’t much informations on this page.',
          ],
          'Information không đếm được nên không có -s, đi với isn’t và much. Tiếng Việt nói “nhiều thông tin” giống như “nhiều quyển sách”, nên người học hay thêm -s hoặc dùng many.',
        ),
        ask(
          'Don’t worry. We have ___ time.',
          'plenty of',
          ['plenty', 'many', 'too many'],
          'Don’t worry cho biết thời gian dư dả, nên dùng plenty of. Khi đứng trước danh từ, plenty phải có of. Time ở nghĩa thời gian không đếm được nên many và too many đều sai.',
        ),
        ask(
          'This coffee is terrible! There is ___ sugar in it.',
          'too much',
          ['too many', 'too', 'much of'],
          'Terrible cho biết lượng đường vượt mức nên dùng too. Sugar không đếm được, vì vậy là too much, không phải too many. Too không đứng một mình trước danh từ.',
        ),
        ask(
          'Are there many shops near your house? Yes, there are ___.',
          'a lot',
          ['a lot of', 'much', 'plenty of'],
          'Danh từ shops không được nhắc lại, nên câu kết thúc bằng a lot. A lot of và plenty of cần có danh từ theo sau. Much không dùng cho shops vì từ này đếm được.',
        ),
        ask(
          'Câu nào dịch đúng: “Nhiều người trong số các học sinh ở đây đến từ Huế.”',
          'Many of the students here are from Hue.',
          [
            'Many of students here are from Hue.',
            'Much of the students here are from Hue.',
            'Many the students here are from Hue.',
          ],
          'Nói về một nhóm đã xác định thì dùng many of the cộng danh từ số nhiều. Thiếu the hoặc thiếu of đều sai. Much không đi với students vì học sinh đếm được.',
        ),
        ask(
          'Đổi sang câu hỏi về phần in đậm: “There are <b>twelve</b> eggs.”',
          'How many eggs are there?',
          ['How much eggs are there?', 'How many eggs there are?', 'How many are there eggs?'],
          'Twelve là số lượng của eggs, danh từ đếm được, nên hỏi bằng how many eggs. Trong câu hỏi, are đứng trước there. “There are” giữ trật tự câu kể nên không đúng.',
        ),
        ask(
          'Vì sao nói “How much rice” mà không nói “How many rice”?',
          'Vì rice là danh từ không đếm được.',
          ['Vì rice là đồ ăn.', 'Vì rice là danh từ số ít đếm được.', 'Vì câu hỏi luôn dùng much.'],
          'Much hay many phụ thuộc vào loại danh từ, và rice thuộc nhóm không đếm được. Đồ ăn vẫn có thể đếm được, ví dụ how many eggs, nên lý do “là đồ ăn” không đúng.',
        ),
        ask(
          'Câu nào SAI?',
          'There are a lot flowers in the garden.',
          [
            'There are a lot of flowers in the garden.',
            'There are lots of flowers in the garden.',
            'There aren’t many flowers in the garden.',
          ],
          'A lot đứng trước danh từ flowers mà thiếu of nên sai. Lots of và a lot of nghĩa như nhau, đều đi được với số nhiều. Many trong câu phủ định cũng rất tự nhiên.',
        ),
      ],
      tip: 'Đếm được thì many, không đếm được thì much, chưa chắc thì a lot of.',
    },
    {
      id: 'few-little',
      title: 'A few, few, a little, little',
      english: '(A) few and (a) little',
      goal: 'Bạn phân biệt “một ít, vẫn có” với “ít quá, gần như không có”.',
      cards: [
        {
          title: 'A few và a little: có một ít',
          text: `Cả hai đều nghĩa là “một ít, một vài”, khác nhau ở danh từ phía sau.
= a few + danh từ số nhiều
= a little + danh từ không đếm được
> I have a few friends here. | Tôi có vài người bạn ở đây.
> There is a little milk. | Có một ít sữa.
! a little friends | Friends đếm được nên dùng a few friends.`,
          check: ask(
            'There are ___ apples in the bag.',
            'a few',
            ['a little', 'little', 'a'],
            'Apples là số nhiều nên đi với a few. A little và little chỉ dành cho danh từ không đếm được như milk, sugar. A đứng một mình chỉ đi với một quả táo.',
          ),
        },
        {
          title: 'Bỏ chữ a: ít quá',
          text: `Chữ <b>a</b> đổi hẳn ý câu.
# Có a: vẫn có | Không có a: gần như không
# a few friends | few friends
# a little money | little money
> I have a little money. Let’s eat! | Mình có ít tiền. Đi ăn đi!
> I have little money. I can’t eat out. | Mình có quá ít tiền. Mình không đi ăn ngoài được.`,
          check: ask(
            'She is sad in this new town because she has ___ friends.',
            'few',
            ['a few', 'little', 'a little'],
            'Cô ấy buồn vì gần như không có bạn, nên dùng few không có a. A few friends nghĩa là vẫn có vài người bạn, không hợp với lý do buồn. Little không đi với friends.',
          ),
        },
        {
          title: 'Trong lời nói: not many, not much',
          text: `Few và little không có a nghe hơi trang trọng. Khi nói chuyện, người ta hay dùng:
= few = not many | little = not much
> There aren’t many buses. | Có ít xe buýt lắm.
Hoặc thêm <b>very</b> để nhấn mạnh:
> Very few people know him. | Rất ít người biết anh ấy.
! very a few people | Very chỉ đi với few, little không có a.`,
          check: ask(
            'There is very ___ water in the bottle.',
            'little',
            ['a little', 'few', 'a few'],
            'Very đi với little hoặc few không có a, nghĩa là “rất ít”. Water không đếm được nên chọn little. Few dành cho danh từ số nhiều, ví dụ very few bottles.',
          ),
        },
        {
          title: 'Only a few, quite a few',
          text: `Vài cụm cố định bạn sẽ gặp thường xuyên:
- <b>only a few / only a little</b>: chỉ một ít thôi
- <b>quite a few</b>: khá nhiều (không phải ít!)
> There are only a few seats. | Chỉ có vài chỗ ngồi thôi.
> There are quite a few people. | Có khá nhiều người.
! There are only few seats. | Sau only cần có a: only a few seats.`,
          check: ask(
            'Câu “There are quite a few shops here” nghĩa là gì?',
            'Ở đây có khá nhiều cửa hàng.',
            ['Ở đây có rất ít cửa hàng.', 'Ở đây không có cửa hàng.', 'Ở đây chỉ có một cửa hàng.'],
            'Quite a few là cụm cố định có nghĩa “khá nhiều”, dù trong đó có chữ few. Muốn nói rất ít, bạn dùng very few hoặc only a few.',
          ),
        },
        {
          title: 'Những vai khác của little',
          text: `- <b>A little</b> đứng trước tính từ: hơi, một chút. I’m a little tired.
- <b>Little</b> là tính từ: nhỏ bé. a little house (ngôi nhà nhỏ)
- Trước the, my, them… cần <b>of</b>:
= a few of my friends, a little of the cake
> A few of them are late. | Vài người trong số họ đến muộn.
! a few of friends | Có of thì phải có my, the…: a few of my friends.`,
          check: ask(
            'Trong câu “They have a little dog”, a little nghĩa là gì?',
            'một (con chó) nhỏ',
            ['một ít', 'hơi, một chút', 'gần như không có'],
            'Dog là danh từ đếm được số ít, nên a ở đây là mạo từ và little là tính từ “nhỏ”. Nghĩa “một ít” chỉ có khi theo sau là danh từ không đếm được, ví dụ a little water.',
          ),
        },
      ],
      story: {
        title: 'Nồi súp của Lan',
        lines: [
          ['Lan is in the kitchen with <b>a few</b> friends.', 'Lan đang ở trong bếp với vài người bạn.'],
          [
            'There are <b>a few</b> potatoes and there is <b>a little</b> meat.',
            'Có vài củ khoai tây và một ít thịt.',
          ],
          ['“Great! That is enough for soup,” says Lan.', '“Tuyệt! Thế là đủ nấu súp rồi,” Lan nói.'],
          [
            'But there is very <b>little</b> salt, and there are <b>few</b> bowls.',
            'Nhưng có rất ít muối, và cũng quá ít bát.',
          ],
          ['“Tom, are there <b>a few</b> bowls in your house?”', '“Tom ơi, nhà cậu có vài cái bát không?”'],
          ['“Yes, there are <b>quite a few</b>!”', '“Có, khá nhiều là đằng khác!”'],
        ],
        checks: [
          ask(
            'Vì sao Lan nói về thịt là “a little meat” chứ không phải “little meat”?',
            'Vì chỗ thịt đó vẫn đủ để nấu súp.',
            ['Vì meat đếm được.', 'Vì gần như không có thịt.', 'Vì miếng thịt có kích thước nhỏ.'],
            'Lan nói “That is enough”, tức là tuy ít nhưng vẫn có và đủ dùng, nên cần chữ a. Nếu viết little meat, người đọc hiểu là thiếu thịt. Meat thuộc nhóm không đếm được.',
          ),
          ask(
            'Nếu đổi “few bowls” thành “a few bowls”, nghĩa thay đổi thế nào?',
            'Từ “quá ít bát” thành “có vài cái bát”.',
            ['Từ “vài cái bát” thành “không có bát”.', 'Từ “bát nhỏ” thành “bát to”.', 'Nghĩa không đổi.'],
            'Few không có a nhấn mạnh sự thiếu thốn, còn a few cho biết vẫn có một số. Trong bài, Lan phải hỏi mượn thêm bát nên few mới hợp ý.',
          ),
        ],
      },
      practice: [
        ask(
          'I have ___ books on my desk.',
          'a few',
          ['a little', 'little', 'much'],
          'Books là danh từ số nhiều nên đi với a few. A little, little và much đều chỉ đi với danh từ không đếm được, ví dụ a little paper.',
        ),
        ask(
          'There is ___ juice in the glass.',
          'a little',
          ['a few', 'few', 'many'],
          'Juice là chất lỏng, không đếm được, và câu dùng there is, nên chọn a little. A few, few và many đều cần danh từ số nhiều đi với there are.',
        ),
        ask(
          'We need a few ___.',
          'eggs',
          ['egg', 'milk', 'bread'],
          'A few đòi hỏi danh từ đếm được ở số nhiều, nên phải là eggs. Egg thiếu -s. Milk và bread không đếm được, chúng đi với a little.',
        ),
        ask(
          'Phần nào sai trong câu: “There is a few sugar in my tea.”',
          'a few',
          ['There is', 'sugar', 'in my tea'],
          'Sugar không đếm được nên a few phải đổi thành a little. There is khớp với sugar nên phần đó đúng. A few chỉ đứng trước danh từ số nhiều.',
        ),
        ask(
          'Hurry up! We have ___ time.',
          'little',
          ['a few', 'few', 'many'],
          'Hurry up giục người nghe nhanh lên vì thời gian gần hết, nên dùng little. Time ở nghĩa thời gian không đếm được, vì vậy few, a few và many đều không hợp.',
        ),
        ask(
          'Bạn đang vui vì vẫn còn ít tiền để mua kem. Bạn nói thế nào?',
          'I have a little money. Let’s buy ice cream!',
          [
            'I have little money. Let’s buy ice cream!',
            'I have a few money. Let’s buy ice cream!',
            'I have few money. Let’s buy ice cream!',
          ],
          'Bạn vẫn có tiền, đủ mua kem, nên cần chữ a: a little money. Little money nghĩa là gần như không có tiền, trái với lời rủ. Money không đếm được nên không đi với few.',
        ),
        ask(
          'The film is boring, so ___ people want to see it.',
          'few',
          ['a few', 'little', 'a little'],
          'Boring và so cho thấy gần như không ai muốn xem, nên dùng few không có a. A few people nghĩa là vẫn có vài người, không diễn tả kết quả này. Little không đi với people.',
        ),
        ask(
          'There are only ___ tickets. Buy one now!',
          'a few',
          ['few', 'a little', 'little'],
          'Sau only phải dùng a few với danh từ số nhiều tickets: chỉ có vài vé. “Only few” là lỗi hay gặp vì thiếu a. A little chỉ đi với danh từ không đếm được.',
        ),
        ask(
          'Very ___ children are at the park on rainy days.',
          'few',
          ['a few', 'much', 'a little'],
          'Very đi thẳng với few, không có a ở giữa, để nói “rất ít”. Children là số nhiều của child nên dùng few, không dùng much hay a little.',
        ),
        ask(
          'Câu nào gần nghĩa nhất với “There is little food in the house”?',
          'There isn’t much food in the house.',
          [
            'There is a lot of food in the house.',
            'There is some food in the house for everyone.',
            'There aren’t many food in the house.',
          ],
          'Little không có a mang nghĩa ít, thiếu, tương đương not much. Food ở đây không đếm được nên không dùng many. Hai câu còn lại cho biết có đủ hoặc có nhiều, trái nghĩa.',
        ),
        ask(
          'Câu nào dịch đúng: “Vài người bạn của tôi là bác sĩ.”',
          'A few of my friends are doctors.',
          [
            'A few my friends are doctors.',
            'A little of my friends are doctors.',
            'A few of friends are doctors.',
          ],
          'Trước my phải có of: a few of my friends. Bỏ of hoặc bỏ my khi đã có of đều sai. Friends đếm được nên a little không dùng được.',
        ),
        ask(
          'I’m ___ hungry. Is there any bread?',
          'a little',
          ['a few', 'few', 'little of'],
          'Hungry là tính từ. Trước tính từ, a little nghĩa là “hơi, một chút”. A few và few chỉ đứng trước danh từ số nhiều, không đi với tính từ.',
        ),
        ask(
          'Hai câu “He has few friends” và “He has a few friends” khác nhau thế nào?',
          'Câu đầu nhấn mạnh thiếu bạn, câu sau nói vẫn có vài bạn.',
          [
            'Câu đầu nói bạn nhỏ tuổi, câu sau nói vài bạn.',
            'Câu đầu sai ngữ pháp, câu sau đúng.',
            'Câu đầu có nhiều bạn hơn câu sau.',
          ],
          'Không có a, few nghiêng về nghĩa “ít quá, gần như không”. Có a, a few chỉ nói rằng có một vài. Cả hai câu đều đúng ngữ pháp, chỉ khác cách nhìn.',
        ),
        ask(
          'Câu nào SAI?',
          'There is a little chairs in the room.',
          [
            'There are a few chairs in the room.',
            'There is a little chair in the room.',
            'There are very few chairs in the room.',
          ],
          'Chairs là số nhiều nên phải là there are a few chairs. Câu “a little chair” đúng vì ở đó little là tính từ “nhỏ” và chair ở số ít, nghĩa là một cái ghế nhỏ.',
        ),
      ],
      tip: 'Có chữ a là vẫn có, mất chữ a là gần như không.',
    },
    {
      id: 'all-most-none',
      title: 'All, most, none',
      english: 'All, most, some, no, none',
      goal: 'Bạn nói được “tất cả, hầu hết, một số, không ai trong số” và biết khi nào cần of.',
      cards: [
        {
          title: 'Từ 100% đến 0%',
          text: `Khi nói chung về cả một loại, đặt lượng từ ngay trước danh từ, không có the.
# Lượng | Từ | Ví dụ
# 100% | all | all children
# phần lớn | most | most children
# một phần | some | some children
# 0% | no | no children
= all / most / some / no + danh từ
> Most children like ice cream. | Hầu hết trẻ em thích kem.`,
          check: ask(
            '___ birds can fly, but some birds can’t.',
            'Most',
            ['Most of', 'The most', 'Almost'],
            'Nói chung về loài chim, ta dùng most ngay trước danh từ số nhiều. Most of cần thêm the hoặc my. Almost nghĩa là “gần như”, là trạng từ nên không đứng một mình trước birds.',
          ),
        },
        {
          title: 'Nhóm cụ thể thì cần of',
          text: `Khi nói về một nhóm xác định (có the, my, these…), ta thêm <b>of</b>.
= most / some / none + of + the, my, these… + danh từ
> Most of my friends are students. | Hầu hết bạn tôi là học sinh.
Với <b>all</b>, có thể bỏ of: all (of) the rooms.
! Most of people are kind. | Nói chung thì bỏ of: Most people are kind.
! Most my friends | Có my thì cần of: most of my friends.`,
          check: ask(
            '___ my classmates are from this town.',
            'Most of',
            ['Most', 'The most', 'Almost'],
            'My classmates là một nhóm xác định, nên giữa most và my phải có of. Most đứng một mình chỉ đi với danh từ không có my, the, ví dụ most students.',
          ),
        },
        {
          title: 'No và none',
          text: `<b>No</b> đứng trước danh từ. <b>None</b> đứng một mình hoặc đi với of.
= no + danh từ | none of + the, my, them…
> There are no buses. | Không có xe buýt nào.
> None of the shops are open. | Không cửa hàng nào trong số đó mở cửa.
> Is there any milk? No, none. | Có sữa không? Không, hết sạch.
! None of them aren’t here. | None đã phủ định: None of them are here.`,
          check: ask(
            '___ of the buses are on time today.',
            'None',
            ['No', 'Not', 'Any'],
            'Trước of the buses ta dùng none. No chỉ đứng ngay trước danh từ, ví dụ no buses. Any không mở đầu câu với nghĩa phủ định được.',
          ),
        },
        {
          title: 'Với us, you, them',
          text: `Trước us, you, them, it luôn cần <b>of</b>, kể cả với all.
= all / most / some / none + of + us, you, them
> All of us are ready. | Tất cả chúng tôi đã sẵn sàng.
> Some of them are at home. | Vài người trong số họ ở nhà.
<b>All</b> còn có thể đứng sau be, trước động từ thường:
> They are all happy. | Họ đều vui.
! All we are ready. | Nói We are all ready hoặc All of us are ready.`,
          check: ask(
            'Câu nào đúng?',
            'All of them are in the garden.',
            ['All them are in the garden.', 'All they are in the garden.', 'All of they are in the garden.'],
            'Trước đại từ phải có of, và sau of ta dùng dạng tân ngữ them. Vì vậy là all of them. They chỉ làm chủ ngữ, muốn dùng nó thì nói They are all in the garden.',
          ),
        },
        {
          title: 'Động từ, almost và all day',
          text: `Động từ chia theo danh từ sau of:
> Most of the bread <b>is</b> old. | Hầu hết bánh mì đã cũ.
> Most of the eggs <b>are</b> fresh. | Hầu hết trứng còn tươi.
“Hầu hết” là most, còn <b>almost</b> (gần như) phải đi với all, every, no:
! Almost students are here. | Nói Almost all students hoặc Most students.
<b>All day</b> là cả ngày, không có the: He is at home all day.`,
          check: ask(
            'Most of the food ___ hot.',
            'is',
            ['are', 'be', 'have'],
            'Danh từ sau of là food, ở đây không đếm được, nên động từ chia số ít: is. Are chỉ dùng khi sau of là số nhiều, ví dụ most of the dishes are hot.',
          ),
        },
      ],
      story: {
        title: 'Lớp học đi công viên',
        lines: [
          [
            '<b>Most of</b> my classmates are at the park tonight.',
            'Tối nay hầu hết các bạn cùng lớp tôi ở công viên.',
          ],
          [
            '<b>Most</b> teenagers love fast rides, and <b>all of us</b> are excited.',
            'Hầu hết thanh thiếu niên mê trò tốc độ, và cả bọn đều háo hức.',
          ],
          ['<b>Some of</b> the girls are on the roller coaster.', 'Vài bạn nữ đang ở trên tàu lượn.'],
          ['<b>Some of</b> the boys are at the food stall.', 'Vài bạn nam đang ở quầy đồ ăn.'],
          [
            'There are <b>no</b> teachers here, only our bus driver.',
            'Ở đây không có giáo viên nào, chỉ có bác tài xế.',
          ],
          ['It is late, but <b>none of</b> us are tired.', 'Đã muộn, nhưng không ai trong chúng tôi mệt.'],
        ],
        checks: [
          ask(
            'Vì sao viết “Most of my classmates” nhưng lại viết “Most teenagers”?',
            'Vì my classmates là nhóm xác định, còn teenagers là nói chung.',
            [
              'Vì teenagers đông hơn classmates.',
              'Vì classmates là số ít.',
              'Vì most of chỉ đứng ở câu đầu tiên.',
            ],
            'Khi có my, the, these thì danh từ chỉ một nhóm cụ thể và cần of. Teenagers không có từ nào như vậy đứng trước, nói chung về mọi thanh thiếu niên, nên chỉ dùng most.',
          ),
          ask(
            'Nếu bỏ từ us trong “none of us” và nói “không học sinh nào mệt” với students, câu nào đúng?',
            'No students are tired.',
            ['None students are tired.', 'No students aren’t tired.', 'No of students are tired.'],
            'Đứng ngay trước danh từ phải dùng no, không dùng none. Vì no đã mang nghĩa phủ định nên động từ giữ dạng khẳng định are, thêm not nữa là thừa.',
          ),
        ],
      },
      practice: [
        ask(
          '___ children like toys.',
          'Most',
          ['Most of', 'Almost', 'The most'],
          'Children ở đây nói chung, không có the hay my, nên dùng most trực tiếp. Most of phải đi với the hoặc my. Almost nghĩa là gần như, không đứng một mình trước danh từ.',
        ),
        ask(
          'Some ___ my friends are here.',
          'of',
          ['in', 'the', 'from'],
          'Trước my, lượng từ some cần of: some of my friends, nghĩa là vài người trong số bạn tôi. In và from là dịch từng chữ từ “trong số”, tiếng Anh không dùng ở đây.',
        ),
        ask(
          'There are ___ chairs in the room, so we can’t sit down.',
          'no',
          ['none', 'some', 'any'],
          'Không ngồi được nghĩa là không có ghế. Trước danh từ chairs dùng no. None không đứng ngay trước danh từ, còn any cần aren’t mới có nghĩa phủ định.',
        ),
        ask(
          'Is there any cake? No, there is ___.',
          'none',
          ['no', 'any', 'nothing of'],
          'Câu trả lời không nhắc lại cake nên cần từ đứng một mình được: none. No phải có danh từ theo sau, ví dụ there is no cake. Any cần isn’t mới mang nghĩa phủ định.',
        ),
        ask(
          'Phần nào sai trong câu: “Almost people in my town have a bike.”',
          'Almost',
          ['people', 'in my town', 'have a bike'],
          '“Hầu hết mọi người” là most people. Almost là trạng từ nghĩa “gần như”, muốn dùng nó phải nói almost all people. People là số nhiều nên have là đúng.',
        ),
        ask(
          '___ us are hungry.',
          'All of',
          ['All', 'All the', 'Every'],
          'Trước đại từ us bắt buộc có of: all of us. “All us” thiếu of. All the cần danh từ theo sau, còn every chỉ đứng trước danh từ số ít.',
        ),
        ask(
          'Most of the milk ___ in the fridge.',
          'is',
          ['are', 'be', 'am'],
          'Động từ chia theo danh từ sau of. Milk không đếm được nên dùng is. Người học hay chọn are vì nghĩ “hầu hết” là nhiều, nhưng tiếng Anh nhìn vào danh từ.',
        ),
        ask(
          'Most of the shops ___ open now.',
          'are',
          ['is', 'be', 'has'],
          'Sau of là shops, danh từ số nhiều, nên động từ là are. Is chỉ đúng khi sau of là danh từ không đếm được, ví dụ most of the food is.',
        ),
        ask(
          'Câu nào đúng?',
          'None of the windows are open.',
          ['None of the windows aren’t open.', 'No of the windows are open.', 'None the windows are open.'],
          'None of the windows đã nghĩa là “không cửa sổ nào”, nên động từ không thêm not. No không đi với of, và giữa none với the phải có of.',
        ),
        ask(
          'Câu nào dịch đúng: “Hầu hết học sinh trong lớp tôi mười sáu tuổi.”',
          'Most of the students in my class are sixteen.',
          [
            'Most of students in my class are sixteen.',
            'Almost students in my class are sixteen.',
            'The most of students in my class are sixteen.',
          ],
          'Học sinh trong lớp tôi là nhóm xác định nên dùng most of the students. Có of mà thiếu the là sai. Almost không thay được cho most, và trước most ở nghĩa này không có the.',
        ),
        ask(
          'They ___ from Vietnam.',
          'are all',
          ['all are of', 'are all of', 'of all are'],
          'All có thể đứng ngay sau be để nói “đều”: They are all from Vietnam. Khi đứng như vậy, all không cần of. Of chỉ xuất hiện khi all đứng trước đại từ: all of them.',
        ),
        ask(
          'My grandfather is in the garden ___.',
          'all day',
          ['all the days', 'all of day', 'all days'],
          'All day nghĩa là suốt cả ngày, một cụm cố định không có of và day ở số ít. All the days nói về nhiều ngày cụ thể, không phải khoảng thời gian trong một ngày.',
        ),
        ask(
          'Viết lại câu “There aren’t any lights in this street” mà không đổi nghĩa.',
          'There are no lights in this street.',
          [
            'There are none lights in this street.',
            'There aren’t no lights in this street.',
            'There are not lights any in this street.',
          ],
          'Not any bằng no, và khi dùng no thì động từ bỏ not. None không đứng trước danh từ lights. Giữ cả aren’t và no là phủ định hai lần.',
        ),
        ask(
          'Vì sao câu “Most of people are kind” sai?',
          'Vì sau of phải có the, my… hoặc phải bỏ of.',
          [
            'Vì people là danh từ không đếm được.',
            'Vì most chỉ đi với danh từ số ít.',
            'Vì phải dùng is thay cho are.',
          ],
          'Of cần một nhóm xác định phía sau, như most of the people here. Nói chung thì bỏ of: Most people are kind. People là số nhiều nên động từ are đúng.',
        ),
      ],
      tip: 'Có the, my, them thì cần of; nói chung thì không.',
    },
    {
      id: 'both-either-neither',
      title: 'Both, either, neither',
      english: 'Both, either, neither, each, every',
      goal: 'Bạn nói về hai người, hai vật và dùng đúng each, every với danh từ số ít.',
      cards: [
        {
          title: 'Ba từ dành cho số hai',
          text: `Khi chỉ có <b>hai</b> người hoặc vật, tiếng Anh dùng bộ từ riêng.
# Từ | Nghĩa | Danh từ
# both | cả hai | số nhiều
# either | một trong hai, cái nào cũng được | số ít
# neither | không cái nào trong hai | số ít
= both hands, either hand, neither hand
> Both shops are open. | Cả hai cửa hàng đều mở.
> Neither shop is open. | Cả hai cửa hàng đều không mở.`,
          check: ask(
            'I have two brothers. ___ brothers are tall.',
            'Both',
            ['Either', 'Neither', 'Every'],
            'Có hai người anh em, danh từ brothers ở số nhiều và động từ là are, nên dùng both. Either, neither và every đều đứng trước danh từ số ít: neither brother.',
          ),
        },
        {
          title: 'Either và neither',
          text: `<b>Either</b>: cái nào trong hai cũng được. Trong câu có not, nó nghĩa là “cả hai đều không”.
> Tea or coffee? Either is fine. | Trà hay cà phê? Cái nào cũng được.
> I don’t like either hat. | Tôi không thích cái mũ nào trong hai cái.
= not … either = neither
! I don’t like neither hat. | Chỉ phủ định một lần: I like neither hat, hoặc I don’t like either hat.`,
          check: ask(
            'There are two buses, but I can’t take ___ bus. They are full.',
            'either',
            ['neither', 'both', 'every'],
            'Câu đã có can’t nên dùng either: không đi được xe nào trong hai xe. Neither sẽ thành phủ định hai lần. Both cần số nhiều buses, còn every không dùng khi chỉ có hai vật.',
          ),
        },
        {
          title: 'Thêm of trước the, my, them',
          text: `Giống các lượng từ khác, trước the, my, these, us, them ta dùng <b>of</b>.
= both / either / neither + of + my … (số nhiều)
> Both of my parents are doctors. | Cả bố và mẹ tôi đều là bác sĩ.
> Neither of them is at home. | Không ai trong hai người ở nhà.
Both có thể bỏ of trước the, my: both my parents. Trước them, us thì phải có of.
! Both them are here. | Both of them are here, hoặc They are both here.`,
          check: ask(
            '___ them are from Hue.',
            'Both of',
            ['Both', 'Neither', 'Every of'],
            'Trước đại từ them phải có of, nên là both of them. Neither cũng cần of mới đứng trước them được. Every không bao giờ đi với of.',
          ),
        },
        {
          title: 'Every: mọi, tất cả',
          text: `<b>Every</b> nhìn cả nhóm từ ba trở lên. Dù nghĩa là “mọi”, danh từ và động từ đều ở <b>số ít</b>.
= every + danh từ số ít + động từ số ít
> Every room has a window. | Phòng nào cũng có cửa sổ.
! Every students are here. | Nói Every student is here.
Every cũng nói sự lặp lại: every day (mỗi ngày), every two hours (cứ hai tiếng một lần).`,
          check: ask(
            'Every ___ a ticket.',
            'child has',
            ['children have', 'child have', 'children has'],
            'Sau every là danh từ số ít child, nên động từ cũng số ít: has. Tiếng Việt nói “mọi đứa trẻ” nghe như số nhiều, vì vậy người học hay chọn children have.',
          ),
        },
        {
          title: 'Each: từng cái một',
          text: `<b>Each</b> cũng đi với số ít, nhưng nhìn <b>từng</b> cái riêng, dùng được cả khi chỉ có hai.
> She has a ring on each hand. | Mỗi bàn tay cô ấy đeo một chiếc nhẫn.
Each đi được với of hoặc đứng một mình, every thì không:
= each of + the, my, them…
> Each of the rooms has a number. | Mỗi phòng đều có một số.
> The tickets are two dollars each. | Vé giá hai đô mỗi chiếc.
! every of the rooms | Nói every room hoặc each of the rooms.`,
          check: ask(
            'There are trees on ___ side of the street.',
            'each',
            ['every', 'both', 'all'],
            'Con đường chỉ có hai bên và danh từ side ở số ít, nên dùng each. Every cần nhóm từ ba trở lên. Both và all phải đi với số nhiều: both sides.',
          ),
        },
      ],
      story: {
        title: 'Hai chiếc vòng quay',
        lines: [
          [
            'There are two wheels at the park, and <b>both</b> wheels are beautiful.',
            'Công viên có hai vòng quay, và cả hai đều đẹp.',
          ],
          [
            '<b>Each</b> wheel has twenty seats, and <b>every</b> seat has a light.',
            'Mỗi vòng quay có hai mươi ghế, và ghế nào cũng có một chiếc đèn.',
          ],
          [
            'Mai: Which wheel is better for my little son?',
            'Mai: Vòng quay nào hợp với con trai nhỏ của tôi hơn ạ?',
          ],
          [
            'Tom: <b>Either</b> wheel is fine. <b>Neither of</b> them is fast.',
            'Tom: Cái nào cũng được. Không cái nào chạy nhanh cả.',
          ],
          ['Mai: Great! How much is a ticket?', 'Mai: Tuyệt! Một vé bao nhiêu tiền?'],
          ['Tom: Three dollars <b>each</b>.', 'Tom: Ba đô mỗi vé.'],
        ],
        checks: [
          ask(
            'Vì sao Tom nói “Neither of them is fast” mà không thêm not?',
            'Vì neither đã mang nghĩa phủ định.',
            ['Vì fast là tính từ.', 'Vì them chỉ có một vật.', 'Vì neither nghĩa là “cả hai đều”.'],
            'Neither nghĩa là “không cái nào trong hai”, nên động từ giữ dạng khẳng định is. Thêm not sẽ phủ định hai lần. Them ở đây chỉ hai chiếc vòng quay.',
          ),
          ask(
            'Nếu đổi “both wheels are beautiful” sang dùng each, câu nào đúng?',
            'Each wheel is beautiful.',
            ['Each wheels are beautiful.', 'Each wheel are beautiful.', 'Each of wheel is beautiful.'],
            'Both đi với số nhiều, còn each đi với danh từ số ít và động từ số ít, nên cả wheels và are đều phải đổi. Each of cần the và số nhiều: each of the wheels.',
          ),
        ],
      },
      practice: [
        ask(
          'Hold the cup with ___ hands.',
          'both',
          ['every', 'either', 'each'],
          'Hands ở số nhiều và mỗi người có hai tay, nên dùng both: bằng cả hai tay. Every, either và each đều đứng trước danh từ số ít hand.',
        ),
        ask(
          'Every ___ has a desk.',
          'student',
          ['students', 'of the students', 'the student'],
          'Sau every là danh từ số ít, không có the và không có of. Động từ has cũng cho thấy chủ ngữ là số ít. Muốn dùng of, bạn phải đổi sang each of the students.',
        ),
        ask(
          'Two of my friends are here. ___ of them are nurses.',
          'Both',
          ['Every', 'Each', 'Every one'],
          'Có hai người và câu nói họ là nurses, số nhiều, nên dùng both of them are. Every không đi với of. Each of them là số ít nên phải nói is a nurse.',
        ),
        ask(
          'Every room in this hotel ___ a TV.',
          'has',
          ['have', 'are', 'is'],
          'Every room là chủ ngữ số ít nên đi với has. Have hợp với số nhiều, ví dụ all the rooms have. “Is a TV” sẽ có nghĩa căn phòng là cái tivi.',
        ),
        ask(
          'Tea or juice? ___ is fine. I like them both.',
          'Either',
          ['Neither', 'Every', 'Both'],
          'Người nói thích cả hai món nên món nào cũng được: either, đi với is. Neither trái nghĩa. Both là số nhiều nên phải đi với are: Both are fine.',
        ),
        ask(
          'Phần nào sai trong câu: “Both my sister are at university.”',
          'my sister',
          ['Both', 'are', 'at university'],
          'Both nói về hai người nên danh từ phải ở số nhiều: both my sisters. Động từ are đúng vì chủ ngữ là hai người. Tiếng Việt không đổi dạng danh từ nên dễ quên -s.',
        ),
        ask(
          'Tom has two cars, but ___ car is new. They are both very old.',
          'neither',
          ['either', 'both', 'every'],
          'Câu sau nói cả hai xe đều cũ, nên không xe nào mới: neither car is. Either cần có not mới mang nghĩa đó. Both đi với cars are, còn every dùng cho ba vật trở lên.',
        ),
        ask(
          'She doesn’t like ___ of the two dresses.',
          'either',
          ['neither', 'none', 'every'],
          'Doesn’t đã phủ định nên từ đi kèm là either: không thích cái nào trong hai cái. Neither hay none sẽ phủ định lần nữa. Every không đứng trước of.',
        ),
        ask(
          '___ of the players has a number.',
          'Each',
          ['Every', 'Both', 'All'],
          'Động từ has là số ít, và sau chỗ trống có of, nên dùng each. Every không đi với of. Both và all of the players là số nhiều, phải dùng have.',
        ),
        ask(
          'Câu nào dịch đúng: “Cả hai chúng tôi đều mệt.”',
          'Both of us are tired.',
          ['Both us are tired.', 'Both we are tired.', 'Both of we are tired.'],
          'Trước đại từ phải có of, và sau of dùng dạng tân ngữ us. We chỉ làm chủ ngữ, nên câu khác cũng đúng là We are both tired, với both đứng sau are.',
        ),
        ask(
          'The bus comes every ___.',
          'ten minutes',
          ['ten minute', 'the ten minutes', 'of ten minutes'],
          'Every cộng một con số nói về khoảng lặp lại: cứ mười phút một chuyến. Vì có số ten nên minutes ở số nhiều. Đây là trường hợp đặc biệt, every thường đi với số ít.',
        ),
        ask(
          'Viết lại “Neither shop is open” mà không đổi nghĩa.',
          'Both shops are closed.',
          ['Either shop is open.', 'Both shops are open.', 'Neither shop is closed.'],
          'Neither shop is open nghĩa là không cửa hàng nào trong hai cửa hàng mở, tức là cả hai đều đóng. Both đi với số nhiều nên shop thành shops, is thành are.',
        ),
        ask(
          'These pens are one dollar ___.',
          'each',
          ['every', 'both', 'either'],
          'Khi nói giá của từng cái, each đứng cuối câu một mình: một đô mỗi cái. Every luôn cần danh từ theo sau, còn both và either không dùng để nói giá từng món.',
        ),
        ask(
          'Lớp có ba mươi học sinh và bạn khen cả lớp. Câu nào đúng?',
          'Every student in this class is great.',
          [
            'Both students in this class are great.',
            'Every students in this class are great.',
            'Neither student in this class is great.',
          ],
          'Ba mươi học sinh nên không dùng both hay neither, hai từ chỉ dành cho hai người. Every đi với danh từ số ít và động từ số ít: every student is.',
        ),
      ],
      tip: 'Hai thì both, either, neither; every và each luôn đi với số ít.',
    },
  ],
});
