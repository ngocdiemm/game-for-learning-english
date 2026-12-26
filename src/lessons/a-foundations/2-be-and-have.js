/* A.II: Động từ be và have */
defineChapter('foundations', {
  id: 'be-and-have',
  title: 'Be và have',
  blurb: 'Hai động từ gốc của mọi câu.',
  lessons: [
    {
      id: 'be-present',
      title: 'Am, is, are',
      english: 'Be: present',
      goal: 'Bạn chia đúng be ở hiện tại và biết khi nào câu tiếng Anh cần be.',
      cards: [
        {
          title: 'Be nghĩa là gì?',
          text: `<b>Be</b> là động từ có nghĩa “thì, là, ở”. Nó nối chủ ngữ (S, người hay vật được nói đến) với phần nói rõ về chủ ngữ.
Tiếng Việt chỉ dùng “là” trước danh từ. Tiếng Anh cần be ở cả ba trường hợp:
> She is a nurse. | Cô ấy <b>là</b> y tá.
> She is tall. | Cô ấy cao.
> She is at home. | Cô ấy <b>ở</b> nhà.
! She tall. | Thiếu be. Câu tiếng Anh luôn cần động từ.`,
          check: ask(
            'Chọn câu dịch đúng: “Bố tôi bận.”',
            'My father is busy.',
            ['My father busy.', 'My father be busy.', 'Is my father busy.'],
            'Busy (bận) là tính từ, không phải động từ, nên câu tiếng Anh cần thêm is. Tiếng Việt không có từ tương ứng nên rất dễ quên. Be nguyên dạng cũng không dùng ngay sau chủ ngữ trong câu kể.',
          ),
        },
        {
          title: 'Chia be theo chủ ngữ',
          text: `Ở hiện tại, be có ba dạng: am, is, are. “Chia động từ” nghĩa là chọn dạng hợp với chủ ngữ.
# Chủ ngữ | Be | Viết tắt
# I | am | I’m
# he, she, it | is | he’s, she’s, it’s
# you, we, they | are | you’re, we’re, they’re
> I am ready. | Mình sẵn sàng rồi.
> You are late. | Bạn đến muộn.
You luôn đi với are, dù là một người hay nhiều người.`,
          check: ask(
            'My brothers ___ at school.',
            'are',
            ['is', 'am', 'be'],
            'Chủ ngữ là my brothers, tức là nhiều người (they), nên be chia thành are. Is chỉ đi với một người hoặc một vật. Be nguyên dạng không đứng một mình sau chủ ngữ trong câu kể.',
          ),
        },
        {
          title: 'Khi chủ ngữ là danh từ',
          text: `Hãy đổi danh từ thành đại từ trong đầu, rồi chọn be:
# Chủ ngữ | Đổi thành | Be
# Nam, my mother | he, she | is
# the car | it | is
# the lights | they | are
# Mai and I | we | are
> Tom and Anna are friends. | Tom và Anna là bạn.
> The tickets are cheap. | Vé rẻ.
! Mai and I am happy. | Hai người là we: Mai and I are happy.`,
          check: ask(
            'Lan and I ___ in the garden.',
            'are',
            ['am', 'is', 'be'],
            'Lan and I là hai người, đổi thành we, nên dùng are. Nhiều người thấy chữ I đứng ngay trước chỗ trống rồi chọn am, nhưng chủ ngữ là cả cụm chứ không chỉ là I.',
          ),
        },
        {
          title: 'Dùng be để nói gì?',
          text: `= S + am / is / are + danh từ, tính từ, nơi chốn
- Nghề, quan hệ: He is a cook.
- Đặc điểm, cảm xúc: We are tired.
- Tuổi: I am twenty.
- Nơi chốn, quê quán: They are from Hue.
- Giờ, thời tiết, giá tiền: It is cold.
! I have twenty years old. | Nói tuổi dùng be: I am twenty years old.
! I have hungry. | Đói, khát, nóng, lạnh cũng dùng be: I am hungry.`,
          check: ask(
            'Chọn câu dịch đúng: “Em gái tôi mười tuổi.”',
            'My sister is ten years old.',
            ['My sister has ten years old.', 'My sister ten years old.', 'My sister is ten year olds.'],
            'Tiếng Anh nói tuổi bằng be: is ten years old. Has là lỗi vì hiểu tuổi như một thứ “có được”. Năm nhiều hơn một nên viết years, còn old là tính từ nên không thêm -s.',
          ),
        },
        {
          title: 'Dạng viết tắt và lỗi hay gặp',
          text: `Khi nói chuyện, người ta ghép be vào chủ ngữ. Dấu <b>’</b> thay cho chữ cái bị bỏ.
> He’s my teacher. | Anh ấy là thầy của mình.
> They’re here. | Họ ở đây.
Đừng nhầm các cặp đọc giống nhau:
- <b>it’s</b> = it is; <b>its</b> = của nó
- <b>you’re</b> = you are; <b>your</b> = của bạn
! Your very kind. | Cần động từ: You’re very kind.
! I’m go to school. | Go đã là động từ chính, bỏ am: I go to school.`,
          check: ask(
            'Câu nào đúng?',
            'It’s a small dog.',
            ['Its a small dog.', 'It a small dog.', 'It’s is a small dog.'],
            'It’s là dạng viết tắt của it is, nên câu có đủ chủ ngữ và động từ. Its không có dấu ’ nghĩa là “của nó”. “It’s is” bị lặp is hai lần, còn “It a small dog” thiếu động từ.',
          ),
        },
      ],
      story: {
        title: 'Đêm ở công viên',
        lines: [
          ['I <b>am</b> at the park with my sister.', 'Mình đang ở công viên với em gái.'],
          ['Her name <b>is</b> Mai.', 'Tên em ấy là Mai.'],
          ['She <b>is</b> eight years old.', 'Em ấy tám tuổi.'],
          ['It<b>’s</b> cold, but we<b>’re</b> happy.', 'Trời lạnh, nhưng chúng mình vui.'],
          ['The lights <b>are</b> blue and red.', 'Những ngọn đèn màu xanh và đỏ.'],
          ['The big wheel <b>is</b> near the lake.', 'Vòng quay lớn ở gần hồ.'],
        ],
        checks: [
          ask(
            'Vì sao viết “The lights <b>are</b>” nhưng “The big wheel <b>is</b>”?',
            'Vì the lights là nhiều vật, the big wheel là một vật',
            [
              'Vì đèn ở gần, vòng quay ở xa',
              'Vì are dùng cho màu sắc, is dùng cho nơi chốn',
              'Vì the big wheel dài hơn the lights',
            ],
            'Be chia theo chủ ngữ. The lights đổi thành they nên đi với are, the big wheel đổi thành it nên đi với is. Phần đứng sau, dù là màu sắc hay nơi chốn, không ảnh hưởng đến cách chia.',
          ),
          ask(
            'Nếu đổi “She” thành “My sisters” trong câu “She is eight years old.”, từ nào phải thay đổi theo?',
            'is thành are',
            ['eight thành eights', 'old thành olds', 'is thành am'],
            'My sisters là nhiều người, tương đương they, nên is đổi thành are: “My sisters are eight years old.” Con số và tính từ old không đổi theo chủ ngữ. Am chỉ đi với I.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ a student.',
          'am',
          ['is', 'are', 'be'],
          'Chủ ngữ I chỉ đi với am. Is dành cho he, she, it, còn are dành cho you, we, they. Be nguyên dạng không đứng ngay sau I trong câu kể.',
        ),
        ask(
          'You ___ very kind, Tom.',
          'are',
          ['is', 'am', 'be'],
          'You luôn đi với are, kể cả khi chỉ nói với một mình Tom. Nhiều người chọn is vì nghĩ đến một người, nhưng is chỉ dùng với he, she, it.',
        ),
        ask(
          'The shop ___ near my house.',
          'is',
          ['are', 'am', 'have'],
          'The shop là một nơi, đổi thành it, nên dùng is. Câu nói về vị trí nên cần be với nghĩa “ở”. Have nghĩa là “có”, không dùng để chỉ nơi chốn.',
        ),
        ask(
          'Câu nào đúng?',
          'Anna is tired.',
          ['Anna tired.', 'Anna are tired.', 'Anna has tired.'],
          'Tired là tính từ nên cần be, và Anna là một người nên be là is. Tiếng Việt nói “Anna mệt” không có từ nối nên dễ bỏ sót. Has không đi với tính từ.',
        ),
        ask(
          'Dạng viết tắt của “they are” là gì?',
          'they’re',
          ['their', 'they’s', 'there'],
          'They are bỏ chữ a, thay bằng dấu ’, thành they’re. Their nghĩa là “của họ”, there nghĩa là “ở đó”: ba từ đọc gần giống nhau nên hay viết nhầm.',
        ),
        ask(
          'Mai and Nam ___ in class today.',
          'are',
          ['is', 'am', 'be'],
          'Chủ ngữ gồm hai người nối bằng and, đổi thành they, nên dùng are. Nếu chỉ nhìn Nam đứng sát chỗ trống, bạn sẽ chọn nhầm is.',
        ),
        ask(
          'Phần nào sai trong câu: “My parents is at work.”',
          'is',
          ['My', 'parents', 'at work'],
          'My parents là hai người, tương đương they, nên be phải là are: “My parents are at work.” Cụm at work (ở chỗ làm) dùng đúng và không cần thêm gì.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi hai mươi tuổi.”',
          'I am twenty years old.',
          ['I have twenty years old.', 'I twenty years old.', 'I am twenty year.'],
          'Tuổi trong tiếng Anh dùng be: I am twenty years old. Không dùng have. Câu “I twenty years old” dịch từng chữ nên thiếu động từ, còn year phải thêm -s vì nhiều hơn một.',
        ),
        ask(
          '___ very hot today.',
          'It’s',
          ['Is', 'Its', 'They’re'],
          'Nói về thời tiết cần chủ ngữ giả it cùng với is, viết tắt là it’s. Is đứng một mình thì thiếu chủ ngữ. Its nghĩa là “của nó”, không chứa động từ.',
        ),
        ask(
          'Phần nào sai trong câu: “Your my best friend.”',
          'Your',
          ['my', 'best', 'friend'],
          'Câu muốn nói “Bạn là bạn thân nhất của mình”, nên cần you are, viết tắt là you’re. Your nghĩa là “của bạn” và không có động từ. Các phần còn lại đều đúng.',
        ),
        ask(
          'Vì sao câu “We are live in Da Nang.” sai?',
          'Vì live đã là động từ chính, không cần are',
          ['Vì we phải đi với is', 'Vì Da Nang phải đứng trước in', 'Vì câu còn thiếu một động từ'],
          'Live nghĩa là “sống”, đã là động từ của câu, nên chỉ cần “We live in Da Nang.” Be dùng khi phía sau là danh từ, tính từ hay nơi chốn. We đi với are, không bao giờ với is.',
        ),
        ask(
          'Câu nào đúng?',
          'The children are thirsty.',
          ['The children is thirsty.', 'The children have thirsty.', 'The children thirsty.'],
          'Children nghĩa là “những đứa trẻ”, là số nhiều dù không có -s, nên dùng are. Khát trong tiếng Anh là be thirsty, không phải have thirsty. Câu cuối thiếu động từ.',
        ),
        ask(
          'Trong câu “She’s from Japan.”, <b>’s</b> là viết tắt của từ nào?',
          'is',
          ['has', 'was', 'does'],
          'She’s from Japan nghĩa là “cô ấy đến từ Nhật”. Nói về quê quán dùng be from, nên ’s ở đây là is. Trong một số câu khác ’s có thể là has, nhưng has không đi với from Japan.',
        ),
        ask(
          'Điền hai từ: “My bag ___ old, but my shoes ___ new.”',
          'is / are',
          ['are / is', 'is / is', 'are / are'],
          'My bag là một vật nên dùng is. My shoes là số nhiều, có -s, nên dùng are. Mỗi vế có chủ ngữ riêng, vì vậy phải chia be riêng cho từng vế.',
        ),
      ],
      tip: 'Không thấy động từ nào trong câu? Rất có thể bạn đã quên am, is, are.',
    },
    {
      id: 'be-questions',
      title: 'Phủ định và hỏi với be',
      english: 'Be: negatives and questions',
      goal: 'Bạn nói “không”, đặt câu hỏi và trả lời ngắn với am, is, are.',
      cards: [
        {
          title: 'Hai thao tác đơn giản',
          text: `Tiếng Việt thêm “không” hoặc “phải không” vào câu. Với be, tiếng Anh chỉ cần hai thao tác:
- Phủ định (nói “không”): thêm <b>not</b> sau be.
- Câu hỏi: đưa be <b>lên trước</b> chủ ngữ.
> Nam is busy. | Nam bận.
> Nam is not busy. | Nam không bận.
> Is Nam busy? | Nam có bận không?
Bạn không cần thêm do hay does, vì be tự làm được việc này.`,
          check: ask(
            'Muốn đổi câu có be thành câu hỏi, bạn làm gì?',
            'Đưa be lên trước chủ ngữ',
            ['Thêm not sau be', 'Thêm do vào đầu câu', 'Đưa be ra cuối câu'],
            'Với be, câu hỏi chỉ cần đổi chỗ: “She is here.” thành “Is she here?”. Thêm not là cách nói phủ định. Do dùng cho động từ thường, còn be tự đứng lên đầu câu được.',
          ),
        },
        {
          title: 'Phủ định: thêm not',
          text: `= S + am / is / are + not
# Đầy đủ | Viết tắt
# I am not | I’m not
# he is not | he isn’t / he’s not
# they are not | they aren’t / they’re not
> I’m not tired. | Mình không mệt.
> It isn’t my bag. | Đó không phải túi của mình.
! I amn’t late. | Không có amn’t. Nói: I’m not late.
! She not here. | Vẫn phải có is: She is not here.`,
          check: ask(
            'Câu nào đúng?',
            'I’m not hungry.',
            ['I amn’t hungry.', 'I not hungry.', 'I’m no hungry.'],
            'Với I, dạng viết tắt là I’m not, vì tiếng Anh chuẩn không có amn’t. “I not hungry” thiếu động từ am. No đứng trước danh từ, còn hungry là tính từ nên phải dùng not.',
          ),
        },
        {
          title: 'Câu hỏi và trả lời ngắn',
          text: `= Am / Is / Are + S + ... ?
> Are you ready? Yes, I am. | Bạn sẵn sàng chưa? Rồi.
> Is he a doctor? No, he isn’t. | Anh ấy là bác sĩ à? Không.
Câu trả lời ngắn: Yes hoặc No + đại từ + be.
- Sau <b>Yes</b>, không viết tắt: Yes, she is.
- Sau <b>No</b>, thường viết tắt: No, we aren’t.
! Yes, I’m. | Nói đủ: Yes, I am.
Hỏi you thì đáp I (hoặc we nếu nhiều người).`,
          check: ask(
            '“Is Mai at home?” Câu trả lời nào đúng?',
            'Yes, she is.',
            ['Yes, she’s.', 'Yes, Mai.', 'Yes, is she.'],
            'Trả lời ngắn gồm Yes, đại từ và be. Sau Yes, be không được viết tắt nên “Yes, she’s.” là sai. Câu trả lời cũng không đảo trật tự, vì đảo là để hỏi.',
          ),
        },
        {
          title: 'Hỏi với từ để hỏi',
          text: `Đặt từ để hỏi lên đầu, tiếp theo là be rồi đến chủ ngữ.
= Từ để hỏi + am / is / are + S + ... ?
# Từ | Hỏi về | Ví dụ
# what | vật, việc | What is this?
# who | người | Who is she?
# where | nơi chốn | Where are you?
# when | thời gian | When is the test?
# how | tình trạng | How are you?
Ngoài ra có <b>how old</b> (bao nhiêu tuổi) và <b>why</b> (vì sao).`,
          check: ask(
            '“___ is the station?” “It’s near the bridge.”',
            'Where',
            ['Who', 'When', 'How old'],
            'Câu trả lời near the bridge (gần cây cầu) là nơi chốn, nên câu hỏi dùng where. Who hỏi người, when hỏi thời gian, còn how old hỏi tuổi. Hãy nhìn câu trả lời để đoán từ để hỏi.',
          ),
        },
        {
          title: 'Hỏi phủ định và lỗi hay gặp',
          text: `Có thể hỏi bằng dạng phủ định khi ngạc nhiên hoặc chờ người nghe đồng ý:
> Isn’t it beautiful? | Đẹp quá phải không?
> Aren’t you cold? | Bạn không lạnh à?
Với I thì dùng aren’t: Aren’t I late?
Ba lỗi hay gặp:
! Where you are? | Quên đảo: Where are you?
! Do you are tired? | Bỏ do: Are you tired?
! You are tired no? | Đảo be: Are you tired?`,
          check: ask(
            'Phần nào sai trong câu: “Do you are from Hanoi?”',
            'Do',
            ['from', 'Hanoi', 'dấu chấm hỏi'],
            'Câu có be thì chỉ cần đưa are lên đầu: “Are you from Hanoi?”. Do là trợ từ của động từ thường như like, work, nên ở đây bị thừa. Cụm from Hanoi hoàn toàn đúng.',
          ),
        },
      ],
      story: {
        title: 'Lạc nhau ở công viên',
        lines: [
          ['Anna: Hi, Nam. <b>Where are you?</b>', 'Anna: Chào Nam. Bạn đang ở đâu?'],
          ['Nam: I’m at the gate. <b>Are you</b> at the gate?', 'Nam: Mình ở cổng. Bạn có ở cổng không?'],
          ['Anna: <b>No, I’m not.</b> I’m near the lake.', 'Anna: Không. Mình ở gần hồ.'],
          ['Nam: <b>Is Lan</b> with you?', 'Nam: Lan có ở cùng bạn không?'],
          ['Anna: <b>Yes, she is.</b> We’re hungry.', 'Anna: Có. Bọn mình đói rồi.'],
          ['Nam: The café <b>isn’t</b> far. Wait for me!', 'Nam: Quán cà phê không xa đâu. Đợi mình nhé!'],
        ],
        checks: [
          ask(
            'Vì sao Anna nói “Yes, she <b>is</b>.” mà không nói “Yes, she’s.”?',
            'Vì sau Yes, be ở cuối câu trả lời ngắn không viết tắt',
            [
              'Vì Lan là tên riêng',
              'Vì she không bao giờ viết tắt với is',
              'Vì câu hỏi của Nam không viết tắt',
            ],
            'Khi be đứng cuối câu trả lời Yes, nó được đọc rõ nên phải viết đủ. Ở câu dài hơn, she’s vẫn đúng, như “She’s with me.” Cách viết của câu hỏi không ảnh hưởng gì.',
          ),
          ask(
            'Nếu Anna đang ở cổng, bạn ấy trả lời câu “Are you at the gate?” thế nào?',
            'Yes, I am.',
            ['Yes, you are.', 'Yes, I’m.', 'Yes, I are.'],
            'Người hỏi dùng you thì người trả lời đổi thành I, và I đi với am. “Yes, you are.” là nói về người hỏi. “Yes, I’m.” sai vì câu ngắn có Yes không được viết tắt.',
          ),
        ],
      },
      practice: [
        ask(
          'She ___ a teacher. She is a nurse.',
          'isn’t',
          ['aren’t', 'not', 'no is'],
          'Câu sau nói cô ấy là y tá, nên câu đầu phải là phủ định. She đi với is, thêm not thành isn’t. Not đứng một mình thì thiếu động từ, còn aren’t dành cho you, we, they.',
        ),
        ask(
          '___ you tired?',
          'Are',
          ['Is', 'Am', 'Do'],
          'Tired là tính từ nên câu hỏi dùng be, và you đi với are. Do chỉ dùng với động từ thường, ví dụ “Do you work?”. Is và am không đi với you.',
        ),
        ask(
          'Đổi thành phủ định: “They are at school.”',
          'They aren’t at school.',
          ['They not are at school.', 'They don’t at school.', 'They isn’t at school.'],
          'Thêm not ngay sau are, viết tắt là aren’t. Not không đứng trước are. Don’t dùng cho động từ thường, mà câu này có be. They cũng không đi với isn’t.',
        ),
        ask(
          '“Are you Tom’s sister?” “No, ___.”',
          'I’m not',
          ['I amn’t', 'you aren’t', 'I not'],
          'Người được hỏi là you, khi trả lời đổi thành I: No, I’m not. Tiếng Anh chuẩn không có amn’t. “You aren’t” lại nói về người hỏi, còn “I not” thiếu động từ.',
        ),
        ask(
          '“___ is your birthday?” “It’s in June.”',
          'When',
          ['Where', 'Who', 'How'],
          'Câu trả lời in June là thời gian, nên câu hỏi dùng when. Where hỏi nơi chốn, who hỏi người. How is your birthday không hỏi về ngày tháng.',
        ),
        ask(
          'Đổi thành câu hỏi: “Your parents are at work.”',
          'Are your parents at work?',
          ['Are at work your parents?', 'Is your parents at work?', 'Do your parents are at work?'],
          'Chỉ đưa are lên trước chủ ngữ your parents, các phần khác giữ nguyên chỗ. Cha mẹ là hai người nên không dùng is. Câu đã có be thì không thêm do.',
        ),
        ask(
          'Phần nào sai trong câu: “Where the tickets are?”',
          'Trật tự của the tickets và are',
          ['Từ để hỏi where', 'Từ are, phải là is', 'Dấu chấm hỏi'],
          'Sau từ để hỏi, be phải đứng trước chủ ngữ: “Where are the tickets?”. Tickets là số nhiều nên are đúng. Lỗi này đến từ thói quen giữ trật tự câu kể như tiếng Việt.',
        ),
        ask(
          'Chọn câu dịch đúng: “Anh ấy không phải là bạn tôi.”',
          'He isn’t my friend.',
          ['He not my friend.', 'He is no my friend.', 'He doesn’t my friend.'],
          'Phủ định của is là isn’t. No không đứng trước my. Câu “He not my friend” thiếu động từ, còn doesn’t phải đi với động từ thường, mà ở đây không có động từ nào khác.',
        ),
        ask(
          '“Is this your phone?” Câu trả lời nào đúng?',
          'No, it isn’t.',
          ['No, this not.', 'No, it’s.', 'No, isn’t it.'],
          'This trong câu hỏi đổi thành it trong câu trả lời. Sau No là dạng phủ định: it isn’t. “No, it’s.” thiếu not, còn “isn’t it” là trật tự của câu hỏi.',
        ),
        ask(
          'Câu hỏi nào hợp với câu trả lời “She’s my aunt.”?',
          'Who is she?',
          ['Where is she?', 'How is she?', 'Is she your aunt?'],
          'Câu trả lời cho biết người đó là ai, nên câu hỏi là who. Where hỏi nơi chốn, how hỏi sức khỏe. Câu hỏi bắt đầu bằng is phải được trả lời bằng Yes hoặc No.',
        ),
        ask(
          'Câu nào đúng?',
          'How old is your brother?',
          ['How old your brother is?', 'How old has your brother?', 'How many old is your brother?'],
          'Hỏi tuổi dùng how old rồi đến be và chủ ngữ. Tuổi đi với be, không đi với have. Giữ trật tự “your brother is” là quên đảo, còn how many old không tồn tại.',
        ),
        ask(
          'Vì sao câu “Does she is happy?” sai?',
          'Vì câu có be thì chỉ cần đưa is lên đầu',
          ['Vì she phải đi với do', 'Vì happy phải đổi thành happily', 'Vì is phải đứng ở cuối câu'],
          'Be tự tạo được câu hỏi: “Is she happy?”. Does chỉ giúp động từ thường. Happy là tính từ đứng sau be nên đã đúng, không cần đổi thành trạng từ.',
        ),
        ask(
          'Bạn ngạc nhiên vì Lan không mặc áo ấm. Câu nào đúng?',
          'Aren’t you cold, Lan?',
          ['Are not you cold, Lan?', 'Don’t you cold, Lan?', 'You not are cold, Lan?'],
          'Câu hỏi phủ định đặt dạng viết tắt aren’t trước chủ ngữ. Khi không viết tắt, not phải đứng sau you, nên “Are not you” không tự nhiên và bị coi là sai. Don’t cần một động từ thường.',
        ),
        ask(
          'Điền hai từ: “___ Anna and Tom here?” “No, they ___.”',
          'Are / aren’t',
          ['Is / isn’t', 'Are / are', 'Is / aren’t'],
          'Anna and Tom là hai người nên câu hỏi bắt đầu bằng are. Câu trả lời có No nên be phải ở dạng phủ định: they aren’t. Is chỉ dùng khi hỏi về một người.',
        ),
      ],
      tip: 'Be rất tự lập: phủ định thêm not, câu hỏi nhảy lên đầu, không cần do.',
    },
    {
      id: 'there-is',
      title: 'There is, there are',
      english: 'There is / there are',
      goal: 'Bạn nói được “ở đâu có cái gì” và không nhầm với have.',
      cards: [
        {
          title: '“Có” nghĩa là tồn tại',
          text: `Tiếng Việt dùng “có” cho hai ý khác nhau. Tiếng Anh tách riêng:
# Ý nghĩa | Tiếng Anh
# ở đâu đó có vật gì | there is / there are
# ai đó sở hữu vật gì | have / has
> There is a park near here. | Gần đây có một công viên.
> I have a car. | Mình có một chiếc xe.
! In my street has a bank. | Con đường không sở hữu ngân hàng. Nói: There is a bank in my street.`,
          check: ask(
            'Chọn câu dịch đúng: “Trên bàn có một quyển sách.”',
            'There is a book on the table.',
            ['On the table has a book.', 'Have a book on the table.', 'The table there is a book.'],
            'Câu nói một vật tồn tại ở một nơi, nên dùng there is. Has là lỗi dịch từng chữ từ “có”, và câu đó cũng không có chủ ngữ thật. There is đứng đầu, nơi chốn thường đứng cuối.',
          ),
        },
        {
          title: 'There is hay there are?',
          text: `= There is + một vật / thứ không đếm được
= There are + nhiều vật
Be chia theo danh từ đứng <b>sau</b> nó.
> There is a cat in the garden. | Trong vườn có một con mèo.
> There is milk in the cup. | Trong cốc có sữa.
> There are two gates. | Có hai cái cổng.
Viết tắt: there is → there’s. Dạng there are thường viết đủ.
! There is three chairs. | Ba cái ghế thì dùng are.`,
          check: ask(
            'There ___ five people at the bus stop.',
            'are',
            ['is', 'have', 'has'],
            'Danh từ phía sau là five people, tức là nhiều người, nên dùng are. People là số nhiều dù không có -s. Have và has không đứng sau there để nói “có” theo kiểu này.',
          ),
        },
        {
          title: 'Phủ định',
          text: `= There is not (isn’t) + a / an + danh từ số ít
= There are not (aren’t) + danh từ số nhiều
> There isn’t a lift in this building. | Tòa nhà này không có thang máy.
Cách nói gọn hơn là dùng <b>no</b>, nghĩa là “không có”:
> There is no water. | Không có nước.
> There are no buses at night. | Ban đêm không có xe buýt.
! There isn’t no water. | Đừng dùng hai lần “không”: There is no water.`,
          check: ask(
            'Câu nào đúng?',
            'There are no tickets.',
            ['There aren’t no tickets.', 'There no are tickets.', 'There is no have tickets.'],
            'No đứng ngay trước danh từ tickets, còn động từ giữ dạng khẳng định are. Aren’t đi cùng no là phủ định hai lần, sai trong tiếng Anh chuẩn. No cũng không đứng trước động từ.',
          ),
        },
        {
          title: 'Câu hỏi và trả lời',
          text: `Đưa be lên trước there:
= Is there + danh từ số ít / không đếm được ... ?
= Are there + danh từ số nhiều ... ?
> Is there a bank near here? Yes, there is. | Gần đây có ngân hàng không? Có.
> Are there two beds in the room? No, there aren’t. | Phòng có hai giường không? Không.
Câu trả lời ngắn giữ lại there, không đổi thành it hay they.
! Yes, there’s. | Sau Yes không viết tắt: Yes, there is.`,
          check: ask(
            '“Is there a hospital in this town?” Câu trả lời nào đúng?',
            'Yes, there is.',
            ['Yes, it has.', 'Yes, there’s.', 'Yes, is there.'],
            'Hỏi bằng is there thì trả lời bằng there is. Sau Yes không được viết tắt, nên there’s là sai. “Is there” là trật tự câu hỏi, còn has không lặp lại động từ của câu hỏi.',
          ),
        },
        {
          title: 'There is, it is và danh sách',
          text: `Giới thiệu lần đầu dùng <b>there is</b>. Nói tiếp về vật đó dùng <b>it is</b>, <b>they are</b>.
> There is a café here. It is very small. | Ở đây có quán cà phê. Quán rất nhỏ.
Với danh sách, be thường chia theo món <b>đầu tiên</b>:
> There is a bed and two chairs in my room. | Phòng mình có một cái giường và hai cái ghế.
! It is a bank near here. | Nói có vật ở đâu: There is a bank near here.
! There is have a bank. | Bỏ have.`,
          check: ask(
            '“There is a new film. ___ very funny.”',
            'It is',
            ['There is', 'There are', 'They are'],
            'Câu đầu giới thiệu bộ phim, câu sau nói tiếp về chính bộ phim đó nên dùng it is. There is chỉ dùng để báo có một vật. They are dành cho nhiều vật, mà ở đây chỉ có một phim.',
          ),
        },
      ],
      story: {
        title: 'Bản đồ công viên',
        lines: [
          ['<b>There is</b> a big wheel near the lake.', 'Gần hồ có một vòng quay lớn.'],
          ['<b>It is</b> very old.', 'Nó rất cũ.'],
          ['<b>There are</b> two cafés at the gate.', 'Ở cổng có hai quán cà phê.'],
          ['<b>There isn’t</b> a bank in the park.', 'Trong công viên không có ngân hàng.'],
          ['<b>Are there</b> toilets here?', 'Ở đây có nhà vệ sinh không?'],
          ['<b>Yes, there are.</b> They are near the train.', 'Có. Chúng ở gần tàu lửa.'],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng <b>it is</b> mà không dùng there is?',
            'Vì câu này nói tiếp về vòng quay đã giới thiệu',
            [
              'Vì old là tính từ chỉ người',
              'Vì there is chỉ dùng một lần trong mỗi bài',
              'Vì vòng quay là số nhiều',
            ],
            'There is báo cho người nghe biết có một vật. Khi vật đó đã được biết, ta gọi nó bằng it. Có thể dùng there is nhiều lần trong một bài, miễn là mỗi lần giới thiệu vật mới.',
          ),
          ask(
            'Nếu ở cổng chỉ có một quán, câu thứ ba đổi thế nào?',
            'There is a café at the gate.',
            [
              'There are a café at the gate.',
              'It has a café at the gate.',
              'There is one cafés at the gate.',
            ],
            'Chỉ còn một quán thì danh từ bỏ -s, thêm a, và be đổi thành is. Be luôn chia theo danh từ đứng sau there. One không đi với cafés có -s.',
          ),
        ],
      },
      practice: [
        ask(
          'There ___ a dog at the door.',
          'is',
          ['are', 'has', 'have'],
          'A dog là một con vật, nên dùng there is. Are dành cho nhiều vật. Nói một vật có mặt ở đâu thì không dùng has hay have sau there.',
        ),
        ask(
          'There ___ three rooms in my house.',
          'are',
          ['is', 'have', 'be'],
          'Three rooms là số nhiều nên be chia thành are. Dù there đứng ở vị trí chủ ngữ, bạn phải nhìn danh từ phía sau để chọn is hay are. Be nguyên dạng không dùng ở đây.',
        ),
        ask(
          '___ there a supermarket near here?',
          'Is',
          ['Are', 'Has', 'Do'],
          'A supermarket là số ít, nên câu hỏi là is there. Are there cần danh từ số nhiều. Do và has không đi với there trong câu hỏi về sự tồn tại.',
        ),
        ask(
          'Chọn câu dịch đúng: “Trong lớp tôi có hai mươi học sinh.”',
          'There are twenty students in my class.',
          [
            'In my class have twenty students.',
            'There is twenty students in my class.',
            'Are twenty students in my class.',
          ],
          'Hai mươi học sinh là số nhiều nên dùng there are. Câu có have dịch từng chữ và thiếu chủ ngữ. Bỏ there đi thì câu cũng không còn chủ ngữ ở đầu.',
        ),
        ask(
          '“Are there two windows in your room?” “No, ___.”',
          'there aren’t',
          ['they aren’t', 'there isn’t', 'it doesn’t'],
          'Câu hỏi dùng are there, nên câu trả lời ngắn giữ there và are: there aren’t. They không thay được there ở đây. Isn’t chỉ hợp khi câu hỏi là is there.',
        ),
        ask(
          'There ___ rice in the bowl.',
          'is',
          ['are', 'have', 'am'],
          'Rice không đếm từng hạt nên được coi như số ít và đi với is. Chọn are là nhầm vì nghĩ có nhiều hạt cơm. Danh từ không đếm được không bao giờ đi với are.',
        ),
        ask(
          'Phần nào sai trong câu: “There have many trees in the park.”',
          'have',
          ['many trees', 'in', 'the park'],
          'Nói “ở đâu có gì” dùng there + be, nên have phải đổi thành are: “There are many trees in the park.” Trees là số nhiều và many đi với số nhiều, nên phần đó đúng.',
        ),
        ask(
          'Câu nào nói về sự sở hữu, nên phải dùng have hoặc has?',
          'Lan có một chiếc xe đạp.',
          ['Gần nhà có một cái chợ.', 'Trong tủ có hai cái áo.', 'Trên trời có nhiều sao.'],
          'Lan là người sở hữu chiếc xe: “Lan has a bike.” Ba câu kia chỉ báo có vật ở một nơi: gần nhà, trong tủ, trên trời. Vì vậy chúng dùng there is hoặc there are.',
        ),
        ask(
          'Đổi thành phủ định: “There is a lamp on the desk.”',
          'There isn’t a lamp on the desk.',
          [
            'There not is a lamp on the desk.',
            'There doesn’t a lamp on the desk.',
            'It isn’t there a lamp on the desk.',
          ],
          'Thêm not ngay sau is và viết tắt thành isn’t. Not không đứng trước is. Doesn’t chỉ dùng với động từ thường. Chủ ngữ của mẫu này là there nên không thêm it.',
        ),
        ask(
          '“There are two new teachers. ___ from Canada.”',
          'They are',
          ['There are', 'It is', 'There is'],
          'Câu đầu giới thiệu hai giáo viên, câu sau nói tiếp về chính họ nên dùng they are. There are chỉ để báo có ai đó. It is dành cho một vật, không hợp với hai người.',
        ),
        ask(
          'Câu nào đúng?',
          'There is no sugar in my tea.',
          [
            'There isn’t no sugar in my tea.',
            'There is not have sugar in my tea.',
            'There no sugar in my tea.',
          ],
          'No đứng trước danh từ và be giữ dạng khẳng định: there is no sugar. Dùng isn’t cùng no là phủ định hai lần. Câu cuối không có động từ, còn have bị thừa.',
        ),
        ask(
          'There ___ a table and four chairs in the kitchen.',
          'is',
          ['have', 'has', 'be'],
          'Với danh sách sau there, be chia theo món đầu tiên, ở đây là a table, nên dùng is. Have và has dịch từng chữ từ “có” nhưng không đi sau there. Be phải được chia.',
        ),
        ask(
          'Vì sao câu “It is a pharmacy near the school.” không hợp để nói “Gần trường có một hiệu thuốc”?',
          'Vì báo có một vật ở đâu phải dùng there is',
          ['Vì pharmacy là số nhiều', 'Vì it chỉ dùng cho người', 'Vì near phải đứng đầu câu'],
          'Người nghe chưa biết hiệu thuốc nào, nên phải giới thiệu bằng there is a pharmacy. It is dùng khi vật đã được nói đến. A pharmacy là số ít, và it chỉ vật chứ không chỉ riêng người.',
        ),
        ask(
          'Sắp xếp đúng câu hỏi: there / near / a bus stop / is / the park',
          'Is there a bus stop near the park?',
          [
            'There is near the park a bus stop?',
            'Is a bus stop there near the park is?',
            'There a bus stop is near the park?',
          ],
          'Câu hỏi đưa is lên trước there, tiếp theo là vật rồi đến nơi chốn. Giữ there đứng đầu là trật tự của câu kể. Chỉ có một be trong câu, nên lặp is hai lần cũng sai.',
        ),
      ],
      tip: 'Nơi chốn “có” thì there is, con người “có” thì have.',
    },
    {
      id: 'have-got',
      title: 'Have, has và have got',
      english: 'Have / have got',
      goal: 'Bạn nói được ai có gì, không có gì, và hỏi người khác có gì.',
      cards: [
        {
          title: 'Have: có, sở hữu',
          text: `<b>Have</b> nghĩa là “có”: có đồ vật, người thân, đặc điểm, bệnh.
= I / you / we / they + have
= he / she / it + has
> I have two brothers. | Mình có hai anh em trai.
> She has long hair. | Cô ấy có mái tóc dài.
> Tom has a cold. | Tom bị cảm.
! He haves a dog. | Have có dạng riêng là has: He has a dog.
! She have a car. | She đi với has.`,
          check: ask(
            'My uncle ___ a small farm.',
            'has',
            ['have', 'haves', 'is'],
            'My uncle là một người, đổi thành he, nên dùng has. Have chỉ đi với I, you, we, they. Dạng haves không tồn tại. Is sẽ thành “chú tôi là một nông trại”, sai nghĩa.',
          ),
        },
        {
          title: 'Have got: cùng nghĩa',
          text: `<b>Have got</b> cũng nghĩa là “có”, hay gặp khi nói chuyện, nhất là trong tiếng Anh Anh.
= S + have got / has got + O
O là tân ngữ, tức là vật được sở hữu.
> I’ve got a ticket. | Mình có một tấm vé.
> She’s got blue eyes. | Cô ấy có đôi mắt xanh.
Viết tắt: I’ve got, you’ve got, he’s got.
Hai câu này như nhau: I have a bike. = I’ve got a bike.
! He’ve got a bike. | He đi với has: He’s got a bike.`,
          check: ask(
            'Trong câu “He’s got a new phone.”, <b>’s</b> là viết tắt của từ nào?',
            'has',
            ['is', 'was', 'his'],
            'Sau ’s là got, nên đây là mẫu has got, nghĩa là “có”. He is got không phải là mẫu câu đúng. Hãy nhìn từ đứng sau: tính từ thì ’s là is, got thì ’s là has.',
          ),
        },
        {
          title: 'Phủ định: hai cách',
          text: `Mỗi kiểu có cách phủ định riêng, đừng trộn lẫn:
= S + don’t / doesn’t + have
= S + haven’t / hasn’t + got
> I don’t have a car. = I haven’t got a car. | Mình không có ô tô.
> She doesn’t have time. = She hasn’t got time. | Cô ấy không có thời gian.
Sau doesn’t, động từ trở về dạng gốc <b>have</b>.
! She doesn’t has time. | Đổi has thành have.
! I don’t have got a car. | Trộn hai kiểu: bỏ got.`,
          check: ask(
            'Câu nào đúng?',
            'He doesn’t have a job.',
            ['He doesn’t has a job.', 'He don’t have a job.', 'He doesn’t have got a job.'],
            'He dùng doesn’t, và sau doesn’t động từ trở về dạng gốc have. Doesn’t has là chia hai lần. Don’t không đi với he. Doesn’t và got thuộc hai kiểu khác nhau nên không trộn.',
          ),
        },
        {
          title: 'Câu hỏi: hai cách',
          text: `= Do / Does + S + have ... ? → Yes, S do / does.
= Have / Has + S + got ... ? → Yes, S have / has.
> Do you have a pen? Yes, I do. | Bạn có bút không? Có.
> Have you got a pen? Yes, I have. | Bạn có bút không? Có.
> Does he have a sister? No, he doesn’t. | Anh ấy có chị em gái không? Không.
Trả lời ngắn lặp lại đúng từ mở đầu câu hỏi, và không thêm got.
! Does she has a car? | Sau does dùng have.`,
          check: ask(
            '“Does Mai have a map?” Câu trả lời nào đúng?',
            'Yes, she does.',
            ['Yes, she is.', 'Yes, she do.', 'Yes, she have.'],
            'Câu hỏi mở đầu bằng does, nên câu trả lời ngắn lặp lại does. Is thuộc câu hỏi với be. She không đi với do hay have, vì he, she, it dùng does và has.',
          ),
        },
        {
          title: 'Have chỉ hoạt động',
          text: `Have còn dùng trong các cụm chỉ việc làm: <b>have breakfast</b> (ăn sáng), <b>have a shower</b> (tắm), <b>have fun</b> (vui chơi), <b>have a meeting</b> (họp).
Nghĩa này <b>không</b> dùng got:
> We have lunch at noon. | Chúng mình ăn trưa lúc mười hai giờ.
! I have got breakfast at seven every day. | Bỏ got: I have breakfast at seven every day.
Đói, khát, tuổi thì dùng be:
! I have thirsty. | Đúng: I am thirsty.`,
          check: ask(
            'Chọn câu dịch đúng: “Tôi ăn tối lúc bảy giờ mỗi ngày.”',
            'I have dinner at seven every day.',
            [
              'I have got dinner at seven every day.',
              'I am dinner at seven every day.',
              'I has dinner at seven every day.',
            ],
            'Have dinner nghĩa là “ăn tối”, chỉ một hoạt động lặp lại mỗi ngày, nên không thêm got. Have got chỉ dùng cho nghĩa sở hữu. I đi với have, không đi với has.',
          ),
        },
      ],
      story: {
        title: 'Trước giờ lên tàu',
        lines: [
          ['Lan: <b>Have you got</b> the tickets?', 'Lan: Bạn có vé không?'],
          ['Tom: Yes, I <b>have</b>. I<b>’ve got</b> two tickets.', 'Tom: Có. Mình có hai vé.'],
          [
            'Lan: Great. <b>Do we have</b> time for a drink?',
            'Lan: Tuyệt. Mình có thời gian uống nước không?',
          ],
          [
            'Tom: No, we <b>don’t</b>. The train leaves in two minutes.',
            'Tom: Không. Hai phút nữa tàu chạy.',
          ],
          ['Lan: Oh no! I <b>don’t have</b> my bag.', 'Lan: Ôi không! Mình không có túi đây.'],
          ['Tom: Don’t worry. Anna <b>has</b> it.', 'Tom: Đừng lo. Anna đang giữ nó.'],
        ],
        checks: [
          ask(
            'Lan hỏi “Have you got...?”. Vì sao Tom đáp “Yes, I <b>have</b>.” chứ không phải “Yes, I do.”?',
            'Vì câu trả lời ngắn lặp lại từ mở đầu câu hỏi là have',
            [
              'Vì Tom có hai tấm vé chứ không phải một',
              'Vì do chỉ dùng với he và she',
              'Vì have lịch sự hơn do',
            ],
            'Hỏi bằng have you got thì đáp bằng have, hỏi bằng do you have thì đáp bằng do. Ở câu dưới, Lan hỏi “Do we have time?” nên Tom đáp “No, we don’t.” Số vé không liên quan.',
          ),
          ask(
            'Câu nào cùng nghĩa với “Anna has it.”?',
            'Anna has got it.',
            ['Anna have got it.', 'Anna is got it.', 'Anna is it.'],
            'Khi nói về việc có một vật, has và has got thay nhau được. Anna là một người nên phải dùng has, không dùng have. Is got không phải mẫu câu chỉ sở hữu.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ a red bike.',
          'have',
          ['has', 'am', 'haves'],
          'I đi với have. Has chỉ dùng cho he, she, it hoặc một người, một vật. Am a red bike nghĩa là “tôi là chiếc xe đạp đỏ”, không hợp lý. Haves không tồn tại.',
        ),
        ask(
          'Nam ___ a big family.',
          'has',
          ['have', 'is', 'haves'],
          'Nam là một người, tương đương he, nên động từ là has. Quên đổi have thành has là lỗi thường gặp vì tiếng Việt không chia động từ. Is sẽ đổi nghĩa thành “là”.',
        ),
        ask(
          'Viết tắt của “They have got a dog.” là gì?',
          'They’ve got a dog.',
          ['They’s got a dog.', 'They’re got a dog.', 'Their got a dog.'],
          'They đi với have, viết tắt là they’ve. Dạng they’re là they are, không đi với got theo nghĩa “có”. Their nghĩa là “của họ” và không chứa động từ.',
        ),
        ask(
          'Đổi thành phủ định: “She has a car.”',
          'She doesn’t have a car.',
          ['She doesn’t has a car.', 'She don’t have a car.', 'She not has a car.'],
          'She dùng doesn’t và động từ trở về dạng gốc have. Doesn’t has bị chia hai lần. Don’t chỉ đi với I, you, we, they. Not đứng một mình trước has không tạo được phủ định.',
        ),
        ask(
          '___ you got a pen?',
          'Have',
          ['Do', 'Are', 'Has'],
          'Phía sau có got, nên câu hỏi thuộc kiểu have got, và you đi với have. Nếu dùng do thì phải nói “Do you have a pen?” không có got. Has chỉ đi với he, she, it.',
        ),
        ask(
          '___ your sister have a computer?',
          'Does',
          ['Has', 'Do', 'Is'],
          'Trong câu có have dạng gốc sau chủ ngữ, nên cần does đứng đầu. Your sister là một người, vì vậy không dùng do. Has chỉ mở đầu câu khi phía sau có got.',
        ),
        ask(
          '“Have they got a garden?” Câu trả lời nào đúng?',
          'No, they haven’t.',
          ['No, they aren’t.', 'No, they hasn’t.', 'No, they haven’t got.'],
          'Câu hỏi mở đầu bằng have, nên câu trả lời phủ định là haven’t và dừng ở đó, không thêm got. Aren’t thuộc câu hỏi với be. They không đi với hasn’t.',
        ),
        ask(
          'Phần nào sai trong câu: “My brother don’t have a phone.”',
          'don’t',
          ['My brother', 'have', 'a phone'],
          'My brother là một người nên trợ động từ phải là doesn’t: “My brother doesn’t have a phone.” Have ở dạng gốc sau doesn’t là đúng, vì vậy không đổi thành has.',
        ),
        ask(
          'Câu nào KHÔNG thể thêm got?',
          'We have breakfast at six every day.',
          ['We have a big kitchen.', 'We have two cats.', 'We have a new teacher.'],
          'Have breakfast là hoạt động ăn sáng, không phải sở hữu, nên không dùng have got. Nhà bếp, mèo, giáo viên đều là những thứ “có”, vì vậy ba câu kia nói have got được.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi đói.”',
          'I’m hungry.',
          ['I have hungry.', 'I’m hunger.', 'I hungry.'],
          'Hungry là tính từ, nên câu cần be: I’m hungry. Have đi với danh từ, không đi với tính từ. Hunger là danh từ “cơn đói”. Câu “I hungry” dịch từng chữ và không có động từ.',
        ),
        ask(
          'Câu nào trộn sai hai kiểu have và have got?',
          'Do you have got a map?',
          ['Do you have a map?', 'Have you got a map?', 'I haven’t got a map.'],
          'Do đi với have đứng một mình, còn got đi với have ở đầu câu hỏi. “Do you have got” trộn cả hai nên sai. Ba câu kia đều giữ đúng một kiểu.',
        ),
        ask(
          'Vì sao câu “Does he has a ticket?” sai?',
          'Vì sau does động từ phải ở dạng gốc have',
          ['Vì he phải đi với do', 'Vì câu hỏi có have phải có got', 'Vì ticket phải thêm -s'],
          'Does đã mang dấu hiệu của he, nên động từ chính trở về have: “Does he have a ticket?”. Dùng thêm has là chia hai lần. Got không bắt buộc trong câu hỏi kiểu do, does.',
        ),
        ask(
          'Điền hai từ: “My parents ___ a shop, but my aunt ___ a café.”',
          'have / has',
          ['has / have', 'have / have', 'has / has'],
          'My parents là hai người, tương đương they, nên dùng have. My aunt là một người, tương đương she, nên dùng has. Mỗi vế chia theo chủ ngữ riêng của nó.',
        ),
        ask(
          'Chọn câu dịch đúng: “Anh ấy không có chị em gái, nhưng có một em trai.”',
          'He hasn’t got a sister, but he has a brother.',
          [
            'He hasn’t a sister got, but he has a brother.',
            'He isn’t got a sister, but he has a brother.',
            'He haven’t got a sister, but he has a brother.',
          ],
          'Phủ định của has got là hasn’t got, và got đứng ngay trước tân ngữ a sister. He không đi với haven’t. Isn’t got không phải cách nói sở hữu.',
        ),
      ],
      tip: 'Do đi với have, have đi với got. Chọn một kiểu và giữ nguyên đến cuối câu.',
    },
    {
      id: 'imperatives',
      title: 'Câu mệnh lệnh',
      english: 'Imperatives',
      goal: 'Bạn bảo, nhờ, cấm và rủ người khác bằng câu bắt đầu với động từ.',
      cards: [
        {
          title: 'Bắt đầu bằng động từ',
          text: `Câu mệnh lệnh dùng để bảo, nhờ, hướng dẫn, chúc. Nó bắt đầu bằng <b>động từ nguyên dạng</b> (dạng trong từ điển, không thêm gì).
= V + ...
> Open your book. | Mở sách ra.
> Turn left here. | Rẽ trái ở đây.
> Have a nice day! | Chúc một ngày vui!
Tiếng Việt thêm “hãy, đi, nhé”, tiếng Anh không cần. Chủ ngữ you được hiểu ngầm.
! To open the door. | Bỏ to: Open the door.`,
          check: ask(
            'Bạn muốn bảo Minh ngồi xuống. Câu nào đúng?',
            'Sit down, Minh.',
            ['Sits down, Minh.', 'To sit down, Minh.', 'Sitting down, Minh.'],
            'Câu mệnh lệnh dùng động từ nguyên dạng: sit. Không thêm -s dù chỉ nói với một người, cũng không thêm to hay -ing. Tên người có thể đứng cuối, sau dấu phẩy.',
          ),
        },
        {
          title: 'Bảo đừng: don’t',
          text: `Muốn bảo ai đừng làm gì, đặt <b>don’t</b> trước động từ.
= Don’t + V + ...
> Don’t run. | Đừng chạy.
> Don’t touch the lights. | Đừng chạm vào đèn.
Trên biển báo hoặc khi nhấn mạnh, có thể viết đủ <b>Do not</b>. Từ <b>never</b> (đừng bao giờ) thì mạnh hơn:
> Never open this door. | Đừng bao giờ mở cửa này.
! No run here. | Trước động từ dùng don’t: Don’t run here.`,
          check: ask(
            'Chọn câu dịch đúng: “Đừng mở cửa sổ.”',
            'Don’t open the window.',
            ['Not open the window.', 'No open the window.', 'Doesn’t open the window.'],
            'Mệnh lệnh phủ định luôn dùng don’t trước động từ nguyên dạng, dù nói với một hay nhiều người. Not và no không đứng một mình trước động từ. Doesn’t cần chủ ngữ he, she, it.',
          ),
        },
        {
          title: 'Mệnh lệnh với be',
          text: `Khi sau đó là tính từ hoặc danh từ, câu phải có <b>be</b> nguyên dạng, không phải am, is, are.
= Be + tính từ / danh từ
= Don’t be + tính từ / danh từ
> Be careful. | Cẩn thận nhé.
> Be a good friend. | Hãy là một người bạn tốt.
> Don’t be late. | Đừng đến muộn.
! Are quiet! | Dùng be nguyên dạng: Be quiet!
! Don’t late. | Late là tính từ, cần be: Don’t be late.`,
          check: ask(
            '___ quiet, please. The baby is asleep.',
            'Be',
            ['Is', 'Are', 'Do'],
            'Quiet là tính từ nên câu mệnh lệnh cần be, và be giữ nguyên dạng. Is và are là dạng đã chia, phải có chủ ngữ. Do không đi trực tiếp với tính từ.',
          ),
        },
        {
          title: 'Nói cho lịch sự, rủ rê',
          text: `Thêm <b>please</b> ở đầu hoặc cuối câu để nhẹ nhàng hơn. Ở cuối thì có dấu phẩy phía trước.
> Please wait here. | Xin đợi ở đây.
> Help me, please. | Giúp mình với.
Muốn rủ “chúng ta hãy...”, dùng <b>let’s</b> (let us):
= Let’s + V
= Let’s not + V
> Let’s go home. | Mình về nhà đi.
> Let’s not wait. | Mình đừng đợi nữa.
! Let’s to go. | Sau let’s không có to.`,
          check: ask(
            'Chọn câu dịch đúng: “Chúng ta ăn trưa đi.”',
            'Let’s have lunch.',
            ['Let’s to have lunch.', 'Let’s having lunch.', 'We let’s have lunch.'],
            'Let’s đi thẳng với động từ nguyên dạng: have lunch. Không thêm to hay -ing. Let’s đã chứa us (chúng ta) nên cũng không đặt we ở phía trước.',
          ),
        },
        {
          title: 'Dễ nhầm và lỗi hay gặp',
          text: `So sánh câu kể và câu mệnh lệnh:
> You close the shop at nine. | Bạn đóng cửa hàng lúc chín giờ. (kể)
> Close the shop at nine. | Đóng cửa hàng lúc chín giờ nhé. (bảo)
Mệnh lệnh có thể nghe cộc với người lạ. Thêm please hoặc dùng câu hỏi với can, bạn sẽ học ở phần C.
Chỉ có một dạng cho mọi người nghe:
! Anna, comes here! | Không thêm -s: Anna, come here!
! Let’s don’t go. | Tiếng Anh chuẩn: Let’s not go.`,
          check: ask(
            'Phần nào sai trong câu: “Tom, waits for me at the gate, please.”',
            'waits',
            ['for me', 'at the gate', 'please'],
            'Tom là người được gọi, không phải chủ ngữ của câu, nên động từ mệnh lệnh giữ nguyên dạng: wait. Nhiều người thấy tên một người liền thêm -s. Please ở cuối, sau dấu phẩy, là đúng.',
          ),
        },
      ],
      story: {
        title: 'Lên vòng quay',
        lines: [
          ['<b>Show</b> me your ticket, please.', 'Cho tôi xem vé của bạn.'],
          ['<b>Sit</b> here and <b>close</b> the door.', 'Ngồi đây và đóng cửa lại.'],
          ['<b>Don’t stand</b> up.', 'Đừng đứng lên.'],
          ['<b>Be</b> careful with your phone.', 'Cẩn thận điện thoại nhé.'],
          ['<b>Don’t be</b> afraid.', 'Đừng sợ.'],
          ['Nam, look! <b>Let’s take</b> a photo.', 'Nam, nhìn kìa! Mình chụp ảnh đi.'],
        ],
        checks: [
          ask(
            'Vì sao viết “Don’t <b>be</b> afraid” mà không viết “Don’t afraid”?',
            'Vì afraid là tính từ, nên câu cần động từ be',
            [
              'Vì be làm câu lịch sự hơn',
              'Vì afraid là danh từ số ít',
              'Vì câu có don’t nào cũng phải có be',
            ],
            'Don’t phải đi với một động từ. Afraid (sợ) là tính từ nên cần be nguyên dạng. Trong “Don’t stand up.” đã có động từ stand, vì vậy câu đó không cần be.',
          ),
          ask(
            'Câu “Let’s take a photo.” khác “Take a photo.” thế nào?',
            'Let’s rủ cả người nói cùng làm, câu kia chỉ bảo người nghe',
            [
              'Let’s là câu hỏi, câu kia là câu kể',
              'Let’s nói về một mình người nói',
              'Hai câu hoàn toàn giống nhau',
            ],
            'Let’s là let us, gồm cả người nói và người nghe, nên là lời rủ. “Take a photo.” chỉ có chủ ngữ ngầm là you, nên là lời bảo hoặc nhờ người nghe làm.',
          ),
        ],
      },
      practice: [
        ask(
          '___ the door, please. It’s cold.',
          'Close',
          ['Closes', 'To close', 'Closing'],
          'Có please và không có chủ ngữ, nên đây là câu mệnh lệnh và dùng động từ nguyên dạng close. Closes cần chủ ngữ he, she, it. To close và closing không mở đầu lời nhờ được.',
        ),
        ask(
          '___ eat that cake. It’s old.',
          'Don’t',
          ['Doesn’t', 'Not', 'Isn’t'],
          'Bánh đã cũ nên người nói bảo đừng ăn. Mệnh lệnh phủ định luôn dùng don’t trước động từ. Doesn’t cần chủ ngữ, not không đứng một mình, còn isn’t không đi với eat.',
        ),
        ask(
          'Trời đẹp, bạn rủ các bạn đi bộ. Câu nào đúng?',
          'Let’s walk.',
          ['Let’s walks.', 'Let’s to walk.', 'Let’s walking.'],
          'Sau let’s là động từ nguyên dạng, không thêm -s, to hay -ing. Let’s nghĩa là “chúng ta hãy”, dùng để rủ người khác cùng làm.',
        ),
        ask(
          '___ kind to your little brother.',
          'Be',
          ['Are', 'Is', 'Have'],
          'Kind (tốt bụng) là tính từ, nên câu mệnh lệnh cần be nguyên dạng. Are và is là dạng đã chia theo chủ ngữ. Have đi với danh từ, không đi với tính từ.',
        ),
        ask(
          'Câu nào là lời nhờ lịch sự và đúng ngữ pháp?',
          'Please help me.',
          ['Please to help me.', 'Please helps me.', 'You please helping me.'],
          'Please đứng trước động từ nguyên dạng: please help me. Không thêm to hay -s. Helping đứng sau you mà không có be thì không thành câu.',
        ),
        ask(
          'Phần nào sai trong câu: “Don’t late for school, Mai.”',
          'Thiếu be trước late',
          ['Phải đổi don’t thành doesn’t', 'Phải bỏ for', 'Phải đổi late thành lately'],
          'Late là tính từ, nên sau don’t cần be: “Don’t be late for school, Mai.” Mai là người được gọi, vì vậy vẫn dùng don’t. Late for school là cụm đúng, còn lately nghĩa là “gần đây”.',
        ),
        ask(
          'Đổi thành mệnh lệnh phủ định: “Open the box.”',
          'Don’t open the box.',
          ['Open not the box.', 'Don’t opens the box.', 'Don’t to open the box.'],
          'Chỉ cần đặt don’t trước động từ và giữ nguyên phần còn lại. Đặt not sau động từ thường là sai trong tiếng Anh ngày nay. Sau don’t không thêm -s hay to.',
        ),
        ask(
          'Chọn câu dịch đúng: “Đừng buồn.”',
          'Don’t be sad.',
          ['Don’t sad.', 'Don’t are sad.', 'No sad.'],
          'Sad là tính từ nên cần be nguyên dạng sau don’t. “Don’t sad” là dịch từng chữ và thiếu động từ. Are là dạng đã chia, không đứng sau don’t.',
        ),
        ask(
          'Câu nào là câu mệnh lệnh?',
          'Write your name here.',
          ['You write your name here.', 'She writes her name here.', 'Do you write your name here?'],
          'Câu mệnh lệnh bắt đầu thẳng bằng động từ nguyên dạng và không nêu chủ ngữ. Hai câu có you, she đứng đầu là câu kể. Câu có do you là câu hỏi.',
        ),
        ask(
          'Bạn không muốn cả nhóm đi taxi. Câu nào đúng?',
          'Let’s not take a taxi.',
          ['Let’s no take a taxi.', 'Not let’s take a taxi.', 'Let’s not to take a taxi.'],
          'Phủ định của let’s là let’s not, theo sau là động từ nguyên dạng. No không đứng trước động từ. Not cũng không đứng trước let’s, và sau not không có to.',
        ),
        ask(
          'Phần nào sai trong câu: “Lan, brings your coat, please.”',
          'brings',
          ['your', 'coat', 'please'],
          'Đây là lời nhờ Lan, không phải câu kể về Lan, nên dùng động từ nguyên dạng bring. Dấu phẩy sau tên cho biết Lan là người được gọi. Your coat và please đều đúng.',
        ),
        ask(
          'Vì sao câu “Is careful!” sai khi muốn dặn ai đó cẩn thận?',
          'Vì mệnh lệnh dùng be nguyên dạng, không dùng is',
          [
            'Vì careful phải đổi thành carefully',
            'Vì phải thêm to trước is',
            'Vì câu mệnh lệnh không đi với tính từ',
          ],
          'Câu đúng là “Be careful!”. Mệnh lệnh luôn dùng dạng nguyên của động từ, và dạng nguyên của is là be. Tính từ careful đứng sau be là đúng, không cần đổi thành trạng từ.',
        ),
        ask(
          'Biển cấm ở cổng công viên: “___ here.”',
          'Do not park',
          ['Do not parking', 'Does not park', 'Not to parks'],
          'Biển cấm thường viết đủ do not và theo sau là động từ nguyên dạng park (đỗ xe). Sau do not không thêm -ing. Does not cần chủ ngữ he, she, it, mà mệnh lệnh không có.',
        ),
        ask(
          'Tom nói với bạn: “I’m tired. ___ home.” Tom muốn cả hai cùng về. Điền gì?',
          'Let’s go',
          ['Don’t go', 'Let’s going', 'We going'],
          'Tom mệt và muốn cả hai cùng về, nên cần lời rủ let’s cộng động từ nguyên dạng go. Don’t go là bảo đừng đi, ngược ý. “We going” thiếu be nên không thành câu.',
        ),
      ],
      tip: 'Bảo thì V, cấm thì Don’t + V, rủ thì Let’s + V. Gặp tính từ thì thêm be.',
    },
  ],
});
