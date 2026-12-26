/* B.V: Quá khứ đơn */
defineChapter('tenses', {
  id: 'past',
  title: 'Quá khứ đơn',
  blurb: 'Việc đã xong, đuôi ed và động từ bất quy tắc.',
  lessons: [
    {
      id: 'past-be',
      title: 'Was và were',
      english: 'Past simple: be',
      goal: 'Bạn dùng đúng was, were để nói ai đó đã ở đâu, là gì hoặc như thế nào trong quá khứ.',
      cards: [
        {
          title: 'Be cũng có quá khứ',
          text: `Tiếng Việt nói “Hôm qua tôi mệt”, chỉ cần từ hôm qua là đủ. Tiếng Anh phải đổi cả động từ be: am, is thành <b>was</b>, are thành <b>were</b>.
> I am tired today. | Hôm nay tôi mệt.
> I was tired yesterday. | Hôm qua tôi mệt.
! I am tired yesterday. | Yesterday là quá khứ nên am phải đổi thành was.
! I tired yesterday. | Thiếu be. Tính từ tired không tự làm động từ được.`,
          check: ask(
            'Lan ___ sick yesterday.',
            'was',
            ['is', 'be', 'did'],
            'Yesterday cho biết chuyện đã qua, còn sick là tính từ nên câu cần be ở quá khứ: was. Is chỉ nói về hiện tại. Did không đi thẳng với tính từ.',
          ),
        },
        {
          title: 'Chia was hay were',
          text: `Quá khứ của be chỉ có hai dạng, chọn theo chủ ngữ (S).
= S + was / were + danh từ, tính từ hoặc nơi chốn
# Chủ ngữ | Be quá khứ
# I, he, she, it | was
# you, we, they | were
> My parents were at home. | Bố mẹ tôi đã ở nhà.
> The food was cheap. | Đồ ăn đã rất rẻ.
Khác với hiện tại, I dùng chung dạng was với he, she, it.`,
          check: ask(
            'My friends ___ at the park last night.',
            'were',
            ['was', 'are', 'did'],
            'Chủ ngữ my friends là nhiều người (they), và last night là quá khứ, nên dùng were. Was chỉ dành cho I hoặc một người, một vật. Are sai vì nói về hiện tại.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Be tự làm phủ định và câu hỏi, không cần thêm từ nào khác.
= S + was / were + not (wasn’t, weren’t)
= Was / Were + S + ...?
= Từ để hỏi + was / were + S + ...?
> She wasn’t at school. | Cô ấy không có ở trường.
> Were you busy? Yes, I was. | Bạn có bận không? Có.
> Where were they? | Họ đã ở đâu?
! Did you were busy? | Be không đi với did. Đảo were lên trước: Were you busy?`,
          check: ask(
            'Chọn câu hỏi đúng cho câu “They were late.”',
            'Were they late?',
            ['Did they late?', 'Was they late?', 'Did they were late?'],
            'Câu có be thì chỉ cần đưa were lên trước chủ ngữ they. Did không dùng cùng be, nên hai câu bắt đầu bằng did đều sai. They cũng không đi với was.',
          ),
        },
        {
          title: 'Khi nào dùng',
          text: `Dùng was, were khi trạng thái thuộc về một lúc <b>đã qua</b>. Dấu hiệu:
- yesterday, yesterday morning
- last night, last week, last year
- two days ago, an hour ago (ago đứng sau khoảng thời gian)
- in 2010, when I was a child
> Tom was here ten minutes ago. | Mười phút trước Tom ở đây.
> There were many people at the party. | Có nhiều người ở bữa tiệc.
There was đi với một vật hoặc danh từ không đếm được, there were đi với số nhiều.`,
          check: ask(
            'There ___ two tickets on the table an hour ago.',
            'were',
            ['was', 'are', 'had'],
            'Two tickets là số nhiều nên there đi với were. An hour ago là quá khứ nên không dùng are. Had không đi với there để nói “có”, đó là lỗi dịch từng chữ.',
          ),
        },
        {
          title: 'Những chỗ dễ sai',
          text: `Vài ý tiếng Việt không có “là” hoặc “thì” nhưng tiếng Anh vẫn cần be.
> I was born in 2005. | Tôi sinh năm 2005.
> She was ten years old then. | Lúc đó cô ấy mười tuổi.
> We were hungry. | Chúng tôi đã đói.
! I am born in 2005. | Việc sinh ra đã qua, luôn dùng was, were born.
! She had ten years old. | Tuổi đi với be, không đi với have.
! I was go home. | Was không đứng trước động từ nguyên mẫu. Bài sau bạn sẽ học cách nói hành động.`,
          check: ask(
            'Chọn câu đúng để nói “Tôi sinh ở Đà Nẵng”.',
            'I was born in Da Nang.',
            ['I am born in Da Nang.', 'I born in Da Nang.', 'I did born in Da Nang.'],
            'Việc sinh ra thuộc về quá khứ nên phải có was: I was born. Am born dùng nhầm hiện tại, còn I born thiếu hẳn be vì dịch theo tiếng Việt.',
          ),
        },
      ],
      story: {
        title: 'Đêm khai mạc',
        lines: [
          ['Last night <b>was</b> the first night of the funfair.', 'Tối qua là đêm đầu tiên của hội chợ.'],
          ['My sister and I <b>were</b> there at seven.', 'Chị tôi và tôi có mặt ở đó lúc bảy giờ.'],
          [
            'The lights <b>were</b> beautiful, but the music <b>was</b> too loud.',
            'Đèn rất đẹp, nhưng nhạc quá to.',
          ],
          ['There <b>weren’t</b> many people at the big wheel.', 'Không có nhiều người ở vòng quay lớn.'],
          ['“<b>Were</b> you afraid?” my mother asked us.', '“Các con có sợ không?” mẹ hỏi chúng tôi.'],
          ['“No, we <b>weren’t</b>. It <b>was</b> fun!”', '“Không ạ. Vui lắm!”'],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng were chứ không dùng was?',
            'Chủ ngữ my sister and I là hai người',
            ['Vì có số seven', 'Vì I luôn đi với were', 'Vì there là số nhiều'],
            'My sister and I gộp lại là we, tức nhiều người, nên be chia thành were. Nếu chỉ có I thì phải nói I was. Số giờ seven không ảnh hưởng đến cách chia động từ.',
          ),
          ask(
            'Nếu đổi the lights thành the light, câu thứ ba bắt đầu thế nào?',
            'The light was beautiful',
            ['The light were beautiful', 'The light is been beautiful', 'The light did beautiful'],
            'The light là một vật (it) nên were phải đổi thành was. Chuyện vẫn diễn ra tối qua nên động từ vẫn ở quá khứ. Did không đi thẳng với tính từ beautiful.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ at the hospital yesterday morning.',
          'was',
          ['were', 'am', 'be'],
          'Yesterday morning là quá khứ và chủ ngữ là I nên dùng was. Were đi với you, we, they. Am chỉ đúng khi nói về lúc này.',
        ),
        ask(
          'You ___ very kind to me last week.',
          'were',
          ['was', 'are', 'did'],
          'You luôn đi với were ở quá khứ, dù chỉ nói với một người. Last week loại are. Was là dạng dành cho I, he, she, it.',
        ),
        ask(
          'Câu phủ định của “The shop was open.” là gì?',
          'The shop wasn’t open.',
          ['The shop didn’t open.', 'The shop didn’t was open.', 'The shop weren’t open.'],
          'Open ở đây là tính từ đứng sau was, nên chỉ cần thêm not vào was. “Didn’t open” là câu phủ định của hành động mở cửa, không phải của was open.',
        ),
        ask(
          '___ the test difficult?',
          'Was',
          ['Were', 'Did', 'Does'],
          'Difficult là tính từ nên câu hỏi dùng be. The test là một thứ nên chọn Was. Did và does cần một động từ chỉ hành động theo sau, mà câu này không có.',
        ),
        ask(
          '“Were you at home last night?” Chọn câu trả lời ngắn đúng.',
          'No, I wasn’t.',
          ['No, I weren’t.', 'No, I didn’t.', 'No, I’m not.'],
          'Người ta hỏi you, bạn trả lời bằng I, và I đi với was, nên có I wasn’t. Didn’t không trả lời cho câu hỏi dùng be. I’m not là hiện tại.',
        ),
        ask(
          'Phần nào sai trong câu: “My brother and my father was at work two days ago.”?',
          'was',
          ['and', 'at work', 'two days ago'],
          'Chủ ngữ gồm hai người, my brother and my father, nên phải dùng were. Từ father đứng sát động từ dễ làm bạn tưởng chủ ngữ là một người.',
        ),
        ask(
          'Chọn câu dịch đúng: “Hai tiếng trước Mai ở đây.”',
          'Mai was here two hours ago.',
          ['Mai is here two hours ago.', 'Mai was here ago two hours.', 'Mai here two hours ago.'],
          'Ago đứng sau two hours, và chuyện đã qua nên cần was. Câu “Mai here” thiếu be vì dịch từng chữ, còn is không hợp với mốc quá khứ.',
        ),
        ask(
          'Where ___ your parents last Sunday?',
          'were',
          ['was', 'did', 'are'],
          'Your parents là hai người nên be quá khứ là were, đứng ngay sau từ để hỏi where. Did thiếu động từ hành động phía sau. Last Sunday loại are.',
        ),
        ask(
          'There ___ some water in the bottle this morning. Now it is empty.',
          'was',
          ['were', 'is', 'had'],
          'Water là danh từ không đếm được nên there đi với was. Câu sau nói bây giờ chai đã hết nước, vì vậy câu đầu là quá khứ, không dùng is.',
        ),
        ask(
          'Tìm câu SAI.',
          'We was late for school.',
          ['We were late for school.', 'She was late for school.', 'Were they late for school?'],
          'We là nhiều người nên phải dùng were, câu “We was” chia sai. Ba câu còn lại ghép đúng: we were, she was, và were đứng trước they trong câu hỏi.',
        ),
        ask(
          'Chọn câu dịch đúng: “Năm ngoái em tôi năm tuổi.”',
          'My brother was five years old last year.',
          [
            'My brother had five years old last year.',
            'My brother is five years old last year.',
            'My brother five years old last year.',
          ],
          'Tuổi trong tiếng Anh đi với be, và last year là quá khứ nên dùng was. Had là lỗi dịch chữ “có”. Câu cuối cùng thiếu động từ nên không thành câu.',
        ),
        ask(
          'The rooms ___ clean, but the bathroom ___ dirty. We left that hotel last Monday.',
          'were / was',
          ['was / were', 'are / was', 'were / were'],
          'The rooms là số nhiều nên đi với were, the bathroom là một phòng nên đi với was. Họ đã rời khách sạn từ thứ Hai, cả hai chỗ đều là quá khứ.',
        ),
        ask(
          'Vì sao câu “Did you were tired?” sai?',
          'Be tự đảo lên trước chủ ngữ, không dùng did',
          ['Vì you phải đi với was', 'Vì tired phải đổi thành tire', 'Vì did phải đứng cuối câu'],
          'Were là be, mà be tự làm câu hỏi bằng cách đổi chỗ với chủ ngữ: Were you tired? Did chỉ giúp các động từ khác. You đi với were là đúng.',
        ),
        ask(
          'Câu hỏi nào hợp với câu trả lời “It was great, thanks.”?',
          'How was your trip?',
          ['How is your trip?', 'How did your trip?', 'How were your trip?'],
          'Câu trả lời dùng was nên câu hỏi cũng ở quá khứ, và your trip là một chuyến đi nên chọn was. “How did your trip” thiếu động từ, còn were dành cho số nhiều.',
        ),
      ],
      tip: 'I, he, she, it thì was; you, we, they thì were.',
    },
    {
      id: 'past-regular',
      title: 'Động từ thêm -ed và did',
      english: 'Past simple: regular verbs',
      goal: 'Bạn kể được hành động đã xong bằng động từ có -ed, và dùng did để phủ định, đặt câu hỏi.',
      cards: [
        {
          title: 'Việc đã xong trong quá khứ',
          text: `Thì quá khứ đơn nói về việc <b>đã xảy ra và đã xong</b> ở một lúc trong quá khứ. Tiếng Việt thêm “đã” hoặc không thêm gì, tiếng Anh phải đổi động từ. Đa số động từ thêm -ed, gọi là động từ có quy tắc.
= S + V-ed (mọi chủ ngữ dùng chung một dạng)
> I cooked dinner last night. | Tối qua tôi nấu bữa tối.
> She worked on Sunday. | Cô ấy đã làm việc hôm Chủ nhật.
! I cook dinner last night. | Có last night thì cook phải thành cooked.`,
          check: ask(
            'We ___ TV last night.',
            'watched',
            ['watch', 'are watch', 'watches'],
            'Last night là lúc đã qua nên watch thêm -ed. Người Việt hay để nguyên watch vì đã có “tối qua”, nhưng tiếng Anh vẫn bắt buộc đổi động từ.',
          ),
        },
        {
          title: 'Viết -ed cho đúng',
          text: `Cách viết phụ thuộc vào chữ cuối của động từ.
# Động từ | Cách thêm | Ví dụ
# thường | + ed | work, worked
# có e cuối | + d | live, lived
# phụ âm + y | y thành ied | study, studied
# nguyên âm + y | + ed | play, played
# 1 nguyên âm + 1 phụ âm, nhấn cuối | gấp đôi | stop, stopped
- Không gấp đôi w, x, y: show, showed; fix, fixed.
- Âm cuối không nhấn thì không gấp đôi: visit, visited.`,
          check: ask(
            'Dạng quá khứ của study viết thế nào?',
            'studied',
            ['studyed', 'studed', 'studyied'],
            'Trước y là phụ âm d nên y đổi thành i rồi thêm -ed: studied. Chỉ khi trước y là nguyên âm, như play, ta mới giữ y và viết played.',
          ),
        },
        {
          title: 'Phủ định với didn’t',
          text: `Muốn nói “đã không làm”, dùng <b>didn’t</b> (did not) cho mọi chủ ngữ. Did đã mang nghĩa quá khứ nên động từ (V) sau nó trở về nguyên mẫu, tức là dạng gốc không có -ed.
= S + didn’t + V nguyên mẫu
> She didn’t call me. | Cô ấy đã không gọi cho tôi.
> We didn’t want coffee. | Chúng tôi đã không muốn cà phê.
! She didn’t called me. | Báo quá khứ hai lần. Bỏ -ed: didn’t call.
! She no called me. | Tiếng Anh không dùng no để phủ định động từ.`,
          check: ask(
            'Tom ___ the door last night.',
            'didn’t close',
            ['didn’t closed', 'doesn’t closed', 'wasn’t close'],
            'Sau didn’t là động từ nguyên mẫu close. “Didn’t closed” báo quá khứ hai lần. Close ở đây là hành động đóng cửa nên không dùng wasn’t.',
          ),
        },
        {
          title: 'Câu hỏi với did',
          text: `Đưa did lên trước chủ ngữ, động từ cũng về nguyên mẫu. Trả lời ngắn bằng did hoặc didn’t.
= Did + S + V nguyên mẫu?
= Từ để hỏi + did + S + V nguyên mẫu?
> Did you enjoy the show? Yes, I did. | Bạn có thích buổi diễn không? Có.
> When did they arrive? | Họ đến khi nào?
! When they arrived? | Thiếu did. Câu hỏi đúng là When did they arrive?`,
          check: ask(
            'Where ___ last summer?',
            'did you travel',
            ['you traveled', 'did you traveled', 'were you travel'],
            'Sau where cần did, rồi chủ ngữ you, rồi động từ nguyên mẫu travel. “You traveled” giữ trật tự câu kể. “Did you traveled” thừa -ed vì did đã báo quá khứ.',
          ),
        },
        {
          title: 'Dấu hiệu và lỗi hay gặp',
          text: `Quá khứ đơn đi với thời điểm đã kết thúc: yesterday, last week, three days ago, in 2015. Nó cũng dùng cho chuỗi việc xảy ra lần lượt và thói quen đã qua.
> He opened the door and turned on the light. | Anh ấy mở cửa rồi bật đèn.
> We walked to school every day in 2015. | Năm 2015 ngày nào chúng tôi cũng đi bộ đến trường.
! I was watch TV. | Hành động không cần was: I watched TV.
! Did you tired? | Tired là tính từ nên dùng be: Were you tired?`,
          check: ask(
            'Câu nào đúng?',
            'They walked home and cooked dinner.',
            [
              'They were walk home and cooked dinner.',
              'They walked home and cook dinner last night.',
              'They did walked home and cooked dinner.',
            ],
            'Hai việc xảy ra lần lượt trong quá khứ nên cả walk và cook đều thêm -ed. Không ghép were hay did vào trước, vì -ed đã đủ để báo quá khứ.',
          ),
        },
      ],
      story: {
        title: 'Chiếc ví ở quầy vé',
        lines: [
          [
            'Yesterday Nam <b>visited</b> the funfair with his friends.',
            'Hôm qua Nam đến hội chợ cùng các bạn.',
          ],
          ['They <b>stopped</b> at the ticket desk at eight.', 'Họ dừng ở quầy vé lúc tám giờ.'],
          [
            'Nam <b>opened</b> his bag, but his wallet wasn’t there.',
            'Nam mở túi ra nhưng ví không có ở đó.',
          ],
          [
            '“<b>Did</b> you <b>drop</b> it on the bus?” Anna <b>asked</b>.',
            '“Bạn có đánh rơi nó trên xe buýt không?” Anna hỏi.',
          ],
          ['“No, I <b>didn’t use</b> it on the bus.”', '“Không, mình không dùng đến ví trên xe buýt.”'],
          [
            'Then a woman <b>smiled</b> and <b>showed</b> him the wallet.',
            'Rồi một phụ nữ mỉm cười và cho cậu xem chiếc ví.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu Anna hỏi dùng drop mà không dùng dropped?',
            'Vì did đã báo quá khứ, động từ sau nó về nguyên mẫu',
            ['Vì việc này chưa kết thúc', 'Vì drop không có dạng thêm -ed', 'Vì chủ ngữ là you'],
            'Trong câu hỏi, did gánh phần quá khứ nên động từ chính trở về dạng gốc drop. Drop vẫn có dạng dropped, nhưng chỉ dùng trong câu kể không có did.',
          ),
          ask(
            'Nếu đổi câu thứ hai sang phủ định, phần động từ là gì?',
            'didn’t stop',
            ['didn’t stopped', 'weren’t stop', 'don’t stopped'],
            'Stopped là hành động ở quá khứ, nên phủ định bằng didn’t và động từ về dạng gốc stop. Weren’t không đi với động từ nguyên mẫu, còn don’t thuộc về hiện tại.',
          ),
        ],
      },
      practice: [
        ask(
          'She ___ her grandmother last weekend.',
          'visited',
          ['visits', 'visitted', 'was visit'],
          'Last weekend là quá khứ nên cần visited. Visit nhấn ở âm đầu nên không gấp đôi t. “Was visit” thừa was, vì động từ hành động tự thêm -ed.',
        ),
        ask(
          'Dạng quá khứ của stop viết thế nào?',
          'stopped',
          ['stoped', 'stopd', 'stopied'],
          'Stop là từ một âm tiết, cuối từ có một nguyên âm o và một phụ âm p, nên gấp đôi p rồi thêm -ed. “Stoped” thiếu một chữ p.',
        ),
        ask(
          'I ___ my homework yesterday, so the teacher was angry.',
          'didn’t finish',
          ['didn’t finished', 'don’t finish', 'wasn’t finish'],
          'Yesterday cần didn’t, và động từ sau đó giữ nguyên mẫu finish. Don’t là hiện tại. Wasn’t không đứng trước động từ nguyên mẫu.',
        ),
        ask(
          '___ you phone Lan last night?',
          'Did',
          ['Were', 'Do', 'Was'],
          'Phone ở đây là hành động gọi điện, đứng ở nguyên mẫu, nên câu hỏi quá khứ dùng Did. Were và was dành cho câu có tính từ, danh từ, nơi chốn. Do không hợp với last night.',
        ),
        ask(
          '“Did Minh like the film?” Chọn câu trả lời ngắn đúng.',
          'Yes, he did.',
          ['Yes, he liked.', 'Yes, he was.', 'Yes, he does.'],
          'Câu hỏi bắt đầu bằng did thì câu trả lời ngắn lặp lại did. “He liked” thiếu tân ngữ nên không đứng riêng được, còn does thuộc về hiện tại.',
        ),
        ask(
          'Hôm qua Nam không giúp mẹ. Phần nào sai trong câu: “Nam didn’t helped his mother yesterday.”?',
          'helped',
          ['didn’t', 'his mother', 'yesterday'],
          'Didn’t đã mang nghĩa quá khứ nên sau nó phải là help. Thêm -ed nữa là báo quá khứ hai lần. Yesterday đứng cuối câu hoàn toàn đúng.',
        ),
        ask(
          'Từ nào viết ĐÚNG?',
          'enjoyed',
          ['enjoied', 'plaied', 'tryed'],
          'Trước y của enjoy là nguyên âm o nên giữ y và thêm -ed. Play cũng vậy: played. Riêng try có phụ âm r trước y nên phải viết tried.',
        ),
        ask(
          'Câu hỏi đúng của “They moved to Hue in 2019.” là gì?',
          'When did they move to Hue?',
          ['When they moved to Hue?', 'When did they moved to Hue?', 'When were they move to Hue?'],
          'Câu hỏi có did đứng trước chủ ngữ they, và moved trở về move. Câu giữ nguyên “they moved” thiếu did. Were không đi với động từ nguyên mẫu.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tháng trước họ không đi làm bằng xe buýt.”',
          'They didn’t travel to work by bus last month.',
          [
            'They don’t travel to work by bus last month.',
            'They not traveled to work by bus last month.',
            'They weren’t travel to work by bus last month.',
          ],
          'Last month là quá khứ nên phủ định bằng didn’t, sau đó là travel nguyên mẫu. Not không đứng một mình trước động từ, và weren’t không ghép với travel.',
        ),
        ask(
          'Last night Mai ___ the kitchen and ___ her hands.',
          'cleaned / washed',
          ['cleaned / wash', 'clean / washed', 'was clean / washed'],
          'Hai hành động nối bằng and cùng xảy ra tối qua, nên cả hai động từ đều thêm -ed. Chỉ đổi một động từ thì câu bị lệch thời gian.',
        ),
        ask(
          '___ the children tired after the party?',
          'Were',
          ['Did', 'Was', 'Do'],
          'Tired là tính từ, câu không có hành động, nên phải hỏi bằng be. The children là số nhiều nên dùng Were. Did cần một động từ nguyên mẫu đi kèm.',
        ),
        ask(
          'Tìm câu SAI.',
          'I was play football on Sunday.',
          [
            'I played football on Sunday.',
            'I didn’t play football on Sunday.',
            'Did you play football on Sunday?',
          ],
          'Play là hành động nên quá khứ là played, không ghép was với động từ nguyên mẫu. Hai câu có did đều đúng vì động từ sau did giữ dạng gốc play.',
        ),
        ask(
          'Vì sao trong câu “He planned the trip.” từ plan viết gấp đôi n?',
          'Vì cuối từ là một nguyên âm và một phụ âm, âm được nhấn',
          ['Vì chủ ngữ là he', 'Vì mọi động từ kết thúc bằng n đều gấp đôi', 'Vì trip cũng có p ở cuối'],
          'Plan có một âm tiết, kết thúc bằng một nguyên âm a và một phụ âm n, nên gấp đôi n. Clean có hai nguyên âm đứng liền nên chỉ viết cleaned.',
        ),
        ask(
          'Lan: “I ___ you at nine, but you ___ the phone.”',
          'called / didn’t answer',
          ['called / didn’t answered', 'call / didn’t answered', 'was call / not answered'],
          'Việc gọi đã xong nên dùng called. Vế sau phủ định cần didn’t và động từ nguyên mẫu answer. “Didn’t answered” báo quá khứ hai lần.',
        ),
      ],
      tip: 'Đã có did thì động từ sau bỏ -ed.',
    },
    {
      id: 'ed-pronunciation',
      title: 'Phát âm đuôi ed',
      english: 'Pronouncing -ed',
      goal: 'Bạn đọc đúng đuôi -ed theo âm cuối của động từ: /t/, /d/ hoặc /ɪd/.',
      cards: [
        {
          title: 'Ba cách đọc -ed',
          text: `Chữ -ed luôn viết giống nhau nhưng có ba cách đọc. Giống như -s, ta dựa vào <b>âm cuối</b> của động từ gốc.
= âm cuối của V → /t/, /d/ hoặc /ɪd/
# Đọc là | Ví dụ
# /t/ | worked, stopped
# /d/ | played, opened
# /ɪd/ | wanted, needed
Phần lớn động từ <b>không</b> thêm âm tiết: worked chỉ có một âm tiết.`,
          check: ask(
            'Worked có mấy âm tiết?',
            'Một',
            ['Hai', 'Ba', 'Tùy chủ ngữ'],
            'Work kết thúc bằng /k/ nên -ed chỉ đọc là /t/, không tạo thêm âm tiết. Đọc thành “guốc-kịt” với hai âm tiết là lỗi rất phổ biến.',
          ),
        },
        {
          title: 'Đọc /ɪd/ sau /t/ và /d/',
          text: `Đây là trường hợp duy nhất có thêm âm tiết. Âm cuối đã là /t/ hoặc /d/ nên phải chen thêm nguyên âm mới nghe ra đuôi.
= /t/, /d/ + ed → /ɪd/
# Âm cuối | Ví dụ
# /t/ | wanted, visited, started
# /d/ | needed, decided, added
> We visited Hue. | Chúng tôi đã thăm Huế.
> I needed help. | Tôi đã cần giúp đỡ.`,
          check: ask(
            'Từ nào có đuôi -ed đọc là /ɪd/?',
            'started',
            ['helped', 'cleaned', 'watched'],
            'Start kết thúc bằng /t/ nên -ed đọc là /ɪd/. Help và watch kết thúc bằng /p/, /tʃ/ nên đọc /t/. Clean kết thúc bằng /n/ nên đọc /d/.',
          ),
        },
        {
          title: 'Đọc /t/ sau âm không rung',
          text: `Sau âm vô thanh, tức là âm không làm cổ họng rung, -ed đọc là /t/.
= /p/, /k/, /f/, /s/, /ʃ/, /tʃ/, /θ/ + ed → /t/
# Âm cuối | Ví dụ
# /p/, /k/ | stopped, looked
# /f/, /s/ | laughed, missed
# /ʃ/, /tʃ/ | washed, watched
Chú ý: với -es thì watches có thêm âm tiết, còn watched thì không.`,
          check: ask(
            'Đuôi của washed đọc là gì?',
            '/t/',
            ['/d/', '/ɪd/', 'Không đọc'],
            'Wash kết thúc bằng /ʃ/, một âm không rung, nên -ed đọc là /t/. Đừng nhầm với washes: đuôi -es thêm âm tiết sau /ʃ/, còn -ed thì không.',
          ),
        },
        {
          title: 'Đọc /d/ với phần còn lại',
          text: `Nguyên âm và các phụ âm rung khác đi với /d/.
= nguyên âm, /b/, /g/, /l/, /m/, /n/, /v/, /z/... + ed → /d/
# Âm cuối | Ví dụ
# nguyên âm | played, studied
# /l/, /n/ | called, cleaned
# /v/, /z/ | lived, closed
# /dʒ/ | changed`,
          check: ask(
            'Đuôi của closed đọc là gì?',
            '/d/',
            ['/t/', '/ɪd/', '/s/'],
            'Âm cuối của động từ close là /z/, một âm rung, nên -ed đọc là /d/. Chỉ /t/ và /d/ mới tạo ra /ɪd/, nên closed vẫn là một âm tiết.',
          ),
        },
        {
          title: 'Từ đặc biệt và lỗi hay gặp',
          text: `Vài <b>tính từ</b> có đuôi -ed luôn đọc /ɪd/, dù trước đó không phải /t/, /d/.
- naked (trần trụi), wicked (độc ác), crooked (cong)
- learned (uyên bác). Động từ learned (đã học) thì đọc /d/.
Đừng bỏ âm cuối, vì người nghe sẽ tưởng bạn nói hiện tại.
> I watched it. | Tôi đã xem nó.
> I watch it. | Tôi xem nó.`,
          check: ask(
            'Vì sao phải đọc rõ đuôi trong “I watched it”?',
            'Vì thiếu đuôi thì câu nghe như hiện tại',
            ['Vì watched có hai âm tiết', 'Vì đuôi ở đây đọc là /ɪd/', 'Vì it cần một động từ dài'],
            'Chỉ có âm /t/ phân biệt watched với watch, nên bỏ nó là mất dấu hiệu quá khứ. Watched vẫn có một âm tiết, và đuôi không phải /ɪd/.',
          ),
        },
      ],
      story: {
        title: 'Buổi diễn tối qua',
        lines: [
          ['Last night we <b>visited</b> the funfair.', 'Tối qua chúng tôi đến hội chợ.'],
          [
            'Lan <b>wanted</b> to see the dancers, so we <b>walked</b> to the stage.',
            'Lan muốn xem các vũ công nên chúng tôi đi bộ đến sân khấu.',
          ],
          [
            'The music <b>started</b>, and everyone <b>stopped</b> talking.',
            'Nhạc bắt đầu, và mọi người ngừng nói chuyện.',
          ],
          ['A man <b>played</b> the drums.', 'Một người đàn ông chơi trống.'],
          ['We <b>laughed</b> and <b>danced</b> with the children.', 'Chúng tôi cười và nhảy cùng bọn trẻ.'],
          [
            'The show <b>ended</b> at ten, and we <b>called</b> a taxi.',
            'Buổi diễn kết thúc lúc mười giờ, và chúng tôi gọi taxi.',
          ],
        ],
        checks: [
          ask(
            'Trong bài, nhóm nào gồm các từ đều đọc /ɪd/?',
            'visited, wanted, started, ended',
            [
              'visited, wanted, walked, ended',
              'walked, stopped, laughed, danced',
              'played, called, started, wanted',
            ],
            'Âm cuối của visit, want, start là /t/, của end là /d/, nên -ed đọc /ɪd/. Walked, stopped, laughed, danced đọc /t/, còn played và called đọc /d/.',
          ),
          ask(
            'Vì sao danced đọc đuôi /t/ chứ không phải /d/?',
            'Vì âm cuối của dance là /s/',
            ['Vì dance có chữ e ở cuối', 'Vì dance kết thúc bằng âm rung', 'Vì trước đó có laughed'],
            'Chữ e trong dance không đọc, âm cuối là /s/, một âm không rung, nên đuôi là /t/. Những từ đứng cạnh không quyết định cách đọc của đuôi.',
          ),
        ],
      },
      practice: [
        ask(
          'Đuôi của looked đọc là gì?',
          '/t/',
          ['/d/', '/ɪd/', 'Không đọc'],
          'Look kết thúc bằng /k/, âm không rung, nên -ed đọc là /t/ và looked chỉ có một âm tiết. /ɪd/ chỉ dùng sau /t/ và /d/.',
        ),
        ask(
          'Đuôi của decided đọc là gì?',
          '/ɪd/',
          ['/t/', '/d/', 'Không đọc'],
          'Decide kết thúc bằng âm /d/, vì chữ e cuối không đọc. Sau /d/ phải thêm âm tiết /ɪd/ thì người nghe mới nhận ra đuôi quá khứ.',
        ),
        ask(
          'Đuôi của studied đọc là gì?',
          '/d/',
          ['/t/', '/ɪd/', 'Không đọc'],
          'Study kết thúc bằng nguyên âm, luôn là âm rung, nên đuôi đọc là /d/. Chữ viết -ied dễ làm bạn tưởng là /ɪd/, nhưng studied vẫn chỉ có hai âm tiết.',
        ),
        ask(
          'Từ nào có đuôi đọc KHÁC ba từ còn lại? (missed, hoped, lived, asked)',
          'lived',
          ['missed', 'hoped', 'asked'],
          'Live kết thúc bằng /v/, âm rung, nên lived có /d/. Miss, hope, ask kết thúc bằng /s/, /p/, /k/, đều không rung, nên đuôi là /t/.',
        ),
        ask(
          'Từ nào có đuôi đọc KHÁC ba từ còn lại? (needed, waited, added, opened)',
          'opened',
          ['needed', 'waited', 'added'],
          'Open kết thúc bằng /n/ nên opened đọc /d/, không thêm âm tiết. Need, add kết thúc bằng /d/ và wait kết thúc bằng /t/, nên ba từ đó đọc /ɪd/.',
        ),
        ask(
          'Ba từ nào đều có đuôi đọc /t/?',
          'cooked, finished, laughed',
          ['cooked, finished, cleaned', 'finished, laughed, wanted', 'laughed, cooked, played'],
          'Cook, finish, laugh kết thúc bằng /k/, /ʃ/, /f/, đều không rung. Cleaned và played đọc /d/ vì âm cuối rung, còn wanted đọc /ɪd/ vì âm cuối là /t/.',
        ),
        ask(
          'Ba từ nào đều có đuôi đọc /d/?',
          'called, moved, enjoyed',
          ['called, moved, watched', 'moved, enjoyed, invited', 'enjoyed, called, helped'],
          'Call, move, enjoy kết thúc bằng /l/, /v/ và nguyên âm, đều là âm rung. Watched và helped đọc /t/, còn invited đọc /ɪd/ vì âm cuối là /t/.',
        ),
        ask(
          'Động từ nào có thêm một âm tiết ở quá khứ?',
          'paint → painted',
          ['jump → jumped', 'clean → cleaned', 'watch → watched'],
          'Paint kết thúc bằng /t/ nên painted có hai âm tiết. Ba động từ còn lại chỉ thêm một phụ âm /t/ hoặc /d/, số âm tiết không đổi.',
        ),
        ask(
          'Watches và watched: mỗi từ có mấy âm tiết?',
          'watches 2, watched 1',
          ['watches 1, watched 2', 'cả hai đều 2', 'cả hai đều 1'],
          'Sau /tʃ/, đuôi -es đọc /ɪz/ nên thêm âm tiết. Đuôi -ed chỉ thêm âm tiết sau /t/ và /d/, nên watched đọc /t/ và vẫn là một âm tiết.',
        ),
        ask(
          'Trong “He is a very learned man” (uyên bác), learned đọc đuôi là gì?',
          '/ɪd/',
          ['/t/', '/d/', 'Không đọc'],
          'Learned ở đây là tính từ mang nghĩa uyên bác, thuộc nhóm đặc biệt luôn đọc /ɪd/. Khi là động từ quá khứ như I learned English, nó đọc /d/.',
        ),
        ask(
          'Laughed đọc đuôi /t/ vì lý do nào?',
          'Vì gh trong laugh đọc là /f/',
          ['Vì laugh kết thúc bằng nguyên âm', 'Vì laugh có chữ h cuối', 'Vì laugh là động từ bất quy tắc'],
          'Âm cuối của laugh là /f/, không làm cổ họng rung, nên -ed đọc là /t/. Hãy xét âm, không xét chữ cái. Laugh cũng là động từ có quy tắc.',
        ),
        ask(
          'Câu nào SAI về cách đọc -ed?',
          'Mọi từ có -ed đều thêm một âm tiết.',
          ['Sau /t/ và /d/ đọc /ɪd/.', 'Sau /p/ và /k/ đọc /t/.', 'Sau nguyên âm đọc /d/.'],
          'Chỉ động từ có âm cuối /t/ hoặc /d/ mới thêm âm tiết. Worked, played, washed đều là một âm tiết. Ba câu còn lại là quy tắc đúng.',
        ),
        ask(
          'She ___ for the bus this morning. (Chọn dạng viết và cách đọc đúng)',
          'waited, đọc /ɪd/',
          ['waited, đọc /t/', 'waitted, đọc /ɪd/', 'waited, đọc /d/'],
          'Wait có hai nguyên âm trước t nên không gấp đôi phụ âm. Âm cuối /t/ khiến đuôi đọc là /ɪd/, và waited có hai âm tiết.',
        ),
        ask(
          'Từ nào có đuôi đọc giống changed?',
          'used (đã dùng)',
          ['washed', 'counted', 'passed'],
          'Change kết thúc bằng /dʒ/, use kết thúc bằng /z/, đều là âm rung nên đọc /d/. Washed và passed đọc /t/, còn counted đọc /ɪd/.',
        ),
      ],
      tip: 'Sau /t/, /d/ đọc /ɪd/; sau âm không rung đọc /t/; còn lại đọc /d/.',
    },
    {
      id: 'past-irregular',
      title: 'Động từ bất quy tắc',
      english: 'Past simple: irregular verbs',
      goal: 'Bạn dùng đúng dạng quá khứ của các động từ bất quy tắc thông dụng và biết cách học chúng theo nhóm.',
      cards: [
        {
          title: 'Những động từ không thêm -ed',
          text: `Nhiều động từ thông dụng có dạng quá khứ riêng, gọi là động từ bất quy tắc. Dạng này thường được gọi là <b>V2</b>. Cách dùng giống hệt động từ có -ed, chỉ khác hình thức.
= S + V2
> We went to the beach last week. | Tuần trước chúng tôi đi biển.
> She bought a new phone. | Cô ấy đã mua điện thoại mới.
! We goed to the beach. | Go không thêm -ed, V2 là went.
! She buyed a phone. | V2 của buy là bought.`,
          check: ask(
            'I ___ my friend at the park yesterday.',
            'met',
            ['meeted', 'meet', 'metted'],
            'Yesterday báo quá khứ, và V2 của meet là met. “Meeted” thêm -ed vào động từ bất quy tắc nên không tồn tại. Meet chỉ dùng cho hiện tại.',
          ),
        },
        {
          title: 'Học theo nhóm',
          text: `Học theo nhóm giống nhau sẽ dễ thuộc hơn.
# Nhóm | Động từ, V2
# không đổi | put, put; cut, cut; cost, cost
# đổi i thành a | sing, sang; drink, drank; swim, swam
# -ought, -aught | buy, bought; think, thought; teach, taught
# d thành t | send, sent; spend, spent; build, built
# -ew | know, knew; grow, grew; fly, flew
Read viết không đổi, nhưng ở quá khứ đọc giống “red”.`,
          check: ask(
            'She ___ three cups of tea last night.',
            'drank',
            ['drinked', 'dranked', 'drink'],
            'Drink thuộc nhóm đổi i thành a, giống sing, sang, nên V2 là drank. “Dranked” đổi hai lần, vừa đổi nguyên âm vừa thêm -ed.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `V2 chỉ xuất hiện trong câu kể khẳng định. Có did hoặc didn’t thì động từ trở về nguyên mẫu.
= S + didn’t + V nguyên mẫu
= Did + S + V nguyên mẫu?
# Khẳng định | Phủ định
# I saw him. | I didn’t see him.
# He came home. | He didn’t come home.
> What did you eat? | Bạn đã ăn gì?
! What did you ate? | Did đã là quá khứ, dùng eat.`,
          check: ask(
            'Câu phủ định của “Tom went home.” là gì?',
            'Tom didn’t go home.',
            ['Tom didn’t went home.', 'Tom wasn’t go home.', 'Tom not went home.'],
            'Went là V2 của go. Khi có didn’t, động từ trở về nguyên mẫu go. “Didn’t went” báo quá khứ hai lần, còn wasn’t không đứng trước động từ nguyên mẫu.',
          ),
        },
        {
          title: 'Các động từ gặp nhiều nhất',
          text: `Đây là những V2 bạn gặp hằng ngày.
# Động từ | V2 | Động từ | V2
# have | had | do | did
# get | got | make | made
# take | took | give | gave
# see | saw | come | came
# say | said | tell | told
# find | found | leave | left
> I did my homework at six. | Tôi làm bài tập lúc sáu giờ.`,
          check: ask(
            'Mai ___ us a funny story yesterday.',
            'told',
            ['telled', 'said', 'tells'],
            'Người nghe us đứng ngay sau động từ nên dùng tell, V2 là told. Said không đi thẳng với người nghe như vậy. “Telled” không tồn tại, còn tells là hiện tại.',
          ),
        },
        {
          title: 'Các cặp dễ nhầm',
          text: `Vài động từ trông giống nhau nhưng V2 khác nhau.
- feel, felt (cảm thấy) và fall, fell (ngã)
- buy, bought (mua) và bring, brought (mang đến)
- lose, lost (làm mất) và leave, left (rời đi, để quên)
> I felt sick, so I left early. | Tôi thấy mệt nên về sớm.
- Have và do cũng cần didn’t khi phủ định: I didn’t have time.
! I hadn’t a car last year. | Để nói “đã không có”, dùng didn’t have.
! He was lost his key. | Người làm mất đồ: He lost his key.`,
          check: ask(
            'Chọn câu dịch đúng: “Tuần trước tôi không có thời gian.”',
            'I didn’t have time last week.',
            ['I didn’t had time last week.', 'I wasn’t have time last week.', 'I don’t have time last week.'],
            'Have là động từ chính nên phủ định quá khứ bằng didn’t, và have giữ nguyên mẫu. “Didn’t had” báo quá khứ hai lần. Last week không đi với don’t.',
          ),
        },
      ],
      story: {
        title: 'Buổi tối của Mai',
        lines: [
          [
            'Mai <b>went</b> to the funfair with her cousin last Saturday.',
            'Thứ Bảy tuần trước Mai đi hội chợ với em họ.',
          ],
          [
            'They <b>took</b> the bus and <b>got</b> there at seven.',
            'Họ đi xe buýt và đến nơi lúc bảy giờ.',
          ],
          [
            'First they <b>ate</b> noodles and <b>drank</b> orange juice.',
            'Đầu tiên họ ăn mì và uống nước cam.',
          ],
          ['Her cousin <b>didn’t want</b> to go on the big wheel.', 'Em họ không muốn đi vòng quay lớn.'],
          [
            'So they <b>sat</b> near the lake and <b>saw</b> the lights from there.',
            'Vì vậy họ ngồi gần hồ và ngắm đèn từ đó.',
          ],
          [
            'They <b>came</b> home late, but they <b>had</b> a good time.',
            'Họ về nhà muộn, nhưng đã rất vui.',
          ],
        ],
        checks: [
          ask(
            'Muốn hỏi về câu thứ ba, câu hỏi nào đúng?',
            'What did they eat?',
            ['What did they ate?', 'What they ate?', 'What were they eat?'],
            'Trong câu hỏi, did báo quá khứ nên ate trở về eat. “What they ate” giữ trật tự câu kể và thiếu did. Were không đi với động từ nguyên mẫu.',
          ),
          ask(
            'Vì sao câu thứ tư dùng want, còn các câu khác dùng went, took, ate?',
            'Vì sau didn’t động từ về nguyên mẫu',
            ['Vì want không có dạng quá khứ', 'Vì việc này ở hiện tại', 'Vì her cousin là một người'],
            'Didn’t đã gánh nghĩa quá khứ nên want giữ dạng gốc. Trong câu khẳng định, want vẫn có dạng wanted. Các câu còn lại không có did nên động từ phải tự đổi.',
          ),
        ],
      },
      practice: [
        ask(
          'She ___ a red dress at the market last week.',
          'bought',
          ['buyed', 'buys', 'boughted'],
          'Last week là quá khứ, và V2 của buy là bought. “Buyed” thêm -ed vào động từ bất quy tắc. Buys chỉ dùng cho thói quen ở hiện tại.',
        ),
        ask(
          'V2 của think là gì?',
          'thought',
          ['thinked', 'thank', 'thoughted'],
          'Think thuộc nhóm -ought cùng với buy, bought và bring, brought. Đã đổi thành thought thì không thêm -ed nữa. Thank là một từ khác, nghĩa là cảm ơn.',
        ),
        ask(
          'We ___ a lot of photos and ___ some ice cream yesterday.',
          'took / ate',
          ['taked / ate', 'took / eated', 'take / ate'],
          'Take có V2 là took, eat có V2 là ate, cả hai đều không thêm -ed. Yesterday áp dụng cho cả hai việc nên phải đổi đủ hai động từ.',
        ),
        ask(
          'Tìm câu SAI.',
          'He was went home early.',
          ['He went home early.', 'He was at home early.', 'He didn’t go home early.'],
          'Went tự nó đã là quá khứ nên không có was đứng trước. Was chỉ đi với nơi chốn hoặc tính từ, như was at home. Didn’t đi với go là đúng.',
        ),
        ask(
          '___ you ___ your keys this morning?',
          'Did / find',
          ['Did / found', 'Were / find', 'Do / found'],
          'Câu hỏi về một việc đã qua dùng Did, và động từ sau đó là find nguyên mẫu. Found chỉ dùng trong câu kể như I found my keys.',
        ),
        ask(
          'My grandfather ___ this house in 1990.',
          'built',
          ['builded', 'build', 'builted'],
          'In 1990 là thời điểm đã qua, và build đổi d thành t: built, giống send, sent. “Builded” không tồn tại vì đây là động từ bất quy tắc.',
        ),
        ask(
          'Tối qua Lan mất ngủ. Phần nào sai trong câu: “Lan didn’t slept well last night.”?',
          'slept',
          ['didn’t', 'well', 'last night'],
          'Sau didn’t phải là động từ nguyên mẫu sleep. Slept là V2, chỉ dùng khi không có did: Lan slept well. Well và last night đều đúng chỗ.',
        ),
        ask(
          'Yesterday Nam ___ off his bike and hurt his arm.',
          'fell',
          ['felt', 'falled', 'fall'],
          'Nam ngã xe nên cần fall, V2 là fell. Felt là quá khứ của feel, nghĩa là cảm thấy. Yesterday đòi hỏi dạng quá khứ nên không dùng fall.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tuần trước Minh làm mất điện thoại.”',
          'Minh lost his phone last week.',
          [
            'Minh losed his phone last week.',
            'Minh was lost his phone last week.',
            'Minh left out his phone last week.',
          ],
          'Làm mất là lose, V2 là lost. Minh là người làm mất nên không thêm was. Leave out có nghĩa là bỏ sót, không phải làm mất.',
        ),
        ask(
          'Câu hỏi đúng của “She left at ten.” là gì?',
          'What time did she leave?',
          ['What time did she left?', 'What time she left?', 'What time was she leave?'],
          'Left là V2 của leave. Khi có did, động từ trở về leave. Câu “What time she left” thiếu did, còn was không ghép với động từ nguyên mẫu.',
        ),
        ask(
          'Every day I ___ up at six, but yesterday I ___ up at nine.',
          'get / got',
          ['got / get', 'get / getted', 'get / get'],
          'Every day là thói quen hiện tại nên dùng get, yesterday là quá khứ nên dùng got. “Getted” sai vì get là động từ bất quy tắc.',
        ),
        ask(
          'Trong câu nào read là quá khứ?',
          'She read a book last night.',
          ['She doesn’t read books.', 'I read every evening.', 'Do you read at night?'],
          'Read viết giống nhau ở hiện tại và quá khứ, nên phải nhìn dấu hiệu thời gian: last night. Thêm nữa, she mà không có -s cho thấy đây không phải hiện tại đơn.',
        ),
        ask(
          'He ___ breakfast this morning, so he was very hungry at eleven.',
          'didn’t have',
          ['didn’t had', 'wasn’t have', 'doesn’t have'],
          'Have breakfast là hành động ăn sáng, phủ định quá khứ là didn’t have. “Didn’t had” đổi động từ thêm một lần nữa. Doesn’t là hiện tại, không khớp với was.',
        ),
        ask(
          'Anna ___ me an email and ___ she was fine.',
          'sent / said',
          ['sended / said', 'sent / told', 'sent / sayed'],
          'Send đổi thành sent, say đổi thành said. Told cần có người nghe ngay sau, ví dụ told me. “Sended” và “sayed” không tồn tại.',
        ),
      ],
      tip: 'Học động từ theo cặp: go went, see saw, buy bought.',
    },
    {
      id: 'perfect-or-past',
      title: 'Hoàn thành hay quá khứ',
      english: 'Present perfect or past simple',
      goal: 'Bạn chọn đúng giữa have V3 và V2 dựa vào thời điểm, kết quả và dấu hiệu trong câu.',
      cards: [
        {
          title: 'Câu hỏi then chốt',
          text: `Tiếng Việt dùng “đã” cho cả hai thì, nên bạn cần tự hỏi: thời điểm đã <b>kết thúc và được nêu ra</b> chưa?
# Quá khứ đơn | Hiện tại hoàn thành
# nói lúc nào | không nói lúc nào
# chuyện đã đóng lại | còn dính đến bây giờ
# I lost my key last night. | I’ve lost my key.
> I saw that film in May. | Tôi xem phim đó hồi tháng Năm.
> I’ve seen that film. | Tôi xem phim đó rồi.`,
          check: ask(
            'She ___ her leg last month.',
            'broke',
            ['has broken', 'has broke', 'breaks'],
            'Last month là thời điểm đã kết thúc và được nêu rõ, nên dùng quá khứ đơn broke. Has broken không đi với mốc như vậy. Breaks là hiện tại.',
          ),
        },
        {
          title: 'Dấu hiệu thời gian',
          text: `Nhìn từ chỉ thời gian là cách nhanh nhất.
= yesterday, last..., ...ago, in 2010, when I was... + V2
= since..., so far, yet, ever, up to now + have / has + V3
> We met two days ago. | Chúng tôi gặp nhau hai ngày trước.
> We have met three times so far. | Đến giờ chúng tôi đã gặp nhau ba lần.
! We have met two days ago. | Ago luôn đi với quá khứ đơn: We met.
! When have you arrived? | When hỏi thời điểm: When did you arrive?`,
          check: ask(
            'When ___ this phone?',
            'did you buy',
            ['have you bought', 'you bought', 'did you bought'],
            'When hỏi một thời điểm cụ thể trong quá khứ nên dùng did và động từ nguyên mẫu. Have you bought không đi với when theo nghĩa này. “Did you bought” báo quá khứ hai lần.',
          ),
        },
        {
          title: 'Khoảng thời gian chưa hết',
          text: `Today, this week, this year có thể <b>chưa kết thúc</b>. Nếu còn đang trong khoảng đó, dùng hiện tại hoàn thành để đếm đến bây giờ.
> I’ve drunk three coffees today. | Hôm nay tôi uống ba ly cà phê rồi. (ngày chưa hết)
> I drank three coffees yesterday. | Hôm qua tôi uống ba ly cà phê.
This morning tùy lúc nói. Đang buổi sáng: I’ve seen Nam this morning. Đã sang chiều: I saw Nam this morning.`,
          check: ask(
            'This week is not over. So far I ___ two books this week.',
            'have read',
            ['am read', 'was reading', 'has read'],
            'Tuần chưa hết và so far nghĩa là “tính đến giờ”, nên dùng have và V3 read. I không đi với has. Was reading chỉ tả một lúc đang đọc dở trong quá khứ.',
          ),
        },
        {
          title: 'Mở chuyện rồi kể chi tiết',
          text: `Khi báo tin hoặc hỏi trải nghiệm, ta mở đầu bằng hiện tại hoàn thành. Khi kể chi tiết (lúc nào, ở đâu, với ai), ta <b>chuyển sang quá khứ đơn</b>.
> Have you ever been to Hue? | Bạn từng đến Huế chưa?
> Yes, I went there in 2019. It was lovely. | Rồi, tôi đến đó năm 2019. Rất đẹp.
! Yes, I have been there in 2019. | Đã nêu năm thì dùng went hoặc was.`,
          check: ask(
            '“Have you ever eaten snails?” “Yes, I ___ them in Hue last year.”',
            'ate',
            ['have eaten', 'have ate', 'eat'],
            'Câu hỏi hỏi trải nghiệm chung, nhưng câu trả lời có last year nên chuyển sang quá khứ đơn ate. Have eaten không đi với mốc đã kết thúc.',
          ),
        },
        {
          title: 'Còn sống, còn tiếp tục không',
          text: `Cùng có for nhưng nghĩa khác nhau.
> He has worked here for ten years. | Anh ấy làm ở đây mười năm rồi. (vẫn làm)
> He worked here for ten years. | Anh ấy từng làm ở đây mười năm. (đã nghỉ)
Người đã mất, việc đã đóng lại thì dùng quá khứ đơn.
> My grandmother wrote many letters. | Bà tôi đã viết nhiều thư. (bà đã mất)
Người Mỹ hay dùng quá khứ đơn với just, already, yet: Did you eat yet? Cả hai cách đều đúng.`,
          check: ask(
            'Anna ___ in Da Nang for six years. She moved to Hanoi in 2020.',
            'lived',
            ['has lived', 'has been living', 'lives'],
            'Anna đã chuyển đi năm 2020 nên sáu năm đó đã khép lại, dùng lived. Has lived nghĩa là bây giờ vẫn ở Đà Nẵng, trái với câu sau.',
          ),
        },
      ],
      story: {
        title: 'Chuyện mất vé',
        lines: [
          ['Nam: “I’<b>ve lost</b> my ticket!”', 'Nam: “Mình làm mất vé rồi!”'],
          [
            'Mai: “Oh no! When <b>did</b> you last <b>see</b> it?”',
            'Mai: “Ôi không! Lần cuối bạn thấy nó là khi nào?”',
          ],
          [
            'Nam: “I <b>had</b> it at the noodle shop an hour ago.”',
            'Nam: “Một tiếng trước mình còn có nó ở quán mì.”',
          ],
          ['Mai: “<b>Have</b> you <b>looked</b> in your coat?”', 'Mai: “Bạn tìm trong áo khoác chưa?”'],
          [
            'Nam: “Yes, I <b>have</b>. I <b>looked</b> there ten minutes ago.”',
            'Nam: “Rồi. Mình tìm trong đó mười phút trước.”',
          ],
          [
            'Mai: “Wait, I’<b>ve found</b> it. It’s on your hat!”',
            'Mai: “Khoan, mình thấy rồi. Nó ở trên mũ của bạn!”',
          ],
        ],
        checks: [
          ask(
            'Vì sao Nam mở đầu bằng “I’ve lost” mà không nói thời điểm?',
            'Vì điều quan trọng là bây giờ Nam không có vé',
            ['Vì Nam làm mất vé mỗi ngày', 'Vì Nam sắp làm mất vé', 'Vì lost không có dạng quá khứ đơn'],
            'Hiện tại hoàn thành báo tin và nhấn vào kết quả hiện tại. Đến khi Mai hỏi when, cả hai chuyển sang quá khứ đơn vì đã nói đến thời điểm cụ thể.',
          ),
          ask(
            'Vì sao Nam đổi từ “I have” sang “I looked” ở cùng một lượt nói?',
            'Vì có ten minutes ago chỉ thời điểm',
            ['Vì look không có V3', 'Vì câu thứ hai nói về tương lai', 'Vì câu ngắn luôn dùng have'],
            'Ten minutes ago nêu rõ lúc nào nên phải dùng quá khứ đơn. Look vẫn có V3 là looked, như trong câu hỏi của Mai: Have you looked?',
          ),
        ],
      },
      practice: [
        ask(
          'We ___ to the zoo last Sunday.',
          'went',
          ['have gone', 'have been', 'have went'],
          'Last Sunday là thời điểm đã kết thúc nên dùng V2 went. Have gone hay have been không đi với mốc cụ thể trong quá khứ. “Have went” còn sai cả dạng V3.',
        ),
        ask(
          'I ___ him since Monday.',
          'haven’t seen',
          ['didn’t saw', 'don’t see', 'haven’t saw'],
          'Since Monday kéo dài từ thứ Hai đến bây giờ, nên dùng haven’t và V3 seen. Don’t see là hiện tại đơn, không đi với since. Saw không đứng sau haven’t hay didn’t.',
        ),
        ask(
          'She ___ the door ten minutes ago.',
          'closed',
          ['has closed', 'has close', 'closes'],
          'Ago luôn đi với quá khứ đơn, vì nó chỉ một lúc cụ thể đã qua. Has closed chỉ dùng khi không nói thời điểm. Closes là thói quen hiện tại.',
        ),
        ask(
          '___ you ever ___ a horse?',
          'Have / ridden',
          ['Have / rode', 'Do / ridden', 'Has / ridden'],
          'Ever hỏi trải nghiệm trong đời nên dùng Have và V3 ridden. Rode là V2. You không đi với has, còn Do phải đi với động từ nguyên mẫu.',
        ),
        ask(
          'Tôi làm xong báo cáo tối qua. Phần nào sai trong câu: “I have finished my report last night.”?',
          'have finished',
          ['my report', 'last night', 'Không có phần nào sai'],
          'Last night nêu rõ thời điểm đã qua, nên động từ phải là finished. Đây là lỗi hay gặp vì chữ “đã... rồi” khiến người học nghĩ ngay đến have.',
        ),
        ask(
          'What time ___ this morning?',
          'did you get up',
          ['have you got up', 'you got up', 'did you got up'],
          'What time hỏi một điểm cụ thể nên dùng did và động từ nguyên mẫu get. Have you got up không trả lời được câu hỏi mấy giờ. “Did you got” báo quá khứ hai lần.',
        ),
        ask(
          'Tôi vẫn làm ở công ty này. Câu nào đúng?',
          'I have worked here for five years.',
          [
            'I worked here for five years.',
            'I have worked here five years ago.',
            'I work here since five years.',
          ],
          'Công việc vẫn tiếp tục nên dùng have worked với for. Worked một mình nghĩa là đã nghỉ. Ago không đi với have, còn since không đi với một khoảng như five years.',
        ),
        ask(
          '“Have you been to Ha Long?” “Yes, I ___ there with my family in 2017.”',
          'went',
          ['have been', 'have gone', 'go'],
          'Câu trả lời thêm chi tiết in 2017 nên chuyển sang quá khứ đơn. Have been chỉ dùng cho trải nghiệm không nêu lúc nào. Go là hiện tại nên không hợp.',
        ),
        ask(
          'My great-grandfather ___ this house. He died in 1980.',
          'built',
          ['has built', 'has build', 'builds'],
          'Cụ đã mất và chuyện đã khép lại nên dùng quá khứ đơn built. Has built gợi một việc còn nối với hiện tại của người làm. Builds là hiện tại.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tuần này tôi gặp Lan ba lần rồi.” (tuần chưa hết)',
          'I have met Lan three times this week.',
          [
            'I have meet Lan three times this week.',
            'I meet Lan three times this week already.',
            'I has met Lan three times this week.',
          ],
          'Tuần chưa hết và ta đếm đến lúc này nên dùng have cùng V3 met. Meet để nguyên mẫu thì không đứng sau have. I không đi với has.',
        ),
        ask(
          'Look! Somebody ___ the window. There is glass on the floor.',
          'has broken',
          ['breaks', 'has broke', 'have broken'],
          'Kính còn trên sàn là kết quả hiện tại, không ai nói lúc nào, nên dùng has broken. Somebody được tính là số ít nên không dùng have. Broke không đứng sau has.',
        ),
        ask(
          'Tìm câu SAI.',
          'When have you met your wife?',
          ['When did you meet your wife?', 'How long have you known your wife?', 'Have you met my wife?'],
          'When hỏi thời điểm đã qua nên cần did you meet. How long đo đến hiện tại nên đi với have. Have you met hỏi đã từng gặp chưa, không nói lúc nào.',
        ),
        ask(
          'Vì sao câu “Mai worked in a bank for two years.” cho biết Mai đã nghỉ?',
          'Quá khứ đơn cho thấy khoảng thời gian đó đã khép lại',
          ['For chỉ đi với việc đã nghỉ', 'Two years là khoảng thời gian ngắn', 'Work là động từ có quy tắc'],
          'Worked đặt cả hai năm trong quá khứ. Nếu Mai vẫn làm, câu sẽ là has worked. For dùng được với cả hai thì nên không quyết định ý nghĩa.',
        ),
        ask(
          'I ___ my wallet! I ___ it on the bus this morning, but now it isn’t in my bag.',
          'have lost / had',
          ['lose / have had', 'have lost / have had', 'have lose / had'],
          'Vế đầu báo kết quả hiện tại nên dùng have lost. Vế sau nói một lúc đã qua, đối lập với now, nên dùng had. Lose để nguyên mẫu không đứng sau have.',
        ),
      ],
      tip: 'Có thời điểm đã qua thì V2, không có thì nghĩ đến have V3.',
    },
    {
      id: 'used-to',
      title: 'Used to: ngày trước',
      english: 'Used to and would',
      goal: 'Bạn nói được thói quen và tình trạng ngày trước mà bây giờ không còn nữa.',
      cards: [
        {
          title: 'Trước có, nay không',
          text: `<b>Used to</b> nói về thói quen hoặc tình trạng <b>ngày trước</b> mà bây giờ đã khác. Tiếng Việt hay nói “trước đây”, “hồi trước hay”.
= S + used to + V nguyên mẫu
> I used to play here every day. | Hồi trước ngày nào tôi cũng chơi ở đây.
> My hair used to be long. | Tóc tôi trước đây dài.
! I used to played here. | Sau used to là động từ nguyên mẫu.
! I use to play here. | Trong câu khẳng định phải có d: used to.`,
          check: ask(
            'My father ___ smoke, but he stopped five years ago.',
            'used to',
            ['use to', 'is used to', 'uses to'],
            'Thói quen này có trong quá khứ và bây giờ không còn, nên dùng used to. Uses to không tồn tại để nói thói quen. Is used to có nghĩa khác và không đi với smoke nguyên mẫu.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Dùng did như quá khứ đơn. Did đã mang quá khứ nên used bỏ d.
= S + didn’t use to + V
= Did + S + use to + V?
> She didn’t use to like fish. | Trước đây cô ấy không thích cá.
> Did you use to live in Hue? | Trước đây bạn sống ở Huế à?
> There used to be a lake here. | Trước đây ở đây có một cái hồ.
Đôi khi bạn sẽ thấy didn’t used to, nhưng cách viết được khuyên dùng là didn’t use to.`,
          check: ask(
            'Trước đây bạn có đi học bằng xe đạp không? Câu nào đúng?',
            'Did you use to cycle to school?',
            [
              'Do you used to cycle to school?',
              'Were you use to cycle to school?',
              'Did you use to cycling to school?',
            ],
            'Câu hỏi về thói quen cũ dùng Did, rồi use to và động từ nguyên mẫu cycle. Do là hiện tại. Were không đi với use to theo nghĩa này, và cycling sai dạng.',
          ),
        },
        {
          title: 'Would cho thói quen cũ',
          text: `Khi kể lại kỷ niệm, <b>would</b> cũng tả hành động lặp lại ngày trước, giống “hồi đó hay...”. Thường phải có bối cảnh thời gian trước.
= S + would + V nguyên mẫu
> When we were small, Grandma would tell us stories. | Hồi chúng tôi nhỏ, bà hay kể chuyện.
Would <b>không</b> dùng cho tình trạng (be, have, live, know, like).
! I would live in a village. | Tình trạng cũ thì dùng used to: I used to live in a village.`,
          check: ask(
            'This building ___ a cinema when I was a child. Now it is a bank.',
            'used to be',
            ['would be', 'used to being', 'use to be'],
            'Là rạp chiếu phim là một tình trạng, không phải hành động lặp lại, nên không dùng would. Sau used to là be nguyên mẫu, và câu khẳng định cần đủ chữ d.',
          ),
        },
        {
          title: 'Used to hay quá khứ đơn',
          text: `Used to chỉ dùng cho thói quen và tình trạng đã thay đổi. Việc xảy ra một lần, có số lần hoặc có khoảng thời gian rõ thì dùng quá khứ đơn.
> I went to Hue last year. | Năm ngoái tôi đi Huế.
> I lived there for two years. | Tôi sống ở đó hai năm.
! I used to go to Hue last year. | Một lần, có mốc: went.
! I used to live there for two years. | Có for two years: lived.
! I used to visit Hue three times. | Có số lần: visited.`,
          check: ask(
            'She ___ her arm when she was seven.',
            'broke',
            ['used to break', 'would break', 'used to broke'],
            'Gãy tay là việc xảy ra một lần, không phải thói quen, nên dùng quá khứ đơn. Used to và would sẽ khiến câu nghe như hồi bảy tuổi ngày nào cũng gãy tay.',
          ),
        },
        {
          title: 'Bây giờ thì sao',
          text: `Used to chỉ có ở quá khứ. Thói quen hiện tại dùng hiện tại đơn với usually.
> I usually get up at six. | Tôi thường dậy lúc sáu giờ.
! I use to get up at six. | Nói về hiện tại thì dùng usually get up.
Hai từ này giúp so sánh trước và nay:
> I used to eat meat, but I don’t any more. | Trước đây tôi ăn thịt, nhưng giờ không ăn nữa.
> She used to be shy, but now she isn’t. | Trước đây cô ấy nhút nhát, giờ thì không.`,
          check: ask(
            'Chọn câu đúng để nói “Bây giờ tôi thường đi làm bằng xe buýt”.',
            'I usually go to work by bus.',
            ['I use to go to work by bus.', 'I used to go to work by bus.', 'I am use to go to work by bus.'],
            'Thói quen hiện tại dùng hiện tại đơn với usually. Used to go nghĩa là trước đây có, giờ không còn. “Use to” không có nghĩa “thường” ở hiện tại.',
          ),
        },
      ],
      story: {
        title: 'Công viên ngày xưa',
        lines: [
          [
            'My grandfather <b>used to work</b> at this funfair.',
            'Ông tôi trước đây làm việc ở hội chợ này.',
          ],
          [
            'It <b>didn’t use to be</b> so big. There <b>used to be</b> only three rides.',
            'Trước đây nó không lớn thế này. Chỉ có ba trò chơi.',
          ],
          [
            'Every Saturday he <b>would take</b> my mother with him.',
            'Thứ Bảy nào ông cũng đưa mẹ tôi đi cùng.',
          ],
          ['She <b>would eat</b> ice cream and watch the lights.', 'Mẹ hay ăn kem và ngắm đèn.'],
          [
            'One night she <b>met</b> my father near the big wheel.',
            'Một đêm nọ mẹ gặp bố tôi gần vòng quay lớn.',
          ],
          ['Now they come here with me.', 'Bây giờ bố mẹ đến đây cùng tôi.'],
        ],
        checks: [
          ask(
            'Vì sao câu thứ năm dùng met, không dùng used to meet?',
            'Vì việc gặp chỉ xảy ra một lần',
            ['Vì meet là động từ trạng thái', 'Vì việc gặp vẫn còn lặp lại', 'Vì bố mẹ là hai người'],
            'One night chỉ một đêm cụ thể, nên đây là việc một lần và cần quá khứ đơn. Used to meet sẽ có nghĩa hồi đó họ hay gặp nhau ở chỗ ấy.',
          ),
          ask(
            'Có thể đổi used to thành would ở câu “There used to be only three rides” không?',
            'Không, vì đó là tình trạng, không phải hành động lặp lại',
            [
              'Có, vì would luôn thay được used to',
              'Có, nhưng phải thêm -ed vào be',
              'Không, vì would chỉ dùng cho tương lai',
            ],
            'Có ba trò chơi là một tình trạng ngày trước, nên chỉ dùng used to. Would dùng được cho hành động lặp lại, như he would take my mother ở câu sau.',
          ),
        ],
      },
      practice: [
        ask(
          'We ___ in a small flat, but now we have a house.',
          'used to live',
          ['use to live', 'used to living', 'are used to live'],
          'Now we have a house cho thấy tình trạng đã thay đổi, nên dùng used to và live nguyên mẫu. Câu khẳng định không bỏ chữ d, và sau used to ở nghĩa này không có -ing.',
        ),
        ask(
          'He ___ like vegetables, but now he loves them.',
          'didn’t use to',
          ['doesn’t use to', 'wasn’t use to', 'not used to'],
          'Trước đây không thích, giờ rất thích, nên phủ định thói quen cũ bằng didn’t use to. Doesn’t là hiện tại. Not không đứng một mình trước động từ.',
        ),
        ask(
          '___ your mother use to work here?',
          'Did',
          ['Does', 'Was', 'Has'],
          'Câu hỏi với use to luôn mở đầu bằng Did vì đây là chuyện đã qua. Does là hiện tại. Was và has không đi với use to theo sau là động từ.',
        ),
        ask(
          'Bạn muốn giữ used to. Phần nào phải sửa trong câu: “I used to walked to school with Nam.”?',
          'walked',
          ['used to', 'to school', 'with Nam'],
          'Sau used to phải là động từ nguyên mẫu walk. Used đã báo quá khứ nên động từ chính không thêm -ed nữa, giống như khi có did.',
        ),
        ask(
          'Chọn câu dịch đúng: “Trước đây ở đây có một cái cây to.”',
          'There used to be a big tree here.',
          [
            'There used to have a big tree here.',
            'There would be a big tree here before.',
            'Here used to has a big tree.',
          ],
          '“Có” chỉ sự tồn tại là there be, nên dùng there used to be. Have là lỗi dịch từng chữ. Would không dùng cho tình trạng ngày trước.',
        ),
        ask(
          'When I was at primary school, my grandmother ___ me a story every night.',
          'would tell',
          ['would told', 'use to tell', 'used to telling'],
          'Kể chuyện mỗi đêm là hành động lặp lại ngày trước, đã có bối cảnh when I was, nên dùng would tell. Sau would và used to đều là động từ nguyên mẫu.',
        ),
        ask(
          'I ___ a dog when I was ten. Its name was Bim.',
          'used to have',
          ['would have', 'used to had', 'use to have'],
          'Have ở đây nghĩa là sở hữu, một tình trạng, nên không dùng would. Used to phải đủ chữ d trong câu khẳng định và theo sau là have nguyên mẫu.',
        ),
        ask(
          'Lan ___ to Singapore twice in 2018.',
          'went',
          ['used to go', 'would go', 'use to go'],
          'Twice in 2018 cho biết số lần và thời điểm rõ ràng, nên dùng quá khứ đơn. Used to và would chỉ dành cho thói quen, không đi với số lần cụ thể.',
        ),
        ask(
          'Tìm câu SAI.',
          'Tom would be very shy when he was a boy.',
          [
            'Tom used to be very shy.',
            'Tom was very shy when he was a boy.',
            'Tom didn’t use to be very shy.',
          ],
          'Nhút nhát là tình trạng, nên không dùng would để tả ngày trước. Used to be và was đều đúng. Would chỉ hợp với hành động lặp lại như would sit alone.',
        ),
        ask(
          '“Anna used to play tennis.” cho biết điều gì?',
          'Bây giờ Anna không còn chơi thường xuyên',
          ['Bây giờ Anna vẫn chơi mỗi tuần', 'Anna chỉ chơi đúng một lần', 'Anna sắp bắt đầu chơi'],
          'Used to nói về thói quen của ngày trước và ngầm cho biết hiện tại đã khác. Thói quen đang còn thì dùng Anna plays, việc một lần thì dùng Anna played.',
        ),
        ask(
          '“Did you use to have long hair?” Chọn câu trả lời ngắn đúng.',
          'Yes, I did.',
          ['Yes, I used.', 'Yes, I had.', 'Yes, I do.'],
          'Câu hỏi mở đầu bằng did nên trả lời lặp lại did. “I used” không đứng một mình được. Do thuộc về hiện tại, trong khi câu hỏi nói về ngày trước.',
        ),
        ask(
          'Câu nào nói về thói quen HIỆN TẠI?',
          'I usually drink tea in the morning.',
          [
            'I used to drink tea in the morning.',
            'I would drink tea every morning when I was a student.',
            'I drank tea this morning.',
          ],
          'Hiện tại đơn drink với usually nói về thói quen đang còn. Used to và would đều đặt thói quen vào ngày trước. Drank kể một việc đã xong.',
        ),
        ask(
          'They ___ in that village for six years, then they moved.',
          'lived',
          ['used to live', 'would live', 'use to live'],
          'Có for six years là khoảng thời gian rõ ràng đã khép lại, nên dùng quá khứ đơn lived. Used to không đi với khoảng thời gian cụ thể như vậy.',
        ),
        ask(
          'Viết lại câu “Minh was fat, but he isn’t now.” Câu nào cùng nghĩa?',
          'Minh used to be fat.',
          ['Minh used to was fat.', 'Minh usually is fat.', 'Minh didn’t use to be fat.'],
          'Tình trạng trước có, nay không còn, nên dùng used to be. Sau used to là nguyên mẫu, không dùng was. Câu phủ định sẽ có nghĩa ngược lại, tức là trước đây không béo.',
        ),
      ],
      tip: 'Used to: trước có, nay không. Có did thì use bỏ d.',
    },
    {
      id: 'be-get-used-to',
      title: 'Quen với điều gì',
      english: 'Be used to, get used to',
      goal: 'Bạn phân biệt được used to với be used to, get used to và dùng đúng dạng đi sau.',
      cards: [
        {
          title: 'Quen rồi, không thấy lạ',
          text: `<b>Be used to</b> nghĩa là đã quen với điều gì, không còn thấy lạ hay khó. Ở đây used là tính từ, còn to là giới từ, nên theo sau là danh từ hoặc V-ing.
= S + be + used to + danh từ / V-ing
> I am used to the noise. | Tôi quen với tiếng ồn rồi.
> She is used to getting up early. | Cô ấy quen dậy sớm rồi.
! She is used to get up early. | Sau to này phải là getting up.
! I used to the noise. | Thiếu be: I am used to the noise.`,
          check: ask(
            'Nam lives near the airport. He ___ the noise.',
            'is used to',
            ['used to', 'uses to', 'is use to'],
            'Sau chỗ trống là danh từ the noise, và ý là Nam đã quen, nên cần đủ is used to. Used to một mình phải đi với động từ. Used ở đây luôn có d.',
          ),
        },
        {
          title: 'Đang dần quen',
          text: `<b>Get used to</b> nói về <b>quá trình</b> từ lạ đến quen. Get chia theo thì như động từ bình thường.
= S + get + used to + danh từ / V-ing
> I’m getting used to my new school. | Tôi đang quen dần với trường mới.
> He got used to living alone. | Anh ấy đã quen với việc sống một mình.
> Have you got used to the food yet? | Bạn quen đồ ăn chưa?
# be used to | get used to
# đã quen | trở nên quen`,
          check: ask(
            'The new job was hard at first, but after a month I ___ it.',
            'got used to',
            ['used to', 'get use to', 'was used'],
            'Từ khó đến quen sau một tháng là một quá trình đã xong, nên dùng got used to. Used to phải đi với động từ. “Was used” thiếu to nên không nối được với it.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Với be used to, dùng be. Với get used to, dùng do, does, did hoặc have.
= S + be not + used to + ...
= S + didn’t get used to + ...
> I’m not used to driving on the left. | Tôi chưa quen lái xe bên trái.
> Are you used to the cold? | Bạn quen với cái lạnh chưa?
> Did she get used to it? | Cô ấy có quen được không?
! I don’t used to the cold. | Cần be: I’m not used to the cold.
Used luôn giữ d vì là tính từ.`,
          check: ask(
            'Chọn câu đúng để nói “Tôi chưa quen ăn đồ cay”.',
            'I’m not used to eating spicy food.',
            [
              'I don’t used to eat spicy food.',
              'I’m not used to eat spicy food.',
              'I’m not use to eating spicy food.',
            ],
            'Chưa quen là I’m not used to, và sau giới từ to cần eating. Dùng eat nguyên mẫu là nhầm với used to chỉ thói quen cũ. Used giữ nguyên chữ d.',
          ),
        },
        {
          title: 'Ba cụm nhìn giống nhau',
          text: `Nhìn trước xem có be hoặc get không, nhìn sau xem là V hay V-ing.
# Cụm | Theo sau | Nghĩa
# used to | V | trước đây hay
# be used to | N, V-ing | đã quen
# get used to | N, V-ing | dần quen
> I used to drive a truck. | Trước đây tôi lái xe tải.
> I’m used to driving a truck. | Tôi quen lái xe tải rồi.`,
          check: ask(
            '“Lan is used to working at night.” nghĩa là gì?',
            'Lan đã quen làm việc ban đêm',
            [
              'Trước đây Lan làm việc ban đêm, giờ không',
              'Lan sắp làm việc ban đêm',
              'Lan không muốn làm việc ban đêm',
            ],
            'Có is đứng trước và working theo sau, nên nghĩa là đã quen. Muốn nói trước đây làm mà giờ thôi, ta dùng Lan used to work at night.',
          ),
        },
        {
          title: 'Dùng ở các thì khác',
          text: `Be và get đổi theo thì, phần used to không đổi.
# Thì | Ví dụ
# quá khứ | I wasn’t used to the heat.
# hiện tại hoàn thành | She has got used to it.
# tiếp diễn | We are getting used to it.
Người Mỹ thường nói has gotten used to.
! It takes time to get used to live here. | Sau used to là living.
! I am get used to it. | Dùng I’m getting used to it hoặc I’m used to it.`,
          check: ask(
            'When I first came to Hanoi, I ___ the cold winter.',
            'wasn’t used to',
            ['didn’t used to', 'am not used to', 'wasn’t use to'],
            'Lúc mới đến là quá khứ và theo sau là danh từ the cold winter, nên dùng wasn’t used to. Didn’t used to cần động từ theo sau. Used giữ d vì là tính từ.',
          ),
        },
      ],
      story: {
        title: 'Tuần đầu làm đêm',
        lines: [
          ['Anna started a job at the funfair last week.', 'Tuần trước Anna bắt đầu làm việc ở hội chợ.'],
          [
            'She <b>used to work</b> in an office, so everything is new.',
            'Trước đây cô ấy làm văn phòng, nên mọi thứ đều mới.',
          ],
          [
            'She <b>isn’t used to going</b> to bed at two in the morning.',
            'Cô ấy chưa quen đi ngủ lúc hai giờ sáng.',
          ],
          ['But she <b>is getting used to</b> the loud music.', 'Nhưng cô ấy đang quen dần với nhạc lớn.'],
          [
            '“You’re doing well,” says Tom. “I <b>am used to working</b> at night.”',
            '“Bạn đang làm tốt mà,” Tom nói. “Mình quen làm đêm rồi.”',
          ],
          ['“It took me a month to <b>get used to</b> it.”', '“Mình mất một tháng mới quen được.”'],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng work, còn câu của Tom dùng working?',
            'Câu hai nói thói quen cũ, câu của Tom có am nên nghĩa là đã quen',
            [
              'Câu hai nói về một người, câu của Tom nói về nhiều người',
              'Câu hai là văn viết, câu của Tom là lời nói',
              'Hai câu cùng nghĩa, chọn dạng nào cũng được',
            ],
            'Used to không có be đi với động từ nguyên mẫu, nghĩa là trước đây. Am used to có to là giới từ, nên theo sau là V-ing và nghĩa là đã quen.',
          ),
          ask(
            'Nếu Anna đã quen nhạc lớn hoàn toàn, câu thứ tư viết thế nào?',
            'She is used to the loud music.',
            [
              'She used to the loud music.',
              'She is use to the loud music.',
              'She gets use to the loud music.',
            ],
            'Đã quen hẳn là trạng thái nên dùng is used to với danh từ. Bỏ is thì câu thiếu động từ. Used ở cụm này luôn có d vì là tính từ.',
          ),
        ],
      },
      practice: [
        ask(
          'My grandmother gets up at four every day. She is used to ___ up early.',
          'getting',
          ['get', 'gets', 'got'],
          'Trước used to có is, nên to là giới từ và cần V-ing. Get nguyên mẫu chỉ đi với used to nghĩa là trước đây, khi không có be đứng trước.',
        ),
        ask(
          'I ___ live in the countryside, but now I live in a city.',
          'used to',
          ['am used to', 'get used to', 'was used to'],
          'Sau chỗ trống là live nguyên mẫu và tình trạng đã thay đổi, nên dùng used to. Các dạng có be hoặc get phải đi với living, và nghĩa sẽ thành “quen”.',
        ),
        ask(
          'Tom is from a hot country. He ___ cold weather.',
          'isn’t used to',
          ['doesn’t used to', 'didn’t use to', 'isn’t use to'],
          'Theo sau là danh từ cold weather và ý là chưa quen, nên dùng isn’t used to. Didn’t use to cần một động từ. Used là tính từ nên giữ chữ d.',
        ),
        ask(
          '___ you used to your new glasses?',
          'Are',
          ['Do', 'Did', 'Have'],
          'Used to theo sau bằng danh từ your new glasses, nghĩa là quen, nên câu hỏi dùng be: Are. Do và did không đi với tính từ used. Have thiếu got.',
        ),
        ask(
          'Mai is from Hue. She is slowly getting used to ___ in Hanoi.',
          'living',
          ['live', 'lived', 'be live'],
          'Get used to có to là giới từ nên theo sau là V-ing. Live là lỗi hay gặp vì người học tưởng to V nguyên mẫu. Lived không đứng sau giới từ.',
        ),
        ask(
          'Người nói muốn nói mình đã quen. Phần nào sai trong câu: “I am used to drink coffee without sugar.”?',
          'drink',
          ['am', 'coffee', 'without sugar'],
          'Ý là đã quen nên phải giữ am used to, và sau giới từ to cần drinking. Drink nguyên mẫu chỉ đi với used to nghĩa là trước đây hay làm.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi đang quen dần với công việc mới.”',
          'I’m getting used to my new job.',
          ['I’m used to get my new job.', 'I used to my new job.', 'I’m get used to my new job.'],
          'Đang quen dần là quá trình nên dùng be getting used to. “I’m get” ghép be với động từ nguyên mẫu. “I used to my new job” thiếu be hoặc get.',
        ),
        ask(
          'It was difficult at first, but Mai ___ to cooking for ten people.',
          'has got used',
          ['has get used', 'has got use', 'used'],
          'Từ khó đến quen, tính đến bây giờ, nên dùng has got used to và V-ing cooking. Get không phải V3. Used một mình không đi với to cooking.',
        ),
        ask(
          'Câu nào có nghĩa “Trước đây Minh hay đi bộ đi làm”?',
          'Minh used to walk to work.',
          [
            'Minh is used to walking to work.',
            'Minh got used to walking to work.',
            'Minh is getting used to walking to work.',
          ],
          'Trước đây hay làm dùng used to và walk nguyên mẫu, không có be hoặc get. Ba câu kia đều nói về việc quen: đã quen, đã trở nên quen, đang quen dần.',
        ),
        ask(
          'Tìm câu SAI.',
          'She isn’t used to work with children.',
          [
            'She isn’t used to working with children.',
            'She didn’t use to work with children.',
            'She used to work with children.',
          ],
          'Isn’t used to cần V-ing nên phải là working. Didn’t use to và used to nói về ngày trước, đi với work nguyên mẫu nên đúng.',
        ),
        ask(
          'At first the dog was afraid of us, but it slowly ___ us.',
          'got used to',
          ['was use to', 'used to', 'gets use to'],
          'Slowly cho thấy một quá trình, theo sau là us, nên dùng got used to. Used to một mình phải đi với động từ. Used trong cụm này không bao giờ mất d.',
        ),
        ask(
          'Tài xế xe tải nói: “Long trips are easy for me.” Câu nào cùng ý?',
          'I’m used to driving for hours.',
          [
            'I used to drive for hours, but not now.',
            'I’m not used to driving for hours.',
            'I didn’t use to drive for hours.',
          ],
          'Đường dài dễ với người này vì đã quen, nên dùng I’m used to driving. Câu có “not now” nói về thói quen đã bỏ. Câu có not nghĩa ngược lại.',
        ),
        ask(
          'Vì sao sau “get used to” dùng V-ing?',
          'Vì to ở đây là giới từ',
          ['Vì get luôn đi với V-ing', 'Vì việc đó đang diễn ra lúc nói', 'Vì used là quá khứ'],
          'Sau giới từ, động từ phải ở dạng V-ing, giống after eating. Vì vậy có thể thay bằng danh từ: get used to the food. V-ing ở đây không có nghĩa “đang”.',
        ),
        ask(
          'I ___ hate the city, but now I ___ to the traffic.',
          'used to / am used',
          ['am used to / used', 'used to / used', 'use to / am use'],
          'Vế đầu nói tình cảm ngày trước với hate nguyên mẫu nên dùng used to. Vế sau theo sau là the traffic, nghĩa là đã quen, nên phải có am used to.',
        ),
      ],
      tip: 'Có be hoặc get trước used to thì sau nó là V-ing.',
    },
  ],
});
