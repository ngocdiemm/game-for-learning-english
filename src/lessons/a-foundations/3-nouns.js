/* A.III: Danh từ */
defineChapter('foundations', {
  id: 'nouns',
  title: 'Danh từ',
  blurb: 'Một hay nhiều, đếm được hay không, của ai.',
  lessons: [
    {
      id: 'plural-regular',
      title: 'Số nhiều có quy tắc',
      english: 'Regular plurals',
      goal: 'Bạn viết đúng số nhiều với -s, -es, -ies và nhớ thêm -s khi cần.',
      cards: [
        {
          title: 'Số ít và số nhiều',
          text: `<b>Danh từ</b> là từ gọi tên người, vật, nơi chốn. <b>Số ít</b> là một, <b>số nhiều</b> là từ hai trở lên.
Tiếng Việt thêm từ phía trước: một vé, ba vé, những vé. Tiếng Anh đổi <b>đuôi</b> danh từ:
= danh từ + s
> one ticket, three tickets | một vé, ba vé
> The lights are red. | Những ngọn đèn màu đỏ.
! I have three ticket. | Có số ba rồi vẫn phải thêm -s: three tickets.`,
          check: ask(
            'I have two ___.',
            'brothers',
            ['brother', 'a brother', 'brotheres'],
            'Two là hai người, nên danh từ phải ở số nhiều: brothers. Tiếng Việt nói “hai anh trai” không đổi từ, vì vậy người học hay quên -s. Brother chỉ thêm -s, không thêm -es.',
          ),
        },
        {
          title: 'Khi nào thêm -es?',
          text: `Danh từ kết thúc bằng <b>-s, -ss, -sh, -ch, -x, -z</b> thêm <b>-es</b> để dễ đọc.
= -s, -sh, -ch, -x, -z + es
# Số ít | Số nhiều
# bus | buses
# class | classes
# dish | dishes
# watch | watches
# box | boxes
Nếu -ch đọc là /k/ thì chỉ thêm -s: stomach, stomachs. Từ quiz gấp đôi z: quizzes.`,
          check: ask(
            'Số nhiều của <b>box</b> là gì?',
            'boxes',
            ['boxs', 'boxies', 'box'],
            'Box kết thúc bằng -x nên thêm -es: boxes. Viết boxs thì không đọc được trơn tru. Đuôi -ies chỉ dành cho từ kết thúc bằng phụ âm và y, như city, cities.',
          ),
        },
        {
          title: 'Danh từ kết thúc bằng -y',
          text: `Nhìn chữ cái đứng trước y. <b>Nguyên âm</b> là a, e, i, o, u; các chữ còn lại là <b>phụ âm</b>.
= phụ âm + y → bỏ y, thêm ies
= nguyên âm + y → thêm s
# Số ít | Số nhiều
# city, baby | cities, babies
# boy, key | boys, keys
! two babys | Trước y là b, phụ âm: two babies.
Tên riêng giữ nguyên y: the Kellys (gia đình Kelly).`,
          check: ask(
            'Số nhiều của <b>key</b> là gì?',
            'keys',
            ['keies', 'keyes', 'kies'],
            'Trước y là e, một nguyên âm, nên chỉ thêm -s: keys. Quy tắc đổi y thành -ies chỉ dùng khi trước y là phụ âm, như baby, babies.',
          ),
        },
        {
          title: 'Danh từ kết thúc bằng -o, -f, -fe',
          text: `Với <b>-o</b>, đa số thêm -s. Một số từ thêm -es:
- photos, pianos, radios, videos, zoos
- potatoes, tomatoes, heroes, echoes
Với <b>-f, -fe</b>, nhiều từ đổi thành <b>-ves</b>:
# Số ít | Số nhiều
# knife, wife, life | knives, wives, lives
# leaf, shelf, half | leaves, shelves, halves
Nhưng roof, chef, belief chỉ thêm -s: roofs, chefs, beliefs.`,
          check: ask(
            'We need four ___ for dinner.',
            'knives',
            ['knifes', 'knife', 'knivies'],
            'Knife thuộc nhóm đổi -fe thành -ves: knives. Four cho biết cần số nhiều nên không giữ knife. Viết knifes là áp dụng quy tắc thường cho một từ đặc biệt.',
          ),
        },
        {
          title: 'Khi nào dùng số nhiều?',
          text: `Dấu hiệu của số nhiều: số từ hai trở lên, many (nhiều), these (những cái này), are.
> There are many shops here. | Ở đây có nhiều cửa hàng.
Nói chung về cả loại cũng dùng số nhiều:
> I like dogs. | Mình thích chó.
Tính từ <b>không bao giờ</b> thêm -s:
! two reds cars | Chỉ danh từ thêm -s: two red cars.
! ticket’s for sale | Số nhiều không dùng dấu ’: tickets for sale.`,
          check: ask(
            'Câu nào đúng?',
            'They have two big dogs.',
            ['They have two bigs dogs.', 'They have two big dog.', 'They have two big dog’s.'],
            'Chỉ danh từ dog thêm -s, tính từ big giữ nguyên. Bỏ -s thì trái với two. Dog’s có dấu ’ nghĩa là “của con chó”, không phải số nhiều.',
          ),
        },
      ],
      story: {
        title: 'Quầy trò chơi',
        lines: [
          ['There are two <b>games</b> at this stall.', 'Quầy này có hai trò chơi.'],
          ['Three <b>babies</b> watch the lights.', 'Ba em bé ngắm đèn.'],
          ['Lan has a <b>box</b> and Nam has two <b>boxes</b>.', 'Lan có một chiếc hộp, Nam có hai chiếc.'],
          ['There are small <b>toys</b> in the boxes.', 'Trong hộp có những món đồ chơi nhỏ.'],
          ['The <b>prizes</b> are on the <b>shelves</b>.', 'Phần thưởng ở trên kệ.'],
          ['Nam likes the big <b>bears</b>.', 'Nam thích mấy con gấu lớn.'],
        ],
        checks: [
          ask(
            'Vì sao viết bab<b>ies</b> nhưng toy<b>s</b>?',
            'Vì trước y là phụ âm b, còn trong toy trước y là nguyên âm o',
            [
              'Vì em bé là người, còn đồ chơi là vật',
              'Vì có ba em bé nhưng chỉ có một đồ chơi',
              'Vì baby dài hơn toy',
            ],
            'Chữ đứng trước y quyết định cách viết. Phụ âm và y thì đổi thành -ies: babies. Nguyên âm và y thì chỉ thêm -s: toys. Người hay vật, từ dài hay ngắn đều không ảnh hưởng.',
          ),
          ask(
            'Vì sao trong câu cuối viết “the big bears” mà không viết “the bigs bears”?',
            'Vì tính từ không thêm -s, chỉ danh từ mới thêm',
            ['Vì chỉ có một con gấu', 'Vì big đã là số nhiều sẵn', 'Vì sau the không có từ nào thêm -s'],
            'Big là tính từ và luôn giữ nguyên một dạng. Dấu hiệu số nhiều nằm ở danh từ bears, nghĩa là có nhiều con gấu. Sau the vẫn dùng danh từ số nhiều bình thường.',
          ),
        ],
      },
      practice: [
        ask(
          'She has three ___.',
          'cats',
          ['cat', 'cates', 'cat’s'],
          'Three cho biết có nhiều hơn một, nên cat thêm -s. Cat không kết thúc bằng âm khó đọc nên không cần -es. Cat’s có dấu ’ nghĩa là “của con mèo”.',
        ),
        ask(
          'Số nhiều của <b>bus</b> là gì?',
          'buses',
          ['buss', 'busies', 'busen'],
          'Bus kết thúc bằng -s, nên thêm -es để đọc được: buses. Chỉ thêm một chữ s thành buss là sai. Đuôi -ies chỉ dùng khi từ gốc có phụ âm và y.',
        ),
        ask(
          'Số nhiều của <b>country</b> là gì?',
          'countries',
          ['countrys', 'countryes', 'countris'],
          'Trước y là r, một phụ âm, nên bỏ y và thêm -ies: countries. Giữ y rồi thêm -s chỉ đúng khi trước y là nguyên âm, như day, days.',
        ),
        ask(
          'There are seven ___ in a week.',
          'days',
          ['daies', 'day', 'dayes'],
          'Seven cần số nhiều. Trước y trong day là a, một nguyên âm, nên chỉ thêm -s. Daies là áp dụng nhầm quy tắc của city, cities.',
        ),
        ask(
          'Từ nào viết ĐÚNG ở số nhiều?',
          'dishes',
          ['dishs', 'watchs', 'classs'],
          'Từ kết thúc bằng -sh, -ch, -ss đều thêm -es: dishes, watches, classes. Ba từ còn lại chỉ thêm -s nên sai chính tả và rất khó đọc.',
        ),
        ask(
          'I want two kilos of ___, please.',
          'tomatoes',
          ['tomatos', 'tomato', 'tomaties'],
          'Tomato thuộc nhóm từ kết thúc bằng -o phải thêm -es, giống potato, hero. Hai ký thì có nhiều quả nên cần số nhiều. Photo và piano thì chỉ thêm -s.',
        ),
        ask(
          'Từ nào viết SAI ở số nhiều?',
          'photoes',
          ['potatoes', 'heroes', 'radios'],
          'Photo chỉ thêm -s: photos, vì đây là từ rút gọn của photograph. Potatoes và heroes đúng vì thuộc nhóm thêm -es. Radio có nguyên âm trước o nên thêm -s.',
        ),
        ask(
          'Phần nào sai trong câu: “My sister has five book in her bag.”',
          'book',
          ['has', 'five', 'her bag'],
          'Five cho biết có năm quyển, nên phải viết books. Tiếng Việt nói “năm quyển sách” mà không đổi danh từ nên dễ sót. Her bag là một chiếc túi, giữ số ít là đúng.',
        ),
        ask(
          'The ___ on the trees are yellow.',
          'leaves',
          ['leafs', 'leaf', 'leave'],
          'Động từ are cho biết chủ ngữ là số nhiều. Leaf đổi -f thành -ves: leaves. Leafs là áp dụng quy tắc thường cho từ đặc biệt, còn leave là động từ “rời đi”.',
        ),
        ask(
          'Câu nào đúng?',
          'There are two new teachers.',
          ['There are two news teachers.', 'There are two new teacher.', 'There is two new teachers.'],
          'Two cần danh từ số nhiều teachers và động từ are. Tính từ new không thêm -s; news là một danh từ khác, nghĩa là “tin tức”. Is không đi với hai người.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi thích mèo.” (mèo nói chung)',
          'I like cats.',
          ['I like cat.', 'I like a cats.', 'I like cat’s.'],
          'Nói chung về cả loài thì dùng số nhiều, không có a: cats. “I like cat” là dịch từng chữ. A chỉ đi với số ít nên “a cats” sai, còn cat’s là dạng sở hữu.',
        ),
        ask(
          'Phần nào sai trong câu: “These boxs are very heavy.”',
          'boxs',
          ['These', 'are', 'heavy'],
          'Box kết thúc bằng -x nên số nhiều là boxes. These (những cái này) và are đều hợp với số nhiều. Heavy là tính từ nên giữ nguyên, không thêm -s.',
        ),
        ask(
          'Vì sao số nhiều của <b>roof</b> là roofs, không phải rooves?',
          'Vì roof thuộc nhóm từ -f chỉ thêm -s',
          [
            'Vì roof là danh từ chỉ nơi chốn',
            'Vì từ kết thúc bằng -f luôn chỉ thêm -s',
            'Vì roof chỉ có số ít',
          ],
          'Không phải từ nào có -f cũng đổi thành -ves. Leaf, knife, shelf thì đổi, còn roof, chef, belief chỉ thêm -s. Bạn cần học thuộc từng nhóm vì không có dấu hiệu chung.',
        ),
        ask(
          'Điền hai từ: “The ___ are asleep, and the ___ are quiet.”',
          'babies / boys',
          ['babys / boys', 'babies / boies', 'babys / boies'],
          'Trong baby, trước y là phụ âm b nên viết babies. Trong boy, trước y là nguyên âm o nên viết boys. Hãy luôn kiểm tra chữ cái đứng ngay trước y.',
        ),
      ],
      tip: 'Thấy số từ hai trở lên thì nhìn ngay đuôi danh từ: -s đã có chưa?',
    },
    {
      id: 'plural-irregular',
      title: 'Số nhiều bất quy tắc',
      english: 'Irregular plurals',
      goal: 'Bạn dùng đúng children, people, feet, sheep và các từ chỉ có số nhiều.',
      cards: [
        {
          title: 'Những từ không thêm -s',
          text: `<b>Bất quy tắc</b> nghĩa là không theo quy tắc chung, phải học thuộc. Các từ này rất hay gặp:
# Số ít | Số nhiều | Nghĩa
# man | men | đàn ông
# woman | women | phụ nữ
# child | children | đứa trẻ
# person | people | người
> There are ten children here. | Ở đây có mười đứa trẻ.
! two childrens | Children đã là số nhiều, không thêm -s: two children.`,
          check: ask(
            'There are three ___ at the door.',
            'women',
            ['womans', 'womens', 'woman'],
            'Woman là từ bất quy tắc, số nhiều là women. Thêm -s vào woman hay vào women đều sai. Three cho biết có nhiều người, nên không giữ số ít woman.',
          ),
        },
        {
          title: 'Đổi nguyên âm ở giữa',
          text: `Một nhóm từ đổi nguyên âm bên trong:
= oo → ee: foot, feet
# Số ít | Số nhiều | Nghĩa
# foot | feet | bàn chân
# tooth | teeth | răng
# goose | geese | con ngỗng
# mouse | mice | con chuột
! My tooths are white. | Đúng: My teeth are white.
Nhưng book, room vẫn thêm -s: books, rooms.`,
          check: ask(
            'Số nhiều của <b>tooth</b> là gì?',
            'teeth',
            ['tooths', 'teeths', 'toothes'],
            'Tooth đổi oo thành ee: teeth, giống foot, feet. Teeth đã là số nhiều nên không thêm -s nữa. Tooths và toothes áp dụng quy tắc thường nên sai.',
          ),
        },
        {
          title: 'Một dạng cho cả hai số',
          text: `Vài danh từ giữ nguyên hình dạng ở số ít và số nhiều:
- sheep (con cừu), deer (con hươu), fish (cá)
- aircraft (máy bay), species (loài), series (loạt phim)
= one sheep, two sheep
Bạn biết số ít hay nhiều nhờ từ đi kèm:
> This sheep is black. | Con cừu này màu đen.
> Those sheep are white. | Những con cừu kia màu trắng.
Fishes có dùng khi nói về nhiều loài cá, nhưng ít gặp.`,
          check: ask(
            'The farmer has fifty ___.',
            'sheep',
            ['sheeps', 'sheepes', 'a sheep'],
            'Sheep có một dạng duy nhất cho cả số ít và số nhiều, nên fifty sheep là đúng. Thêm -s hay -es đều sai. A nghĩa là “một”, không đi cùng fifty.',
          ),
        },
        {
          title: 'Chỉ có số nhiều, và ngược lại',
          text: `Đồ vật có hai phần giống nhau <b>luôn là số nhiều</b>: trousers (quần dài), jeans, shorts, glasses (kính), scissors (kéo).
= a pair of + trousers / glasses / scissors
> My glasses are new. | Kính của mình mới.
> I need a pair of scissors. | Mình cần một cái kéo.
Ngược lại, vài từ có -s nhưng là <b>số ít</b>: news (tin tức), maths, physics.
> The news is good. | Tin tốt lành.
! My jeans is old. | Đúng: My jeans are old.`,
          check: ask(
            'Where ___ my glasses?',
            'are',
            ['is', 'am', 'has'],
            'Glasses với nghĩa “kính đeo mắt” luôn là số nhiều vì có hai tròng, nên đi với are. Tiếng Việt nói “một cái kính” khiến nhiều người chọn is. Has không dùng để hỏi vị trí.',
          ),
        },
        {
          title: 'People, police và lỗi hay gặp',
          text: `<b>People</b> và <b>police</b> không có -s nhưng luôn đi với động từ số nhiều:
> People are friendly here. | Người dân ở đây thân thiện.
> The police are here. | Cảnh sát đang ở đây.
! People is happy. | Đúng: People are happy.
Từ gốc nước ngoài có dạng riêng:
# Số ít | Số nhiều
# crisis | crises (khủng hoảng)
# phenomenon | phenomena (hiện tượng)
# criterion | criteria (tiêu chí)`,
          check: ask(
            'Câu nào đúng?',
            'Many people are at the park.',
            ['Many people is at the park.', 'Many peoples are at the park.', 'Many person are at the park.'],
            'People là số nhiều của person, nên đi với are và không cần -s. Peoples chỉ dùng khi nói về các dân tộc. Sau many phải là số nhiều nên person không hợp.',
          ),
        },
      ],
      story: {
        title: 'Nông trại nhỏ trong công viên',
        lines: [
          ['There is a small farm in the park.', 'Trong công viên có một nông trại nhỏ.'],
          ['It has six <b>sheep</b> and two <b>geese</b>.', 'Ở đó có sáu con cừu và hai con ngỗng.'],
          ['The <b>children</b> are very happy.', 'Bọn trẻ rất vui.'],
          ['One <b>child</b> has a carrot for a sheep.', 'Một bé có củ cà rốt cho con cừu.'],
          ['The sheep has big <b>teeth</b>!', 'Con cừu có mấy cái răng to!'],
          ['Many <b>people</b> take photos.', 'Nhiều người chụp ảnh.'],
        ],
        checks: [
          ask(
            'Trong câu “The sheep <b>has</b> big teeth!”, làm sao biết chỉ có một con cừu?',
            'Vì động từ là has, dạng dành cho một vật',
            ['Vì sheep không có -s', 'Vì trước sheep có the', 'Vì teeth là số ít'],
            'Sheep giống nhau ở số ít và số nhiều, nên phải nhìn động từ: has đi với một con, have đi với nhiều con. The dùng được cho cả hai số. Teeth là số nhiều của tooth.',
          ),
          ask(
            'Vì sao viết “One child” nhưng “The children are”?',
            'Vì children là số nhiều bất quy tắc của child',
            [
              'Vì child chỉ con trai, children chỉ con gái',
              'Vì children là số ít trang trọng',
              'Vì sau the luôn dùng children',
            ],
            'Child là một đứa trẻ, children là từ hai đứa trở lên, nên đi với are. Từ này không thêm -s. Sau the vẫn có thể dùng số ít, như “the child”.',
          ),
        ],
      },
      practice: [
        ask(
          'Số nhiều của <b>child</b> là gì?',
          'children',
          ['childs', 'childrens', 'childes'],
          'Child có số nhiều đặc biệt là children. Dạng này đã mang nghĩa nhiều nên không thêm -s. Childs áp dụng quy tắc thường cho một từ bất quy tắc.',
        ),
        ask(
          'There are two ___ in the car.',
          'men',
          ['mans', 'man', 'mens'],
          'Two cần số nhiều, và man đổi thành men, không thêm -s. Man là số ít nên trái với two. Mens là thêm -s vào từ đã là số nhiều.',
        ),
        ask(
          'My ___ are cold.',
          'feet',
          ['foots', 'feets', 'foot'],
          'Are cho biết chủ ngữ là số nhiều. Foot đổi oo thành ee: feet. Foots và feets đều thêm -s không cần thiết, còn foot là số ít nên phải đi với is.',
        ),
        ask(
          'Số nhiều của <b>mouse</b> (con chuột nhỏ) là gì?',
          'mice',
          ['mouses', 'mices', 'mousen'],
          'Con vật mouse có số nhiều là mice. Dạng này không thêm -s nữa. Đừng nhầm với house: house thì theo quy tắc thường, thành houses.',
        ),
        ask(
          'These trousers ___ too long.',
          'are',
          ['is', 'has', 'be'],
          'Trousers (quần dài) có hai ống nên luôn là số nhiều và đi với are, dù chỉ có một chiếc quần. These cũng là dấu hiệu số nhiều. Long là tính từ nên không dùng has.',
        ),
        ask(
          'Từ nào giữ nguyên hình dạng ở số nhiều?',
          'deer',
          ['horse', 'goose', 'cow'],
          'Deer giống sheep: one deer, two deer. Horse và cow theo quy tắc thường: horses, cows. Goose đổi nguyên âm thành geese, nên cũng không giữ nguyên.',
        ),
        ask(
          'Phần nào sai trong câu: “The childrens are in the garden.”',
          'childrens',
          ['are', 'in', 'the garden'],
          'Children đã là số nhiều, thêm -s là thừa. Câu đúng là “The children are in the garden.” Động từ are hợp với số nhiều, và cụm chỉ nơi chốn cũng đúng.',
        ),
        ask(
          'The news ___ very bad today.',
          'is',
          ['are', 'have', 'am'],
          'News có chữ s ở cuối nhưng là danh từ không đếm được, luôn đi với is. Nhiều người thấy -s liền chọn are. Bad là tính từ nên cần be, không dùng have.',
        ),
        ask(
          'Muốn nói “một cái quần jean”, bạn nói thế nào?',
          'a pair of jeans',
          ['a jeans', 'one jeans', 'a pair of jean'],
          'Jeans luôn là số nhiều nên không đi trực tiếp với a hay one. Muốn đếm, dùng a pair of, và vẫn giữ -s ở jeans. Trousers, glasses, scissors cũng theo cách này.',
        ),
        ask(
          'Some people ___ afraid of the big wheel.',
          'are',
          ['is', 'has', 'am'],
          'People nghĩa là “nhiều người”, là số nhiều của person, nên đi với are. Từ này không có -s nên dễ bị nhầm là số ít. Afraid là tính từ nên cần be.',
        ),
        ask(
          'Phần nào sai trong câu: “The police is at the station.”',
          'is',
          ['The', 'at', 'the station'],
          'Police chỉ lực lượng gồm nhiều người và luôn đi với động từ số nhiều: “The police are at the station.” Khi nói một người cảnh sát, dùng a police officer.',
        ),
        ask(
          'Câu nào đúng?',
          'I have two pairs of glasses.',
          [
            'I have two glass for my eyes.',
            'I have two pair of glasses.',
            'I have two pairs of glass for my eyes.',
          ],
          'Kính đeo mắt là glasses, luôn có -s. Đếm bằng pair, và hai cặp thì pair cũng thêm -s: two pairs of glasses. Glass số ít nghĩa là “thủy tinh” hoặc “cái ly”.',
        ),
        ask(
          'Điền hai từ: “One ___ is sick, and three ___ are at home.”',
          'person / people',
          ['people / persons', 'person / peoples', 'people / people'],
          'One đi với số ít person, three đi với số nhiều people. People không đi với one và is. Peoples có nghĩa khác là “các dân tộc”, nên không dùng để đếm người.',
        ),
        ask(
          'Vì sao câu “My tooths hurt.” sai?',
          'Vì số nhiều của tooth là teeth',
          ['Vì tooth không có số nhiều', 'Vì phải viết toothes', 'Vì phải dùng teeths'],
          'Tooth thuộc nhóm đổi nguyên âm oo thành ee, giống foot và goose. Vì vậy câu đúng là “My teeth hurt.” Teeth đã là số nhiều nên không thêm -s hay -es.',
        ),
      ],
      tip: 'Men, women, children, people, feet, teeth, mice: bảy từ này đủ dùng gần cả đời.',
    },
    {
      id: 'countable',
      title: 'Đếm được, không đếm được',
      english: 'Countable and uncountable',
      goal: 'Bạn phân biệt danh từ đếm được với không đếm được và dùng đúng với a, -s, is.',
      cards: [
        {
          title: 'Hai nhóm danh từ',
          text: `Tiếng Anh chia danh từ thành hai nhóm:
- <b>Đếm được</b> (countable): tách ra từng cái. an egg, two eggs
- <b>Không đếm được</b> (uncountable): chất lỏng, bột, hạt nhỏ, chất liệu, ý niệm. water, rice, wood, love
> I have two eggs. | Mình có hai quả trứng.
> We have rice. | Chúng mình có gạo.
! I have two rices. | Rice không đếm từng hạt: không có số đứng trước, không thêm -s.`,
          check: ask(
            'Từ nào KHÔNG đếm được?',
            'water',
            ['egg', 'apple', 'chair'],
            'Water là chất lỏng, không tách ra thành từng cái, nên không đếm được. Egg, apple, chair đều đếm từng cái: one egg, two apples, three chairs.',
          ),
        },
        {
          title: 'Ngữ pháp của mỗi nhóm',
          text: `# Đi với | Đếm được | Không đếm được
# a / an | a book | không dùng
# số đếm, -s | two books | không dùng
# động từ | is / are | is
= danh từ không đếm được + is / V-s
> The milk is cold. | Sữa lạnh.
> This bread smells good. | Bánh mì này thơm.
! The milks are cold. | Bỏ -s và dùng is.
! I want a water. | Trong ngữ pháp chuẩn: some water (một ít nước).`,
          check: ask(
            'The bread ___ fresh.',
            'is',
            ['are', 'have', 'be'],
            'Bread (bánh mì) không đếm được trong tiếng Anh, nên luôn đi với is, dù trên bàn có nhiều ổ. Are chỉ dùng với danh từ số nhiều. Fresh là tính từ nên không dùng have.',
          ),
        },
        {
          title: 'Đếm bằng đồ đựng, miếng, ký',
          text: `Muốn đếm nước hay bánh mì, bạn đếm <b>đồ đựng</b>, <b>miếng</b> hoặc <b>đơn vị đo</b>.
= số + bottle / glass / cup / slice / piece / kilo + of + danh từ
> a glass of milk | một ly sữa
> two cups of tea | hai tách trà
> three slices of bread | ba lát bánh mì
Số nhiều thêm -s vào đồ đựng, không thêm vào thứ bên trong.
! two bottle of waters | Đúng: two bottles of water.`,
          check: ask(
            'Chọn cụm đúng: “hai chai nước”.',
            'two bottles of water',
            ['two bottle of water', 'two bottles of waters', 'two waters bottle'],
            'Ta đếm chai chứ không đếm nước, nên -s nằm ở bottles, còn water giữ nguyên. Thiếu -s ở bottle là trái với two. Từ of nối đồ đựng với thứ bên trong.',
          ),
        },
        {
          title: 'Những từ người Việt hay nhầm',
          text: `Các từ sau <b>không đếm được</b> trong tiếng Anh, dù tiếng Việt đếm được:
- money, homework, information, advice
- furniture (đồ gỗ), luggage (hành lý), news, work
> I need some advice. | Mình cần một lời khuyên.
Muốn đếm, dùng <b>a piece of</b>:
> two pieces of furniture | hai món đồ gỗ
! an information | Đúng: a piece of information.
! many homeworks | Đúng: a lot of homework.`,
          check: ask(
            'Câu nào đúng?',
            'The information is useful.',
            ['The informations are useful.', 'The information are useful.', 'An information is useful.'],
            'Information không đếm được, nên không có -s, không đi với an, và động từ là is. Tiếng Việt nói “một thông tin, các thông tin” nên người học rất dễ thêm an hoặc -s.',
          ),
        },
        {
          title: 'Một từ, hai nghĩa',
          text: `Vài từ đếm được hay không là tùy nghĩa:
# Không đếm được | Đếm được
# chicken: thịt gà | a chicken: con gà
# glass: thủy tinh | a glass: cái ly
# time: thời gian | three times: ba lần
> I like chicken. | Mình thích thịt gà.
> She has five chickens. | Cô ấy có năm con gà.
Khi gọi đồ uống ở quán, người ta hay nói gọn: Two coffees, please.`,
          check: ask(
            'Trong câu nào <b>chicken</b> là con vật?',
            'There is a chicken in the garden.',
            ['I have chicken for lunch.', 'This chicken is salty.', 'We need chicken for the soup.'],
            'A chicken có a, tức là đếm được, nên chỉ một con gà đang ở trong vườn. Trong ba câu kia, chicken là thịt để ăn: ăn trưa, bị mặn, nấu súp, nên không đếm được.',
          ),
        },
      ],
      story: {
        title: 'Đồ ăn đêm hội',
        lines: [
          ['I have <b>money</b> for a snack.', 'Mình có tiền mua đồ ăn vặt.'],
          ['The <b>popcorn is</b> hot and sweet.', 'Bắp rang nóng và ngọt.'],
          ['Nam wants <b>two bottles of water</b>.', 'Nam muốn hai chai nước.'],
          [
            'Mai has <b>an apple</b> and <b>a piece of cake</b>.',
            'Mai có một quả táo và một miếng bánh ngọt.',
          ],
          ['There <b>are</b> three <b>chairs</b> here.', 'Ở đây có ba cái ghế.'],
          [
            'But there <b>is</b> no <b>time</b>. The show starts now!',
            'Nhưng hết thời gian rồi. Buổi diễn bắt đầu!',
          ],
        ],
        checks: [
          ask(
            'Vì sao viết “two bottles of water” mà không viết “two waters”?',
            'Vì nước không đếm được, phải đếm chai',
            ['Vì nước chỉ có trong chai', 'Vì Nam chỉ muốn một chai', 'Vì water là số nhiều sẵn rồi'],
            'Water là chất lỏng nên theo quy tắc chung không đi với số. Ta đếm đồ đựng: two bottles. Nói gọn “two waters” có thể gặp khi gọi đồ ở quán, nhưng không phải quy tắc chung.',
          ),
          ask(
            'Vì sao dùng “There <b>is</b> no time” nhưng “There <b>are</b> three chairs”?',
            'Vì time ở đây không đếm được, còn chairs là số nhiều',
            [
              'Vì no luôn đi với is',
              'Vì time là số nhiều của một từ khác',
              'Vì ghế quan trọng hơn thời gian',
            ],
            'Time với nghĩa “thời gian” không đếm được nên đi với is. Three chairs là số nhiều nên đi với are. No đi được với cả hai: there is no water, there are no chairs.',
          ),
        ],
      },
      practice: [
        ask(
          'Từ nào đếm được?',
          'spoon',
          ['sugar', 'milk', 'salt'],
          'Spoon (cái thìa) đếm từng cái: one spoon, two spoons. Sugar và salt gồm những hạt rất nhỏ, milk là chất lỏng, nên cả ba không đếm được.',
        ),
        ask(
          'The water ___ very cold.',
          'is',
          ['are', 'have', 'am'],
          'Water không đếm được nên luôn đi với is, dù là một ly hay cả hồ nước. Are chỉ dùng với số nhiều. Cold là tính từ nên câu cần be, không dùng have.',
        ),
        ask(
          'I have ___ apple for you.',
          'an',
          ['two', 'five', 'many'],
          'Apple ở đây không có -s, tức là một quả, nên đi với an. Two, five và many đều chỉ nhiều hơn một, nên phải đi với số nhiều apples.',
        ),
        ask(
          'Câu nào đúng?',
          'We have homework today.',
          ['We have homeworks today.', 'We have a homework today.', 'We have two homeworks today.'],
          'Homework (bài tập về nhà) không đếm được trong tiếng Anh, nên không thêm a, số đếm hay -s. Tiếng Việt nói “hai bài tập” khiến người học dễ viết homeworks.',
        ),
        ask(
          'I want three ___, please.',
          'slices of bread',
          ['slice of bread', 'slices of breads', 'breads slices'],
          'Ta đếm số lát, nên slices có -s, còn bread giữ nguyên vì không đếm được. Three mà viết slice là thiếu -s. Từ of luôn nằm giữa phần đếm và thứ được đếm.',
        ),
        ask(
          'Phần nào sai trong câu: “My mother gives me a good advice.”',
          'a good advice',
          ['My mother', 'gives', 'me'],
          'Advice không đếm được nên không đi với a. Có thể nói “good advice” hoặc “a good piece of advice”. Tiếng Việt nói “một lời khuyên” nên người học hay thêm a.',
        ),
        ask(
          'The furniture in this room ___ old.',
          'is',
          ['are', 'have', 'be'],
          'Furniture chỉ chung đồ đạc trong nhà và không đếm được, nên đi với is, dù căn phòng có nhiều món. Từ này cũng không bao giờ thêm -s.',
        ),
        ask(
          'Muốn nói “hai món hành lý”, bạn nói thế nào?',
          'two pieces of luggage',
          ['two luggages', 'two luggage', 'two pieces of luggages'],
          'Luggage không đếm được nên không đi trực tiếp với two và không có -s. Ta đếm bằng piece, thêm -s vào pieces. Từ bag thì đếm được, nên cũng có thể nói two bags.',
        ),
        ask(
          'Trong câu nào <b>glass</b> nghĩa là “thủy tinh”?',
          'The table is made of glass.',
          [
            'There is a glass on the table.',
            'I need two glasses for the milk.',
            'This glass is full of juice.',
          ],
          'Glass là chất liệu nên không có a và không có -s: cái bàn làm bằng thủy tinh. Trong ba câu kia, a glass, two glasses và chiếc đầy nước ép đều là cái ly, đếm được.',
        ),
        ask(
          'Chọn câu dịch đúng: “Trong bếp có cơm và sữa.”',
          'There is rice and milk in the kitchen.',
          [
            'There are rices and milks in the kitchen.',
            'There are a rice and a milk in the kitchen.',
            'There have rice and milk in the kitchen.',
          ],
          'Rice và milk đều không đếm được, nên dùng there is và không thêm a hay -s. Are cần danh từ số nhiều. Have không đứng sau there để nói “ở đâu có gì”.',
        ),
        ask(
          'Tom nói: “I go there three ___ a week.”',
          'times',
          ['time', 'times of', 'pieces of time'],
          'Ở đây time nghĩa là “lần”, đếm được, nên sau three phải thêm -s: three times a week. Khi nghĩa là “thời gian”, như “I have no time”, thì time không đếm được.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tiền ở trên bàn.”',
          'The money is on the table.',
          ['The money are on the table.', 'The moneys are on the table.', 'The money on the table.'],
          'Money không đếm được nên đi với is và không thêm -s, dù có nhiều tờ tiền. Câu cuối thiếu động từ be. Nếu muốn đếm, ta đếm coins (đồng xu) hoặc notes (tờ tiền).',
        ),
        ask(
          'Vì sao câu “I have two breads.” không đúng khi muốn nói “Tôi có hai ổ bánh mì”?',
          'Vì bread không đếm được, phải nói two loaves of bread',
          [
            'Vì bread chỉ dùng với has',
            'Vì số nhiều của bread là breades',
            'Vì phải nói two bread, không có -s',
          ],
          'Muốn đếm bánh mì, ta đếm ổ (loaf, số nhiều loaves) hoặc lát (slice). Two bread cũng sai vì số đếm không đi trực tiếp với danh từ không đếm được.',
        ),
        ask(
          'Điền hai từ: “The eggs ___ fresh, but the milk ___ old.”',
          'are / is',
          ['is / is', 'are / are', 'is / are'],
          'Eggs đếm được và là số nhiều, nên đi với are. Milk không đếm được, nên đi với is. Mỗi vế có chủ ngữ riêng, vì vậy phải nhìn từng danh từ.',
        ),
      ],
      tip: 'Không đếm được: không a, không số, không -s, luôn đi với is.',
    },
    {
      id: 'possessive-s',
      title: 'Sở hữu cách',
      english: 'Possessive ’s',
      goal: 'Bạn nói được cái gì của ai với ’s, với dấu ’ và với of.',
      cards: [
        {
          title: '“Của” nhưng ngược thứ tự',
          text: `<b>Sở hữu cách</b> là cách nói vật gì thuộc về ai. Tiếng Việt nói vật trước, người sau. Tiếng Anh nói <b>người trước, vật sau</b>:
= người + ’s + vật
> Mai’s bag | túi của Mai
> my father’s car | xe của bố mình
> Tom’s sister is a nurse. | Chị của Tom là y tá.
! the bag of Mai | Với người, hãy dùng ’s: Mai’s bag.
! the Mai’s bag | Trước tên riêng không có the.`,
          check: ask(
            'Chọn cụm đúng: “điện thoại của Nam”.',
            'Nam’s phone',
            ['phone’s Nam', 'Nam phone', 'phone Nam’s'],
            'Người sở hữu đứng trước và mang ’s, rồi đến vật: Nam’s phone. Phone’s Nam giữ thứ tự tiếng Việt nên nghĩa bị đảo ngược. Bỏ ’s thì không ai hiểu đó là quan hệ sở hữu.',
          ),
        },
        {
          title: '’s hay chỉ dấu ’?',
          text: `# Người sở hữu | Cách viết | Ví dụ
# số ít | + ’s | my sister’s room
# số nhiều có -s | + ’ | my sisters’ room
# số nhiều không có -s | + ’s | the children’s room
= số nhiều có s + ’ + vật
Vị trí của dấu ’ cho biết có mấy người:
> my friend’s house | nhà của một người bạn
> my friends’ house | nhà của các bạn mình
Tên có -s ở cuối viết được hai cách: James’s car, James’ car.`,
          check: ask(
            'Hai người chị của bạn ở chung một phòng. Viết thế nào?',
            'my sisters’ room',
            ['my sister’s room', 'my sisters room', 'my sisters’s room'],
            'Hai người chị là số nhiều sisters, đã có -s, nên chỉ thêm dấu ’ ở cuối. Sister’s là phòng của một người chị. Sisters’s bị thừa chữ s, còn thiếu dấu ’ thì mất nghĩa “của”.',
          ),
        },
        {
          title: 'Hai người, một hay hai vật',
          text: `Nếu hai người <b>cùng có chung</b> một vật, chỉ thêm ’s vào người cuối:
> Nam and Lan’s house | nhà của Nam và Lan (chung một nhà)
Nếu mỗi người có vật riêng, thêm ’s vào cả hai:
> Nam’s and Lan’s phones | điện thoại của Nam và của Lan
Có thể nối nhiều ’s liền nhau:
> my mother’s friend’s shop | cửa hàng của bạn mẹ mình
Khi vật đã rõ, có thể bỏ nó đi:
> This bag is Mai’s. | Cái túi này là của Mai.`,
          check: ask(
            'Tom và Anna là anh em, có chung một người mẹ. Viết thế nào?',
            'Tom and Anna’s mother',
            ['Tom’s and Anna mother', 'Tom and Anna mother', 'Tom and mother’s Anna'],
            'Hai người có chung một người mẹ nên chỉ thêm ’s vào tên cuối: Tom and Anna’s mother. Chỉ đặt ’s ở tên Tom thì Anna không gắn với mother. Bỏ hẳn ’s cũng sai.',
          ),
        },
        {
          title: 'Khi nào dùng of?',
          text: `Với đồ vật, thường dùng <b>of</b> và giữ thứ tự giống tiếng Việt:
= the + phần / đặc điểm + of + vật
> the door of the house | cửa của ngôi nhà
> the name of this street | tên con đường này
Dùng <b>’s</b> với người, con vật, và cả thời gian, nơi chốn:
> today’s news | tin tức hôm nay
> a week’s holiday | kỳ nghỉ một tuần
> the city’s parks | các công viên của thành phố`,
          check: ask(
            'Chọn cụm tự nhiên nhất: “phần cuối của bộ phim”.',
            'the end of the film',
            ['the film of the end', 'end the film’s', 'the end film’s'],
            'Với đồ vật và tác phẩm, dùng the + phần + of + vật: the end of the film. “The film of the end” đảo ngược nghĩa. Hai cụm còn lại đặt ’s sai chỗ nên không có nghĩa.',
          ),
        },
        {
          title: '’s nào là ’s nào?',
          text: `Chữ ’s có ba khả năng. Hãy nhìn từ đứng sau:
# Ví dụ | ’s là
# Lan’s bag | của (có danh từ)
# Lan’s tired. | is (có tính từ)
# Lan’s got a bag. | has (có got)
Khi có từ nơi làm việc hay nhà, danh từ thường được bỏ:
> I’m at the doctor’s. | Mình đang ở phòng khám.
! The student’s are here. | Số nhiều không có dấu ’: The students are here.
! it’s name | “Của nó” là its: its name.`,
          check: ask(
            'Trong câu nào ’s nghĩa là “của”?',
            'Anna’s dog is black.',
            ['Anna’s happy today.', 'Anna’s got a dog.', 'Anna’s in the garden.'],
            'Sau ’s là danh từ dog, và câu có động từ is riêng, nên Anna’s dog nghĩa là “chó của Anna”. Trước happy và in the garden, ’s là is. Trước got, ’s là has.',
          ),
        },
      ],
      story: {
        title: 'Đồ bỏ quên',
        lines: [
          ['There are three bags at the <b>park’s</b> gate.', 'Ở cổng công viên có ba chiếc túi.'],
          ['The red bag is <b>Mai’s</b>.', 'Chiếc túi đỏ là của Mai.'],
          ['The black bag is my <b>brother’s</b>.', 'Chiếc túi đen là của anh mình.'],
          ['The <b>children’s</b> hats are in the big bag.', 'Mũ của bọn trẻ ở trong chiếc túi lớn.'],
          ['The key is under the <b>girls’</b> coats.', 'Chìa khóa ở dưới áo khoác của các cô bé.'],
          ['What is <b>the colour of the key</b>?', 'Chìa khóa màu gì nhỉ?'],
        ],
        checks: [
          ask(
            'Vì sao viết “the <b>children’s</b> hats” nhưng “the <b>girls’</b> coats”?',
            'Vì children là số nhiều không có -s, còn girls đã có -s',
            ['Vì bọn trẻ ít hơn các cô bé', 'Vì hats ngắn hơn coats', 'Vì children là số ít'],
            'Số nhiều đã có -s thì chỉ thêm dấu ’: girls’. Số nhiều bất quy tắc như children, men, women không có -s, nên thêm ’s như số ít. Cả hai từ đều chỉ nhiều người.',
          ),
          ask(
            'Câu “The red bag is Mai’s.” không có danh từ sau Mai’s. Vì sao vẫn đúng?',
            'Vì người nghe đã biết đang nói về chiếc túi',
            ['Vì ’s ở đây là is', 'Vì Mai là số nhiều', 'Vì red bag là người sở hữu'],
            'Khi vật đã được nhắc đến trong câu, không cần lặp lại: Mai’s nghĩa là “chiếc của Mai”. ’s ở đây không phải is, vì câu đã có is và sau Mai’s không có gì để nối.',
          ),
        ],
      },
      practice: [
        ask(
          'This is ___ bike. (của Tom)',
          'Tom’s',
          ['Tom', 'Toms', 'Toms’'],
          'Tom là một người nên thêm ’s: Tom’s bike. Tom không có ’s thì không chỉ sở hữu. Toms là “nhiều người tên Tom”, và Toms’ là “của nhiều người tên Tom”.',
        ),
        ask(
          'Chọn cụm đúng: “phòng của bố mẹ tôi” (hai người)',
          'my parents’ room',
          ['my parent’s room', 'my parents room', 'my room’s parents'],
          'Parents là số nhiều có -s, nên chỉ thêm dấu ’ ở cuối. Parent’s là của một người. Cụm cuối đảo thứ tự thành “bố mẹ của căn phòng”.',
        ),
        ask(
          'The ___ toys are in the box.',
          'children’s',
          ['childrens’', 'childrens', 'childs’'],
          'Children là số nhiều không có -s, nên thêm ’s: children’s toys. Childrens không tồn tại, vì vậy dấu ’ đặt sau s cũng sai. Child có số nhiều là children, không phải childs.',
        ),
        ask(
          'Trong câu “Minh’s sister is at school.”, <b>’s</b> nghĩa là gì?',
          'của',
          ['is', 'has', 'số nhiều'],
          'Sau ’s là danh từ sister, và câu đã có động từ is, nên Minh’s sister nghĩa là “em gái của Minh”. Nếu ’s là is thì câu có hai động từ be. Số nhiều không bao giờ dùng dấu ’.',
        ),
        ask(
          'Phần nào sai trong câu: “My brother car is new.”',
          'My brother',
          ['car', 'is', 'new'],
          'Chiếc xe là của anh trai, nên người sở hữu phải mang ’s: “My brother’s car is new.” Không có ’s thì hai danh từ đứng cạnh nhau mà không rõ quan hệ. Car là một vật nên đi với is là đúng.',
        ),
        ask(
          'Chọn cụm đúng: “tên của con đường này”.',
          'the name of this street',
          ['the street of this name', 'this name’s street', 'name this street’s'],
          'Con đường là vật, nên dùng the + name + of + this street. “The street of this name” lại là “con đường mang tên này”, nghĩa bị đảo. Hai cụm kia đặt ’s sai chỗ.',
        ),
        ask(
          'Một cô bé có hai con mèo. Viết “tên của hai con mèo” thế nào?',
          'the cats’ names',
          ['the cat’s names', 'the cats names', 'the cats’s names'],
          'Hai con mèo là cats, đã có -s, nên chỉ thêm dấu ’. The cat’s là của một con mèo. Không có dấu ’ thì mất quan hệ sở hữu, còn cats’s bị thừa chữ s.',
        ),
        ask(
          'Phần nào sai trong câu: “The teacher’s are in the classroom.”',
          'teacher’s',
          ['are', 'in', 'the classroom'],
          'Câu nói về nhiều giáo viên, nên chỉ cần số nhiều teachers, không có dấu ’. Dấu ’ dùng cho sở hữu hoặc viết tắt. Are cũng cho thấy chủ ngữ là số nhiều.',
        ),
        ask(
          'Lan và Mai mở chung một quán. Viết thế nào?',
          'Lan and Mai’s café',
          ['Lan’s and Mai café', 'Lan and Mai café’s', 'Café’s Lan and Mai'],
          'Hai người có chung một quán, nên ’s chỉ gắn vào tên cuối. Đặt ’s ở Lan mà không có ở Mai là sai chỗ. Café là vật được sở hữu nên không mang ’s.',
        ),
        ask(
          'The dog is hungry. ___ bowl is empty.',
          'Its',
          ['It’s', 'Its’', 'It'],
          'Cần từ nghĩa là “của nó” đứng trước bowl: its, không có dấu ’. It’s là viết tắt của it is. Đây là chỗ dễ nhầm vì danh từ sở hữu có ’s nhưng its thì không.',
        ),
        ask(
          'Chọn cụm đúng: “tờ báo hôm nay”.',
          'today’s newspaper',
          ['newspaper’s today', 'today newspaper’s', 'the today of newspaper'],
          'Từ chỉ thời gian cũng dùng ’s như người: today’s newspaper. Thời gian đứng trước, vật đứng sau. Giữ thứ tự tiếng Việt “báo hôm nay” rồi thêm ’s vào newspaper là sai.',
        ),
        ask(
          '“my friend’s books” và “my friends’ books” khác nhau thế nào?',
          'Cụm đầu là sách của một người bạn, cụm sau là của nhiều người bạn',
          [
            'Cụm đầu có một quyển sách, cụm sau có nhiều quyển',
            'Hai cụm giống hệt nhau',
            'Cụm sau viết sai vì thiếu s sau dấu ’',
          ],
          'Dấu ’ đứng trước s là một người bạn, đứng sau s là nhiều người bạn. Số sách nhìn ở chữ books, và cả hai cụm đều có nhiều quyển. Friends đã có -s nên không thêm s nữa.',
        ),
        ask(
          'Chọn câu dịch đúng: “Con gái của bạn tôi là bác sĩ.” (một người bạn)',
          'My friend’s daughter is a doctor.',
          [
            'My daughter’s friend is a doctor.',
            'Daughter my friend’s is a doctor.',
            'My friend daughter’s is a doctor.',
          ],
          'Người sở hữu là my friend, đứng trước và mang ’s, rồi đến daughter. “My daughter’s friend” là “bạn của con gái tôi”, nghĩa bị đảo. Daughter là người được nói đến nên không có ’s.',
        ),
        ask(
          'Phần nào sai trong câu: “This is the womens’ room.”',
          'womens’',
          ['This', 'is', 'room'],
          'Women đã là số nhiều của woman và không có -s, nên thêm ’s: “the women’s room”. Womens không tồn tại, vì vậy dấu ’ không thể đứng sau s. Men’s và children’s cũng viết như vậy.',
        ),
      ],
      tip: 'Người trước, vật sau. Đã có -s số nhiều thì chỉ thêm dấu ’.',
    },
    {
      id: 'noun-phrases',
      title: 'Cụm danh từ',
      english: 'Noun phrases',
      goal: 'Bạn xếp đúng các từ quanh danh từ và tìm được từ chính của cụm.',
      cards: [
        {
          title: 'Cụm danh từ là gì?',
          text: `<b>Cụm danh từ</b> là danh từ chính cộng với các từ nói rõ về nó. Cả cụm làm việc như một danh từ.
Tiếng Việt đặt từ tả <b>sau</b> danh từ, tiếng Anh đặt <b>trước</b>:
# Tiếng Việt | Tiếng Anh
# xe <b>đỏ</b> | <b>red</b> car
# <b>cái</b> xe đỏ <b>của tôi</b> | <b>my</b> red car
> My red car is old. | Chiếc xe đỏ của mình cũ rồi.
! car red | Đặt tính từ lên trước: red car.`,
          check: ask(
            'Chọn cụm đúng: “ngôi nhà nhỏ”.',
            'a small house',
            ['a house small', 'small a house', 'house a small'],
            'Trong tiếng Anh, tính từ đứng trước danh từ và a đứng đầu cụm: a small house. “A house small” giữ thứ tự tiếng Việt. A không đứng giữa tính từ và danh từ.',
          ),
        },
        {
          title: 'Thứ tự phía trước danh từ',
          text: `= từ hạn định + số + tính từ + danh từ
<b>Từ hạn định</b> là từ nhỏ mở đầu cụm: a, the, my, this, Mai’s.
> my two small dogs | hai con chó nhỏ của mình
> the three red boats | ba chiếc thuyền đỏ
Muốn thêm mức độ, đặt very ngay trước tính từ:
> a very big wheel | một chiếc vòng quay rất to
! two my friends | Từ hạn định đứng trước số: my two friends.
! very a big wheel | Đúng: a very big wheel.`,
          check: ask(
            'Sắp xếp đúng: new / three / books / my',
            'my three new books',
            ['three my new books', 'my new three books', 'new my three books'],
            'Thứ tự là từ hạn định, số, tính từ, danh từ: my, three, new, books. Tiếng Việt nói “ba quyển sách mới của tôi” nên dễ đặt three lên trước my.',
          ),
        },
        {
          title: 'Chỉ một từ hạn định',
          text: `Mỗi cụm chỉ có <b>một</b> từ trong nhóm a, the, my, this, Tom’s.
! the my bag | Chọn một: my bag.
! a my friend | Đúng: a friend of mine, hoặc my friend.
Danh từ đếm được số ít <b>bắt buộc</b> phải có từ hạn định:
! I have car. | Đúng: I have a car.
> This car is my brother’s. | Chiếc xe này là của anh mình.
Số nhiều và danh từ không đếm được thì có thể đứng một mình: I like cars.`,
          check: ask(
            'Câu nào đúng?',
            'This is my old school.',
            ['This is the my old school.', 'This is a my old school.', 'This is old school my.'],
            'My đã là từ hạn định nên không thêm the hay a. Mỗi cụm chỉ có một từ loại này. My cũng phải đứng đầu cụm, không đứng sau danh từ như “trường cũ của tôi”.',
          ),
        },
        {
          title: 'Danh từ bổ nghĩa cho danh từ',
          text: `Một danh từ có thể đứng trước danh từ khác để cho biết loại. <b>Từ cuối</b> luôn là từ chính.
= danh từ (loại) + danh từ chính
> a train ticket | vé tàu
> a coffee cup | tách để uống cà phê
> apple juice | nước táo
Từ đứng trước thường ở <b>số ít</b>, kể cả khi có số:
> a shoe shop | tiệm giày
> a two-hour film | phim dài hai tiếng
! a ticket train | Đó là vé, nên ticket đứng cuối.`,
          check: ask(
            '“Chocolate milk” là gì?',
            'sữa có vị sô-cô-la',
            ['sô-cô-la có sữa', 'sữa và sô-cô-la để riêng', 'hộp đựng sô-cô-la'],
            'Danh từ cuối cùng là từ chính, nên milk cho biết đây là sữa, còn chocolate chỉ loại. Đảo lại thành milk chocolate thì là “sô-cô-la sữa”, một món khác hẳn.',
          ),
        },
        {
          title: 'Phần sau danh từ và động từ',
          text: `Cụm bắt đầu bằng giới từ đứng <b>sau</b> danh từ:
= danh từ + giới từ + cụm danh từ
> the girl with long hair | cô gái có mái tóc dài
> the shops near my house | các cửa hàng gần nhà mình
Động từ chia theo <b>danh từ chính</b>, không theo danh từ đứng gần nhất:
> The shops near my house are cheap. | Các cửa hàng gần nhà mình rẻ.
! The colour of the lights are nice. | Từ chính là colour: is nice.`,
          check: ask(
            'The boy with two dogs ___ my friend.',
            'is',
            ['are', 'have', 'be'],
            'Danh từ chính là the boy, một người, nên dùng is. Two dogs chỉ nằm trong phần nói thêm “với hai con chó”. Nhìn dogs đứng gần động từ rồi chọn are là lỗi hay gặp.',
          ),
        },
      ],
      story: {
        title: 'Tấm biển lớn',
        lines: [
          ['There is <b>a big yellow sign</b> at the gate.', 'Ở cổng có một tấm biển lớn màu vàng.'],
          ['<b>The words on the sign</b> are easy.', 'Các từ trên tấm biển rất dễ.'],
          ['<b>The ticket office</b> is on the left.', 'Phòng vé ở bên trái.'],
          ['<b>My two little brothers</b> are very happy.', 'Hai em trai nhỏ của mình rất vui.'],
          ['They have <b>new train tickets</b>.', 'Hai em có vé tàu mới.'],
          ['<b>The man with a red hat</b> opens the gate.', 'Người đàn ông đội mũ đỏ mở cổng.'],
        ],
        checks: [
          ask(
            'Vì sao viết “The words on the sign <b>are</b> easy” mà không dùng is?',
            'Vì danh từ chính là words, số nhiều',
            ['Vì sign là số nhiều', 'Vì on the sign là chủ ngữ', 'Vì easy là tính từ'],
            'Động từ chia theo danh từ chính của cụm. Words là số nhiều nên dùng are. The sign chỉ cho biết các từ nằm ở đâu, dù nó đứng gần động từ hơn. Tính từ không quyết định dạng của be.',
          ),
          ask(
            '“Train tickets” trong bài nghĩa là gì, và từ nào là chính?',
            'vé tàu, từ chính là tickets',
            ['tàu chở vé, từ chính là train', 'vé tàu, từ chính là train', 'tàu có vé, từ chính là tickets'],
            'Khi hai danh từ đứng cạnh nhau, từ cuối là từ chính: đây là vé, loại vé để đi tàu. Vì vậy -s nằm ở tickets, còn train đứng trước giữ số ít.',
          ),
        ],
      },
      practice: [
        ask(
          'Chọn cụm đúng: “một chiếc váy đỏ”.',
          'a red dress',
          ['a dress red', 'red a dress', 'dress a red'],
          'A đứng đầu, tính từ red đứng trước danh từ dress. “A dress red” giữ thứ tự “váy đỏ” của tiếng Việt. A luôn mở đầu cụm nên không nằm giữa hay sau tính từ.',
        ),
        ask(
          'I have ___.',
          'two small bags',
          ['two bags small', 'small two bags', 'two small bag'],
          'Số đứng trước tính từ, tính từ đứng trước danh từ: two small bags. Danh từ phải có -s vì có hai chiếc. Đặt small sau bags là theo thứ tự tiếng Việt.',
        ),
        ask(
          'Danh từ chính trong cụm “my new English teacher” là gì?',
          'teacher',
          ['English', 'new', 'my'],
          'Cụm này nói về một người, tức là teacher. My cho biết của ai, new tả người đó, English cho biết dạy môn gì. Khi không có cụm giới từ phía sau, danh từ chính đứng cuối cụm.',
        ),
        ask(
          '“Vé tàu” tiếng Anh là gì?',
          'a train ticket',
          ['a ticket train', 'a train’s of ticket', 'a ticket of trains’'],
          'Từ chính là ticket nên đứng cuối, còn train đứng trước để cho biết loại vé. “A ticket train” giữ thứ tự tiếng Việt và sẽ bị hiểu là một loại tàu.',
        ),
        ask(
          'Phần nào sai trong câu: “This is the my father’s car.”',
          'the',
          ['This', 'is', 'car'],
          'My father’s đã mở đầu cụm danh từ và cho biết xe của ai, nên không thêm the. Câu đúng là “This is my father’s car.” Mỗi cụm chỉ cần một từ hạn định.',
        ),
        ask(
          'Sắp xếp đúng: beautiful / Lan’s / flowers / five',
          'Lan’s five beautiful flowers',
          ['five Lan’s beautiful flowers', 'Lan’s beautiful five flowers', 'beautiful Lan’s five flowers'],
          'Lan’s làm từ hạn định nên đứng đầu, sau đó là số five, tính từ beautiful, cuối cùng là danh từ. Đặt số trước Lan’s là lỗi theo tiếng Việt “năm bông hoa của Lan”.',
        ),
        ask(
          'The keys to the house ___ on the table.',
          'are',
          ['is', 'has', 'be'],
          'Danh từ chính là keys, số nhiều, nên dùng are. The house đứng gần động từ nhưng chỉ nằm trong phần nói thêm về chìa khóa. Hãy bỏ phần đó đi để kiểm tra: the keys are on the table.',
        ),
        ask(
          'Câu nào đúng?',
          'She is a very good doctor.',
          ['She is very a good doctor.', 'She is a doctor very good.', 'She is very good doctor.'],
          'Very đứng ngay trước tính từ, còn a đứng đầu cả cụm: a very good doctor. Doctor là danh từ đếm được số ít, nên bỏ a cũng sai. Tính từ không đứng sau danh từ.',
        ),
        ask(
          'A shop for shoes is a ___.',
          'shoe shop',
          ['shoes shop', 'shop shoe', 'shop’s shoe'],
          'Danh từ chính là shop nên đứng cuối. Danh từ đứng trước chỉ loại thường ở số ít, vì vậy là shoe, dù tiệm bán nhiều giày. Shop shoe đảo thứ tự thành một loại giày.',
        ),
        ask(
          'Phần nào sai trong câu: “I have two friends new at school.”',
          'friends new',
          ['I have', 'two', 'at school'],
          'Tính từ new phải đứng trước friends: “I have two new friends at school.” Số two đứng đầu cụm là đúng, và friends có -s cũng đúng. Chỉ thứ tự của tính từ bị sai.',
        ),
        ask(
          'Chọn câu dịch đúng: “Cô gái có mái tóc ngắn là em tôi.”',
          'The girl with short hair is my sister.',
          [
            'The with short hair girl is my sister.',
            'The girl short hair is my sister.',
            'The girl with hair short is my sister.',
          ],
          'Phần có giới từ with đứng sau danh từ girl. Trong cụm short hair, tính từ đứng trước danh từ. Bỏ with thì hai cụm không nối được với nhau.',
        ),
        ask(
          'Bộ phim dài ba tiếng. Chọn cụm đúng.',
          'a three-hour film',
          ['a three-hours film', 'a film three-hour', 'three-hour a film'],
          'Khi số và danh từ cùng đứng trước để tả danh từ khác, danh từ đó ở số ít và có gạch nối: three-hour. Nếu đứng sau be thì mới có -s: “The film is three hours long.”',
        ),
        ask(
          'Vì sao câu “I want new phone.” sai?',
          'Vì danh từ đếm được số ít cần có từ hạn định như a',
          ['Vì new phải đứng sau phone', 'Vì phone không đếm được', 'Vì want không cần tân ngữ'],
          'Phone đếm được và ở số ít, nên phải có a, my, this...: “I want a new phone.” Tiếng Việt nói “tôi muốn điện thoại mới” nên hay thiếu a. New đứng trước phone là đúng.',
        ),
        ask(
          'The price of these tickets ___ high.',
          'is',
          ['are', 'have', 'be'],
          'Từ chính là price, số ít, nên dùng is. These tickets chỉ cho biết giá của cái gì. Chọn are vì thấy tickets đứng ngay trước chỗ trống là lỗi rất phổ biến.',
        ),
      ],
      tip: 'Từ hạn định, số, tính từ, danh từ: xếp hàng theo đúng thứ tự này.',
    },
  ],
});
