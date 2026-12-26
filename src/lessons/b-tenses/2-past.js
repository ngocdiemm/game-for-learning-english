/* B.II: Quá khứ */
defineChapter('tenses', {
  id: 'past',
  title: 'Quá khứ',
  blurb: 'Kể lại những việc đã xảy ra và đã kết thúc.',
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
      id: 'past-continuous',
      title: 'Đang diễn ra lúc đó',
      english: 'Past continuous',
      goal: 'Bạn tả được một việc đang diễn ra tại một thời điểm trong quá khứ bằng was, were và V-ing.',
      cards: [
        {
          title: 'Việc đang dở dang lúc đó',
          text: `Quá khứ tiếp diễn nói về việc <b>đang diễn ra</b> tại một lúc trong quá khứ, giống “lúc đó đang” trong tiếng Việt. Việc bắt đầu trước lúc đó và chưa xong ở lúc đó.
> At eight last night, I was cooking. | Tám giờ tối qua tôi đang nấu ăn.
> They were sleeping at that time. | Lúc đó họ đang ngủ.
So với hiện tại tiếp diễn, chỉ có be thay đổi: am, is thành was, are thành were.
! At eight last night, I am cooking. | Mốc đã qua nên dùng was cooking.`,
          check: ask(
            'At ten last night, I ___.',
            'was sleeping',
            ['am sleeping', 'was sleep', 'were sleeping'],
            'Ten last night là một điểm đã qua và việc ngủ đang diễn ra lúc đó, nên dùng was sleeping. “Was sleep” thiếu -ing, còn were không đi với I.',
          ),
        },
        {
          title: 'Cách tạo câu',
          text: `Luôn cần đủ hai phần: be ở quá khứ và V-ing (động từ thêm -ing).
= S + was / were + V-ing
# Chủ ngữ | Ví dụ
# I, he, she, it | was working
# you, we, they | were working
Cách viết V-ing giống hiện tại tiếp diễn: make, making; run, running; lie, lying.
! She cooking at six. | Thiếu was.
! She was cook at six. | Thiếu -ing.`,
          check: ask(
            'The children ___ in the garden at five yesterday.',
            'were playing',
            ['was playing', 'playing', 'were play'],
            'The children là số nhiều nên be là were, sau đó là playing. Chỉ có playing thì thiếu be, chỉ có were play thì thiếu -ing.',
          ),
        },
        {
          title: 'Phủ định và câu hỏi',
          text: `Be làm phủ định và câu hỏi, V-ing giữ nguyên.
= S + wasn’t / weren’t + V-ing
= Was / Were + S + V-ing?
> He wasn’t listening. | Lúc đó anh ấy không lắng nghe.
> Were you working? No, I wasn’t. | Lúc đó bạn đang làm việc à? Không.
> What were you doing at nine? | Lúc chín giờ bạn đang làm gì?
! Did you working? | Có V-ing thì hỏi bằng was, were.`,
          check: ask(
            'What ___ at nine last night?',
            'were you doing',
            ['did you doing', 'you were doing', 'was you doing'],
            'Câu hỏi đưa were lên trước you và giữ doing. Did không đi với V-ing. “You were doing” là trật tự câu kể, còn you không đi với was.',
          ),
        },
        {
          title: 'Khi nào dùng',
          text: `Ba cách dùng chính:
- Tại một điểm: at 8 p.m. yesterday, at that time, this time last week.
- Tả khung cảnh đầu câu chuyện.
- Hai việc cùng diễn ra song song, thường nối bằng <b>while</b> (trong khi).
> It was raining and people were running. | Trời đang mưa và mọi người đang chạy.
> While I was cooking, Tom was cleaning. | Trong khi tôi nấu ăn thì Tom dọn dẹp.`,
          check: ask(
            'This time last week, we ___ on the beach.',
            'were lying',
            ['was lying', 'are lying', 'were lie'],
            'This time last week nghĩa là đúng giờ này tuần trước, một điểm mà việc đang dở dang, nên dùng were lying. We không đi với was, còn “were lie” thiếu -ing.',
          ),
        },
        {
          title: 'Trường hợp không dùng',
          text: `Động từ chỉ trạng thái (know, like, want, need, believe) thường không có dạng tiếp diễn, ở quá khứ cũng vậy.
> I knew the answer. | Lúc đó tôi biết câu trả lời.
! I was knowing the answer. | Know là trạng thái, dùng knew.
Việc đã xong trọn vẹn hoặc lặp lại nhiều lần thì dùng quá khứ đơn.
> I called her three times yesterday. | Hôm qua tôi gọi cô ấy ba lần.
! I was calling her three times yesterday. | Đếm số lần thì dùng called.`,
          check: ask(
            'Last night I ___ a drink, so I went to the kitchen.',
            'wanted',
            ['was wanting', 'was want', 'want'],
            'Want là trạng thái, không phải hành động, nên dùng quá khứ đơn wanted. “Was wanting” áp dụng tiếp diễn cho sai loại động từ. Last night cũng loại want.',
          ),
        },
      ],
      story: {
        title: 'Lúc chín giờ tối',
        lines: [
          [
            'At nine last night, the funfair <b>was shining</b> in the dark.',
            'Chín giờ tối qua, hội chợ sáng rực trong đêm.',
          ],
          ['Children <b>were running</b> between the games.', 'Trẻ con đang chạy giữa các trò chơi.'],
          ['An old man <b>was selling</b> balloons near the gate.', 'Một ông cụ đang bán bóng bay gần cổng.'],
          [
            'My parents <b>weren’t talking</b>. They <b>were listening</b> to the music.',
            'Bố mẹ tôi không nói chuyện. Họ đang nghe nhạc.',
          ],
          ['And what <b>was</b> I <b>doing</b>?', 'Còn tôi thì đang làm gì?'],
          ['I <b>was looking</b> for my shoe!', 'Tôi đang đi tìm chiếc giày của mình!'],
        ],
        checks: [
          ask(
            'Vì sao đoạn này dùng nhiều was, were và V-ing?',
            'Để tả những việc đang diễn ra lúc chín giờ tối qua',
            [
              'Để kể các việc xảy ra lần lượt',
              'Để nói về thói quen hằng ngày',
              'Để nói các việc đã xong trước chín giờ',
            ],
            'Mốc “At nine last night” giống một bức ảnh, mọi việc trong đó đều đang dở dang. Nếu kể việc này xong đến việc kia, người viết sẽ dùng quá khứ đơn.',
          ),
          ask(
            'Nếu đổi children thành a child, câu thứ hai bắt đầu thế nào?',
            'A child was running',
            ['A child were running', 'A child was run', 'A child running'],
            'A child là một người nên were đổi thành was, còn running giữ nguyên. Bỏ be thì câu thiếu động từ, bỏ -ing thì mất nghĩa đang diễn ra.',
          ),
        ],
      },
      practice: [
        ask(
          'At seven yesterday evening, we ___ dinner.',
          'were having',
          ['was having', 'are having', 'having'],
          'Seven yesterday evening là một điểm trong quá khứ, và we đi với were. Are having nói về hiện tại. Nếu chỉ viết having thì câu thiếu be.',
        ),
        ask(
          'It ___ at six this morning, so the streets were wet.',
          'was raining',
          ['were raining', 'was rain', 'is raining'],
          'Lúc sáu giờ sáng trời đang mưa, chủ ngữ it đi với was. “Was rain” thiếu -ing. Vế sau dùng were cho biết cả câu nói về quá khứ.',
        ),
        ask(
          'Câu phủ định của “She was studying.” là gì?',
          'She wasn’t studying.',
          ['She didn’t studying.', 'She wasn’t study.', 'She not was studying.'],
          'Câu tiếp diễn phủ định bằng cách thêm not vào was, còn studying giữ nguyên. Didn’t không đi với V-ing. Not phải đứng sau was, không đứng trước.',
        ),
        ask(
          '___ Tom and Anna dancing at midnight?',
          'Were',
          ['Was', 'Did', 'Are they'],
          'Tom and Anna là hai người và có V-ing là dancing, nên câu hỏi mở đầu bằng Were. Did đòi động từ nguyên mẫu. Was chỉ dùng khi hỏi về một người.',
        ),
        ask(
          'Phần nào sai trong câu: “My father was read the news at that time.”?',
          'read',
          ['My father', 'the news', 'at that time'],
          'At that time cho thấy việc đang diễn ra, và sau was phải là reading. Was đứng cạnh động từ nguyên mẫu là lỗi thiếu -ing rất hay gặp.',
        ),
        ask(
          'Chọn câu dịch đúng: “Lúc đó Mai đang đợi xe buýt.”',
          'Mai was waiting for the bus at that time.',
          [
            'Mai waiting for the bus at that time.',
            'Mai is waiting for the bus at that time.',
            'Mai was wait for the bus at that time.',
          ],
          'Lúc đó đang tương ứng với was và V-ing. Câu “Mai waiting” dịch thẳng chữ “đang” mà quên was. Is nói về bây giờ, không phải lúc đó.',
        ),
        ask(
          'While Nam ___ the dishes, his sister was making tea.',
          'was washing',
          ['is washing', 'washing', 'was wash'],
          'While nối hai việc song song trong quá khứ, vế sau là was making nên vế đầu cũng là was washing. Trong câu này không thể bỏ was khi có chủ ngữ Nam.',
        ),
        ask(
          'I ___ her name at that time.',
          'didn’t know',
          ['wasn’t knowing', 'didn’t knowing', 'wasn’t know'],
          'Know là động từ trạng thái nên không dùng tiếp diễn, dù có at that time. Phủ định quá khứ là didn’t và know nguyên mẫu.',
        ),
        ask(
          'Câu hỏi đúng cho phần gạch: “They were going <u>to the lake</u>.”',
          'Where were they going?',
          ['Where did they going?', 'Where they were going?', 'Where were they go?'],
          'Hỏi nơi chốn bằng where, rồi đảo were lên trước they, giữ going. Did không đi với going. “Where they were going” chưa đảo nên không phải câu hỏi trực tiếp đúng.',
        ),
        ask(
          'Minh ___ to the shop four times yesterday.',
          'went',
          ['was going', 'was go', 'goes'],
          'Four times đếm số lần việc đã xong, nên dùng quá khứ đơn went. Was going chỉ tả việc đang dở ở một lúc. Yesterday loại goes.',
        ),
        ask(
          'Tìm câu SAI.',
          'You was sitting next to me.',
          ['You were sitting next to me.', 'He was sitting next to me.', 'They weren’t sitting next to me.'],
          'You luôn đi với were, kể cả khi chỉ một người. He đi với was, they đi với were hoặc weren’t, và cả ba câu đúng đều có sitting.',
        ),
        ask(
          'Vì sao dùng was cooking trong câu “I was cooking at six o’clock”?',
          'Vì lúc sáu giờ việc nấu đang dở dang',
          [
            'Vì việc nấu diễn ra mỗi ngày',
            'Vì việc nấu kết thúc trước sáu giờ',
            'Vì cook không có dạng thêm -ed',
          ],
          'Was cooking đặt bạn vào giữa hành động: trước sáu giờ đã bắt đầu, lúc sáu giờ vẫn chưa xong. Cook vẫn có dạng cooked, dùng khi việc nấu đã trọn vẹn.',
        ),
        ask(
          '“Were you sleeping at eleven?” Chọn câu trả lời ngắn đúng.',
          'Yes, I was.',
          ['Yes, I were.', 'Yes, I did.', 'Yes, I sleeping.'],
          'Câu hỏi dùng were nên trả lời bằng be, và I đi với was. Did chỉ trả lời câu hỏi bắt đầu bằng did. Câu trả lời ngắn không lặp lại sleeping.',
        ),
        ask(
          'It was a cold night. The wind ___ and nobody ___ outside.',
          'was blowing / was walking',
          ['were blowing / were walking', 'was blow / was walk', 'is blowing / is walking'],
          'Đoạn văn tả khung cảnh của một đêm đã qua nên dùng tiếp diễn quá khứ. The wind và nobody đều đi với was. Is không khớp với “It was a cold night”.',
        ),
      ],
      tip: 'Lúc đó đang làm gì: was hoặc were, rồi V-ing.',
    },
    {
      id: 'past-simple-or-continuous',
      title: 'When và while',
      english: 'Past simple or continuous',
      goal: 'Bạn chọn đúng giữa V2 và was, were V-ing, và nối hai việc quá khứ bằng when, while.',
      cards: [
        {
          title: 'Trọn vẹn hay dở dang',
          text: `Hai thì cùng nói về quá khứ nhưng nhìn sự việc khác nhau.
- Quá khứ đơn: việc trọn vẹn, có đầu có cuối.
- Quá khứ tiếp diễn: việc đang dở ở một lúc, chưa biết có xong không.
> I read a book last night. | Tối qua tôi đọc hết một cuốn sách.
> I was reading a book at nine. | Lúc chín giờ tôi đang đọc sách.
> She crossed the road. | Cô ấy đã qua đường, sang đến bên kia.
> She was crossing the road. | Cô ấy đang ở giữa đường.`,
          check: ask(
            'Câu nào cho biết Tom đã viết xong lá thư?',
            'Tom wrote a letter.',
            ['Tom was writing a letter.', 'Tom was writing a letter at six.', 'Was Tom writing a letter?'],
            'Wrote là quá khứ đơn, kể một việc trọn vẹn nên lá thư đã xong. Was writing chỉ cho biết lúc đó việc viết đang dở, không nói có hoàn thành hay không.',
          ),
        },
        {
          title: 'Việc ngắn cắt ngang việc dài',
          text: `Khi một việc ngắn xảy ra giữa lúc việc khác đang diễn ra, việc dài dùng tiếp diễn, việc ngắn dùng quá khứ đơn.
= S + was / were + V-ing + when + S + V2
> I was sleeping when you called. | Tôi đang ngủ thì bạn gọi.
> We were eating when the lights went out. | Chúng tôi đang ăn thì đèn tắt.
! I slept when you were calling. | Đảo ngược vai trò. Ngủ là việc dài, gọi là việc ngắn.`,
          check: ask(
            'She ___ a shower when the phone rang.',
            'was taking',
            ['is taking', 'taking', 'was take'],
            'Chuông điện thoại reo (rang) là việc ngắn, cắt ngang việc tắm đang diễn ra, nên việc tắm dùng was taking. Is taking là hiện tại, không khớp với rang, còn “was take” thiếu -ing.',
          ),
        },
        {
          title: 'When và while',
          text: `<b>While</b> (trong khi) thường đứng trước việc dài. <b>When</b> (khi) thường đứng trước việc ngắn.
= While + S + was / were + V-ing, S + V2
= When + S + V2, S + was / were + V-ing
> While I was walking home, I met Lan. | Trong lúc đi bộ về nhà, tôi gặp Lan.
> When I met Lan, I was walking home. | Khi gặp Lan, tôi đang đi bộ về nhà.
Mệnh đề when, while đứng đầu câu thì có dấu phẩy, đứng sau thì không cần.`,
          check: ask(
            'While we ___ for the bus, it started to rain.',
            'were waiting',
            ['waiting', 'was waiting', 'are waiting'],
            'While đi với việc dài đang diễn ra, chủ ngữ we cần were waiting. Có chủ ngữ mà chỉ viết waiting thì thiếu be. Started báo quá khứ nên loại are.',
          ),
        },
        {
          title: 'Hai việc nối tiếp nhau',
          text: `Sau when không phải lúc nào cũng có tiếp diễn. Nếu việc này xảy ra <b>rồi mới</b> đến việc kia, cả hai dùng quá khứ đơn.
= When + S + V2, S + V2
> When the show ended, we went home. | Khi buổi diễn kết thúc, chúng tôi về nhà.
> When the show ended, we were sitting near the door. | Khi buổi diễn kết thúc, chúng tôi đang ngồi gần cửa.
Hỏi mình: lúc việc kia xảy ra, việc này đang diễn ra sẵn hay bắt đầu sau đó?`,
          check: ask(
            'When the baby fell, his mother ___ to him and picked him up.',
            'ran',
            ['was running', 'runs', 'was run'],
            'Em bé ngã trước, sau đó mẹ mới chạy đến, là hai việc nối tiếp nên dùng ran. Was running sẽ có nghĩa mẹ đã chạy sẵn từ trước, không khớp với picked him up.',
          ),
        },
        {
          title: 'Các lỗi cần tránh',
          text: `Động từ trạng thái (know, want, like, be) không dùng tiếp diễn, kể cả khi là việc nền.
> When I was a child, I liked milk. | Khi còn nhỏ, tôi thích sữa.
! While I was knowing him, he was poor. | Know là trạng thái: When I knew him, he was poor.
Tiếng Việt “đang... thì...” không cần từ thì trong tiếng Anh.
! While I was cooking, then he came. | Bỏ then.
! I was cook when he come. | Cần was cooking và came. Cả hai vế đều phải đổi sang quá khứ.`,
          check: ask(
            'Chọn câu đúng.',
            'I was cooking when he came.',
            ['I was cook when he came.', 'I was cooking when he come.', 'I cooking when he came.'],
            'Việc nấu đang diễn ra cần đủ was và cooking, còn việc đến là việc ngắn nên dùng V2 came. Come để nguyên thì vế sau chưa ở quá khứ.',
          ),
        },
      ],
      story: {
        title: 'Khi đèn tắt',
        lines: [
          [
            'Last Friday Lan and I <b>were riding</b> the big wheel.',
            'Thứ Sáu tuần trước Lan và tôi đang đi vòng quay lớn.',
          ],
          [
            'We <b>were looking</b> at the city when all the lights <b>went</b> out.',
            'Chúng tôi đang ngắm thành phố thì toàn bộ đèn tắt.',
          ],
          [
            'The wheel <b>stopped</b>, and somebody <b>screamed</b>.',
            'Vòng quay dừng lại, và có người hét lên.',
          ],
          [
            'While we <b>were waiting</b>, Lan <b>told</b> me funny stories.',
            'Trong lúc chờ, Lan kể cho tôi nghe chuyện cười.',
          ],
          [
            'When the lights <b>came</b> back, everybody <b>laughed</b>.',
            'Khi đèn sáng trở lại, mọi người đều cười.',
          ],
          [
            'I <b>wasn’t</b> afraid because I <b>was holding</b> her hand.',
            'Tôi không sợ vì tôi đang nắm tay bạn ấy.',
          ],
        ],
        checks: [
          ask(
            'Vì sao câu thứ hai dùng were looking nhưng lại dùng went?',
            'Việc ngắm đang kéo dài, việc đèn tắt cắt ngang',
            [
              'Việc ngắm xảy ra sau khi đèn tắt',
              'Hai việc đều là thói quen',
              'Vì we là số nhiều còn lights là số ít',
            ],
            'Họ đang ngắm thành phố sẵn, rồi đèn đột ngột tắt. Việc nền dùng tiếp diễn, việc cắt ngang dùng V2 went. Cả we lẫn lights đều là số nhiều nên lý do không nằm ở đó.',
          ),
          ask(
            'Vì sao câu “When the lights came back, everybody laughed.” dùng hai động từ quá khứ đơn?',
            'Vì đèn sáng trước, rồi mọi người mới cười',
            [
              'Vì mọi người đang cười sẵn từ trước',
              'Vì sau when không bao giờ có tiếp diễn',
              'Vì laugh là động từ trạng thái',
            ],
            'Hai việc nối tiếp nhau nên dùng came và laughed. Nếu mọi người đang cười sẵn, câu sẽ là everybody was laughing. Sau when vẫn có thể gặp tiếp diễn ở vế kia.',
          ),
        ],
      },
      practice: [
        ask(
          'I ___ TV when my friend arrived.',
          'was watching',
          ['watch', 'was watch', 'am watching'],
          'Bạn đến (arrived) là việc ngắn xảy ra giữa lúc xem TV, nên việc xem dùng was watching. Hai dạng watch và am watching là hiện tại, không khớp với arrived.',
        ),
        ask(
          'While Mai was cooking, she ___ her finger.',
          'cut',
          ['cutted', 'was cut', 'cuts'],
          'Đứt tay là việc ngắn xảy ra trong lúc nấu ăn, dùng quá khứ đơn. V2 của cut vẫn là cut, không thêm -ed. Cuts là hiện tại, không khớp với was cooking.',
        ),
        ask(
          'We ___ home when we saw the accident.',
          'were driving',
          ['was driving', 'are driving', 'were drive'],
          'Việc lái xe đang diễn ra thì họ thấy tai nạn, và we đi với were. Saw là quá khứ nên không dùng are. “Were drive” thiếu -ing.',
        ),
        ask(
          'Chọn từ đúng: “___ I was walking to school, I found a wallet.”',
          'While',
          ['During', 'Then', 'Before that'],
          'Sau chỗ trống là một mệnh đề có chủ ngữ và was walking, nên cần từ nối while. During chỉ đi với danh từ, ví dụ during the lesson. Then không nối hai mệnh đề kiểu này.',
        ),
        ask(
          'Phần nào sai trong câu: “They were playing football when it start to rain.”?',
          'start',
          ['were playing', 'when', 'to rain'],
          'Cả câu nằm trong quá khứ nên vế sau when phải là started. Người học hay đổi động từ đầu tiên rồi quên động từ thứ hai. Were playing đúng vì là việc nền.',
        ),
        ask(
          'What did you do when you heard the noise?',
          'I called the police.',
          ['I was calling the police for an hour before.', 'I call the police.', 'I calling the police.'],
          'Câu hỏi “What did you do” hỏi việc làm sau khi nghe tiếng động, nên trả lời bằng quá khứ đơn called. Call là hiện tại, còn calling đứng một mình thì thiếu be.',
        ),
        ask(
          'What were you doing when the teacher came in?',
          'I was talking to Nam.',
          ['I talk to Nam.', 'I was talk to Nam.', 'I talking to Nam.'],
          'Câu hỏi dùng were doing, hỏi việc đang dở lúc cô giáo vào, nên trả lời bằng was talking. Ba câu kia thiếu was, thiếu -ing hoặc dùng hiện tại.',
        ),
        ask(
          'Chọn câu dịch đúng: “Tôi đang ngủ thì có người gõ cửa.”',
          'I was sleeping when somebody knocked on the door.',
          [
            'I slept when somebody was knocking on the door.',
            'I was sleeping then somebody knock on the door.',
            'I am sleeping when somebody knocked on the door.',
          ],
          'Ngủ là việc nền nên dùng was sleeping, gõ cửa là việc cắt ngang nên dùng knocked. Từ “thì” không dịch thành then. Slept và was knocking đảo ngược vai trò.',
        ),
        ask(
          'When the film ended, we ___ up and left.',
          'stood',
          ['were standing', 'stand', 'were stood'],
          'Phim hết rồi họ mới đứng dậy và ra về, các việc nối tiếp nhau nên dùng stood, giống left. Were standing up nghĩa là đang đứng dậy sẵn khi phim hết, không hợp chuỗi việc.',
        ),
        ask(
          'Câu nào KHÔNG cho biết chắc Anna đã sang đến bờ bên kia?',
          'Anna was swimming across the river when I saw her.',
          [
            'Anna swam across the river.',
            'Anna swam across the river in ten minutes.',
            'When Anna swam across the river, she was very tired at the end.',
          ],
          'Was swimming across chỉ tả lúc cô ấy đang ở giữa đường bơi, kết quả chưa rõ. Swam across kể việc trọn vẹn, tức là cô ấy đã sang đến bờ bên kia.',
        ),
        ask(
          'My brother ___ his leg while he ___ football.',
          'broke / was playing',
          ['was breaking / played', 'broke / is playing', 'breaked / was playing'],
          'Gãy chân là việc xảy ra trong chốc lát nên dùng broke, chơi bóng là việc nền sau while nên dùng was playing. “Breaked” sai vì V2 của break là broke.',
        ),
        ask(
          'When I ___ a child, I ___ in a small village.',
          'was / lived',
          ['was being / lived', 'were / lived', 'am / live'],
          'Be chỉ trạng thái nên không dùng was being ở đây, và I đi với was. Cả thời thơ ấu là một giai đoạn đã xong, vì vậy dùng lived.',
        ),
        ask(
          '“When Lan arrived, we were having dinner.” nghĩa là gì?',
          'Bữa tối đã bắt đầu trước khi Lan đến',
          ['Lan đến rồi bữa tối mới bắt đầu', 'Bữa tối xong rồi Lan mới đến', 'Lan không ăn tối'],
          'Were having tả bữa tối đang diễn ra lúc Lan đến, nên nó phải bắt đầu trước đó. Muốn nói Lan đến rồi mới ăn, ta dùng we had dinner.',
        ),
        ask(
          'Nam ___ along the street when he ___ and ___.',
          'was running / slipped / fell',
          [
            'ran / was slipping / fell',
            'was running / slipped / fall',
            'was running / was slipping / was falling',
          ],
          'Chạy là việc nền đang diễn ra, còn trượt và ngã là hai việc ngắn nối tiếp, nên dùng slipped và fell. Để nguyên fall là quên đổi động từ cuối.',
        ),
      ],
      tip: 'Việc dài đang diễn ra: was V-ing. Việc ngắn cắt ngang: V2.',
    },
  ],
});
